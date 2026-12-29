var Js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,Eh=1,vd=2;var aa=1,yd=2,so=3,$s=0,Ri=1,pi=2,dr=0,ro=1,wh=2,Th=3,Ah=4,Md=5;var fr=100,Sd=101,bd=102,Ed=103,wd=104,Td=200,Ad=201,Rd=202,Cd=203,Rh=204,Ch=205,Pd=206,Id=207,Ld=208,Dd=209,Nd=210,Ud=211,Fd=212,Od=213,Bd=214,sl=0,Gr=1,rl=2,Wr=3,ol=4,al=5,ll=6,cl=7,Ph=0,zd=1,Hd=2,ps=0,Ih=1,Lh=2,Dh=3,Nh=4,Uh=5,Fh=6,la=7;var Oh=300,pr=301,oo=302,ao=303,Fl=304,Xr=1e3,qi=1001,qr=1002,Wn=1003,kd=1004;var ca=1005;var li=1006,Ol=1007;var os=1008;var Ci=1009,Bh=1010,zh=1011,lo=1012,Bl=1013,Hi=1014,Ki=1015,as=1016,zl=1017,Hl=1018,mr=1020,Hh=35902,kh=35899,Vh=1021,Gh=1022,ls=1023,As=1026,Ps=1027,kl=1028,Vl=1029,js=1030,Gl=1031;var Wl=1033,ha=33776,ua=33777,da=33778,fa=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,Jl=36196,Kl=37492,$l=37496,jl=37488,Ql=37489,pa=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,_c=36495,xc=36283,vc=36284,ma=36285,yc=36286;var Io=2300,hl=2301,nl=2302,dh=2303,fh=2400,ph=2401,mh=2402;var Vd=3200,Mc=3201;var Sc=0,Gd=1,$i="",ai="srgb",Lo="srgb-linear",Do="linear",Cn="srgb";var il=7680;var Wd=519,Xd=512,qd=513,Yd=514,Wh=515,Zd=516,Jd=517,Xh=518,qh=519,Kd=35044;var Yh="300 es",Yi=2e3,Yr=2001;function Rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=No("canvas");return i.style.display="block",i}var Bu={},Zr=null;function Zh(...i){let t="THREE."+i.shift();Zr?Zr("log",t,...i):console.log(t,...i)}function jd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=jd(i);let t="THREE."+i.shift();if(Zr)Zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $e(...i){i=jd(i);let t="THREE."+i.shift();if(Zr)Zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function To(...i){let t=i.join(" ");t in Bu||(Bu[t]=!0,Ke(...i))}function Qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tf={[sl]:sl,[rl]:ll,[ol]:ol,[Wr]:al,[Gr]:Gr,[ll]:rl,[cl]:cl,[al]:Wr},is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zu=1234567,Ao=Math.PI/180,Jr=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]).toLowerCase()}function hn(i,t,e){return Math.max(t,Math.min(e,i))}function Jh(i,t){return(i%t+t)%t}function Pp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ip(i,t,e){return i!==t?(e-i)/(t-i):0}function Ro(i,t,e){return(1-e)*i+e*t}function Lp(i,t,e,n){return Ro(i,t,1-Math.exp(-e*n))}function Dp(i,t=1){return t-Math.abs(Jh(i,t*2)-t)}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Op(i,t){return i+Math.random()*(t-i)}function Bp(i){return i*(.5-Math.random())}function zp(i){i!==void 0&&(zu=i);let t=zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hp(i){return i*Ao}function kp(i){return i*Jr}function Vp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*d,a*h,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,t){if(t.constructor===Float32Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nf(i,t){if(t.constructor===Float32Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bc={DEG2RAD:Ao,RAD2DEG:Jr,generateUUID:gr,clamp:hn,euclideanModulo:Jh,mapLinear:Pp,inverseLerp:Ip,lerp:Ro,damp:Lp,pingpong:Dp,smoothstep:Np,smootherstep:Up,randInt:Fp,randFloat:Op,randFloatSpread:Bp,seededRandom:zp,degToRad:Hp,radToDeg:kp,isPowerOfTwo:Vp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:Wp,normalize:nf,denormalize:ef},zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],v=r[o+2],C=r[o+3];if(f!==C||l!==u||c!==d||h!==v){let p=l*u+c*d+h*v+f*C;p<0&&(u=-u,d=-d,v=-v,C=-C,p=-p);let m=1-a;if(p<.9995){let S=Math.acos(p),I=Math.sin(S);m=Math.sin(m*S)/I,a=Math.sin(a*S)/I,l=l*m+u*a,c=c*m+d*a,h=h*m+v*a,f=f*m+C*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+v*a,f=f*m+C*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*f+l*d-c*u,t[e+1]=l*v+h*u+c*f-a*d,t[e+2]=c*v+h*d+a*u-l*f,t[e+3]=h*v-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"YXZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"ZXY":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"ZYX":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"YZX":this._x=u*h*f+c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f-u*d*v;break;case"XZY":this._x=u*h*f-c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f+u*d*v;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this.z=hn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this.z=hn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new W,Hu=new Kn,sn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],v=n[8],C=s[0],p=s[3],m=s[6],S=s[1],I=s[4],M=s[7],O=s[2],U=s[5],x=s[8];return r[0]=o*C+a*S+l*O,r[3]=o*p+a*I+l*U,r[6]=o*m+a*M+l*x,r[1]=c*C+h*S+f*O,r[4]=c*p+h*I+f*U,r[7]=c*m+h*M+f*x,r[2]=u*C+d*S+v*O,r[5]=u*p+d*I+v*U,r[8]=u*m+d*M+v*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,v=e*f+n*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/v;return t[0]=f*C,t[1]=(s*c-h*n)*C,t[2]=(a*n-s*o)*C,t[3]=u*C,t[4]=(h*e-s*l)*C,t[5]=(s*r-a*e)*C,t[6]=d*C,t[7]=(n*l-c*e)*C,t[8]=(o*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return To("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return To("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return To("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new sn,ku=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:Lo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Cn&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Cn&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lo]:{primaries:t,whitePoint:n,transfer:Do,toXYZ:ku,fromXYZ:Vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:n,transfer:Cn,toXYZ:ku,fromXYZ:Vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),i}var xn=Xp();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=No("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ts(e[n]/255)*255):e[n]=Ts(e[n]);return{data:e,width:t.width,height:t.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Yp=0,qc=new W,ci=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=li,o=os,a=ls,l=Ci,c=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=gr(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=Oh;ci.DEFAULT_ANISOTROPY=1;var Bn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],v=l[9],C=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-C)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+C)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,M=(d+1)/2,O=(m+1)/2,U=(h+u)/4,x=(f+C)/4,P=(v+p)/4;return I>M&&I>O?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=U/n,r=x/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=U/s,r=P/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=x/r,s=P/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-v)*(p-v)+(f-C)*(f-C)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-v)/S,this.y=(f-C)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this.z=hn(this.z,t.z,e.z),this.w=hn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this.z=hn(this.z,t,e),this.w=hn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Bn(0,0,t,e),this.scissorTest=!1,this.viewport=new Bn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ci({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Uo=class extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,v,C,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,v,C,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,v,C,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=v,m[11]=C,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,v=a*h,C=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+v*c,e[5]=u-C*c,e[9]=-a*l,e[2]=C-u*c,e[6]=v+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,v=c*h,C=c*f;e[0]=u+C*a,e[4]=v*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=C+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,v=c*h,C=c*f;e[0]=u-C*a,e[4]=-o*f,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=C-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,v=a*h,C=a*f;e[0]=l*h,e[4]=v*c-d,e[8]=u*c+C,e[1]=l*f,e[5]=C*c+u,e[9]=d*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,v=a*l,C=a*c;e[0]=l*h,e[4]=C-u*f,e[8]=v*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+v,e[10]=u-C*f}else if(t.order==="XZY"){let u=o*l,d=o*c,v=a*l,C=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+C,e[5]=o*h,e[9]=d*f-v,e[2]=v*f-d,e[6]=a*h,e[10]=C*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,Jp)}lookAt(t,e,n){let s=this.elements;return Ni.subVectors(t,e),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Ls.crossVectors(n,Ni),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Ls.crossVectors(n,Ni)),Ls.normalize(),Da.crossVectors(Ni,Ls),s[0]=Ls.x,s[4]=Da.x,s[8]=Ni.x,s[1]=Ls.y,s[5]=Da.y,s[9]=Ni.y,s[2]=Ls.z,s[6]=Da.z,s[10]=Ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],v=n[2],C=n[6],p=n[10],m=n[14],S=n[3],I=n[7],M=n[11],O=n[15],U=s[0],x=s[4],P=s[8],Q=s[12],X=s[1],tt=s[5],rt=s[9],xt=s[13],j=s[2],pt=s[6],Mt=s[10],mt=s[14],Ot=s[3],gt=s[7],It=s[11],Nt=s[15];return r[0]=o*U+a*X+l*j+c*Ot,r[4]=o*x+a*tt+l*pt+c*gt,r[8]=o*P+a*rt+l*Mt+c*It,r[12]=o*Q+a*xt+l*mt+c*Nt,r[1]=h*U+f*X+u*j+d*Ot,r[5]=h*x+f*tt+u*pt+d*gt,r[9]=h*P+f*rt+u*Mt+d*It,r[13]=h*Q+f*xt+u*mt+d*Nt,r[2]=v*U+C*X+p*j+m*Ot,r[6]=v*x+C*tt+p*pt+m*gt,r[10]=v*P+C*rt+p*Mt+m*It,r[14]=v*Q+C*xt+p*mt+m*Nt,r[3]=S*U+I*X+M*j+O*Ot,r[7]=S*x+I*tt+M*pt+O*gt,r[11]=S*P+I*rt+M*Mt+O*It,r[15]=S*Q+I*xt+M*mt+O*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],v=t[3],C=t[7],p=t[11],m=t[15],S=l*d-c*u,I=a*d-c*f,M=a*u-l*f,O=o*d-c*h,U=o*u-l*h,x=o*f-a*h;return e*(C*S-p*I+m*M)-n*(v*S-p*O+m*U)+s*(v*I-C*O+m*x)-r*(v*M-C*U+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],v=t[12],C=t[13],p=t[14],m=t[15],S=e*a-n*o,I=e*l-s*o,M=e*c-r*o,O=n*l-s*a,U=n*c-r*a,x=s*c-r*l,P=h*C-f*v,Q=h*p-u*v,X=h*m-d*v,tt=f*p-u*C,rt=f*m-d*C,xt=u*m-d*p,j=S*xt-I*rt+M*tt+O*X-U*Q+x*P;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let pt=1/j;return t[0]=(a*xt-l*rt+c*tt)*pt,t[1]=(s*rt-n*xt-r*tt)*pt,t[2]=(C*x-p*U+m*O)*pt,t[3]=(u*U-f*x-d*O)*pt,t[4]=(l*X-o*xt-c*Q)*pt,t[5]=(e*xt-s*X+r*Q)*pt,t[6]=(p*M-v*x-m*I)*pt,t[7]=(h*x-u*M+d*I)*pt,t[8]=(o*rt-a*X+c*P)*pt,t[9]=(n*X-e*rt-r*P)*pt,t[10]=(v*U-C*M+m*S)*pt,t[11]=(f*M-h*U-d*S)*pt,t[12]=(a*Q-o*tt-l*P)*pt,t[13]=(e*tt-n*Q+s*P)*pt,t[14]=(C*I-v*O-p*S)*pt,t[15]=(h*O-f*I+u*S)*pt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,v=r*f,C=o*h,p=o*f,m=a*f,S=l*c,I=l*h,M=l*f,O=n.x,U=n.y,x=n.z;return s[0]=(1-(C+m))*O,s[1]=(d+M)*O,s[2]=(v-I)*O,s[3]=0,s[4]=(d-M)*U,s[5]=(1-(u+m))*U,s[6]=(p+S)*U,s[7]=0,s[8]=(v+I)*x,s[9]=(p-S)*x,s[10]=(1-(u+C))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),a=Cr.set(s[4],s[5],s[6]).length(),l=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ts.copy(this);let c=1/o,h=1/a,f=1/l;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=h,ts.elements[5]*=h,ts.elements[6]*=h,ts.elements[8]*=f,ts.elements[9]*=f,ts.elements[10]*=f,e.setFromRotationMatrix(ts),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Yi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),v,C;if(l)v=r/(o-r),C=o*r/(o-r);else if(a===Yi)v=-(o+r)/(o-r),C=-2*o*r/(o-r);else if(a===Yr)v=-o/(o-r),C=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=C,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),v,C;if(l)v=1/(o-r),C=o/(o-r);else if(a===Yi)v=-2/(o-r),C=-(o+r)/(o-r);else if(a===Yr)v=-1/(o-r),C=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=C,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new W,ts=new Fe,Zp=new W(0,0,0),Jp=new W(1,1,1),Ls=new W,Da=new W,Ni=new W,Gu=new Fe,Wu=new Kn,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,Xu=new W,Pr=new Kn,Ms=new Fe,Na=new W,vo=new W,$p=new W,jp=new Kn,qu=new W(1,0,0),Yu=new W(0,1,0),Zu=new W(0,0,1),Ju={type:"added"},Qp={type:"removed"},Ir={type:"childadded",child:null},Yc={type:"childremoved",child:null},yi=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Oi,n=new Kn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new sn}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(vo,Na,this.up):Ms.lookAt(Na,vo,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Ms),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yi.DEFAULT_UP=new W(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let C of t.hand.values()){let p=e.getJointPose(C,n),m=this._getHandJoint(c,C);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xn.workingColorSpace){if(t=Jh(t,1),e=hn(e,0,1),n=hn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return xn.colorSpaceToWorking(this,s),this}setStyle(t,e=ai){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let n=sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return xn.workingToColorSpace(vi.copy(this),t),Math.round(hn(vi.r*255,0,255))*65536+Math.round(hn(vi.g*255,0,255))*256+Math.round(hn(vi.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.workingToColorSpace(vi.copy(this),e);let n=vi.r,s=vi.g,r=vi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xn.workingColorSpace){return xn.workingToColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=ai){xn.workingToColorSpace(vi.copy(this),t);let e=vi.r,n=vi.g,s=vi.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(Ua);let n=Ro(Ds.h,Ua.h,e),s=Ro(Ds.s,Ua.s,e),r=Ro(Ds.l,Ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new xe;xe.NAMES=sf;var rr=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},es=new W,Ss=new W,Jc=new W,bs=new W,Lr=new W,Dr=new W,Ku=new W,Kc=new W,$c=new W,jc=new W,Qc=new Bn,th=new Bn,eh=new Bn,Os=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),es.subVectors(t,e),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){es.subVectors(s,e),Ss.subVectors(n,e),Jc.subVectors(t,e);let o=es.dot(es),a=es.dot(Ss),l=es.dot(Jc),c=Ss.dot(Ss),h=Ss.dot(Jc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,v=(o*h-a*l)*u;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(o,bs.y),l.addScaledVector(a,bs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qc.setScalar(0),th.setScalar(0),eh.setScalar(0),Qc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,n),eh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(th,r.y),o.addScaledVector(eh,r.z),o}static isFrontFacing(t,e,n,s){return es.subVectors(n,e),Ss.subVectors(t,e),es.cross(Ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return es.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),es.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Dr.subVectors(r,n),Kc.subVectors(t,n);let l=Lr.dot(Kc),c=Dr.dot(Kc);if(l<=0&&c<=0)return e.copy(n);$c.subVectors(t,s);let h=Lr.dot($c),f=Dr.dot($c);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Lr,o);jc.subVectors(t,r);let d=Lr.dot(jc),v=Dr.dot(jc);if(v>=0&&d<=v)return e.copy(r);let C=d*c-l*v;if(C<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Dr,a);let p=h*v-d*f;if(p<=0&&f-h>=0&&d-v>=0)return Ku.subVectors(r,s),a=(f-h)/(f-h+(d-v)),e.copy(s).addScaledVector(Ku,a);let m=1/(p+C+u);return o=C*m,a=u*m,e.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ns.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ns.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ns.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ns):ns.fromBufferAttribute(r,o),ns.applyMatrix4(t.matrixWorld),this.expandByPoint(ns);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ns),ns.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),Oa.subVectors(this.max,yo),Nr.subVectors(t.a,yo),Ur.subVectors(t.b,yo),Fr.subVectors(t.c,yo),Ns.subVectors(Ur,Nr),Us.subVectors(Fr,Ur),tr.subVectors(Nr,Fr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-tr.z,tr.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,tr.z,0,-tr.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-tr.y,tr.x,0];return!nh(e,Nr,Ur,Fr,Oa)||(e=[1,0,0,0,1,0,0,0,1],!nh(e,Nr,Ur,Fr,Oa))?!1:(Ba.crossVectors(Ns,Us),e=[Ba.x,Ba.y,Ba.z],nh(e,Nr,Ur,Fr,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ns).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ns).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new W,new W,new W,new W,new W,new W,new W,new W],ns=new W,Fa=new Zi,Nr=new W,Ur=new W,Fr=new W,Ns=new W,Us=new W,tr=new W,yo=new W,Oa=new W,Ba=new W,er=new W;function nh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=t.dot(er),c=e.dot(er),h=n.dot(er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qn=new W,za=new zt,em=0,Jn=class extends is{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kd,this.updateRanges=[],this.gpuType=Ki,this.version=0,this._normalizationScale=t!==void 0?$h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix3(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}};var Fo=class extends Jn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oo=class extends Jn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends Jn{constructor(t,e,n){super(new Float32Array(t),e,n)}},nm=new Zi,Mo=new W,ih=new W,Bs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(ih)),this.expandByPoint(Mo.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},im=0,Xi=new Fe,sh=new yi,Or=new W,Ui=new Zi,So=new Zi,oi=new W,mn=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xi.makeRotationFromQuaternion(t),this.applyMatrix4(Xi),this}rotateX(t){return Xi.makeRotationX(t),this.applyMatrix4(Xi),this}rotateY(t){return Xi.makeRotationY(t),this.applyMatrix4(Xi),this}rotateZ(t){return Xi.makeRotationZ(t),this.applyMatrix4(Xi),this}translate(t,e,n){return Xi.makeTranslation(t,e,n),this.applyMatrix4(Xi),this}scale(t,e,n){return Xi.makeScale(t,e,n),this.applyMatrix4(Xi),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(oi.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(oi),oi.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(oi)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(oi.addVectors(Ui.min,So.min),Ui.expandByPoint(oi),oi.addVectors(Ui.max,So.max),Ui.expandByPoint(oi)):(Ui.expandByPoint(So.min),Ui.expandByPoint(So.max))}Ui.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)oi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(oi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)oi.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(t,c),oi.add(Or)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)a[Q]=new W,l[Q]=new W;let h=new W,f=new W,u=new W,d=new zt,v=new zt,C=new zt,p=new W,m=new W;function S(Q,X,tt){c[Q]=c[X]=c[tt]=1,h.fromBufferAttribute(n,Q),f.fromBufferAttribute(n,X),u.fromBufferAttribute(n,tt),d.fromBufferAttribute(r,Q),v.fromBufferAttribute(r,X),C.fromBufferAttribute(r,tt),f.sub(h),u.sub(h),v.sub(d),C.sub(d);let rt=1/(v.x*C.y-C.x*v.y);isFinite(rt)&&(p.copy(f).multiplyScalar(C.y).addScaledVector(u,-v.y).multiplyScalar(rt),m.copy(u).multiplyScalar(v.x).addScaledVector(f,-C.x).multiplyScalar(rt),a[Q].add(p),a[X].add(p),a[tt].add(p),l[Q].add(m),l[X].add(m),l[tt].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let Q=0,X=I.length;Q<X;++Q){let tt=I[Q],rt=tt.start,xt=tt.count;for(let j=rt,pt=rt+xt;j<pt;j+=3)S(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let M=new W,O=new W,U=new W,x=new W;function P(Q){U.fromBufferAttribute(s,Q),x.copy(U);let X=a[Q];M.copy(X),M.sub(U.multiplyScalar(U.dot(X))).normalize(),O.crossVectors(x,X);let rt=O.dot(l[Q])<0?-1:1;o.setXYZW(Q,M.x,M.y,M.z,rt)}for(let Q=0,X=n.count;Q<X;++Q)c[Q]&&P(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Jn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),C=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,C),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,C),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(C,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,v=0;for(let C=0,p=l.length;C<p;C++){a.isInterleavedBufferAttribute?d=l[C]*a.data.stride+a.offset:d=l[C]*h;for(let m=0;m<h;m++)u[v++]=c[d++]}return new Jn(u,h,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rh=new W,sm=new W,rm=new sn,Fi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rh.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rm.getNormalMatrix(t),s=this.coplanarPoint(rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},om=0,Rs=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=ro,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ws=new W,oh=new W,Ha=new W,ka=new W,or=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,e),ws.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oh.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(oh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ha),a=ka.dot(this.direction),l=-ka.dot(Ha),c=ka.lengthSq(),h=Math.abs(1-o*o),f,u,d,v;if(h>0)if(f=o*l-a,u=o*a-l,v=r*h,f>=0)if(u>=-v)if(u<=v){let C=1/h;f*=C,u*=C,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oh).addScaledVector(Ha,u),d}intersectSphere(t,e){if(t.radius<0)return null;ws.subVectors(t.center,this.origin);let n=ws.dot(this.direction),s=ws.dot(ws)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,v=e.x-o.x,C=e.y-o.y,p=e.z-o.z,m=n.x-o.x,S=n.y-o.y,I=n.z-o.z,M=Math.abs(l),O=Math.abs(c),U=Math.abs(h),x,P,Q,X,tt,rt,xt,j,pt,Mt,mt,Ot;if(M>=O&&M>=U?(Q=l,rt=f,pt=v,Ot=m,l>=0?(x=c,P=h,X=u,tt=d,xt=C,j=p,Mt=S,mt=I):(x=h,P=c,X=d,tt=u,xt=p,j=C,Mt=I,mt=S)):O>=U?(Q=c,rt=u,pt=C,Ot=S,c>=0?(x=h,P=l,X=d,tt=f,xt=p,j=v,Mt=I,mt=m):(x=l,P=h,X=f,tt=d,xt=v,j=p,Mt=m,mt=I)):(Q=h,rt=d,pt=p,Ot=I,h>=0?(x=l,P=c,X=f,tt=u,xt=v,j=C,Mt=m,mt=S):(x=c,P=l,X=u,tt=f,xt=C,j=v,Mt=S,mt=m)),Q===0)return null;let gt=x/Q,It=P/Q,Nt=1/Q,be=X-gt*rt,He=tt-It*rt,Et=xt-gt*pt,ue=j-It*pt,Ce=Mt-gt*Ot,Oe=mt-It*Ot,ce=Ce*ue-Oe*Et,Te=be*Oe-He*Ce,In=Et*He-ue*be;if(s){if(ce<0||Te<0||In<0)return null}else if((ce<0||Te<0||In<0)&&(ce>0||Te>0||In>0))return null;let Xe=ce+Te+In;if(Xe===0)return null;let Qe=Nt*(ce*rt+Te*pt+In*Ot);return(Xe>0?Qe<0:Qe>0)?null:this.at(Qe/Xe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ar=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$u=new Fe,nr=new or,Va=new Bs,ju=new W,Ga=new W,Wa=new W,Xa=new W,ah=new W,qa=new W,Qu=new W,Ya=new W,ti=class extends yi{constructor(t=new mn,e=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(ah.fromBufferAttribute(f,t),o?qa.addScaledVector(ah,h):qa.addScaledVector(ah.sub(e),h))}e.add(qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(Va.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Va,ju)===null||nr.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&($u.copy(r).invert(),nr.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,C=u.length;v<C;v++){let p=u[v],m=o[p.materialIndex],S=Math.max(p.start,d.start),I=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,O=I;M<O;M+=3){let U=a.getX(M),x=a.getX(M+1),P=a.getX(M+2);s=Za(this,m,t,n,c,h,f,U,x,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),C=Math.min(a.count,d.start+d.count);for(let p=v,m=C;p<m;p+=3){let S=a.getX(p),I=a.getX(p+1),M=a.getX(p+2);s=Za(this,o,t,n,c,h,f,S,I,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,C=u.length;v<C;v++){let p=u[v],m=o[p.materialIndex],S=Math.max(p.start,d.start),I=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,O=I;M<O;M+=3){let U=M,x=M+1,P=M+2;s=Za(this,m,t,n,c,h,f,U,x,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),C=Math.min(l.count,d.start+d.count);for(let p=v,m=C;p<m;p+=3){let S=p,I=p+1,M=p+2;s=Za(this,o,t,n,c,h,f,S,I,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function am(i,t,e,n,s,r,o,a){let l;if(t.side===Ri?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===$s,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ya);return c<e.near||c>e.far?null:{distance:c,point:Ya.clone(),object:i}}function Za(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ga),i.getVertexPosition(l,Wa),i.getVertexPosition(c,Xa);let h=am(i,t,e,n,Ga,Wa,Xa,Qu);if(h){let f=new W;Os.getBarycoord(Qu,Ga,Wa,Xa,f),s&&(h.uv=Os.getInterpolatedAttribute(s,a,l,c,f,new zt)),r&&(h.uv1=Os.getInterpolatedAttribute(r,a,l,c,f,new zt)),o&&(h.normal=Os.getInterpolatedAttribute(o,a,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};Os.getNormal(Ga,Wa,Xa,u.normal),h.face=u,h.barycoord=f}return h}var zs=class extends ci{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Wn,h=Wn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends Jn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new Fe,td=new Fe,Ja=[],ed=new Zi,lm=new Fe,bo=new ti,Eo=new Bs,Cs=class extends ti{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),ed.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),Eo.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),td.multiplyMatrices(n,Br),bo.matrixWorld=td,bo.raycast(t,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=r,l.object=this,e.push(l)}Ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(s*this.count),s,this.count,kl,Ki));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ir=new Bs,cm=new zt(.5,.5),Ka=new W,Hs=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],v=r[8],C=r[9],p=r[10],m=r[11],S=r[12],I=r[13],M=r[14],O=r[15];if(s[0].setComponents(c-o,d-h,m-v,O-S).normalize(),s[1].setComponents(c+o,d+h,m+v,O+S).normalize(),s[2].setComponents(c+a,d+f,m+C,O+I).normalize(),s[3].setComponents(c-a,d-f,m-C,O-I).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,m-p,O-M).normalize();else if(s[4].setComponents(c-l,d-u,m-p,O-M).normalize(),e===Yi)s[5].setComponents(c+l,d+u,m+p,O+M).normalize();else if(e===Yr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=cm.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ka.x=s.normal.x>0?t.max.x:t.min.x,Ka.y=s.normal.y>0?t.max.y:t.min.y,Ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new Fe,pl=class i{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bo=class extends ci{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Wn,this.minFilter=Wn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this}};var zo=class extends ci{constructor(t=[],e=pr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lr=class extends ci{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends ci{constructor(t,e,n=Hi,s,r,o,a=Wn,l=Wn,c,h=As,f=1){if(h!==As&&h!==Ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ho=class extends ss{constructor(t,e=Hi,n=pr,s,r,o=Wn,a=Wn,l,c=As){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ko=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class i extends mn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2));function v(C,p,m,S,I,M,O,U,x,P,Q){let X=M/x,tt=O/P,rt=M/2,xt=O/2,j=U/2,pt=x+1,Mt=P+1,mt=0,Ot=0,gt=new W;for(let It=0;It<Mt;It++){let Nt=It*tt-xt;for(let be=0;be<pt;be++){let He=be*X-rt;gt[C]=He*S,gt[p]=Nt*I,gt[m]=j,c.push(gt.x,gt.y,gt.z),gt[C]=0,gt[p]=0,gt[m]=U>0?1:-1,h.push(gt.x,gt.y,gt.z),f.push(be/x),f.push(1-It/P),mt+=1}}for(let It=0;It<P;It++)for(let Nt=0;Nt<x;Nt++){let be=u+Nt+pt*It,He=u+Nt+pt*(It+1),Et=u+(Nt+1)+pt*(It+1),ue=u+(Nt+1)+pt*It;l.push(be,He,ue),l.push(He,Et,ue),Ot+=6}a.addGroup(d,Ot,Q),d+=Ot,u+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},jr=class i extends mn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,v=n*2+r,C=s+1,p=new W,m=new W;for(let S=0;S<=v;S++){let I=0,M=0,O=0,U=0;if(S<=n){let Q=S/n,X=Q*Math.PI/2;M=-h-t*Math.cos(X),O=t*Math.sin(X),U=-t*Math.cos(X),I=Q*f}else if(S<=n+r){let Q=(S-n)/r;M=-h+Q*e,O=t,U=0,I=f+Q*u}else{let Q=(S-n-r)/n,X=Q*Math.PI/2;M=h+t*Math.sin(X),O=t*Math.cos(X),U=t*Math.sin(X),I=f+u+Q*f}let x=Math.max(0,Math.min(1,I/d)),P=0;S===0?P=.5/s:S===v&&(P=-.5/s);for(let Q=0;Q<=s;Q++){let X=Q/s,tt=X*Math.PI*2,rt=Math.sin(tt),xt=Math.cos(tt);m.x=-O*xt,m.y=M,m.z=O*rt,a.push(m.x,m.y,m.z),p.set(-O*xt,U,O*rt),p.normalize(),l.push(p.x,p.y,p.z),c.push(X+P,x)}if(S>0){let Q=(S-1)*C;for(let X=0;X<s;X++){let tt=Q+X,rt=Q+X+1,xt=S*C+X,j=S*C+X+1;o.push(tt,rt,xt),o.push(rt,j,xt)}}}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Vo=class i extends mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rs=class i extends mn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],v=0,C=[],p=n/2,m=0;S(),o===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(d,2));function S(){let M=new W,O=new W,U=0,x=(e-t)/n;for(let P=0;P<=r;P++){let Q=[],X=P/r,tt=X*(e-t)+t;for(let rt=0;rt<=s;rt++){let xt=rt/s,j=xt*l+a,pt=Math.sin(j),Mt=Math.cos(j);O.x=tt*pt,O.y=-X*n+p,O.z=tt*Mt,f.push(O.x,O.y,O.z),M.set(pt,x,Mt).normalize(),u.push(M.x,M.y,M.z),d.push(xt,1-X),Q.push(v++)}C.push(Q)}for(let P=0;P<s;P++)for(let Q=0;Q<r;Q++){let X=C[Q][P],tt=C[Q+1][P],rt=C[Q+1][P+1],xt=C[Q][P+1];(t>0||Q!==0)&&(h.push(X,tt,xt),U+=3),(e>0||Q!==r-1)&&(h.push(tt,rt,xt),U+=3)}c.addGroup(m,U,0),m+=U}function I(M){let O=v,U=new zt,x=new W,P=0,Q=M===!0?t:e,X=M===!0?1:-1;for(let rt=1;rt<=s;rt++)f.push(0,p*X,0),u.push(0,X,0),d.push(.5,.5),v++;let tt=v;for(let rt=0;rt<=s;rt++){let j=rt/s*l+a,pt=Math.cos(j),Mt=Math.sin(j);x.x=Q*Mt,x.y=p*X,x.z=Q*pt,f.push(x.x,x.y,x.z),u.push(0,X,0),U.x=pt*.5+.5,U.y=Mt*.5*X+.5,d.push(U.x,U.y),v++}for(let rt=0;rt<s;rt++){let xt=O+rt,j=tt+rt;M===!0?h.push(j,j+1,xt):h.push(j+1,j,xt),P+=3}c.addGroup(m,P,M===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ml=class i extends mn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let I=new W,M=new W,O=new W;for(let U=0;U<e.length;U+=3)d(e[U+0],I),d(e[U+1],M),d(e[U+2],O),l(I,M,O,S)}function l(S,I,M,O){let U=O+1,x=[];for(let P=0;P<=U;P++){x[P]=[];let Q=S.clone().lerp(M,P/U),X=I.clone().lerp(M,P/U),tt=U-P;for(let rt=0;rt<=tt;rt++)rt===0&&P===U?x[P][rt]=Q:x[P][rt]=Q.clone().lerp(X,rt/tt)}for(let P=0;P<U;P++)for(let Q=0;Q<2*(U-P)-1;Q++){let X=Math.floor(Q/2);Q%2===0?(u(x[P][X+1]),u(x[P+1][X]),u(x[P][X])):(u(x[P][X+1]),u(x[P+1][X+1]),u(x[P+1][X]))}}function c(S){let I=new W;for(let M=0;M<r.length;M+=3)I.x=r[M+0],I.y=r[M+1],I.z=r[M+2],I.normalize().multiplyScalar(S),r[M+0]=I.x,r[M+1]=I.y,r[M+2]=I.z}function h(){let S=new W;for(let I=0;I<r.length;I+=3){S.x=r[I+0],S.y=r[I+1],S.z=r[I+2];let M=p(S)/2/Math.PI+.5,O=m(S)/Math.PI+.5;o.push(M,1-O)}v(),f()}function f(){for(let S=0;S<o.length;S+=6){let I=o[S+0],M=o[S+2],O=o[S+4],U=Math.max(I,M,O),x=Math.min(I,M,O);U>.9&&x<.1&&(I<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),O<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function d(S,I){let M=S*3;I.x=t[M+0],I.y=t[M+1],I.z=t[M+2]}function v(){let S=new W,I=new W,M=new W,O=new W,U=new zt,x=new zt,P=new zt;for(let Q=0,X=0;Q<r.length;Q+=9,X+=6){S.set(r[Q+0],r[Q+1],r[Q+2]),I.set(r[Q+3],r[Q+4],r[Q+5]),M.set(r[Q+6],r[Q+7],r[Q+8]),U.set(o[X+0],o[X+1]),x.set(o[X+2],o[X+3]),P.set(o[X+4],o[X+5]),O.copy(S).add(I).add(M).divideScalar(3);let tt=p(O);C(U,X+0,S,tt),C(x,X+2,I,tt),C(P,X+4,M,tt)}}function C(S,I,M,O){O<0&&S.x===1&&(o[I]=S.x-1),M.x===0&&M.z===0&&(o[I]=O/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new Fe;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(hn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(hn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends Bi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gl=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var id=new W,sd=new W,lh=new jh,ch=new jh,hh=new jh,_l=class extends Bi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(sd.subVectors(s[0],s[1]).add(s[0]),c=sd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(id.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),d),C=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);C<1e-4&&(C=1),v<1e-4&&(v=C),p<1e-4&&(p=C),lh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,C,p),ch.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,C,p),hh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,C,p)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ch.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),hh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function hm(i,t){let e=1-i;return e*e*t}function um(i,t){return 2*(1-i)*i*t}function dm(i,t){return i*i*t}function Co(i,t,e,n){return hm(i,t)+um(i,e)+dm(i,n)}function fm(i,t){let e=1-i;return e*e*e*t}function pm(i,t){let e=1-i;return 3*e*e*i*t}function mm(i,t){return 3*(1-i)*i*i*t}function gm(i,t){return i*i*i*t}function Po(i,t,e,n,s){return fm(i,t)+pm(i,e)+mm(i,n)+gm(i,s)}var Go=class extends Bi{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Po(t,s.x,r.x,o.x,a.x),Po(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends Bi{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Po(t,s.x,r.x,o.x,a.x),Po(t,s.y,r.y,o.y,a.y),Po(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Bi{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Bi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Bi{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Co(t,s.x,r.x,o.x),Co(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Bi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Co(t,s.x,r.x,o.x),Co(t,s.y,r.y,o.y),Co(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(rd(a,l.x,c.x,h.x,f.x),rd(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:_l,CubicBezierCurve:Go,CubicBezierCurve3:xl,EllipseCurve:Qr,LineCurve:Wo,LineCurve3:vl,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:yl,SplineCurve:qo}),Ml=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yo=class extends Ml{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wo(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xo(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Go(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vs=class extends Yo{constructor(t){super(t),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yo().fromJSON(s))}return this}};function _m(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Sm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],v=i[u+1];d<a&&(a=d),v<l&&(l=v),d>h&&(h=d),v>f&&(f=v)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Zo(r,o,e,a,l,c,0),o}function rf(i,t,e,n,s){let r;if(s===Dm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=od(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=od(o/n|0,i[o],i[o+1],r);return r&&to(r,r.next)&&(Ko(r),r=r.next),r}function cr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(to(e,e.next)||Zn(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Am(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vm(i,n,s,r):xm(i)){t.push(l.i,i.i,c.i),Ko(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ym(cr(i),t),Zo(i,t,e,n,s,r,2)):o===2&&Mm(i,t,e,n,s,r):Zo(cr(i),t,e,n,s,r,1);break}}}function xm(i){let t=i.prev,e=i,n=i.next;if(Zn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=u&&v.y>=f&&v.y<=d&&wo(s,a,r,l,o,c,v.x,v.y)&&Zn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function vm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Zn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),v=Math.min(h,f,u),C=Math.max(a,l,c),p=Math.max(h,f,u),m=_h(d,v,t,e,n),S=_h(C,p,t,e,n),I=i.prevZ,M=i.nextZ;for(;I&&I.z>=m&&M&&M.z<=S;){if(I.x>=d&&I.x<=C&&I.y>=v&&I.y<=p&&I!==s&&I!==o&&wo(a,h,l,f,c,u,I.x,I.y)&&Zn(I.prev,I,I.next)>=0||(I=I.prevZ,M.x>=d&&M.x<=C&&M.y>=v&&M.y<=p&&M!==s&&M!==o&&wo(a,h,l,f,c,u,M.x,M.y)&&Zn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;I&&I.z>=m;){if(I.x>=d&&I.x<=C&&I.y>=v&&I.y<=p&&I!==s&&I!==o&&wo(a,h,l,f,c,u,I.x,I.y)&&Zn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=C&&M.y>=v&&M.y<=p&&M!==s&&M!==o&&wo(a,h,l,f,c,u,M.x,M.y)&&Zn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ym(i,t){let e=i;do{let n=e.prev,s=e.next.next;!to(n,s)&&af(n,e,e.next,s)&&Jo(n,s)&&Jo(s,n)&&(t.push(n.i,e.i,s.i),Ko(e),Ko(e.next),e=i=s),e=e.next}while(e!==i);return cr(e)}function Mm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pm(o,a)){let l=lf(o,a);o=cr(o,o.next),l=cr(l,l.next),Zo(o,t,e,n,s,r,0),Zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=rf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cm(c))}s.sort(bm);for(let r=0;r<s.length;r++)e=Em(s[r],e);return e}function bm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Em(i,t){let e=wm(i,t);if(!e)return t;let n=lf(e,i);return cr(n,n.next),cr(e,e.next)}function wm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(to(i,e))return e;do{if(to(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&of(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Jo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Tm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Tm(i,t){return Zn(i.prev,i,t.prev)<0&&Zn(t.next,i,i.next)<0}function Am(i,t,e,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rm(s)}function Rm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function of(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function wo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&of(i,t,e,n,s,r,o,a)}function Pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Im(i,t)&&(Jo(i,t)&&Jo(t,i)&&Lm(i,t)&&(Zn(i.prev,i,t.prev)||Zn(i,t.prev,t))||to(i,t)&&Zn(i.prev,i,i.next)>0&&Zn(t.prev,t,t.next)>0)}function Zn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function to(i,t){return i.x===t.x&&i.y===t.y}function af(i,t,e,n){let s=ja(Zn(i,t,e)),r=ja(Zn(i,t,n)),o=ja(Zn(e,n,i)),a=ja(Zn(e,n,t));return!!(s!==r&&o!==a||s===0&&$a(i,e,t)||r===0&&$a(i,n,t)||o===0&&$a(e,i,n)||a===0&&$a(e,t,n))}function $a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ja(i){return i>0?1:i<0?-1:0}function Im(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&af(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jo(i,t){return Zn(i.prev,i,i.next)<0?Zn(i,t,i.next)>=0&&Zn(i,i.prev,t)>=0:Zn(i,t,i.prev)<0||Zn(i,i.next,t)<0}function Lm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lf(i,t){let e=xh(i.i,i.x,i.y),n=xh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function od(i,t,e,n){let s=xh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var vh=class{static triangulate(t,e,n=2){return _m(t,e,n)}},ds=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ad(t),ld(n,t);let o=t.length;e.forEach(ad);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ld(n,e[l]);let a=vh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ad(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ld(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $o=class i extends mn{constructor(t=new Vs([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,C=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Nm,I,M=!1,O,U,x,P;if(m){I=m.getSpacedPoints(h),M=!0,u=!1;let Ut=m.isCatmullRomCurve3?m.closed:!1;O=m.computeFrenetFrames(h,Ut),U=new W,x=new W,P=new W}u||(p=0,d=0,v=0,C=0);let Q=a.extractPoints(c),X=Q.shape,tt=Q.holes;if(!ds.isClockWise(X)){X=X.reverse();for(let Ut=0,jt=tt.length;Ut<jt;Ut++){let ie=tt[Ut];ds.isClockWise(ie)&&(tt[Ut]=ie.reverse())}}function xt(Ut){let ie=10000000000000001e-36,Ee=Ut[0];for(let te=1;te<=Ut.length;te++){let en=te%Ut.length,Be=Ut[en],pn=Be.x-Ee.x,un=Be.y-Ee.y,Mn=pn*pn+un*un,et=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ee.x),Math.abs(Ee.y)),Gn=ie*et*et;if(Mn<=Gn){Ut.splice(en,1),te--;continue}Ee=Be}}xt(X),tt.forEach(xt);let j=tt.length,pt=X;for(let Ut=0;Ut<j;Ut++){let jt=tt[Ut];X=X.concat(jt)}function Mt(Ut,jt,ie){return jt||$e("ExtrudeGeometry: vec does not exist"),Ut.clone().addScaledVector(jt,ie)}let mt=X.length;function Ot(Ut,jt,ie){let Ee,te,en,Be=Ut.x-jt.x,pn=Ut.y-jt.y,un=ie.x-Ut.x,Mn=ie.y-Ut.y,et=Be*Be+pn*pn,Gn=Be*Mn-pn*un;if(Math.abs(Gn)>Number.EPSILON){let lt=Math.sqrt(et),Bt=Math.sqrt(un*un+Mn*Mn),St=jt.x-pn/lt,Ln=jt.y+Be/lt,We=ie.x-Mn/Bt,Ht=ie.y+un/Bt,V=((We-St)*Mn-(Ht-Ln)*un)/(Be*Mn-pn*un);Ee=St+Be*V-Ut.x,te=Ln+pn*V-Ut.y;let b=Ee*Ee+te*te;if(b<=2)return new zt(Ee,te);en=Math.sqrt(b/2)}else{let lt=!1;Be>Number.EPSILON?un>Number.EPSILON&&(lt=!0):Be<-Number.EPSILON?un<-Number.EPSILON&&(lt=!0):Math.sign(pn)===Math.sign(Mn)&&(lt=!0),lt?(Ee=-pn,te=Be,en=Math.sqrt(et)):(Ee=Be,te=pn,en=Math.sqrt(et/2))}return new zt(Ee/en,te/en)}let gt=[];for(let Ut=0,jt=pt.length,ie=jt-1,Ee=Ut+1;Ut<jt;Ut++,ie++,Ee++)ie===jt&&(ie=0),Ee===jt&&(Ee=0),gt[Ut]=Ot(pt[Ut],pt[ie],pt[Ee]);let It=[],Nt,be=gt.concat();for(let Ut=0,jt=j;Ut<jt;Ut++){let ie=tt[Ut];Nt=[];for(let Ee=0,te=ie.length,en=te-1,Be=Ee+1;Ee<te;Ee++,en++,Be++)en===te&&(en=0),Be===te&&(Be=0),Nt[Ee]=Ot(ie[Ee],ie[en],ie[Be]);It.push(Nt),be=be.concat(Nt)}let He;if(p===0)He=ds.triangulateShape(pt,tt);else{let Ut=[],jt=[];for(let ie=0;ie<p;ie++){let Ee=ie/p,te=d*Math.cos(Ee*Math.PI/2),en=v*Math.sin(Ee*Math.PI/2)+C;for(let Be=0,pn=pt.length;Be<pn;Be++){let un=Mt(pt[Be],gt[Be],en);Te(un.x,un.y,-te),Ee===0&&Ut.push(un)}for(let Be=0,pn=j;Be<pn;Be++){let un=tt[Be];Nt=It[Be];let Mn=[];for(let et=0,Gn=un.length;et<Gn;et++){let lt=Mt(un[et],Nt[et],en);Te(lt.x,lt.y,-te),Ee===0&&Mn.push(lt)}Ee===0&&jt.push(Mn)}}He=ds.triangulateShape(Ut,jt)}let Et=He.length,ue=v+C;for(let Ut=0;Ut<mt;Ut++){let jt=u?Mt(X[Ut],be[Ut],ue):X[Ut];M?(x.copy(O.normals[0]).multiplyScalar(jt.x),U.copy(O.binormals[0]).multiplyScalar(jt.y),P.copy(I[0]).add(x).add(U),Te(P.x,P.y,P.z)):Te(jt.x,jt.y,0)}for(let Ut=1;Ut<=h;Ut++)for(let jt=0;jt<mt;jt++){let ie=u?Mt(X[jt],be[jt],ue):X[jt];M?(x.copy(O.normals[Ut]).multiplyScalar(ie.x),U.copy(O.binormals[Ut]).multiplyScalar(ie.y),P.copy(I[Ut]).add(x).add(U),Te(P.x,P.y,P.z)):Te(ie.x,ie.y,f/h*Ut)}for(let Ut=p-1;Ut>=0;Ut--){let jt=Ut/p,ie=d*Math.cos(jt*Math.PI/2),Ee=v*Math.sin(jt*Math.PI/2)+C;for(let te=0,en=pt.length;te<en;te++){let Be=Mt(pt[te],gt[te],Ee);Te(Be.x,Be.y,f+ie)}for(let te=0,en=tt.length;te<en;te++){let Be=tt[te];Nt=It[te];for(let pn=0,un=Be.length;pn<un;pn++){let Mn=Mt(Be[pn],Nt[pn],Ee);M?Te(Mn.x,Mn.y+I[h-1].y,I[h-1].x+ie):Te(Mn.x,Mn.y,f+ie)}}}Ce(),Oe();function Ce(){let Ut=s.length/3;if(u){let jt=0,ie=mt*jt;for(let Ee=0;Ee<Et;Ee++){let te=He[Ee];In(te[2]+ie,te[1]+ie,te[0]+ie)}jt=h+p*2,ie=mt*jt;for(let Ee=0;Ee<Et;Ee++){let te=He[Ee];In(te[0]+ie,te[1]+ie,te[2]+ie)}}else{for(let jt=0;jt<Et;jt++){let ie=He[jt];In(ie[2],ie[1],ie[0])}for(let jt=0;jt<Et;jt++){let ie=He[jt];In(ie[0]+mt*h,ie[1]+mt*h,ie[2]+mt*h)}}n.addGroup(Ut,s.length/3-Ut,0)}function Oe(){let Ut=s.length/3,jt=0;ce(pt,jt),jt+=pt.length;for(let ie=0,Ee=tt.length;ie<Ee;ie++){let te=tt[ie];ce(te,jt),jt+=te.length}n.addGroup(Ut,s.length/3-Ut,1)}function ce(Ut,jt){let ie=Ut.length;for(;--ie>=0;){let Ee=ie,te=ie-1;te<0&&(te=Ut.length-1);for(let en=0,Be=h+p*2;en<Be;en++){let pn=mt*en,un=mt*(en+1),Mn=jt+Ee+pn,et=jt+te+pn,Gn=jt+te+un,lt=jt+Ee+un;Xe(Mn,et,Gn,lt)}}}function Te(Ut,jt,ie){l.push(Ut),l.push(jt),l.push(ie)}function In(Ut,jt,ie){Qe(Ut),Qe(jt),Qe(ie);let Ee=s.length/3,te=S.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);ln(te[0]),ln(te[1]),ln(te[2])}function Xe(Ut,jt,ie,Ee){Qe(Ut),Qe(jt),Qe(Ee),Qe(jt),Qe(ie),Qe(Ee);let te=s.length/3,en=S.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);ln(en[0]),ln(en[1]),ln(en[3]),ln(en[1]),ln(en[2]),ln(en[3])}function Qe(Ut){s.push(l[Ut*3+0]),s.push(l[Ut*3+1]),s.push(l[Ut*3+2])}function ln(Ut){r.push(Ut.x),r.push(Ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Um(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gh[s.type]().fromJSON(s)),new i(n,t.options)}},Nm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new zt(r,o),new zt(a,l),new zt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],v=t[s*3+2],C=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new zt(o,1-l),new zt(c,1-f),new zt(u,1-v),new zt(C,1-m)]:[new zt(a,1-l),new zt(h,1-f),new zt(d,1-v),new zt(p,1-m)]}};function Um(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class i extends ml{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},hr=class i extends mn{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=hn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new W,u=new zt,d=new W,v=new W,C=new W,p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,C.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:C.normalize(),l.push(C.x,C.y,C.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.x+=C.x,d.y+=C.y,d.z+=C.z,d.normalize(),l.push(d.x,d.y,d.z),C.copy(v)}for(let S=0;S<=e;S++){let I=n+S*h*s,M=Math.sin(I),O=Math.cos(I);for(let U=0;U<=t.length-1;U++){f.x=t[U].x*M,f.y=t[U].y,f.z=t[U].x*O,o.push(f.x,f.y,f.z),u.x=S/e,u.y=U/(t.length-1),a.push(u.x,u.y);let x=l[3*U+0]*M,P=l[3*U+1],Q=l[3*U+0]*O;c.push(x,P,Q)}}for(let S=0;S<e;S++)for(let I=0;I<t.length-1;I++){let M=I+S*t.length,O=M,U=M+t.length,x=M+t.length+1,P=M+1;r.push(O,U,P),r.push(x,P,U)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Gs=class i extends mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],v=[],C=[],p=[];for(let m=0;m<h;m++){let S=m*u-o;for(let I=0;I<c;I++){let M=I*f-r;v.push(M,-S,0),C.push(0,0,1),p.push(I/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let I=S+c*m,M=S+c*(m+1),O=S+1+c*(m+1),U=S+1+c*m;d.push(I,M,U),d.push(M,O,U)}this.setIndex(d),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(C,3)),this.setAttribute("uv",new Ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var jo=class i extends mn{constructor(t=new Vs([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,v=u.holes;ds.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=v.length;p<m;p++){let S=v[p];ds.isClockWise(S)===!0&&(v[p]=S.reverse())}let C=ds.triangulateShape(d,v);for(let p=0,m=v.length;p<m;p++){let S=v[p];d=d.concat(S)}for(let p=0,m=d.length;p<m;p++){let S=d[p];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let p=0,m=C.length;p<m;p++){let S=C[p],I=S[0]+f,M=S[1]+f,O=S[2]+f;n.push(I,M,O),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Fm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Qo=class i extends mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,u=new W,d=[],v=[],C=[],p=[];for(let m=0;m<=n;m++){let S=[],I=m/n,M=o+I*a,O=t*Math.cos(M),U=Math.sqrt(t*t-O*O),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){let Q=P/e,X=s+Q*r;f.x=-U*Math.cos(X),f.y=O,f.z=U*Math.sin(X),v.push(f.x,f.y,f.z),u.copy(f).normalize(),C.push(u.x,u.y,u.z),p.push(Q+x,1-I),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){let I=h[m][S+1],M=h[m][S],O=h[m+1][S],U=h[m+1][S+1];(m!==0||o>0)&&d.push(I,M,U),(m!==n-1||l<Math.PI)&&d.push(M,O,U)}this.setIndex(d),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(C,3)),this.setAttribute("uv",new Ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ta=class i extends mn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new W,d=new W,v=new W;for(let C=0;C<=n;C++){let p=o+C/n*a;for(let m=0;m<=s;m++){let S=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(S),d.y=(t+e*Math.cos(p))*Math.sin(S),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),v.subVectors(d,u).normalize(),h.push(v.x,v.y,v.z),f.push(m/s),f.push(C/n)}}for(let C=1;C<=n;C++)for(let p=1;p<=s;p++){let m=(s+1)*C+p-1,S=(s+1)*(C-1)+p-1,I=(s+1)*(C-1)+p,M=(s+1)*C+p;l.push(m,S,M),l.push(S,I,M)}this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ea=class extends Rs{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new xe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Mi(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var cf={clone:_r,merge:Mi},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=Om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sl=class extends Ji{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ws=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ph:r=t,a=2*e-n;break;case mh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:o=t,l=2*n-e;break;case mh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),C=v*v,p=C*v,m=-u*p+2*u*C-u*v,S=(1+u)*p+(-1.5-2*u)*C+(-.5+u)*v+1,I=(-1-d)*p+(1.5+d)*C+.5*v,M=d*p-d*C;for(let O=0;O!==a;++O)r[O]=m*o[h+O]+S*o[c+O]+I*o[l+O]+M*o[f+O];return r}},wl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Tl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Al=class extends Xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-e)/(s-e),C=1-v;for(let p=0;p!==a;++p)r[p]=o[c+p]*C+o[l+p]*v;return r}let u=a*2,d=t-1;for(let v=0;v!==a;++v){let C=o[c+v],p=o[l+v],m=d*u+v*2,S=f[m],I=f[m+1],M=t*u+v*2,O=h[M],U=h[M+1],x=km(n,e,S,O,s);r[v]=hf(x,C,I,U,p)}return r}};function hf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function km(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=hf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Hm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qa(t.settings)&&(n.settings={inTangents:zr(t.settings.inTangents,Array),outTangents:zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break;case dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qa(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qa(this.settings)&&(ud(this.settings.inTangents,t),ud(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let v=0;v!==n;++v){let C=e[f+v];if(C!==e[u+v]||C!==e[d+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=hl;var qs=class extends zi{constructor(t,e,n){super(t,e,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Io;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="color";var Cl=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="number";var Pl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},na=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends zi{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Io;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="vector";var Ll=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new Ll,Dl=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=class extends yi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sa=class extends ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uh=new Fe,dd=new W,fd=new W,Nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Yr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tl=new W,el=new Kn,us=new W,ur=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,us.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(tl,el,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new W,pd=new zt,md=new zt,wi=class extends ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ra=class extends ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yh=class extends Nl{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hr=-90,kr=1,no=class extends yi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wi(Hr,kr,t,e);s.layers=this.layers,this.add(s);let r=new wi(Hr,kr,t,e);r.layers=this.layers,this.add(r);let o=new wi(Hr,kr,t,e);o.layers=this.layers,this.add(o);let a=new wi(Hr,kr,t,e);a.layers=this.layers,this.add(a);let l=new wi(Hr,kr,t,e);l.layers=this.layers,this.add(l);let c=new wi(Hr,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ul=class extends wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tu="\\[\\]\\.:\\/",Vm=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",Gm="[^"+tu.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",eu),Xm=/(WCOD+)?/.source.replace("WCOD",Gm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),Ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),Zm=new RegExp("^"+Wm+Xm+qm+Ym+"$"),Jm=["material","materials","bones","map"],Mh=class{constructor(t,e,n){let s=n||kn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},kn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(t){let e=Zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kn.Composite=Mh;kn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kn.prototype.GetterByBindingType=[kn.prototype._getValue_direct,kn.prototype._getValue_array,kn.prototype._getValue_arrayElement,kn.prototype._getValue_toArray];kn.prototype.SetterByBindingTypeAndVersioning=[[kn.prototype._setValue_direct,kn.prototype._setValue_direct_setNeedsUpdate,kn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_array,kn.prototype._setValue_array_setNeedsUpdate,kn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_arrayElement,kn.prototype._setValue_arrayElement_setNeedsUpdate,kn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_fromArray,kn.prototype._setValue_fromArray_setNeedsUpdate,kn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var gd=new Fe,io=class{constructor(t,e,n=0,s=1/0){this.ray=new or(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(t,e=!0,n=[]){return Sh(t,this,n,e),n.sort(_d),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sh(t[s],this,n,e);return n.sort(_d),n}};function _d(i,t){return i.distance-t.distance}function Sh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Sh(r[o],t,e,!0)}}var Zs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=hn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(hn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var oa=class extends is{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function nu(i,t,e,n){let s=Km(n);switch(e){case Vh:return i*t;case kl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case js:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case Gh:return i*t*3/s.components*s.byteLength;case ls:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(i,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case Kl:case jl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $l:case pa:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Km(i){switch(i){case Ci:case Bh:return{byteLength:1,components:1};case lo:case zh:case as:return{byteLength:2,components:1};case zl:case Hl:return{byteLength:2,components:4};case Hi:case Bl:case Ki:return{byteLength:4,components:1};case Hh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Df(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function i0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<f.length;d++){let v=f[u],C=f[d];C.start<=v.start+v.count+1?v.count=Math.max(v.count,C.start+C.count-v.start):(++u,f[u]=C)}f.length=u+1;for(let d=0,v=f.length;d<v;d++){let C=f[d];i.bufferSubData(c,C.start*h.BYTES_PER_ELEMENT,h,C.start,C.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,o0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,eg=`uniform sampler2D dfgLUT;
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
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
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform float backgroundBlurriness;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`#include <common>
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
}`,h_=`#if DEPTH_PACKING == 3200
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
}`,u_=`#define DISTANCE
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
}`,d_=`#define DISTANCE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,x_=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,M_=`#define MATCAP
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
}`,S_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,w_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,A_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,C_=`#define TOON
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
}`,P_=`#define TOON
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
}`,I_=`uniform float size;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,U_=`uniform float rotation;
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
}`,fn={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:o0,alphamap_pars_fragment:a0,alphatest_fragment:l0,alphatest_pars_fragment:c0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:d0,batching_vertex:f0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:_0,bumpmap_pars_fragment:x0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:S0,color_fragment:b0,color_pars_fragment:E0,color_pars_vertex:w0,color_vertex:T0,common:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:P0,emissivemap_fragment:I0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:N0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:O0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:J0,envmap_vertex:z0,fog_vertex:H0,fog_pars_vertex:k0,fog_fragment:V0,fog_pars_fragment:G0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:Z0,lights_toon_fragment:K0,lights_toon_pars_fragment:$0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,lightprobes_pars_fragment:rg,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:cg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:dg,map_particle_pars_fragment:fg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphinstance_vertex:gg,morphcolor_vertex:_g,morphnormal_vertex:xg,morphtarget_pars_vertex:vg,morphtarget_vertex:yg,normal_fragment_begin:Mg,normal_fragment_maps:Sg,normal_pars_fragment:bg,normal_pars_vertex:Eg,normal_vertex:wg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Pg,opaque_fragment:Ig,packing:Lg,premultiplied_alpha_fragment:Dg,project_vertex:Ng,dithering_fragment:Ug,dithering_pars_fragment:Fg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Hg,shadowmap_vertex:kg,shadowmask_pars_fragment:Vg,skinbase_vertex:Gg,skinning_pars_vertex:Wg,skinning_vertex:Xg,skinnormal_vertex:qg,specularmap_fragment:Yg,specularmap_pars_fragment:Zg,tonemapping_fragment:Jg,tonemapping_pars_fragment:Kg,transmission_fragment:$g,transmission_pars_fragment:jg,uv_pars_fragment:Qg,uv_pars_vertex:t_,uv_vertex:e_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:o_,cube_vert:a_,cube_frag:l_,depth_vert:c_,depth_frag:h_,distance_vert:u_,distance_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:__,meshbasic_frag:x_,meshlambert_vert:v_,meshlambert_frag:y_,meshmatcap_vert:M_,meshmatcap_frag:S_,meshnormal_vert:b_,meshnormal_frag:E_,meshphong_vert:w_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:P_,points_vert:I_,points_frag:L_,shadow_vert:D_,shadow_frag:N_,sprite_vert:U_,sprite_frag:F_},_e={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},gs={basic:{uniforms:Mi([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:fn.meshbasic_vert,fragmentShader:fn.meshbasic_frag},lambert:{uniforms:Mi([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:fn.meshlambert_vert,fragmentShader:fn.meshlambert_frag},phong:{uniforms:Mi([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fn.meshphong_vert,fragmentShader:fn.meshphong_frag},standard:{uniforms:Mi([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag},toon:{uniforms:Mi([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new xe(0)}}]),vertexShader:fn.meshtoon_vert,fragmentShader:fn.meshtoon_frag},matcap:{uniforms:Mi([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:fn.meshmatcap_vert,fragmentShader:fn.meshmatcap_frag},points:{uniforms:Mi([_e.points,_e.fog]),vertexShader:fn.points_vert,fragmentShader:fn.points_frag},dashed:{uniforms:Mi([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fn.linedashed_vert,fragmentShader:fn.linedashed_frag},depth:{uniforms:Mi([_e.common,_e.displacementmap]),vertexShader:fn.depth_vert,fragmentShader:fn.depth_frag},normal:{uniforms:Mi([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:fn.meshnormal_vert,fragmentShader:fn.meshnormal_frag},sprite:{uniforms:Mi([_e.sprite,_e.fog]),vertexShader:fn.sprite_vert,fragmentShader:fn.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fn.background_vert,fragmentShader:fn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:fn.backgroundCube_vert,fragmentShader:fn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fn.cube_vert,fragmentShader:fn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fn.equirect_vert,fragmentShader:fn.equirect_frag},distance:{uniforms:Mi([_e.common,_e.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fn.distance_vert,fragmentShader:fn.distance_frag},shadow:{uniforms:Mi([_e.lights,_e.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:fn.shadow_vert,fragmentShader:fn.shadow_frag}};gs.physical={uniforms:Mi([gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag};var Ec={r:0,b:0,g:0},O_=new Fe,Nf=new sn;Nf.set(-1,0,0,0,1,0,0,0,1);function B_(i,t,e,n,s,r){let o=new xe(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(S){let I=S.isScene===!0?S.background:null;if(I&&I.isTexture){let M=S.backgroundBlurriness>0;I=t.get(I,M)}return I}function v(S){let I=!1,M=d(S);M===null?p(o,a):M&&M.isColor&&(p(M,1),I=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?e.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(S,I){let M=d(I);M&&M.isCubeTexture?(c===void 0&&(c=new ti(new ks(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:_r(gs.backgroundCube.uniforms),vertexShader:gs.backgroundCube.vertexShader,fragmentShader:gs.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(O,U,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O_.makeRotationFromEuler(I.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nf),c.material.toneMapped=xn.getTransfer(M.colorSpace)!==Cn,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ti(new Gs(2,2),new Ji({name:"BackgroundMaterial",uniforms:_r(gs.background.uniforms),vertexShader:gs.background.vertexShader,fragmentShader:gs.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=xn.getTransfer(M.colorSpace)!==Cn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,I){S.getRGB(Ec,Qh(i)),e.buffers.color.setClear(Ec.r,Ec.g,Ec.b,I,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,I=1){o.set(S),a=I,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:v,addToRenderList:C,dispose:m}}function z_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(tt,rt,xt,j,pt){let Mt=!1,mt=f(tt,j,xt,rt);r!==mt&&(r=mt,c(r.object)),Mt=d(tt,j,xt,pt),Mt&&v(tt,j,xt,pt),pt!==null&&t.update(pt,i.ELEMENT_ARRAY_BUFFER),(Mt||o)&&(o=!1,M(tt,rt,xt,j),pt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(pt).buffer))}function l(){return i.createVertexArray()}function c(tt){return i.bindVertexArray(tt)}function h(tt){return i.deleteVertexArray(tt)}function f(tt,rt,xt,j){let pt=j.wireframe===!0,Mt=n[rt.id];Mt===void 0&&(Mt={},n[rt.id]=Mt);let mt=tt.isInstancedMesh===!0?tt.id:0,Ot=Mt[mt];Ot===void 0&&(Ot={},Mt[mt]=Ot);let gt=Ot[xt.id];gt===void 0&&(gt={},Ot[xt.id]=gt);let It=gt[pt];return It===void 0&&(It=u(l()),gt[pt]=It),It}function u(tt){let rt=[],xt=[],j=[];for(let pt=0;pt<e;pt++)rt[pt]=0,xt[pt]=0,j[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:rt,enabledAttributes:xt,attributeDivisors:j,object:tt,attributes:{},index:null}}function d(tt,rt,xt,j){let pt=r.attributes,Mt=rt.attributes,mt=0,Ot=xt.getAttributes();for(let gt in Ot)if(Ot[gt].location>=0){let Nt=pt[gt],be=Mt[gt];if(be===void 0&&(gt==="instanceMatrix"&&tt.instanceMatrix&&(be=tt.instanceMatrix),gt==="instanceColor"&&tt.instanceColor&&(be=tt.instanceColor)),Nt===void 0||Nt.attribute!==be||be&&Nt.data!==be.data)return!0;mt++}return r.attributesNum!==mt||r.index!==j}function v(tt,rt,xt,j){let pt={},Mt=rt.attributes,mt=0,Ot=xt.getAttributes();for(let gt in Ot)if(Ot[gt].location>=0){let Nt=Mt[gt];Nt===void 0&&(gt==="instanceMatrix"&&tt.instanceMatrix&&(Nt=tt.instanceMatrix),gt==="instanceColor"&&tt.instanceColor&&(Nt=tt.instanceColor));let be={};be.attribute=Nt,Nt&&Nt.data&&(be.data=Nt.data),pt[gt]=be,mt++}r.attributes=pt,r.attributesNum=mt,r.index=j}function C(){let tt=r.newAttributes;for(let rt=0,xt=tt.length;rt<xt;rt++)tt[rt]=0}function p(tt){m(tt,0)}function m(tt,rt){let xt=r.newAttributes,j=r.enabledAttributes,pt=r.attributeDivisors;xt[tt]=1,j[tt]===0&&(i.enableVertexAttribArray(tt),j[tt]=1),pt[tt]!==rt&&(i.vertexAttribDivisor(tt,rt),pt[tt]=rt)}function S(){let tt=r.newAttributes,rt=r.enabledAttributes;for(let xt=0,j=rt.length;xt<j;xt++)rt[xt]!==tt[xt]&&(i.disableVertexAttribArray(xt),rt[xt]=0)}function I(tt,rt,xt,j,pt,Mt,mt){mt===!0?i.vertexAttribIPointer(tt,rt,xt,pt,Mt):i.vertexAttribPointer(tt,rt,xt,j,pt,Mt)}function M(tt,rt,xt,j){C();let pt=j.attributes,Mt=xt.getAttributes(),mt=rt.defaultAttributeValues;for(let Ot in Mt){let gt=Mt[Ot];if(gt.location>=0){let It=pt[Ot];if(It===void 0&&(Ot==="instanceMatrix"&&tt.instanceMatrix&&(It=tt.instanceMatrix),Ot==="instanceColor"&&tt.instanceColor&&(It=tt.instanceColor)),It!==void 0){let Nt=It.normalized,be=It.itemSize,He=t.get(It);if(He===void 0)continue;let Et=He.buffer,ue=He.type,Ce=He.bytesPerElement,Oe=ue===i.INT||ue===i.UNSIGNED_INT||It.gpuType===Bl;if(It.isInterleavedBufferAttribute){let ce=It.data,Te=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,In=It.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Xe=0;Xe<gt.locationSize;Xe++)m(gt.location+Xe,ce.meshPerAttribute);tt.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Xe=0;Xe<gt.locationSize;Xe++)p(gt.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let Xe=0;Xe<gt.locationSize;Xe++)I(gt.location+Xe,be/gt.locationSize,ue,Nt,Te*Ce,(In+be/gt.locationSize*Xe)*Ce,Oe)}else{if(It.isInstancedBufferAttribute){for(let ce=0;ce<gt.locationSize;ce++)m(gt.location+ce,It.meshPerAttribute);tt.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let ce=0;ce<gt.locationSize;ce++)p(gt.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let ce=0;ce<gt.locationSize;ce++)I(gt.location+ce,be/gt.locationSize,ue,Nt,be*Ce,be/gt.locationSize*ce*Ce,Oe)}}else if(mt!==void 0){let Nt=mt[Ot];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(gt.location,Nt);break;case 3:i.vertexAttrib3fv(gt.location,Nt);break;case 4:i.vertexAttrib4fv(gt.location,Nt);break;default:i.vertexAttrib1fv(gt.location,Nt)}}}}S()}function O(){Q();for(let tt in n){let rt=n[tt];for(let xt in rt){let j=rt[xt];for(let pt in j){let Mt=j[pt];for(let mt in Mt)h(Mt[mt].object),delete Mt[mt];delete j[pt]}}delete n[tt]}}function U(tt){if(n[tt.id]===void 0)return;let rt=n[tt.id];for(let xt in rt){let j=rt[xt];for(let pt in j){let Mt=j[pt];for(let mt in Mt)h(Mt[mt].object),delete Mt[mt];delete j[pt]}}delete n[tt.id]}function x(tt){for(let rt in n){let xt=n[rt];for(let j in xt){let pt=xt[j];if(pt[tt.id]===void 0)continue;let Mt=pt[tt.id];for(let mt in Mt)h(Mt[mt].object),delete Mt[mt];delete pt[tt.id]}}}function P(tt){for(let rt in n){let xt=n[rt],j=tt.isInstancedMesh===!0?tt.id:0,pt=xt[j];if(pt!==void 0){for(let Mt in pt){let mt=pt[Mt];for(let Ot in mt)h(mt[Ot].object),delete mt[Ot];delete pt[Mt]}delete xt[j],Object.keys(xt).length===0&&delete n[rt]}}}function Q(){X(),o=!0,r!==s&&(r=s,c(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:Q,resetDefaultState:X,dispose:O,releaseStatesOfGeometry:U,releaseStatesOfObject:P,releaseStatesOfProgram:x,initAttributes:C,enableAttribute:p,disableUnusedAttributes:S}}function H_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ls&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let P=x===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ci&&x!==Ki&&!P&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),U=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:C,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:M,maxSamples:O,samples:U}}function V_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new sn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let v=f.clippingPlanes,C=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,I=S*4,M=m.clippingState||null;l.value=M,M=h(v,u,I,d);for(let O=0;O!==I;++O)M[O]=e[O];m.clippingState=M,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,v){let C=f!==null?f.length:0,p=null;if(C!==0){if(p=l.value,v!==!0||p===null){let m=d+C*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let I=0,M=d;I!==C;++I,M+=4)o.copy(f[I]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,p}}var xa=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ri,blending:dr});r.uniforms.tEquirect.value=e;let o=new ti(s,r),a=e.minFilter;return e.minFilter===os&&(e.minFilter=li),new no(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},df=256,G_=3,W_=20,Uf=256,Ff=16,X_=3,q_=new W,Y_=new xe,ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new no(1,10,null),this._boxMesh=new ti(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=q_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,C=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,C===null&&(t.background=l.getClearColor(Y_));let p=new no(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,t.background=C,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(df,Kh(t))}_fromTexture(t,e){t.mapping===pr||t.mapping===oo?this._setSize(t.image.length===0?df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ff(t,!1,!1),n=Math.log2(t)-G_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===pr||t.mapping===oo?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z_(),this._integrationMaterial=J_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ff);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-X_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Uf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ff(i,t,e){return new xa(i,{minFilter:os,generateMipmaps:t,type:as,colorSpace:Lo,depthBuffer:e})}function va(i,t,e){return new Ji({name:i,uniforms:t,vertexShader:fn.cube_vert,fragmentShader:e,side:Ri,blending:dr,depthTest:!1,depthWrite:!1})}function Z_(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uf}u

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
	`)}function J_(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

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
	`)}function K_(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W_}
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
	`)}function pf(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ao||d===Fl)if(t.has(u)){let v=t.get(u).texture;return a(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let C=new xa(v.height);return C.fromEquirectangularTexture(i,u),t.set(u,C),u.addEventListener("dispose",c),a(C.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===ao||d===Fl,C=d===pr||d===oo;if(v||C){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ho(i)),p=v?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return v&&S&&S.height>0||C&&S&&l(S)?(n===null&&(n=new ho(i)),p=v?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===ao?u.mapping=pr:d===Fl&&(u.mapping=oo),u}function l(u){let d=0,v=6;for(let C=0;C<v;C++)u[C]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function j_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&To("WebGLRenderer: "+n+" extension not supported."),s}}}function Q_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let C=r.get(v);C&&(t.remove(C),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,C){return s[C.id]!==void 0||(C.addEventListener("dispose",a),s[C.id]=new WeakRef(C),o.register(C,C.id,C),e.memory.geometries++),C}function h(v){let C=v.attributes;for(let p in C)t.update(C[p],i.ARRAY_BUFFER)}function f(v){let C=v.index,p=v.attributes.position,m=0;if(p===void 0)return;let S=C!==null?C.array.length:p.array.length/3-1,I=p.count>=65535?Oo:Fo,M=new I(Math.ceil(S/3)*6,1),O=M.array;if(C!==null){let x=C.array;m=C.version;for(let P=0,Q=0;P<S;P+=3){let X=x[P+0],tt=x[P+1],rt=x[P+2];O[Q++]=X,O[Q++]=tt,O[Q++]=tt,O[Q++]=rt,O[Q++]=rt,O[Q++]=X}}else{m=p.version;for(let x=0,P=0;x<S;x+=3){let Q=x+0,X=x+1,tt=x+2;O[P++]=Q,O[P++]=X,O[P++]=X,O[P++]=tt,O[P++]=tt,O[P++]=Q}}M.version=m;let U=r.get(v);U&&t.remove(U),r.set(v,M)}function u(v){let C=r.get(v);if(C){let p=v.index;p!==null&&C.version<p.version&&f(v)}else f(v);return r.get(v)}function d(){for(let v in s){let C=s[v].deref();C!==void 0&&l(C)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function tx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let C=0;for(let p=0;p<d;p++)C+=u[p];e.update(C,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,t,e){let n=new WeakMap,s=new Bn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let Q=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",Q)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,C=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],I=0;d===!0&&(I=1),v===!0&&(I=2),C===!0&&(I=3);let M=a.attributes.position.count*I,O=1;M>t.maxTextureSize&&(O=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let U=new Float32Array(M*O*4*f),x=new Uo(U,M,O,f);x.type=Ki,x.needsUpdate=!0;let P=I*4;for(let X=0;X<f;X++){let tt=p[X],rt=m[X],xt=S[X],j=M*O*4*X;for(let pt=0;pt<tt.count;pt++){let Mt=pt*P;d===!0&&(s.fromBufferAttribute(tt,pt),U[j+Mt+0]=s.x,U[j+Mt+1]=s.y,U[j+Mt+2]=s.z,U[j+Mt+3]=0),v===!0&&(s.fromBufferAttribute(rt,pt),U[j+Mt+4]=s.x,U[j+Mt+5]=s.y,U[j+Mt+6]=s.z,U[j+Mt+7]=0),C===!0&&(s.fromBufferAttribute(xt,pt),U[j+Mt+8]=s.x,U[j+Mt+9]=s.y,U[j+Mt+10]=s.z,U[j+Mt+11]=xt.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new zt(M,O)},n.set(a,u),a.addEventListener("dispose",Q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let C=0;C<c.length;C++)d+=c[C];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ix(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var sx={[Ih]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[la]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function rx(i,t,e,n,s,r){let o=new Ti(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new mn;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let f=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ti(h,f),d=new ra(-1,1,1,-1,0,1),v=null,C=null,p=!1,m,S=null,I=[],M=!1;this.setSize=function(O,U){o.setSize(O,U),a!==null&&a.setSize(O,U),l!==null&&l.setSize(O,U);for(let x=0;x<I.length;x++){let P=I[x];P.setSize&&P.setSize(O,U)}},this.setEffects=function(O){I=O,M=I.length>0&&I[0].isRenderPass===!0;let U=o.width,x=o.height;I.length>0&&a===null&&(a=new Ti(U,x,{type:as,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(U,x,{type:as,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&I.some(Q=>Q.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new ss(U,x),r===!0&&(c.format=Ps,c.type=mr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let Q=0;Q<I.length;Q++){let X=I[Q];X.setSize&&X.setSize(U,x),P&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(O,U){if(p||O.toneMapping===ps&&I.length===0)return!1;if(S=U,U!==null){let x=U.width,P=U.height;(o.width!==x||o.height!==P)&&this.setSize(x,P)}return M===!1&&O.setRenderTarget(o),m=O.toneMapping,O.toneMapping=ps,!0},this.hasRenderPass=function(){return M},this.end=function(O,U){O.toneMapping=m,p=!0;let x=o,P=a;for(let Q=0;Q<I.length;Q++){let X=I[Q];X.enabled!==!1&&(X.render(O,P,x,U),X.needsSwap!==!1&&(x=P,P=P===a?l:a))}if(v!==O.outputColorSpace||C!==O.toneMapping){v=O.outputColorSpace,C=O.toneMapping,f.defines={},xn.getTransfer(v)===Cn&&(f.defines.SRGB_TRANSFER="");let Q=sx[C];Q&&(f.defines[Q]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,O.setRenderTarget(S),O.render(u,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Of=new ci,Bf=new ss(1,1),zf=new Ho(1),Hf=new Uo,kf=new fl,Vf=new zo,gf=[],_f=[],xf=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ei(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ni(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ac(i,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;i.uniform2fv(this.addr,t),ni(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ei(e,t))return;i.uniform3fv(this.addr,t),ni(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;i.uniform4fv(this.addr,t),ni(e,t)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ei(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ni(e,t)}else{if(ei(e,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),ni(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ei(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ni(e,t)}else{if(ei(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),ni(e,n)}}function dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ei(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ni(e,t)}else{if(ei(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),ni(e,n)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;i.uniform2iv(this.addr,t),ni(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;i.uniform3iv(this.addr,t),ni(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;i.uniform4iv(this.addr,t),ni(e,t)}}function _x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;i.uniform2uiv(this.addr,t),ni(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;i.uniform3uiv(this.addr,t),ni(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;i.uniform4uiv(this.addr,t),ni(e,t)}}function Rc(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Bf):r=Of,e.setTexture2D(t||r,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kf,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(zf):r=Vf,e.setTextureCube(t||r,s)}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hf,s)}function wx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return xx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Tx(i,t){i.uniform1fv(this.addr,t)}function Ax(i,t){let e=uo(t,this.size,2);i.uniform2fv(this.addr,e)}function Rx(i,t){let e=uo(t,this.size,3);i.uniform3fv(this.addr,e)}function Cx(i,t){let e=uo(t,this.size,4);i.uniform4fv(this.addr,e)}function Px(i,t){let e=uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ix(i,t){let e=uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lx(i,t){let e=uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dx(i,t){i.uniform1iv(this.addr,t)}function Nx(i,t){i.uniform2iv(this.addr,t)}function Ux(i,t){i.uniform3iv(this.addr,t)}function Fx(i,t){i.uniform4iv(this.addr,t)}function Ox(i,t){i.uniform1uiv(this.addr,t)}function Bx(i,t){i.uniform2uiv(this.addr,t)}function zx(i,t){i.uniform3uiv(this.addr,t)}function Hx(i,t){i.uniform4uiv(this.addr,t)}function kx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ei(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rc(Bf):o=Of;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Vx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ei(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kf,r[o])}function Gx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ei(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rc(zf):o=Vf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Wx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ei(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hf,r[o])}function Xx(i){switch(i){case 5126:return Tx;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}var ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}},ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function qx(i,t,e){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),o=iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mf(e,c===void 0?new ru(a,i,t):new ou(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new au(a),Mf(e,f)),e=f}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);qx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yx=37297,Zx=0;function Jx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bf=new sn;function Kx(i){xn._getMatrix(bf,xn.workingColorSpace,i);let t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(i)){case Do:return[t,"LinearTransferOETF"];case Cn:return[t,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jx(i.getShaderSource(t),a)}else return r}function $x(i,t){let e=Kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[Ih]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Nh]:"ACESFilmic",[Fh]:"AgX",[la]:"Neutral",[Uh]:"Custom"};function Qx(i,t){let e=jx[t];return e===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new W;function t1(){xn.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function n1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _a(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(i){return i.replace(s1,r1)}function r1(i,t){let e=fn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lu(e)}var o1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(o1,a1)}function a1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var l1={[aa]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function c1(i){return l1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h1={[oo]:"ENVMAP_MODE_REFRACTION"};function u1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d1={[Ph]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function f1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d1[i.combine]||"ENVMAP_BLENDING_NONE"}function p1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=c1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u1(e),f=f1(e),u=e1(e),d=n1(r),v=s.createProgram(),C,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),C.length>0&&(C+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),p.length>0&&(p+=`
`)):(C=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),p=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?fn.tonemapping_pars_fragment:"",e.toneMapping!==ps?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fn.colorspace_pars_fragment,$x("linearToOutputTexel",e.outputColorSpace),t1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),o=lu(o),o=wf(o,e),o=Tf(o,e),a=lu(a),a=wf(a,e),a=Tf(a,e),o=Af(o),a=Af(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,C=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,p=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+C+o,I=m+p+a,M=Sf(s,s.VERTEX_SHADER,S),O=Sf(s,s.FRAGMENT_SHADER,I);s.attachShader(v,M),s.attachShader(v,O),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function U(X){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(v)||"",rt=s.getShaderInfoLog(M)||"",xt=s.getShaderInfoLog(O)||"",j=tt.trim(),pt=rt.trim(),Mt=xt.trim(),mt=!0,Ot=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(mt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,O);else{let gt=Ef(s,M,"vertex"),It=Ef(s,O,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+j+`
`+gt+`
`+It)}else j!==""?Ke("WebGLProgram: Program Info Log:",j):(pt===""||Mt==="")&&(Ot=!1);Ot&&(X.diagnostics={runnable:mt,programLog:j,vertexShader:{log:pt,prefix:C},fragmentShader:{log:Mt,prefix:p}})}s.deleteShader(M),s.deleteShader(O),x=new co(s,v),P=i1(s,v)}let x;this.getUniforms=function(){return x===void 0&&U(this),x};let P;this.getAttributes=function(){return P===void 0&&U(this),P};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(v,Yx)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=O,this}var m1=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hu(t),e.set(t,n)),n}},hu=class{constructor(t){this.id=m1++,this.code=t,this.usedTimes=0}};function g1(i){return i===js||i===pa||i===ma}function _1(i,t,e,n,s,r){let o=new Kr,a=new cu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,P,Q,X,tt,rt){let xt=X.fog,j=tt.geometry,pt=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?X.environment:null,Mt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,mt=t.get(x.envMap||pt,Mt),Ot=u[x.type],gt=n.precision;x.precision!==null&&(gt=n.getMaxPrecision(x.precision),gt!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",gt,"instead."));let It=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Nt=It!==void 0?It.length:0,be=0;j.morphAttributes.position!==void 0&&(be=1),j.morphAttributes.normal!==void 0&&(be=2),j.morphAttributes.color!==void 0&&(be=3);let He,Et,ue,Ce;if(Ot){let E=gs[Ot];He=E.vertexShader,Et=E.fragmentShader}else{He=x.vertexShader,Et=x.fragmentShader;let E=a.getVertexShaderStage(x),ze=a.getFragmentShaderStage(x);a.update(x,E,ze),ue=E.id,Ce=ze.id}let Oe=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Te=tt.isInstancedMesh===!0,In=tt.isBatchedMesh===!0,Xe=!!x.map,Qe=!!x.matcap,ln=!!mt,Ut=ln&&mt.isPMREMTexture===!0,jt=!!x.aoMap,ie=!!x.lightMap,Ee=!!x.bumpMap&&x.wireframe===!1,te=!!x.normalMap,en=!!x.displacementMap,Be=!!x.emissiveMap,pn=!!x.metalnessMap,un=!!x.roughnessMap,Mn=x.anisotropy>0,et=x.clearcoat>0,Gn=x.diffuseRoughness>0,lt=x.dispersion>0,Bt=x.retroreflectivity>0,St=x.iridescence>0,Ln=x.sheen>0,We=x.transmission>0,Ht=Mn&&!!x.anisotropyMap,V=et&&!!x.clearcoatMap,b=et&&!!x.clearcoatNormalMap,ct=et&&!!x.clearcoatRoughnessMap,Gt=Gn&&!!x.diffuseRoughnessMap,Lt=St&&!!x.iridescenceMap,Jt=St&&!!x.iridescenceThicknessMap,oe=Ln&&!!x.sheenColorMap,At=Ln&&!!x.sheenRoughnessMap,Ct=!!x.specularMap,Kt=!!x.specularColorMap,$=!!x.specularIntensityMap,Rt=We&&!!x.transmissionMap,bt=We&&!!x.thicknessMap,ee=!!x.gradientMap,qt=!!x.alphaMap,se=x.alphaTest>0,Ue=!!x.alphaHash,rn=!!x.extensions,Vt=ps;x.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let de=Ut?mt.isCompressedCubeTexture?mt.image[0].mipmaps:mt.mipmaps:null,Me={shaderID:Ot,shaderType:x.type,shaderName:x.name,vertexShader:He,fragmentShader:Et,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:gt,batching:In,batchingColor:In&&tt._colorsTexture!==null,instancing:Te,instancingColor:Te&&tt.instanceColor!==null,instancingMorph:Te&&tt.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:Qe,envMap:ln,envMapMode:ln&&mt.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?de.length-1:null,envMapSize:Ut?de[0].width:null,aoMap:jt,lightMap:ie,bumpMap:Ee,normalMap:te,displacementMap:en,emissiveMap:Be,normalMapObjectSpace:te&&x.normalMapType===Gd,normalMapTangentSpace:te&&x.normalMapType===Sc,packedNormalMap:te&&x.normalMapType===Sc&&g1(x.normalMap.format),metalnessMap:pn,roughnessMap:un,anisotropy:Mn,anisotropyMap:Ht,clearcoat:et,clearcoatMap:V,clearcoatNormalMap:b,clearcoatRoughnessMap:ct,diffuseRoughness:Gn,diffuseRoughnessMap:Gt,dispersion:lt,retroreflection:Bt,iridescence:St,iridescenceMap:Lt,iridescenceThicknessMap:Jt,sheen:Ln,sheenColorMap:oe,sheenRoughnessMap:At,specularMap:Ct,specularColorMap:Kt,specularIntensityMap:$,transmission:We,transmissionMap:Rt,thicknessMap:bt,gradientMap:ee,opaque:x.transparent===!1&&x.blending===ro&&x.alphaToCoverage===!1,alphaMap:qt,alphaTest:se,alphaHash:Ue,combine:x.combine,mapUv:Xe&&d(x.map.channel),aoMapUv:jt&&d(x.aoMap.channel),lightMapUv:ie&&d(x.lightMap.channel),bumpMapUv:Ee&&d(x.bumpMap.channel),normalMapUv:te&&d(x.normalMap.channel),displacementMapUv:en&&d(x.displacementMap.channel),emissiveMapUv:Be&&d(x.emissiveMap.channel),metalnessMapUv:pn&&d(x.metalnessMap.channel),roughnessMapUv:un&&d(x.roughnessMap.channel),anisotropyMapUv:Ht&&d(x.anisotropyMap.channel),clearcoatMapUv:V&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Gt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Lt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:At&&d(x.sheenRoughnessMap.channel),specularMapUv:Ct&&d(x.specularMap.channel),specularColorMapUv:Kt&&d(x.specularColorMap.channel),specularIntensityMapUv:$&&d(x.specularIntensityMap.channel),transmissionMapUv:Rt&&d(x.transmissionMap.channel),thicknessMapUv:bt&&d(x.thicknessMap.channel),alphaMapUv:qt&&d(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(te||Mn),vertexNormals:!!j.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!j.attributes.uv&&(Xe||qt),fog:!!xt,useFog:x.fog===!0,fogExp2:!!xt&&xt.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||j.attributes.normal===void 0&&te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:tt.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:be,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:rt.filter(E=>E.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&xn.getTransfer(x.map.colorSpace)===Cn,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&xn.getTransfer(x.emissiveMap.colorSpace)===Cn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pi,flipSided:x.side===Ri,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:rn&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rn&&x.extensions.multiDraw===!0||In)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function C(x){let P=[];if(x.shaderID?P.push(x.shaderID):(P.push(x.customVertexShaderID),P.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Q in x.defines)P.push(Q),P.push(x.defines[Q]);return x.isRawShaderMaterial===!1&&(p(P,x),m(P,x),P.push(i.outputColorSpace)),P.push(x.customProgramCacheKey),P.join()}function p(x,P){x.push(P.precision),x.push(P.outputColorSpace),x.push(P.envMapMode),x.push(P.envMapPMREM),x.push(P.envMapMaxLod),x.push(P.envMapSize),x.push(P.mapUv),x.push(P.alphaMapUv),x.push(P.lightMapUv),x.push(P.aoMapUv),x.push(P.bumpMapUv),x.push(P.normalMapUv),x.push(P.displacementMapUv),x.push(P.emissiveMapUv),x.push(P.metalnessMapUv),x.push(P.roughnessMapUv),x.push(P.anisotropyMapUv),x.push(P.clearcoatMapUv),x.push(P.clearcoatNormalMapUv),x.push(P.clearcoatRoughnessMapUv),x.push(P.diffuseRoughnessMapUv),x.push(P.iridescenceMapUv),x.push(P.iridescenceThicknessMapUv),x.push(P.sheenColorMapUv),x.push(P.sheenRoughnessMapUv),x.push(P.specularMapUv),x.push(P.specularColorMapUv),x.push(P.specularIntensityMapUv),x.push(P.transmissionMapUv),x.push(P.thicknessMapUv),x.push(P.combine),x.push(P.fogExp2),x.push(P.sizeAttenuation),x.push(P.morphTargetsCount),x.push(P.numSunLights),x.push(P.numDirLights),x.push(P.numPointLights),x.push(P.numSpotLights),x.push(P.numSpotLightMaps),x.push(P.numHemiLights),x.push(P.numRectAreaLights),x.push(P.numSunLightShadows),x.push(P.numDirLightShadows),x.push(P.numPointLightShadows),x.push(P.numSpotLightShadows),x.push(P.numSpotLightShadowsWithMaps),x.push(P.numLightProbes),x.push(P.numLightProbeGrids),x.push(P.shadowMapType),x.push(P.toneMapping),x.push(P.numClippingPlanes),x.push(P.numClipIntersection),x.push(P.depthPacking)}function m(x,P){o.disableAll(),P.instancing&&o.enable(0),P.instancingColor&&o.enable(1),P.instancingMorph&&o.enable(2),P.matcap&&o.enable(3),P.envMap&&o.enable(4),P.normalMapObjectSpace&&o.enable(5),P.normalMapTangentSpace&&o.enable(6),P.clearcoat&&o.enable(7),P.iridescence&&o.enable(8),P.alphaTest&&o.enable(9),P.vertexColors&&o.enable(10),P.vertexAlphas&&o.enable(11),P.vertexUv1s&&o.enable(12),P.vertexUv2s&&o.enable(13),P.vertexUv3s&&o.enable(14),P.vertexTangents&&o.enable(15),P.anisotropy&&o.enable(16),P.alphaHash&&o.enable(17),P.batching&&o.enable(18),P.dispersion&&o.enable(19),P.retroreflection&&o.enable(24),P.diffuseRoughness&&o.enable(25),P.batchingColor&&o.enable(20),P.gradientMap&&o.enable(21),P.packedNormalMap&&o.enable(22),P.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.reversedDepthBuffer&&o.enable(4),P.skinning&&o.enable(5),P.morphTargets&&o.enable(6),P.morphNormals&&o.enable(7),P.morphColors&&o.enable(8),P.premultipliedAlpha&&o.enable(9),P.shadowMapEnabled&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),P.decodeVideoTextureEmissive&&o.enable(20),P.alphaToCoverage&&o.enable(21),P.numLightProbeGrids>0&&o.enable(22),P.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let P=u[x.type],Q;if(P){let X=gs[P];Q=cf.clone(X.uniforms)}else Q=x.uniforms;return Q}function I(x,P){let Q=h.get(P);return Q!==void 0?++Q.usedTimes:(Q=new p1(i,P,x,s),c.push(Q),h.set(P,Q)),Q}function M(x){if(--x.usedTimes===0){let P=c.indexOf(x);c[P]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function O(x){a.remove(x)}function U(){a.dispose()}return{getParameters:v,getProgramCacheKey:C,getUniforms:S,acquireProgram:I,releaseProgram:M,releaseShaderCache:O,programs:c,dispose:U}}function x1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,v,C,p,m){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:d,material:v,materialVariant:o(u),groupOrder:C,renderOrder:u.renderOrder,z:p,group:m},i[t]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=v,S.materialVariant=o(u),S.groupOrder=C,S.renderOrder=u.renderOrder,S.z=p,S.group=m),t++,S}function l(u,d,v,C,p,m,S){S.reversedDepth===!0&&(p=-p);let I=a(u,d,v,C,p,m);v.transmission>0?n.push(I):v.transparent===!0?s.push(I):e.push(I)}function c(u,d,v,C,p,m){let S=a(u,d,v,C,p,m);v.transmission>0?n.unshift(S):v.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,d){e.length>1&&e.sort(u||v1),n.length>1&&n.sort(d||Cf),s.length>1&&s.sort(d||Cf)}function f(){for(let u=t,d=i.length;u<d;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function y1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pf,i.set(n,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function M1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new xe};break;case"SpotLight":e={position:new W,direction:new W,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function S1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b1=0;function E1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w1(i){let t=new M1,e=S1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new Fe,o=new Fe;function a(c){let h=0,f=0,u=0;for(let rt=0;rt<9;rt++)n.probe[rt].set(0,0,0);let d=0,v=0,C=0,p=0,m=0,S=0,I=0,M=0,O=0,U=0,x=0,P=0,Q=0,X=0;c.sort(E1);for(let rt=0,xt=c.length;rt<xt;rt++){let j=c[rt],pt=j.color,Mt=j.intensity,mt=j.distance,Ot=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===js?Ot=j.shadow.map.texture:Ot=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)h+=pt.r*Mt,f+=pt.g*Mt,u+=pt.b*Mt;else if(j.isLightProbe){for(let gt=0;gt<9;gt++)n.probe[gt].addScaledVector(j.sh.coefficients[gt],Mt);X++}else if(j.isSunLight){let gt=t.get(j);if(gt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let It=j.shadow,Nt=e.get(j);Nt.shadowIntensity=It.intensity,Nt.shadowBias=It.bias,Nt.shadowNormalBias=It.normalBias,Nt.shadowRadius=It.radius,Nt.shadowMapSize.copy(It.mapSize).multiply(It.getFrameExtents()),n.sunShadow[v]=Nt,n.sunShadowMap[v]=Ot;let be=It.getViewportCount();for(let He=0;He<be;He++)n.sunShadowMatrix[C+He]=It.getMatrix(He),n.sunShadowCascade[C+He]=It._cascadeData[He];C+=be,v++}n.sun[d]=gt,d++}else if(j.isDirectionalLight){let gt=t.get(j);if(gt.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let It=j.shadow,Nt=e.get(j);Nt.shadowIntensity=It.intensity,Nt.shadowBias=It.bias,Nt.shadowNormalBias=It.normalBias,Nt.shadowRadius=It.radius,Nt.shadowMapSize=It.mapSize,n.directionalShadow[p]=Nt,n.directionalShadowMap[p]=Ot,n.directionalShadowMatrix[p]=j.shadow.matrix,O++}n.directional[p]=gt,p++}else if(j.isSpotLight){let gt=t.get(j);gt.position.setFromMatrixPosition(j.matrixWorld),gt.color.copy(pt).multiplyScalar(Mt),gt.distance=mt,gt.coneCos=Math.cos(j.angle),gt.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),gt.decay=j.decay,n.spot[S]=gt;let It=j.shadow;if(j.map&&(n.spotLightMap[P]=j.map,P++,It.updateMatrices(j),j.castShadow&&Q++),n.spotLightMatrix[S]=It.matrix,j.castShadow){let Nt=e.get(j);Nt.shadowIntensity=It.intensity,Nt.shadowBias=It.bias,Nt.shadowNormalBias=It.normalBias,Nt.shadowRadius=It.radius,Nt.shadowMapSize=It.mapSize,n.spotShadow[S]=Nt,n.spotShadowMap[S]=Ot,x++}S++}else if(j.isRectAreaLight){let gt=t.get(j);gt.color.copy(pt).multiplyScalar(Mt),gt.halfWidth.set(j.width*.5,0,0),gt.halfHeight.set(0,j.height*.5,0),n.rectArea[I]=gt,I++}else if(j.isPointLight){let gt=t.get(j);if(gt.color.copy(j.color).multiplyScalar(j.intensity),gt.distance=j.distance,gt.decay=j.decay,j.castShadow){let It=j.shadow,Nt=e.get(j);Nt.shadowIntensity=It.intensity,Nt.shadowBias=It.bias,Nt.shadowNormalBias=It.normalBias,Nt.shadowRadius=It.radius,Nt.shadowMapSize=It.mapSize,Nt.shadowCameraNear=It.camera.near,Nt.shadowCameraFar=It.camera.far,n.pointShadow[m]=Nt,n.pointShadowMap[m]=Ot,n.pointShadowMatrix[m]=j.shadow.matrix,U++}n.point[m]=gt,m++}else if(j.isHemisphereLight){let gt=t.get(j);gt.skyColor.copy(j.color).multiplyScalar(Mt),gt.groundColor.copy(j.groundColor).multiplyScalar(Mt),n.hemi[M]=gt,M++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let tt=n.hash;(tt.sunLength!==d||tt.directionalLength!==p||tt.pointLength!==m||tt.spotLength!==S||tt.rectAreaLength!==I||tt.hemiLength!==M||tt.numSunShadows!==v||tt.numDirectionalShadows!==O||tt.numPointShadows!==U||tt.numSpotShadows!==x||tt.numSpotMaps!==P||tt.numLightProbes!==X)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=I,n.point.length=m,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=U,n.pointShadowMap.length=U,n.pointShadowMatrix.length=U,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+P-Q,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=X,tt.sunLength=d,tt.directionalLength=p,tt.pointLength=m,tt.spotLength=S,tt.rectAreaLength=I,tt.hemiLength=M,tt.numSunShadows=v,tt.numDirectionalShadows=O,tt.numPointShadows=U,tt.numSpotShadows=x,tt.numSpotMaps=P,tt.numLightProbes=X,n.version=b1++)}function l(c,h){let f=0,u=0,d=0,v=0,C=0,p=0,m=h.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let M=c[S];if(M.isSunLight){let O=n.sun[f];O.direction.setFromMatrixPosition(M.matrixWorld),O.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let O=n.directional[u];O.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(m),u++}else if(M.isSpotLight){let O=n.spot[v];O.position.setFromMatrixPosition(M.matrixWorld),O.position.applyMatrix4(m),O.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(m),v++}else if(M.isRectAreaLight){let O=n.rectArea[C];O.position.setFromMatrixPosition(M.matrixWorld),O.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),O.halfWidth.set(M.width*.5,0,0),O.halfHeight.set(0,M.height*.5,0),O.halfWidth.applyMatrix4(o),O.halfHeight.applyMatrix4(o),C++}else if(M.isPointLight){let O=n.point[d];O.position.setFromMatrixPosition(M.matrixWorld),O.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let O=n.hemi[p];O.direction.setFromMatrixPosition(M.matrixWorld),O.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function If(i){let t=new w1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function T1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new If(i),t.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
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
}`,C1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],P1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Lf=new Fe,ga=new W,su=new W;function I1(i,t,e){let n=new Hs,s=new zt,r=new zt,o=new Bn,a=new Ws,l=new bl,c={},h=e.maxTextureSize,f={[$s]:Ri,[Ri]:$s,[pi]:pi},u=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:A1,fragmentShader:R1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new mn;v.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new ti(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let m=this.type;this.render=function(U,x,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||U.length===0)return;this.type===yd&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let Q=i.getRenderTarget(),X=i.getActiveCubeFace(),tt=i.getActiveMipmapLevel(),rt=i.state;rt.setBlending(dr),rt.buffers.depth.getReversed()===!0?rt.buffers.color.setClear(0,0,0,0):rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);let xt=m!==this.type;xt&&x.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(pt=>pt.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,pt=U.length;j<pt;j++){let Mt=U[j],mt=Mt.shadow;if(mt===void 0){Ke("WebGLShadowMap:",Mt,"has no shadow.");continue}if(mt.autoUpdate===!1&&mt.needsUpdate===!1)continue;s.copy(mt.mapSize);let Ot=mt.getFrameExtents();s.multiply(Ot),r.copy(mt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ot.x),s.x=r.x*Ot.x,mt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ot.y),s.y=r.y*Ot.y,mt.mapSize.y=r.y));let gt=i.state.buffers.depth.getReversed();if(mt.camera._reversedDepth=gt,mt.map===null||xt===!0){if(mt.map!==null&&(mt.map.depthTexture!==null&&(mt.map.depthTexture.dispose(),mt.map.depthTexture=null),mt.map.dispose()),this.type===so){if(Mt.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}mt.map=new Ti(s.x,s.y,{format:js,type:as,minFilter:li,magFilter:li,generateMipmaps:!1}),mt.map.texture.name=Mt.name+".shadowMap",mt.map.depthTexture=new ss(s.x,s.y,Ki),mt.map.depthTexture.name=Mt.name+".shadowMapDepth",mt.map.depthTexture.format=As,mt.map.depthTexture.compareFunction=null,mt.map.depthTexture.minFilter=Wn,mt.map.depthTexture.magFilter=Wn}else Mt.isPointLight?(mt.map=new xa(s.x),mt.map.depthTexture=new Ho(s.x,Hi)):(mt.map=new Ti(s.x,s.y),mt.map.depthTexture=new ss(s.x,s.y,Hi)),mt.map.depthTexture.name=Mt.name+".shadowMap",mt.map.depthTexture.format=As,this.type===aa?(mt.map.depthTexture.compareFunction=gt?Xh:Wh,mt.map.depthTexture.minFilter=li,mt.map.depthTexture.magFilter=li):(mt.map.depthTexture.compareFunction=null,mt.map.depthTexture.minFilter=Wn,mt.map.depthTexture.magFilter=Wn);mt.camera.updateProjectionMatrix()}mt.map.isWebGLCubeRenderTarget!==!0&&(mt.map.width!==s.x||mt.map.height!==s.y)&&mt.map.setSize(s.x,s.y);let It=mt.map.isWebGLCubeRenderTarget?6:mt.getViewportCount();Mt.isPointLight!==!0&&mt.updateMatrices(Mt,P);let Nt=(mt.camera.layers.mask&4294967294)!==0?mt.camera.layers:P.layers;for(let be=0;be<It;be++){let He=mt.getCamera(be);if(Mt.isPointLight){let Et=mt.camera,ue=mt.matrix,Ce=Mt.distance||Et.far;Ce!==Et.far&&(Et.far=Ce,Et.updateProjectionMatrix()),ga.setFromMatrixPosition(Mt.matrixWorld),Et.position.copy(ga),su.copy(Et.position),su.add(C1[be]),Et.up.copy(P1[be]),Et.lookAt(su),Et.updateMatrixWorld(),ue.makeTranslation(-ga.x,-ga.y,-ga.z),Lf.multiplyMatrices(Et.projectionMatrix,Et.matrixWorldInverse),mt._frustum.setFromProjectionMatrix(Lf,Et.coordinateSystem,Et.reversedDepth)}if(mt.map.isWebGLCubeRenderTarget)i.setRenderTarget(mt.map,be),i.clear();else{be===0&&(i.setRenderTarget(mt.map),i.clear());let Et=mt.getViewport(be);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),rt.viewport(o)}n=mt.getFrustum(be),M(x,P,He,Mt,Nt,this.type)}mt.isPointLightShadow!==!0&&this.type===so&&S(mt,P),mt.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(Q,X,tt)};function S(U,x){let P=t.update(C);u.defines.VSM_SAMPLES!==U.blurSamples&&(u.defines.VSM_SAMPLES=U.blurSamples,d.defines.VSM_SAMPLES=U.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),U.mapPass===null?U.mapPass=new Ti(s.x,s.y,{format:js,type:as}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),u.uniforms.shadow_pass.value=U.map.depthTexture,u.uniforms.resolution.value.set(U.map.width,U.map.height),u.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(x,null,P,u,C,null),d.uniforms.shadow_pass.value=U.mapPass.texture,d.uniforms.resolution.value.set(U.map.width,U.map.height),d.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(x,null,P,d,C,null)}function I(U,x,P,Q){let X=null,tt=P.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(tt!==void 0)X=tt;else if(X=P.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let rt=X.uuid,xt=x.uuid,j=c[rt];j===void 0&&(j={},c[rt]=j);let pt=j[xt];pt===void 0&&(pt=X.clone(),j[xt]=pt,x.addEventListener("dispose",O)),X=pt}if(X.visible=x.visible,X.wireframe=x.wireframe,Q===so?X.side=x.shadowSide!==null?x.shadowSide:x.side:X.side=x.shadowSide!==null?x.shadowSide:f[x.side],X.alphaMap=x.alphaMap,X.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,X.map=x.map,X.clipShadows=x.clipShadows,X.clippingPlanes=x.clippingPlanes,X.clipIntersection=x.clipIntersection,X.displacementMap=x.displacementMap,X.displacementScale=x.displacementScale,X.displacementBias=x.displacementBias,X.wireframeLinewidth=x.wireframeLinewidth,X.linewidth=x.linewidth,P.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let rt=i.properties.get(X);rt.light=P}return X}function M(U,x,P,Q,X,tt){if(U.visible===!1)return;if(U.layers.test(X)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&tt===so)&&(!U.frustumCulled||U.intersectsFrustum(n))){U.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,U.matrixWorld);let j=t.update(U),pt=U.material;if(Array.isArray(pt)){let Mt=j.groups;for(let mt=0,Ot=Mt.length;mt<Ot;mt++){let gt=Mt[mt],It=pt[gt.materialIndex];if(It&&It.visible){let Nt=I(U,It,Q,tt);U.onBeforeShadow(i,U,x,P,j,Nt,gt),i.renderBufferDirect(P,null,j,Nt,U,gt),U.onAfterShadow(i,U,x,P,j,Nt,gt)}}}else if(pt.visible){let Mt=I(U,pt,Q,tt);U.onBeforeShadow(i,U,x,P,j,Mt,null),i.renderBufferDirect(P,null,j,Mt,U,null),U.onAfterShadow(i,U,x,P,j,Mt,null)}}let xt=U.children;for(let j=0,pt=xt.length;j<pt;j++)M(xt[j],x,P,Q,X,tt)}function O(U){U.target.removeEventListener("dispose",O);for(let P in c){let Q=c[P],X=U.target.uuid;X in Q&&(Q[X].dispose(),delete Q[X])}}}function L1(i,t){function e(){let $=!1,Rt=new Bn,bt=null,ee=new Bn(0,0,0,0);return{setMask:function(qt){bt!==qt&&!$&&(i.colorMask(qt,qt,qt,qt),bt=qt)},setLocked:function(qt){$=qt},setClear:function(qt,se,Ue,rn,Vt){Vt===!0&&(qt*=rn,se*=rn,Ue*=rn),Rt.set(qt,se,Ue,rn),ee.equals(Rt)===!1&&(i.clearColor(qt,se,Ue,rn),ee.copy(Rt))},reset:function(){$=!1,bt=null,ee.set(-1,0,0,0)}}}function n(){let $=!1,Rt=!1,bt=null,ee=null,qt=null;return{setReversed:function(se){if(Rt!==se){let Ue=t.get("EXT_clip_control");se?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Rt=se;let rn=qt;qt=null,this.setClear(rn)}},getReversed:function(){return Rt},setTest:function(se){se?ce(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(se){bt!==se&&!$&&(i.depthMask(se),bt=se)},setFunc:function(se){if(Rt&&(se=tf[se]),ee!==se){switch(se){case sl:i.depthFunc(i.NEVER);break;case Gr:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=se}},setLocked:function(se){$=se},setClear:function(se){qt!==se&&(qt=se,Rt&&(se=1-se),i.clearDepth(se))},reset:function(){$=!1,bt=null,ee=null,qt=null,Rt=!1}}}function s(){let $=!1,Rt=null,bt=null,ee=null,qt=null,se=null,Ue=null,rn=null,Vt=null;return{setTest:function(de){$||(de?ce(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(de){Rt!==de&&!$&&(i.stencilMask(de),Rt=de)},setFunc:function(de,Me,E){(bt!==de||ee!==Me||qt!==E)&&(i.stencilFunc(de,Me,E),bt=de,ee=Me,qt=E)},setOp:function(de,Me,E){(se!==de||Ue!==Me||rn!==E)&&(i.stencilOp(de,Me,E),se=de,Ue=Me,rn=E)},setLocked:function(de){$=de},setClear:function(de){Vt!==de&&(i.clearStencil(de),Vt=de)},reset:function(){$=!1,Rt=null,bt=null,ee=null,qt=null,se=null,Ue=null,rn=null,Vt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,v=[],C=null,p=!1,m=null,S=null,I=null,M=null,O=null,U=null,x=null,P=new xe(0,0,0),Q=0,X=!1,tt=null,rt=null,xt=null,j=null,pt=null,Mt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),mt=!1,Ot=0,gt=i.getParameter(i.VERSION);gt.indexOf("WebGL")!==-1?(Ot=parseFloat(/^WebGL (\d)/.exec(gt)[1]),mt=Ot>=1):gt.indexOf("OpenGL ES")!==-1&&(Ot=parseFloat(/^OpenGL ES (\d)/.exec(gt)[1]),mt=Ot>=2);let It=null,Nt={},be=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),Et=new Bn().fromArray(be),ue=new Bn().fromArray(He);function Ce($,Rt,bt,ee){let qt=new Uint8Array(4),se=i.createTexture();i.bindTexture($,se),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<bt;Ue++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,qt):i.texImage2D(Rt+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qt);return se}let Oe={};Oe[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Wr),Ee(!1),te(Eh),ce(i.CULL_FACE),jt(dr);function ce($){h[$]!==!0&&(i.enable($),h[$]=!0)}function Te($){h[$]!==!1&&(i.disable($),h[$]=!1)}function In($,Rt){return u[$]!==Rt?(i.bindFramebuffer($,Rt),u[$]=Rt,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Xe($,Rt){let bt=v,ee=!1;if($){bt=d.get(Rt),bt===void 0&&(bt=[],d.set(Rt,bt));let qt=$.textures;if(bt.length!==qt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ue=qt.length;se<Ue;se++)bt[se]=i.COLOR_ATTACHMENT0+se;bt.length=qt.length,ee=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,ee=!0);ee&&i.drawBuffers(bt)}function Qe($){return C!==$?(i.useProgram($),C=$,!0):!1}let ln={[fr]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};ln[Ed]=i.MIN,ln[wd]=i.MAX;let Ut={[Td]:i.ZERO,[Ad]:i.ONE,[Rd]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Ld]:i.DST_COLOR,[Pd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Id]:i.ONE_MINUS_DST_ALPHA,[Ud]:i.CONSTANT_COLOR,[Fd]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[Bd]:i.ONE_MINUS_CONSTANT_ALPHA};function jt($,Rt,bt,ee,qt,se,Ue,rn,Vt,de){if($===dr){p===!0&&(Te(i.BLEND),p=!1);return}if(p===!1&&(ce(i.BLEND),p=!0),$!==Md){if($!==m||de!==X){if((S!==fr||O!==fr)&&(i.blendEquation(i.FUNC_ADD),S=fr,O=fr),de)switch($){case ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",$);break}else switch($){case ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",$);break}I=null,M=null,U=null,x=null,P.set(0,0,0),Q=0,m=$,X=de}return}qt=qt||Rt,se=se||bt,Ue=Ue||ee,(Rt!==S||qt!==O)&&(i.blendEquationSeparate(ln[Rt],ln[qt]),S=Rt,O=qt),(bt!==I||ee!==M||se!==U||Ue!==x)&&(i.blendFuncSeparate(Ut[bt],Ut[ee],Ut[se],Ut[Ue]),I=bt,M=ee,U=se,x=Ue),(rn.equals(P)===!1||Vt!==Q)&&(i.blendColor(rn.r,rn.g,rn.b,Vt),P.copy(rn),Q=Vt),m=$,X=!1}function ie($,Rt){$.side===pi?Te(i.CULL_FACE):ce(i.CULL_FACE);let bt=$.side===Ri;Rt&&(bt=!bt),Ee(bt),$.blending===ro&&$.transparent===!1?jt(dr):jt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let ee=$.stencilWrite;a.setTest(ee),ee&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Be($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee($){tt!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),tt=$)}function te($){$!==xd?(ce(i.CULL_FACE),$!==rt&&($===Eh?i.cullFace(i.BACK):$===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),rt=$}function en($){$!==xt&&(mt&&i.lineWidth($),xt=$)}function Be($,Rt,bt){$?(ce(i.POLYGON_OFFSET_FILL),(j!==Rt||pt!==bt)&&(j=Rt,pt=bt,o.getReversed()&&(Rt=-Rt,bt=-bt),i.polygonOffset(Rt,bt))):Te(i.POLYGON_OFFSET_FILL)}function pn($){$?ce(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function un($){$===void 0&&($=i.TEXTURE0+Mt-1),It!==$&&(i.activeTexture($),It=$)}function Mn($,Rt,bt){bt===void 0&&(It===null?bt=i.TEXTURE0+Mt-1:bt=It);let ee=Nt[bt];ee===void 0&&(ee={type:void 0,texture:void 0},Nt[bt]=ee),(ee.type!==$||ee.texture!==Rt)&&(It!==bt&&(i.activeTexture(bt),It=bt),i.bindTexture($,Rt||Oe[$]),ee.type=$,ee.texture=Rt)}function et(){let $=Nt[It];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Gn(){try{i.compressedTexImage2D(...arguments)}catch($){$e("WebGLState:",$)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch($){$e("WebGLState:",$)}}function Bt(){try{i.texSubImage2D(...arguments)}catch($){$e("WebGLState:",$)}}function St(){try{i.texSubImage3D(...arguments)}catch($){$e("WebGLState:",$)}}function Ln(){try{i.compressedTexSubImage2D(...arguments)}catch($){$e("WebGLState:",$)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch($){$e("WebGLState:",$)}}function Ht(){try{i.texStorage2D(...arguments)}catch($){$e("WebGLState:",$)}}function V(){try{i.texStorage3D(...arguments)}catch($){$e("WebGLState:",$)}}function b(){try{i.texImage2D(...arguments)}catch($){$e("WebGLState:",$)}}function ct(){try{i.texImage3D(...arguments)}catch($){$e("WebGLState:",$)}}function Gt($){return f[$]!==void 0?f[$]:i.getParameter($)}function Lt($,Rt){f[$]!==Rt&&(i.pixelStorei($,Rt),f[$]=Rt)}function Jt($){Et.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Et.copy($))}function oe($){ue.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),ue.copy($))}function At($,Rt){let bt=c.get(Rt);bt===void 0&&(bt=new WeakMap,c.set(Rt,bt));let ee=bt.get($);ee===void 0&&(ee=i.getUniformBlockIndex(Rt,$.name),i.uniformBlockBinding(Rt,ee,ee),bt.set($,ee))}function Ct($,Rt,bt){let qt=c.get(Rt).get($);l[qt]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,qt,bt),l[qt]=bt)}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},It=null,Nt={},u={},l={},d=new WeakMap,v=[],C=null,p=!1,m=null,S=null,I=null,M=null,O=null,U=null,x=null,P=new xe(0,0,0),Q=0,X=!1,tt=null,rt=null,xt=null,j=null,pt=null,Et.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Te,bindFramebuffer:In,drawBuffers:Xe,useProgram:Qe,setBlending:jt,setMaterial:ie,setFlipSided:Ee,setCullFace:te,setLineWidth:en,setPolygonOffset:Be,setScissorTest:pn,activeTexture:un,bindTexture:Mn,unbindTexture:et,compressedTexImage2D:Gn,compressedTexImage3D:lt,texImage2D:b,texImage3D:ct,pixelStorei:Lt,getParameter:Gt,updateUBOMapping:At,uniformBlockBinding:Ct,texStorage2D:Ht,texStorage3D:V,texSubImage2D:Bt,texSubImage3D:St,compressedTexSubImage2D:Ln,compressedTexSubImage3D:We,scissor:Jt,viewport:oe,reset:Kt}}function D1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,f=new Set,u,d=new WeakMap,v=new Set,C=new FinalizationRegistry(V=>v.delete(V)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(V,b){return p?new OffscreenCanvas(V,b):No("canvas")}function S(V,b,ct){let Gt=1,Lt=Ht(V);if((Lt.width>ct||Lt.height>ct)&&(Gt=ct/Math.max(Lt.width,Lt.height)),Gt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let Jt=Math.floor(Gt*Lt.width),oe=Math.floor(Gt*Lt.height);u===void 0&&(u=m(Jt,oe));let At=b?m(Jt,oe):u;return At.width=Jt,At.height=oe,At.getContext("2d").drawImage(V,0,0,Jt,oe),Ke("WebGLRenderer: Texture has been resized from ("+Lt.width+"x"+Lt.height+") to ("+Jt+"x"+oe+")."),At}else return"data"in V&&Ke("WebGLRenderer: Image in DataTexture is too big ("+Lt.width+"x"+Lt.height+")."),V;return V}function I(V){return V.generateMipmaps}function M(V){i.generateMipmap(V)}function O(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(V,b,ct,Gt,Lt,Jt=!1){if(V!==null){if(i[V]!==void 0)return i[V];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let oe;Gt&&(oe=t.get("EXT_texture_norm16"),oe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let At=b;if(b===i.RED&&(ct===i.FLOAT&&(At=i.R32F),ct===i.HALF_FLOAT&&(At=i.R16F),ct===i.UNSIGNED_BYTE&&(At=i.R8),ct===i.UNSIGNED_SHORT&&oe&&(At=oe.R16_EXT),ct===i.SHORT&&oe&&(At=oe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(At=i.R8UI),ct===i.UNSIGNED_SHORT&&(At=i.R16UI),ct===i.UNSIGNED_INT&&(At=i.R32UI),ct===i.BYTE&&(At=i.R8I),ct===i.SHORT&&(At=i.R16I),ct===i.INT&&(At=i.R32I)),b===i.RG&&(ct===i.FLOAT&&(At=i.RG32F),ct===i.HALF_FLOAT&&(At=i.RG16F),ct===i.UNSIGNED_BYTE&&(At=i.RG8),ct===i.UNSIGNED_SHORT&&oe&&(At=oe.RG16_EXT),ct===i.SHORT&&oe&&(At=oe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(At=i.RG8UI),ct===i.UNSIGNED_SHORT&&(At=i.RG16UI),ct===i.UNSIGNED_INT&&(At=i.RG32UI),ct===i.BYTE&&(At=i.RG8I),ct===i.SHORT&&(At=i.RG16I),ct===i.INT&&(At=i.RG32I)),b===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(At=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(At=i.RGB16UI),ct===i.UNSIGNED_INT&&(At=i.RGB32UI),ct===i.BYTE&&(At=i.RGB8I),ct===i.SHORT&&(At=i.RGB16I),ct===i.INT&&(At=i.RGB32I)),b===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(At=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(At=i.RGBA16UI),ct===i.UNSIGNED_INT&&(At=i.RGBA32UI),ct===i.BYTE&&(At=i.RGBA8I),ct===i.SHORT&&(At=i.RGBA16I),ct===i.INT&&(At=i.RGBA32I)),b===i.RGB&&(ct===i.UNSIGNED_SHORT&&oe&&(At=oe.RGB16_EXT),ct===i.SHORT&&oe&&(At=oe.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(At=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(At=i.R11F_G11F_B10F)),b===i.RGBA){let Ct=Jt?Do:xn.getTransfer(Lt);ct===i.FLOAT&&(At=i.RGBA32F),ct===i.HALF_FLOAT&&(At=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(At=Ct===Cn?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&oe&&(At=oe.RGBA16_EXT),ct===i.SHORT&&oe&&(At=oe.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(At=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(At=i.RGB5_A1)}return(At===i.R16F||At===i.R32F||At===i.RG16F||At===i.RG32F||At===i.RGBA16F||At===i.RGBA32F)&&t.get("EXT_color_buffer_float"),At}function x(V,b){let ct;return V?b===null||b===Hi||b===mr?ct=i.DEPTH24_STENCIL8:b===Ki?ct=i.DEPTH32F_STENCIL8:b===lo&&(ct=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===mr?ct=i.DEPTH_COMPONENT24:b===Ki?ct=i.DEPTH_COMPONENT32F:b===lo&&(ct=i.DEPTH_COMPONENT16),ct}function P(V,b){return I(V)===!0||V.isFramebufferTexture&&V.minFilter!==Wn&&V.minFilter!==li?Math.log2(Math.max(b.width,b.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?b.mipmaps.length:1}function Q(V){let b=new WeakRef(V);n.get(V).__ref=b,v.add(b),C.register(V,b,b)}function X(V){let b=n.get(V).__ref;b!==void 0&&(v.delete(b),C.unregister(b))}function tt(V){xt(V.target)}function rt(V){j(V.target)}function xt(V){V.removeEventListener("dispose",tt),X(V),Mt(V),V.isVideoTexture&&h.delete(V),V.isHTMLTexture&&f.delete(V)}function j(V){V.removeEventListener("dispose",rt),X(V),Ot(V)}function pt(){for(let V of v){let b=V.deref();b!==void 0&&(b.isRenderTarget===!0?j(b):xt(b))}v.clear(),f.clear()}function Mt(V){let b=n.get(V);if(b.__webglInit===void 0)return;let ct=V.source,Gt=d.get(ct);if(Gt){let Lt=Gt[b.__cacheKey];Lt.usedTimes--,Lt.usedTimes===0&&mt(V),Object.keys(Gt).length===0&&d.delete(ct)}n.remove(V)}function mt(V){let b=n.get(V);i.deleteTexture(b.__webglTexture);let ct=V.source,Gt=d.get(ct);delete Gt[b.__cacheKey],o.memory.textures--}function Ot(V){let b=n.get(V);b.__depthDisposeCallback&&b.__depthDisposeCallback();let ct=V.depthTexture;if(ct&&ct.renderTarget===V&&xt(ct),V.isWebGLCubeRenderTarget)for(let Lt=0;Lt<6;Lt++){if(Array.isArray(b.__webglFramebuffer[Lt]))for(let Jt=0;Jt<b.__webglFramebuffer[Lt].length;Jt++)i.deleteFramebuffer(b.__webglFramebuffer[Lt][Jt]);else i.deleteFramebuffer(b.__webglFramebuffer[Lt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Lt])}else{if(Array.isArray(b.__webglFramebuffer))for(let Lt=0;Lt<b.__webglFramebuffer.length;Lt++)i.deleteFramebuffer(b.__webglFramebuffer[Lt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Lt=0;Lt<b.__webglColorRenderbuffer.length;Lt++)b.__webglColorRenderbuffer[Lt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Lt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Gt=V.textures;for(let Lt=0,Jt=Gt.length;Lt<Jt;Lt++){let oe=n.get(Gt[Lt]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(Gt[Lt])}n.remove(V)}let gt=0;function It(){gt=0}function Nt(){return gt}function be(V){gt=V}function He(){let V=gt;return V>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),gt+=1,V}function Et(V){let b=[];return b.push(V.wrapS),b.push(V.wrapT),b.push(V.wrapR||0),b.push(V.magFilter),b.push(V.minFilter),b.push(V.anisotropy),b.push(V.internalFormat),b.push(V.format),b.push(V.type),b.push(V.generateMipmaps),b.push(V.mipmapsAutoUpdate),b.push(V.premultiplyAlpha),b.push(V.flipY),b.push(V.unpackAlignment),b.push(V.colorSpace),b.join()}function ue(V,b){let ct=n.get(V);if(V.isVideoTexture&&Ln(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&ct.__version!==V.version){let Gt=V.image;if(Gt===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Gt.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(ct,V,b);return}}else V.isExternalTexture&&(ct.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+b)}function Ce(V,b){let ct=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&ct.__version!==V.version){ie(ct,V,b);return}else V.isExternalTexture&&(ct.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+b)}function Oe(V,b){let ct=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&ct.__version!==V.version){ie(ct,V,b);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+b)}function ce(V,b){let ct=n.get(V);if(V.version>0&&ct.__version!==V.version){Ee(ct,V,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+b)}let Te={[Xr]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},In={[Wn]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[li]:i.LINEAR,[Ol]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Xe={[Xd]:i.NEVER,[qh]:i.ALWAYS,[qd]:i.LESS,[Wh]:i.LEQUAL,[Yd]:i.EQUAL,[Xh]:i.GEQUAL,[Zd]:i.GREATER,[Jd]:i.NOTEQUAL};function Qe(V,b){if(b.type===Ki&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===li||b.magFilter===Ol||b.magFilter===ca||b.magFilter===os||b.minFilter===li||b.minFilter===Ol||b.minFilter===ca||b.minFilter===os)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,Te[b.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,Te[b.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,Te[b.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,In[b.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,In[b.minFilter]),b.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,Xe[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wn||b.minFilter!==ca&&b.minFilter!==os||b.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ln(V,b){let ct=!1;V.__webglInit===void 0&&(V.__webglInit=!0,b.addEventListener("dispose",tt),Q(b));let Gt=b.source,Lt=d.get(Gt);Lt===void 0&&(Lt={},d.set(Gt,Lt));let Jt=Et(b);if(Jt!==V.__cacheKey){Lt[Jt]===void 0&&(Lt[Jt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),Lt[Jt].usedTimes++;let oe=Lt[V.__cacheKey];oe!==void 0&&(Lt[V.__cacheKey].usedTimes--,oe.usedTimes===0&&mt(b)),V.__cacheKey=Jt,V.__webglTexture=Lt[Jt].texture}return ct}function Ut(V,b,ct){return Math.floor(Math.floor(V/ct)/b)}function jt(V,b,ct,Gt){let Jt=V.updateRanges;if(Jt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,ct,Gt,b.data);else{Jt.sort(($,Rt)=>$.start-Rt.start);let oe=0;for(let $=1;$<Jt.length;$++){let Rt=Jt[oe],bt=Jt[$],ee=Rt.start+Rt.count,qt=Ut(bt.start,b.width,4),se=Ut(Rt.start,b.width,4);bt.start<=ee+1&&qt===se&&Ut(bt.start+bt.count-1,b.width,4)===qt?Rt.count=Math.max(Rt.count,bt.start+bt.count-Rt.start):(++oe,Jt[oe]=bt)}Jt.length=oe+1;let At=e.getParameter(i.UNPACK_ROW_LENGTH),Ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let $=0,Rt=Jt.length;$<Rt;$++){let bt=Jt[$],ee=Math.floor(bt.start/4),qt=Math.ceil(bt.count/4),se=ee%b.width,Ue=Math.floor(ee/b.width),rn=qt,Vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),e.texSubImage2D(i.TEXTURE_2D,0,se,Ue,rn,Vt,ct,Gt,b.data)}V.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,At),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt)}}function ie(V,b,ct){let Gt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Gt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Gt=i.TEXTURE_3D);let Lt=ln(V,b),Jt=b.source;e.bindTexture(Gt,V.__webglTexture,i.TEXTURE0+ct);let oe=n.get(Jt);if(Jt.version!==oe.__version||Lt===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Vt=xn.getPrimaries(xn.workingColorSpace),de=b.colorSpace===$i?null:xn.getPrimaries(b.colorSpace),Me=b.colorSpace===$i||Vt===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Ct=S(b.image,!1,s.maxTextureSize);Ct=We(b,Ct);let Kt=r.convert(b.format,b.colorSpace),$=r.convert(b.type),Rt=U(b.internalFormat,Kt,$,b.normalized,b.colorSpace,b.isVideoTexture);Qe(Gt,b);let bt,ee=b.mipmaps,qt=b.isVideoTexture!==!0,se=oe.__version===void 0||Lt===!0,Ue=Jt.dataReady,rn=P(b,Ct);if(b.isDepthTexture)Rt=x(b.format===Ps,b.type),se&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Rt,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,Rt,Ct.width,Ct.height,0,Kt,$,null));else if(b.isDataTexture)if(ee.length>0){qt&&se&&e.texStorage2D(i.TEXTURE_2D,rn,Rt,ee[0].width,ee[0].height);for(let Vt=0,de=ee.length;Vt<de;Vt++)bt=ee[Vt],qt?Ue&&e.texSubImage2D(i.TEXTURE_2D,Vt,0,0,bt.width,bt.height,Kt,$,bt.data):e.texImage2D(i.TEXTURE_2D,Vt,Rt,bt.width,bt.height,0,Kt,$,bt.data);b.generateMipmaps=!1}else qt?(se&&e.texStorage2D(i.TEXTURE_2D,rn,Rt,Ct.width,Ct.height),Ue&&jt(b,Ct,Kt,$)):e.texImage2D(i.TEXTURE_2D,0,Rt,Ct.width,Ct.height,0,Kt,$,Ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rn,Rt,ee[0].width,ee[0].height,Ct.depth);for(let Vt=0,de=ee.length;Vt<de;Vt++)if(bt=ee[Vt],b.format!==ls)if(Kt!==null)if(qt){if(Ue)if(b.layerUpdates.size>0){let Me=nu(bt.width,bt.height,b.format,b.type);for(let E of b.layerUpdates){let ze=bt.data.subarray(E*Me/bt.data.BYTES_PER_ELEMENT,(E+1)*Me/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Vt,0,0,E,bt.width,bt.height,1,Kt,ze)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Vt,0,0,0,bt.width,bt.height,Ct.depth,Kt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Vt,Rt,bt.width,bt.height,Ct.depth,0,bt.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?Ue&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Vt,0,0,0,bt.width,bt.height,Ct.depth,Kt,$,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Vt,Rt,bt.width,bt.height,Ct.depth,0,Kt,$,bt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{qt&&se&&e.texStorage2D(i.TEXTURE_2D,rn,Rt,ee[0].width,ee[0].height);for(let Vt=0,de=ee.length;Vt<de;Vt++)bt=ee[Vt],b.format!==ls?Kt!==null?qt?Ue&&e.compressedTexSubImage2D(i.TEXTURE_2D,Vt,0,0,bt.width,bt.height,Kt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,Vt,Rt,bt.width,bt.height,0,bt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?Ue&&e.texSubImage2D(i.TEXTURE_2D,Vt,0,0,bt.width,bt.height,Kt,$,bt.data):e.texImage2D(i.TEXTURE_2D,Vt,Rt,bt.width,bt.height,0,Kt,$,bt.data)}else if(b.isDataArrayTexture)if(qt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rn,Rt,Ct.width,Ct.height,Ct.depth),Ue)if(b.layerUpdates.size>0){let Vt=nu(Ct.width,Ct.height,b.format,b.type);for(let de of b.layerUpdates){let Me=Ct.data.subarray(de*Vt/Ct.data.BYTES_PER_ELEMENT,(de+1)*Vt/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,Ct.width,Ct.height,1,Kt,$,Me)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Kt,$,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,Ct.width,Ct.height,Ct.depth,0,Kt,$,Ct.data);else if(b.isData3DTexture)qt?(se&&e.texStorage3D(i.TEXTURE_3D,rn,Rt,Ct.width,Ct.height,Ct.depth),Ue&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Kt,$,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,Ct.width,Ct.height,Ct.depth,0,Kt,$,Ct.data);else if(b.isFramebufferTexture){if(se)if(qt)e.texStorage2D(i.TEXTURE_2D,rn,Rt,Ct.width,Ct.height);else{let Vt=Ct.width,de=Ct.height;for(let Me=0;Me<rn;Me++)e.texImage2D(i.TEXTURE_2D,Me,Rt,Vt,de,0,Kt,$,null),Vt>>=1,de>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Vt=i.canvas;if(Vt.hasAttribute("layoutsubtree")||Vt.setAttribute("layoutsubtree","true"),Ct.parentNode!==Vt){Vt.appendChild(Ct),f.add(b),Vt.onpaint=de=>{let Me=de.changedElements;for(let E of f)Me.includes(E.image)&&(E.needsUpdate=!0)},Vt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Ct);else{let Me=i.RGBA,E=i.RGBA,ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,E,ze,Ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(qt&&se){let Vt=Ht(ee[0]);e.texStorage2D(i.TEXTURE_2D,rn,Rt,Vt.width,Vt.height)}for(let Vt=0,de=ee.length;Vt<de;Vt++)bt=ee[Vt],qt?Ue&&e.texSubImage2D(i.TEXTURE_2D,Vt,0,0,Kt,$,bt):e.texImage2D(i.TEXTURE_2D,Vt,Rt,Kt,$,bt);b.generateMipmaps=!1}else if(qt){if(se){let Vt=Ht(Ct);e.texStorage2D(i.TEXTURE_2D,rn,Rt,Vt.width,Vt.height)}Ue&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,$,Ct)}else e.texImage2D(i.TEXTURE_2D,0,Rt,Kt,$,Ct);I(b)&&b.mipmapsAutoUpdate===!0&&M(Gt),oe.__version=Jt.version,b.onUpdate&&b.onUpdate(b)}V.__version=b.version}function Ee(V,b,ct){if(b.image.length!==6)return;let Gt=ln(V,b),Lt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+ct);let Jt=n.get(Lt);if(Lt.version!==Jt.__version||Gt===!0){e.activeTexture(i.TEXTURE0+ct);let oe=xn.getPrimaries(xn.workingColorSpace),At=b.colorSpace===$i?null:xn.getPrimaries(b.colorSpace),Ct=b.colorSpace===$i||oe===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,$=b.image[0]&&b.image[0].isDataTexture,Rt=[];for(let E=0;E<6;E++)!Kt&&!$?Rt[E]=S(b.image[E],!0,s.maxCubemapSize):Rt[E]=$?b.image[E].image:b.image[E],Rt[E]=We(b,Rt[E]);let bt=Rt[0],ee=r.convert(b.format,b.colorSpace),qt=r.convert(b.type),se=U(b.internalFormat,ee,qt,b.normalized,b.colorSpace),Ue=b.isVideoTexture!==!0,rn=Jt.__version===void 0||Gt===!0,Vt=Lt.dataReady,de=P(b,bt);Qe(i.TEXTURE_CUBE_MAP,b);let Me;if(b.isDepthTexture){if(se=x(b.format===Ps,b.type),rn)if(Ue)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,bt.width,bt.height);else for(let E=0;E<6;E++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,se,bt.width,bt.height,0,ee,qt,null)}else if(Kt){Ue&&rn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,se,bt.width,bt.height);for(let E=0;E<6;E++){Me=Rt[E].mipmaps;for(let ze=0;ze<Me.length;ze++){let jn=Me[ze];b.format!==ls?ee!==null?Ue?Vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,ze,0,0,jn.width,jn.height,ee,jn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,ze,se,jn.width,jn.height,0,jn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,ze,0,0,jn.width,jn.height,ee,qt,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,ze,se,jn.width,jn.height,0,ee,qt,jn.data)}}}else{if(Me=b.mipmaps,Ue&&rn){Me.length>0&&de++;let E=Ht(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,se,E.width,E.height)}for(let E=0;E<6;E++)if($){Ue?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,Rt[E].width,Rt[E].height,ee,qt,Rt[E].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,se,Rt[E].width,Rt[E].height,0,ee,qt,Rt[E].data);for(let ze=0;ze<Me.length;ze++){let ki=Me[ze].image[E].image;Ue?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,ze+1,0,0,ki.width,ki.height,ee,qt,ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,ze+1,se,ki.width,ki.height,0,ee,qt,ki.data)}}else{Ue?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,ee,qt,Rt[E]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,se,ee,qt,Rt[E]);for(let ze=0;ze<Me.length;ze++){let jn=Me[ze];Ue?Vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,ze+1,0,0,ee,qt,jn.image[E]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,ze+1,se,ee,qt,jn.image[E])}}}I(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Jt.__version=Lt.version,b.onUpdate&&b.onUpdate(b)}V.__version=b.version}function te(V,b,ct,Gt,Lt,Jt){let oe=r.convert(ct.format,ct.colorSpace),At=r.convert(ct.type),Ct=U(ct.internalFormat,oe,At,ct.normalized,ct.colorSpace),Kt=n.get(b),$=n.get(ct);if($.__renderTarget=b,!Kt.__hasExternalTextures){let Rt=Math.max(1,b.width>>Jt),bt=Math.max(1,b.height>>Jt);Lt===i.TEXTURE_3D||Lt===i.TEXTURE_2D_ARRAY?e.texImage3D(Lt,Jt,Ct,Rt,bt,b.depth,0,oe,At,null):e.texImage2D(Lt,Jt,Ct,Rt,bt,0,oe,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,Lt,$.__webglTexture,0,Bt(b)):(Lt===i.TEXTURE_2D||Lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Gt,Lt,$.__webglTexture,Jt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(V,b,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,V),b.depthBuffer){let Gt=b.depthTexture,Lt=Gt&&Gt.isDepthTexture?Gt.type:null,Jt=x(b.stencilBuffer,Lt),oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(b),Jt,b.width,b.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(b),Jt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Jt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,V)}else{let Gt=b.textures;for(let Lt=0;Lt<Gt.length;Lt++){let Jt=Gt[Lt],oe=r.convert(Jt.format,Jt.colorSpace),At=r.convert(Jt.type),Ct=U(Jt.internalFormat,oe,At,Jt.normalized,Jt.colorSpace);St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(b),Ct,b.width,b.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(b),Ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(V,b,ct){let Gt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Lt=n.get(b.depthTexture);Lt.__renderTarget=b;let Jt=Gt?b.depthTexture.image[0]:b.depthTexture.image;(!Lt.__webglTexture||Jt.width!==b.width||Jt.height!==b.height)&&(Jt.width=b.width,Jt.height=b.height,b.depthTexture.needsUpdate=!0),Gt?ce(b.depthTexture,0):ue(b.depthTexture,0);let oe=Lt.__webglTexture,At=Bt(b),Ct=Gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,Kt=b.depthTexture.format===Ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===As)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Kt,Ct,oe,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Kt,Ct,oe,0);else if(b.depthTexture.format===Ps)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Kt,Ct,oe,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,Kt,Ct,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(V){let b=n.get(V),ct=V.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==V.depthTexture){let Gt=V.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Gt){let Lt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Gt.removeEventListener("dispose",Lt)};Gt.addEventListener("dispose",Lt),b.__depthDisposeCallback=Lt}b.__boundDepthTexture=Gt}if(V.depthTexture&&!b.__autoAllocateDepthBuffer)if(ct)for(let Gt=0;Gt<6;Gt++)Be(b.__webglFramebuffer[Gt],V,Gt);else V.texture.mipmaps.length>0?Be(b.__webglFramebuffer[0],V,0):Be(b.__webglFramebuffer,V,0);else if(ct){b.__webglDepthbuffer=[];for(let Gt=0;Gt<6;Gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Gt]),b.__webglDepthbuffer[Gt]===void 0)b.__webglDepthbuffer[Gt]=i.createRenderbuffer(),en(b.__webglDepthbuffer[Gt],V,!1);else{let Lt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Jt=b.__webglDepthbuffer[Gt];i.bindRenderbuffer(i.RENDERBUFFER,Jt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,Jt)}}else if(V.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),en(b.__webglDepthbuffer,V,!1);else{let Lt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Jt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Jt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,Jt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function un(V,b,ct){let Gt=n.get(V);b!==void 0&&te(Gt.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&pn(V)}function Mn(V){let b=V.texture,ct=n.get(V),Gt=n.get(b);V.addEventListener("dispose",rt),Q(V);let Lt=V.textures,Jt=V.isWebGLCubeRenderTarget===!0,oe=Lt.length>1;if(oe||(Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture()),Gt.__version=b.version,o.memory.textures++),Jt){ct.__webglFramebuffer=[];for(let At=0;At<6;At++)if(b.mipmaps.length>0){ct.__webglFramebuffer[At]=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)ct.__webglFramebuffer[At][Ct]=i.createFramebuffer()}else ct.__webglFramebuffer[At]=i.createFramebuffer()}else{if(b.mipmaps.length>0){ct.__webglFramebuffer=[];for(let At=0;At<b.mipmaps.length;At++)ct.__webglFramebuffer[At]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(oe)for(let At=0,Ct=Lt.length;At<Ct;At++){let Kt=n.get(Lt[At]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&St(V)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let At=0;At<Lt.length;At++){let Ct=Lt[At];ct.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[At]);let Kt=r.convert(Ct.format,Ct.colorSpace),$=r.convert(Ct.type),Rt=U(Ct.internalFormat,Kt,$,Ct.normalized,Ct.colorSpace,V.isXRRenderTarget===!0),bt=Bt(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Rt,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,ct.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),en(ct.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Jt){e.bindTexture(i.TEXTURE_CUBE_MAP,Gt.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,b);for(let At=0;At<6;At++)if(b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)te(ct.__webglFramebuffer[At][Ct],V,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ct);else te(ct.__webglFramebuffer[At],V,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);I(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(oe){for(let At=0,Ct=Lt.length;At<Ct;At++){let Kt=Lt[At],$=n.get(Kt),Rt=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Rt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,$.__webglTexture),Qe(Rt,Kt),te(ct.__webglFramebuffer,V,Kt,i.COLOR_ATTACHMENT0+At,Rt,0),I(Kt)&&M(Rt)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(At=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,Gt.__webglTexture),Qe(At,b),b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)te(ct.__webglFramebuffer[Ct],V,b,i.COLOR_ATTACHMENT0,At,Ct);else te(ct.__webglFramebuffer,V,b,i.COLOR_ATTACHMENT0,At,0);I(b)?M(At):b.mipmaps.length>0&&i.texParameteri(At,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}V.depthBuffer&&pn(V)}function et(V){let b=V.textures;for(let ct=0,Gt=b.length;ct<Gt;ct++){let Lt=b[ct];if(I(Lt)&&Lt.mipmapsAutoUpdate===!0){let Jt=O(V),oe=n.get(Lt).__webglTexture;e.bindTexture(Jt,oe),M(Jt),e.unbindTexture()}}}let Gn=[];function lt(V){if(V.samples>0){if(St(V)===!1){let b=V.textures,ct=V.width,Gt=V.height,Lt=i.COLOR_BUFFER_BIT,Jt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(V),At=b.length>1;if(At)for(let Kt=0;Kt<b.length;Kt++)e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let Kt=0;Kt<b.length;Kt++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Lt|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Lt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[Kt]);let $=n.get(b[Kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,ct,Gt,0,0,ct,Gt,Lt,i.NEAREST),l===!0&&(Gn.length=0,Gn.push(i.COLOR_ATTACHMENT0+Kt),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&Gn.push(Jt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Kt=0;Kt<b.length;Kt++){e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,oe.__webglColorRenderbuffer[Kt]);let $=n.get(b[Kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&l){let b=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Bt(V){return Math.min(s.maxSamples,V.samples)}function St(V){let b=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ln(V){let b=o.render.frame;h.get(V)!==b&&(h.set(V,b),V.update())}function We(V,b){let ct=V.colorSpace,Gt=V.format,Lt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||ct!==Lo&&ct!==$i&&(xn.getTransfer(ct)===Cn?(Gt!==ls||Lt!==Ci)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",ct)),b}function Ht(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=It,this.getTextureUnits=Nt,this.setTextureUnits=be,this.setTexture2D=ue,this.setTexture2DArray=Ce,this.setTexture3D=Oe,this.setTextureCube=ce,this.rebindTextures=un,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=te,this.useMultisampledRTT=St,this.dispose=pt}function N1(i,t){function e(n,s=$i){let r,o=xn.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===zh)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Ki)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===ls)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===js)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(o===Cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===pa||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===Kl)return o===Cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return o===Cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===vc||n===ma||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F1=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ji({vertexShader:U1,fragmentShader:F1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ti(new Gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends is{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,v=null,C=typeof XRWebGLBinding<"u",p=new uu,m={},S=e.getContextAttributes(),I=null,M=null,O=[],U=[],x=new zt,P=null,Q=null,X=new wi;X.viewport=new Bn;let tt=new wi;tt.viewport=new Bn;let rt=[X,tt],xt=new Ul,j=null,pt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Et){let ue=O[Et];return ue===void 0&&(ue=new $r,O[Et]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Et){let ue=O[Et];return ue===void 0&&(ue=new $r,O[Et]=ue),ue.getGripSpace()},this.getHand=function(Et){let ue=O[Et];return ue===void 0&&(ue=new $r,O[Et]=ue),ue.getHandSpace()};function Mt(Et){let ue=U.indexOf(Et.inputSource);if(ue===-1)return;let Ce=O[ue];Ce!==void 0&&(Ce.update(Et.inputSource,Et.frame,c||o),Ce.dispatchEvent({type:Et.type,data:Et.inputSource}))}function mt(){s.removeEventListener("select",Mt),s.removeEventListener("selectstart",Mt),s.removeEventListener("selectend",Mt),s.removeEventListener("squeeze",Mt),s.removeEventListener("squeezestart",Mt),s.removeEventListener("squeezeend",Mt),s.removeEventListener("end",mt),s.removeEventListener("inputsourceschange",Ot);for(let Et=0;Et<O.length;Et++){let ue=U[Et];ue!==null&&(U[Et]=null,O[Et].disconnect(ue))}j=null,pt=null,p.reset();for(let Et in m)delete m[Et];if(t.setRenderTarget(I),d=null,u=null,f=null,s=null,M=null,He.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(x.width,x.height,!1),Q!==null){let Et=Q.camera;Et.fov=Q.fov,Et.zoom=Q.zoom,Et.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Et){r=Et,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Et){a=Et,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Et){c=Et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&C&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Et){if(s=Et,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",Mt),s.addEventListener("selectstart",Mt),s.addEventListener("selectend",Mt),s.addEventListener("squeeze",Mt),s.addEventListener("squeezestart",Mt),s.addEventListener("squeezeend",Mt),s.addEventListener("end",mt),s.addEventListener("inputsourceschange",Ot),S.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(x),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Oe=null,ce=null;S.depth&&(ce=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ce=S.stencil?Ps:As,Oe=S.stencil?mr:Hi);let Te={colorFormat:e.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Te),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ti(u.textureWidth,u.textureHeight,{format:ls,type:Ci,depthTexture:new ss(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ce),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ti(d.framebufferWidth,d.framebufferHeight,{format:ls,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Ot(Et){for(let ue=0;ue<Et.removed.length;ue++){let Ce=Et.removed[ue],Oe=U.indexOf(Ce);Oe>=0&&(U[Oe]=null,O[Oe].disconnect(Ce))}for(let ue=0;ue<Et.added.length;ue++){let Ce=Et.added[ue],Oe=U.indexOf(Ce);if(Oe===-1){for(let Te=0;Te<O.length;Te++)if(Te>=U.length){U.push(Ce),Oe=Te;break}else if(U[Te]===null){U[Te]=Ce,Oe=Te;break}if(Oe===-1)break}let ce=O[Oe];ce&&ce.connect(Ce)}}function gt(Et,ue){ue===null?Et.matrixWorld.copy(Et.matrix):Et.matrixWorld.multiplyMatrices(ue.matrixWorld,Et.matrix),Et.matrixWorldInverse.copy(Et.matrixWorld).invert()}this.updateCamera=function(Et){if(s===null)return;let ue=Et.near,Ce=Et.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(Ce=p.depthFar)),xt.near=tt.near=X.near=ue,xt.far=tt.far=X.far=Ce,(j!==xt.near||pt!==xt.far)&&(s.updateRenderState({depthNear:xt.near,depthFar:xt.far}),j=xt.near,pt=xt.far),xt.layers.mask=Et.layers.mask|6,X.layers.mask=xt.layers.mask&-5,tt.layers.mask=xt.layers.mask&-3;let Oe=Et.parent,ce=xt.cameras;gt(xt,Oe);for(let Te=0;Te<ce.length;Te++)gt(ce[Te],Oe);xt.projectionMatrix.copy(X.projectionMatrix),xt.projectionMatrixInverse.copy(X.projectionMatrixInverse),Q===null&&Et.isPerspectiveCamera&&(Q={camera:Et,fov:Et.fov,zoom:Et.zoom}),It(Et,xt,Oe)};function It(Et,ue,Ce){Ce===null?Et.matrix.copy(ue.matrixWorld):(Et.matrix.copy(Ce.matrixWorld),Et.matrix.invert(),Et.matrix.multiply(ue.matrixWorld)),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.updateMatrixWorld(!0),Et.projectionMatrix.copy(ue.projectionMatrix),Et.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Et.isPerspectiveCamera&&(Et.fov=Jr*2*Math.atan(1/Et.projectionMatrix.elements[5]),Et.zoom=1)}this.getCamera=function(){return xt},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Et){l=Et,u!==null&&(u.fixedFoveation=Et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(xt)},this.getCameraTexture=function(Et){return m[Et]};let Nt=null;function be(Et,ue){if(h=ue.getViewerPose(c||o),v=ue,h!==null){let Ce=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Oe=!1;Ce.length!==xt.cameras.length&&(xt.cameras.length=0,Oe=!0);for(let Xe=0;Xe<Ce.length;Xe++){let Qe=Ce[Xe],ln=null;if(d!==null)ln=d.getViewport(Qe);else{let jt=f.getViewSubImage(u,Qe);ln=jt.viewport,Xe===0&&(t.setRenderTargetTextures(M,jt.colorTexture,jt.depthStencilTexture),t.setRenderTarget(M))}let Ut=rt[Xe];Ut===void 0&&(Ut=new wi,Ut.layers.enable(Xe),Ut.viewport=new Bn,rt[Xe]=Ut),Ut.matrix.fromArray(Qe.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Qe.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(ln.x,ln.y,ln.width,ln.height),Xe===0&&(xt.matrix.copy(Ut.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale)),Oe===!0&&xt.cameras.push(Ut)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){f=n.getBinding();let Xe=f.getDepthInformation(Ce[0]);Xe&&Xe.isValid&&Xe.texture&&p.init(Xe,s.renderState)}if(ce&&ce.includes("camera-access")&&C){t.state.unbindTexture(),f=n.getBinding();for(let Xe=0;Xe<Ce.length;Xe++){let Qe=Ce[Xe].camera;if(Qe){let ln=m[Qe];ln||(ln=new ko,m[Qe]=ln);let Ut=f.getCameraImage(Qe);ln.sourceTexture=Ut}}}}for(let Ce=0;Ce<O.length;Ce++){let Oe=U[Ce],ce=O[Ce];Oe!==null&&ce!==void 0&&ce.update(Oe,ue,c||o)}Nt&&Nt(Et,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),v=null}let He=new Df;He.setAnimationLoop(be),this.setAnimationLoop=function(Et){Nt=Et},this.dispose=function(){}}},O1=new Fe,Gf=new sn;Gf.set(-1,0,0,0,1,0,0,0,1);function B1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,I,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),C(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,I):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ri&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ri&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=t.get(m),I=S.envMap,M=S.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(M)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,I){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=I*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ri&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function C(p,m){let S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z1(i,t,e,n){let s={},r={};function o(S,I){let M=I.program;n.uniformBlockBinding(S,M,s[S.id])}function a(S,I){let M=s[S.id];M===void 0&&(v(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let O=I.program;n.updateUBOMapping(S,O);let U=t.render.frame;r[S.id]!==U&&(c(S),r[S.id]=U)}function l(S){let I=i.createBuffer(),M=S.__size,O=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,M,O),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],M=S.uniforms,O=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let U=0,x=M.length;U<x;U++){let P=M[U];if(Array.isArray(P))for(let Q=0,X=P.length;Q<X;Q++)h(P[Q],U,Q,O);else h(P,U,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,I,M,O){if(u(S,I,M,O)===!0){let U=S.__offset,x=S.value;if(Array.isArray(x)){let P=0;for(let Q=0;Q<x.length;Q++){let X=x[Q],tt=C(X,!0);f(X,S.__data,P),P+=tt.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,U,S.__data)}}function f(S,I,M){typeof S=="number"||typeof S=="boolean"?I[M]=S:S.isMatrix3?(I[M]=S.elements[0],I[M+1]=S.elements[1],I[M+2]=S.elements[2],I[M+3]=0,I[M+4]=S.elements[3],I[M+5]=S.elements[4],I[M+6]=S.elements[5],I[M+7]=0,I[M+8]=S.elements[6],I[M+9]=S.elements[7],I[M+10]=S.elements[8],I[M+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-M),M):S.toArray(I,M)}function u(S,I,M,O){let U=S.value,x=I+"_"+M;if(Array.isArray(U)){O[x]===void 0&&(O[x]=[]);let P=O[x],Q=!1;for(let X=0;X<U.length;X++)d(U[X],P,X)===!0&&(Q=!0);return Q}return d(U,O,x)}function d(S,I,M){if(I[M]===void 0)return typeof S=="number"||typeof S=="boolean"?I[M]=S:ArrayBuffer.isView(S)?I[M]=S.slice():I[M]=S.clone(),!0;{let O=I[M];if(typeof S=="number"||typeof S=="boolean"){if(O!==S)return I[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(O.equals(S)===!1)return O.copy(S),!0}}return!1}function v(S){let I=S.uniforms,M=0,O=16;for(let x=0,P=I.length;x<P;x++){let Q=Array.isArray(I[x])?I[x]:[I[x]];for(let X=0,tt=Q.length;X<tt;X++){let rt=Q[X],xt=Array.isArray(rt.value)?rt.value:[rt.value],j=Array.isArray(I[x])||Array.isArray(rt.value),pt=M;for(let mt=0,Ot=xt.length;mt<Ot;mt++){let gt=xt[mt],It=C(gt,j),Nt=M%O,be=Nt%It.boundary,He=Nt+be;M+=be,He!==0&&O-He<It.storage&&(M+=O-He),mt===0&&(pt=M),M+=It.storage}let Mt=rt.type==="int"?Int32Array:rt.type==="uint"?Uint32Array:Float32Array;rt.__data=new Mt((M-pt)/Float32Array.BYTES_PER_ELEMENT),rt.__offset=pt}}let U=M%O;return U>0&&(M+=O-U),S.__size=M,S.__cache={},this}function C(S,I){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let I=S.target;I.removeEventListener("dispose",p),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var H1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ms=null;function k1(){return ms===null&&(ms=new zs(H1,16,16,js,as),ms.name="DFG_LUT",ms.minFilter=li,ms.magFilter=li,ms.wrapS=qi,ms.wrapT=qi,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}var Tc=class{constructor(t={}){let{canvas:e=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ci}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let C=d,p=new Set([Wl,Gl,Vl]),m=new Set([Ci,Hi,lo,mr,zl,Hl]),S=new Uint32Array(4),I=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},O=null,U=null,x=[],P=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,tt=!1,rt=null,xt=null,j=null,pt=null;this._outputColorSpace=ai;let Mt=0,mt=0,Ot=null,gt=-1,It=null,Nt=new Bn,be=new Bn,He=null,Et=new xe(0),ue=0,Ce=e.width,Oe=e.height,ce=1,Te=null,In=null,Xe=new Bn(0,0,Ce,Oe),Qe=new Bn(0,0,Ce,Oe),ln=!1,Ut=new Hs,jt=new pl,ie=!1,Ee=!1,te=new Fe,en=new W,Be=new Bn,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function Mn(){return Ot===null?ce:1}let et=n;function Gn(w,K){return e.getContext(w,K)}let lt,Bt,St,Ln,We,Ht,V,b,ct,Gt,Lt,Jt,oe,At,Ct,Kt,$,Rt,bt,ee,qt,se,Ue;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",E,!1),et===null){let K="webgl2";if(et=Gn(K,w),et===null)throw Gn(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rn()}catch(w){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",E,!1),$e("WebGLRenderer: "+w.message),w}function rn(){lt=new j_(et),lt.init(),qt=new N1(et,lt),Bt=new k_(et,lt,t,qt),St=new L1(et,lt),Bt.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),xt=et.createFramebuffer(),j=et.createFramebuffer(),pt=et.createFramebuffer(),Ln=new ex(et),We=new x1,Ht=new D1(et,lt,St,We,Bt,qt,Ln),V=new $_(X),b=new i0(et),se=new z_(et,b),ct=new Q_(et,b,Ln,se),Gt=new ix(et,ct,b,se,Ln),Rt=new nx(et,Bt,Ht),Ct=new V_(We),Lt=new _1(X,V,lt,Bt,se,Ct),Jt=new B1(X,We),oe=new y1,At=new T1(lt),$=new B_(X,V,St,Gt,v,l),Kt=new I1(X,Gt,Bt),Ue=new z1(et,Ln,Bt,St),bt=new H_(et,lt,Ln),ee=new tx(et,lt,Ln),Ln.programs=Lt.programs,X.capabilities=Bt,X.extensions=lt,X.properties=We,X.renderLists=oe,X.shadowMap=Kt,X.state=St,X.info=Ln}C!==Ci&&(Q=new rx(C,e.width,e.height,a,s,r));let Vt=new du(X,et);this.xr=Vt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let w=lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(w){w!==void 0&&(ce=w,this.setSize(Ce,Oe,!1))},this.getSize=function(w){return w.set(Ce,Oe)},this.setSize=function(w,K,yt=!0){if(Vt.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=w,Oe=K,e.width=Math.floor(w*ce),e.height=Math.floor(K*ce),yt===!0&&(e.style.width=w+"px",e.style.height=K+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(Ce*ce,Oe*ce).floor()},this.setDrawingBufferSize=function(w,K,yt){Ce=w,Oe=K,ce=yt,e.width=Math.floor(w*yt),e.height=Math.floor(K*yt),this.setViewport(0,0,w,K)},this.setEffects=function(w){if(C===Ci){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let K=0;K<w.length;K++)if(w[K].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Nt)},this.getViewport=function(w){return w.copy(Xe)},this.setViewport=function(w,K,yt,nt){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,K,yt,nt),St.viewport(Nt.copy(Xe).multiplyScalar(Mn()).round())},this.getScissor=function(w){return w.copy(Qe)},this.setScissor=function(w,K,yt,nt){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,K,yt,nt),St.scissor(be.copy(Qe).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return ln},this.setScissorTest=function(w){St.setScissorTest(ln=w)},this.setOpaqueSort=function(w){Te=w},this.setTransparentSort=function(w){In=w},this.getClearColor=function(w){return w.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(w=!0,K=!0,yt=!0){let nt=0;if(w){let dt=!1;if(Ot!==null){let Xt=Ot.texture.format;dt=p.has(Xt)}if(dt){let Xt=Ot.texture.type,ge=m.has(Xt),ne=$.getClearColor(),ae=$.getClearAlpha(),Pe=ne.r,nn=ne.g,dn=ne.b;ge?(S[0]=Pe,S[1]=nn,S[2]=dn,S[3]=ae,et.clearBufferuiv(et.COLOR,0,S)):(I[0]=Pe,I[1]=nn,I[2]=dn,I[3]=ae,et.clearBufferiv(et.COLOR,0,I))}else nt|=et.COLOR_BUFFER_BIT}K&&(nt|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),yt&&(nt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&et.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),rt=w},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",E,!1),$.dispose(),oe.dispose(),At.dispose(),Ht.dispose(),We.dispose(),V.dispose(),Gt.dispose(),ct.dispose(),se.dispose(),Ue.dispose(),Lt.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",po),Vt.removeEventListener("sessionend",Ma),cs.stop()};function de(w){w.preventDefault(),Zh("WebGLRenderer: Context Lost."),tt=!0}function Me(){Zh("WebGLRenderer: Context Restored."),tt=!1;let w=Ln.autoReset,K=Kt.enabled,yt=Kt.autoUpdate,nt=Kt.needsUpdate,dt=Kt.type;rn(),Ln.autoReset=w,Kt.enabled=K,Kt.autoUpdate=yt,Kt.needsUpdate=nt,Kt.type=dt}function E(w){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ze(w){let K=w.target;K.removeEventListener("dispose",ze),jn(K)}function jn(w){ki(w),We.remove(w)}function ki(w){let K=We.get(w).programs;K!==void 0&&(K.forEach(function(yt){Lt.releaseProgram(yt)}),w.isShaderMaterial&&Lt.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,yt,nt,dt,Xt){K===null&&(K=pn);let ge=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,ne=Sr(w,K,yt,nt,dt);St.setMaterial(nt,ge);let ae=yt.index,Pe=1;if(nt.wireframe===!0){if(ae=ct.getWireframeAttribute(yt),ae===void 0)return;Pe=2}let nn=yt.drawRange,dn=yt.attributes.position,Ae=nn.start*Pe,an=(nn.start+nn.count)*Pe;Xt!==null&&(Ae=Math.max(Ae,Xt.start*Pe),an=Math.min(an,(Xt.start+Xt.count)*Pe)),ae!==null?(Ae=Math.max(Ae,0),an=Math.min(an,ae.count)):dn!=null&&(Ae=Math.max(Ae,0),an=Math.min(an,dn.count));let Xn=an-Ae;if(Xn<0||Xn===1/0)return;se.setup(dt,nt,ne,yt,ae);let Dn,Sn=bt;if(ae!==null&&(Dn=b.get(ae),Sn=ee,Sn.setIndex(Dn)),dt.isMesh)nt.wireframe===!0?(St.setLineWidth(nt.wireframeLinewidth*Mn()),Sn.setMode(et.LINES)):Sn.setMode(et.TRIANGLES);else if(dt.isLine){let si=nt.linewidth;si===void 0&&(si=1),St.setLineWidth(si*Mn()),dt.isLineSegments?Sn.setMode(et.LINES):dt.isLineLoop?Sn.setMode(et.LINE_LOOP):Sn.setMode(et.LINE_STRIP)}else dt.isPoints?Sn.setMode(et.POINTS):dt.isSprite&&Sn.setMode(et.TRIANGLES);if(dt.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Sn.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let si=dt._multiDrawStarts,Ne=dt._multiDrawCounts,hi=dt._multiDrawCount,yn=ae?b.get(ae).bytesPerElement:1,mi=We.get(nt).currentProgram.getUniforms();for(let zn=0;zn<hi;zn++)mi.setValue(et,"_gl_DrawID",zn),Sn.render(si[zn]/yn,Ne[zn])}else if(dt.isInstancedMesh)Sn.renderInstances(Ae,Xn,dt.count);else if(yt.isInstancedBufferGeometry){let si=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,Ne=Math.min(yt.instanceCount,si);Sn.renderInstances(Ae,Xn,Ne)}else Sn.render(Ae,Xn)};function ya(w,K,yt,nt){rt!==null&&w.isNodeMaterial&&rt.setObject(nt,w),ie===!0&&Ct.setState(w,yt,!1),w.transparent===!0&&w.side===pi&&w.forceSinglePass===!1?(w.side=Ri,w.needsUpdate=!0,_s(w,K,nt),w.side=$s,w.needsUpdate=!0,_s(w,K,nt),w.side=pi):_s(w,K,nt)}this.compile=function(w,K,yt=null){yt===null&&(yt=w),rt!==null&&rt.renderStart(w,K,yt),U=At.get(yt),U.init(K),P.push(U),yt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(K.layers)&&(U.pushLight(dt),dt.castShadow&&U.pushShadow(dt))}),w!==yt&&w.traverseVisible(function(dt){dt.isLight&&dt.layers.test(K.layers)&&(U.pushLight(dt),dt.castShadow&&U.pushShadow(dt))}),U.setupLights(),rt!==null&&rt.updateLights(U.state.lightsArray),Ee=this.localClippingEnabled,ie=Ct.init(this.clippingPlanes,Ee),ie===!0&&Ct.setGlobalState(this.clippingPlanes,K),rt!==null&&Kt.render(U.state.shadowsArray,yt,K);let nt=new Set;return w.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Xt=dt.material;if(Xt)if(Array.isArray(Xt))for(let ge=0;ge<Xt.length;ge++){let ne=Xt[ge];ya(ne,yt,K,dt),nt.add(ne)}else ya(Xt,yt,K,dt),nt.add(Xt)}),U=P.pop(),rt!==null&&rt.renderEnd(),nt},this.compileAsync=function(w,K,yt=null){let nt=this.compile(w,K,yt);return new Promise(dt=>{function Xt(){if(nt.forEach(function(ge){let ae=We.get(ge).currentProgram;(ae===void 0||ae.isReady())&&nt.delete(ge)}),nt.size===0){dt(w);return}setTimeout(Xt,10)}lt.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let fo=null;function Si(w){fo&&fo(w)}function po(){cs.stop()}function Ma(){cs.start()}let cs=new Df;cs.setAnimationLoop(Si),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(w){fo=w,Vt.setAnimationLoop(w),w===null?cs.stop():cs.start()},Vt.addEventListener("sessionstart",po),Vt.addEventListener("sessionend",Ma),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(tt===!0)return;rt!==null&&rt.renderStart(w,K);let yt=Vt.enabled===!0&&Vt.isPresenting===!0,nt=Q!==null&&(Ot===null||yt)&&Q.begin(X,Ot);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(K),K=Vt.getCamera()),w.isScene===!0&&w.onBeforeRender(X,w,K,Ot),U=At.get(w,P.length),U.init(K),U.state.textureUnits=Ht.getTextureUnits(),P.push(U),te.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?jt.setFromArrayCamera(K):Ut.setFromProjectionMatrix(te,Yi,K.reversedDepth),Ee=this.localClippingEnabled,ie=Ct.init(this.clippingPlanes,Ee),O=oe.get(w,x.length),O.init(),x.push(O),this.info.render.frame++,Vt.enabled===!0&&Vt.isPresenting===!0){let ge=X.xr.getDepthSensingMesh();ge!==null&&mo(ge,K,-1/0,X.sortObjects)}mo(w,K,0,X.sortObjects),O.finish(),rt!==null&&rt.updateLights(U.state.lightsArray),X.sortObjects===!0&&O.sort(Te,In),un=Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1,un&&$.addToRenderList(O,w),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Ct.beginShadows();let dt=U.state.shadowsArray;if(Kt.render(dt,w,K),ie===!0&&Ct.endShadows(),(nt&&Q.hasRenderPass())===!1){let ge=O.opaque,ne=O.transmissive;if(U.setupLights(),K.isArrayCamera){let ae=K.cameras;if(ne.length>0)for(let Pe=0,nn=ae.length;Pe<nn;Pe++){let dn=ae[Pe];vr(ge,ne,w,dn)}un&&$.render(w);for(let Pe=0,nn=ae.length;Pe<nn;Pe++){let dn=ae[Pe];Vi(O,w,dn,dn.viewport)}}else ne.length>0&&vr(ge,ne,w,K),un&&$.render(w),Vi(O,w,K)}Ot!==null&&mt===0&&(Ht.updateMultisampleRenderTarget(Ot),Ht.updateRenderTargetMipmap(Ot)),nt&&Q.end(X),w.isScene===!0&&w.onAfterRender(X,w,K),se.resetDefaultState(),gt=-1,It=null,P.pop(),P.length>0?(U=P[P.length-1],Ht.setTextureUnits(U.state.textureUnits),ie===!0&&Ct.setGlobalState(X.clippingPlanes,U.state.camera)):U=null,x.pop(),x.length>0?O=x[x.length-1]:O=null,rt!==null&&rt.renderEnd()};function mo(w,K,yt,nt){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)yt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)U.pushLight(w),w.castShadow&&U.pushShadow(w);else if(w.isSprite){let ge=K.isArrayCamera?jt:Ut;if(!w.frustumCulled||w.intersectsFrustum(ge)){nt&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(te);let ne=Gt.update(w),ae=w.material;ae.visible&&O.push(w,ne,ae,yt,Be.z,null,K)}}else if(w.isMesh||w.isLine||w.isPoints){let ge=K.isArrayCamera?jt:Ut;if(!w.frustumCulled||w.intersectsFrustum(ge)){let ne=Gt.update(w),ae=w.material;if(nt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),Be.copy(ne.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(te)),Array.isArray(ae)){let Pe=ne.groups;for(let nn=0,dn=Pe.length;nn<dn;nn++){let Ae=Pe[nn],an=ae[Ae.materialIndex];an&&an.visible&&O.push(w,ne,an,yt,Be.z,Ae,K)}}else ae.visible&&O.push(w,ne,ae,yt,Be.z,null,K)}}}let Xt=w.children;for(let ge=0,ne=Xt.length;ge<ne;ge++)mo(Xt[ge],K,yt,nt)}function Vi(w,K,yt,nt){let{opaque:dt,transmissive:Xt,transparent:ge}=w;U.setupLightsView(yt),ie===!0&&Ct.setGlobalState(X.clippingPlanes,yt),nt&&St.viewport(Nt.copy(nt)),dt.length>0&&yr(dt,K,yt),Xt.length>0&&yr(Xt,K,yt),ge.length>0&&yr(ge,K,yt),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function vr(w,K,yt,nt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[nt.id]===void 0){let Ae=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[nt.id]=new Ti(1,1,{generateMipmaps:!0,type:Ae?as:Ci,minFilter:os,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let Xt=U.state.transmissionRenderTarget[nt.id],ge=nt.viewport||Nt;Xt.setSize(ge.z*X.transmissionResolutionScale,ge.w*X.transmissionResolutionScale);let ne=X.getRenderTarget(),ae=X.getActiveCubeFace(),Pe=X.getActiveMipmapLevel();X.setRenderTarget(Xt),X.getClearColor(Et),ue=X.getClearAlpha(),ue<1&&X.setClearColor(16777215,.5),X.clear(),un&&$.render(yt);let nn=X.toneMapping;X.toneMapping=ps;let dn=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),U.setupLightsView(nt),ie===!0&&Ct.setGlobalState(X.clippingPlanes,nt),yr(w,yt,nt),Ht.updateMultisampleRenderTarget(Xt),Ht.updateRenderTargetMipmap(Xt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let an=0,Xn=K.length;an<Xn;an++){let Dn=K[an],{object:Sn,geometry:si,material:Ne,group:hi}=Dn;if(Ne.side===pi&&Sn.layers.test(nt.layers)){let yn=Ne.side;Ne.side=Ri,Ne.needsUpdate=!0,Is(Sn,yt,nt,si,Ne,hi),Ne.side=yn,Ne.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ht.updateMultisampleRenderTarget(Xt),Ht.updateRenderTargetMipmap(Xt))}X.setRenderTarget(ne,ae,Pe),X.setClearColor(Et,ue),dn!==void 0&&(nt.viewport=dn),X.toneMapping=nn}function yr(w,K,yt){let nt=K.isScene===!0?K.overrideMaterial:null;for(let dt=0,Xt=w.length;dt<Xt;dt++){let ge=w[dt],{object:ne,geometry:ae,group:Pe}=ge,nn=ge.material;nn.allowOverride===!0&&nt!==null&&(nn=nt),ne.layers.test(yt.layers)&&Is(ne,K,yt,ae,nn,Pe)}}function Is(w,K,yt,nt,dt,Xt){rt!==null&&dt.isNodeMaterial&&rt.setObject(w,dt),w.onBeforeRender(X,K,yt,nt,dt,Xt),w.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),dt.onBeforeRender(X,K,yt,nt,w,Xt),dt.transparent===!0&&dt.side===pi&&dt.forceSinglePass===!1?(dt.side=Ri,dt.needsUpdate=!0,X.renderBufferDirect(yt,K,nt,dt,w,Xt),dt.side=$s,dt.needsUpdate=!0,X.renderBufferDirect(yt,K,nt,dt,w,Xt),dt.side=pi):X.renderBufferDirect(yt,K,nt,dt,w,Xt),w.onAfterRender(X,K,yt,nt,dt,Xt)}function bi(w){let K=0;for(let yt of w)yt.texture!==null&&K++;return K}function _s(w,K,yt){K.isScene!==!0&&(K=pn);let nt=We.get(w),dt=U.state.lights,Xt=U.state.shadowsArray,ge=dt.state.version,ne=Lt.getParameters(w,dt.state,Xt,K,yt,U.state.lightProbeGridArray),ae=Lt.getProgramCacheKey(ne),Pe=nt.programs;nt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?K.environment:null,nt.fog=K.fog;let nn=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;nt.envMap=V.get(w.envMap||nt.environment,nn),nt.envMapRotation=nt.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,Pe===void 0&&(w.addEventListener("dispose",ze),Pe=new Map,nt.programs=Pe,nt.programVariants=new Map);let dn=Pe.get(ae);if(dn!==void 0){if(nt.currentProgram===dn&&nt.lightsStateVersion===ge)return Sa(w,ne),dn}else ne.uniforms=Lt.getUniforms(w),rt!==null&&w.isNodeMaterial&&rt.build(w,yt,ne),w.onBeforeCompile(ne,X),dn=Lt.acquireProgram(ne,ae),Pe.set(ae,dn),nt.uniforms=ne.uniforms;let Ae=nt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=Ct.uniform),Sa(w,ne),nt.needsLights=br(w),nt.lightsStateVersion=ge,nt.needsLights&&(Ae.ambientLightColor.value=dt.state.ambient,Ae.lightProbe.value=dt.state.probe,Ae.sunLights.value=dt.state.sun,Ae.sunLightShadows.value=dt.state.sunShadow,Ae.directionalLights.value=dt.state.directional,Ae.directionalLightShadows.value=dt.state.directionalShadow,Ae.spotLights.value=dt.state.spot,Ae.spotLightShadows.value=dt.state.spotShadow,Ae.rectAreaLights.value=dt.state.rectArea,Ae.ltc_1.value=dt.state.rectAreaLTC1,Ae.ltc_2.value=dt.state.rectAreaLTC2,Ae.pointLights.value=dt.state.point,Ae.pointLightShadows.value=dt.state.pointShadow,Ae.hemisphereLights.value=dt.state.hemi,Ae.sunShadowMatrix.value=dt.state.sunShadowMatrix,Ae.sunShadowCascade.value=dt.state.sunShadowCascade,Ae.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,Ae.spotLightMatrix.value=dt.state.spotLightMatrix,Ae.spotLightMap.value=dt.state.spotLightMap,Ae.pointShadowMatrix.value=dt.state.pointShadowMatrix),nt.numLightProbeGrids=bi(U.state.lightProbeGridArray),nt.currentProgram=dn,nt.uniformsList=null,dn}function Mr(w,K,yt,nt,dt){let Xt=We.get(w),ge=Xt.currentProgram.id+","+nt+","+dt,ne=Xt.programVariants.get(ge);return ne===void 0?(ne=_s(w,K,yt),Xt.programVariants.set(ge,ne)):(Xt.currentProgram=ne,Xt.uniformsList=null,Xt.outputColorSpace=nt,Xt.toneMapping=dt),ne}function go(w){if(w.uniformsList===null){let K=w.currentProgram.getUniforms();w.uniformsList=co.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function Sa(w,K){let yt=We.get(w);yt.outputColorSpace=K.outputColorSpace,yt.batching=K.batching,yt.batchingColor=K.batchingColor,yt.instancing=K.instancing,yt.instancingColor=K.instancingColor,yt.instancingMorph=K.instancingMorph,yt.skinning=K.skinning,yt.morphTargets=K.morphTargets,yt.morphNormals=K.morphNormals,yt.morphColors=K.morphColors,yt.morphTargetsCount=K.morphTargetsCount,yt.numClippingPlanes=K.numClippingPlanes,yt.numIntersection=K.numClipIntersection,yt.vertexAlphas=K.vertexAlphas,yt.vertexTangents=K.vertexTangents,yt.toneMapping=K.toneMapping}function Sr(w,K,yt,nt,dt){K.isScene!==!0&&(K=pn),Ht.resetTextureUnits();let Xt=K.fog,ge=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?K.environment:null,ne=Ot===null?X.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:xn.workingColorSpace,ae=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Pe=V.get(nt.envMap||ge,ae),nn=nt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,dn=!!yt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ae=!!yt.morphAttributes.position,an=!!yt.morphAttributes.normal,Xn=!!yt.morphAttributes.color,Dn=ps;nt.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(Dn=X.toneMapping);let Sn=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,si=Sn!==void 0?Sn.length:0,Ne=We.get(nt),hi=U.state.lights;if(ie===!0&&(Ee===!0||w!==It)){let Fn=w===It&&nt.id===gt;Ct.setState(nt,w,Fn)}let yn=!1,mi=!1;nt.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==hi.state.version||dt.isBatchedMesh&&Ne.batching===!1||!dt.isBatchedMesh&&Ne.batching===!0||dt.isBatchedMesh&&Ne.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&Ne.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&Ne.instancing===!1||!dt.isInstancedMesh&&Ne.instancing===!0||dt.isSkinnedMesh&&Ne.skinning===!1||!dt.isSkinnedMesh&&Ne.skinning===!0||dt.isInstancedMesh&&Ne.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Ne.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Ne.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Ne.instancingMorph===!1&&dt.morphTexture!==null||Ne.envMap!==Pe||nt.fog===!0&&Ne.fog!==Xt||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Ct.numPlanes||Ne.numIntersection!==Ct.numIntersection)||Ne.vertexAlphas!==nn||Ne.vertexTangents!==dn||Ne.morphTargets!==Ae||Ne.morphNormals!==an||Ne.morphColors!==Xn||Ne.morphTargetsCount!==si||Ne.numLightProbeGrids!==bi(U.state.lightProbeGridArray)?yn=!0:(Ne.outputColorSpace!==ne||Ne.toneMapping!==Dn)&&(mi=!0):(yn=!0,Ne.__version=nt.version);let zn=Ne.currentProgram;(yn===!0||mi===!0)&&(zn=mi===!0?Mr(nt,K,dt,ne,Dn):_s(nt,K,dt),rt&&nt.isNodeMaterial&&rt.onUpdateProgram(nt,zn,Ne));let hs=!1,he=!1,xs=!1,gn=zn.getUniforms(),$n=Ne.uniforms;if(St.useProgram(zn.program)&&(hs=!0,he=!0,xs=!0),nt.id!==gt&&(gt=nt.id,he=!0),hs||It!==w){St.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),gn.setValue(et,"projectionMatrix",w.projectionMatrix),gn.setValue(et,"viewMatrix",w.matrixWorldInverse);let An=gn.map.cameraPosition;An!==void 0&&An.setValue(et,en.setFromMatrixPosition(w.matrixWorld)),Bt.logarithmicDepthBuffer&&gn.setValue(et,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&gn.setValue(et,"isOrthographic",w.isOrthographicCamera===!0),It!==w&&(It=w,he=!0,xs=!0)}if(Ne.needsLights&&(hi.state.sunShadowMap.length>0&&gn.setValue(et,"sunShadowMap",hi.state.sunShadowMap,Ht),hi.state.directionalShadowMap.length>0&&gn.setValue(et,"directionalShadowMap",hi.state.directionalShadowMap,Ht),hi.state.spotShadowMap.length>0&&gn.setValue(et,"spotShadowMap",hi.state.spotShadowMap,Ht),hi.state.pointShadowMap.length>0&&gn.setValue(et,"pointShadowMap",hi.state.pointShadowMap,Ht)),dt.isSkinnedMesh){gn.setOptional(et,dt,"bindMatrix"),gn.setOptional(et,dt,"bindMatrixInverse");let Fn=dt.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),gn.setValue(et,"boneTexture",Fn.boneTexture,Ht))}dt.isBatchedMesh&&(gn.setOptional(et,dt,"batchingTexture"),gn.setValue(et,"batchingTexture",dt._matricesTexture,Ht),gn.setOptional(et,dt,"batchingIdTexture"),gn.setValue(et,"batchingIdTexture",dt._indirectTexture,Ht),gn.setOptional(et,dt,"batchingColorTexture"),dt._colorsTexture!==null&&gn.setValue(et,"batchingColorTexture",dt._colorsTexture,Ht));let je=yt.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&Rt.update(dt,yt,zn),(he||Ne.receiveShadow!==dt.receiveShadow)&&(Ne.receiveShadow=dt.receiveShadow,gn.setValue(et,"receiveShadow",dt.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&K.environment!==null&&($n.envMapIntensity.value=K.environmentIntensity),$n.dfgLUT!==void 0&&($n.dfgLUT.value=k1()),he){if(gn.setValue(et,"toneMappingExposure",X.toneMappingExposure),Ne.needsLights&&Ei($n,xs),Xt&&nt.fog===!0&&Jt.refreshFogUniforms($n,Xt),Jt.refreshMaterialUniforms($n,nt,ce,Oe,U.state.transmissionRenderTarget[w.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Fn=M,An=0;for(let ri of U.state.lightProbeGridArray)ri.texture!==null&&(Fn.textures[An]=ri.texture,Fn.min[An]=ri.boundingBox.min,Fn.max[An]=ri.boundingBox.max,Fn.resolution[An]=ri.resolution,An++);for(let ri in Fn)Fn[ri].length=An;$n.probesSH.value=Fn.textures,$n.probesMin.value=Fn.min,$n.probesMax.value=Fn.max,$n.probesResolution.value=Fn.resolution}co.upload(et,go(Ne),$n,Ht)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(co.upload(et,go(Ne),$n,Ht),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&gn.setValue(et,"center",dt.center),gn.setValue(et,"modelViewMatrix",dt.modelViewMatrix),gn.setValue(et,"normalMatrix",dt.normalMatrix),gn.setValue(et,"modelMatrix",dt.matrixWorld),nt.uniformsGroups!==void 0){let Fn=nt.uniformsGroups;for(let An=0,ri=Fn.length;An<ri;An++){let Er=Fn[An];Ue.update(Er,zn),Ue.bind(Er,zn)}}return zn}function Ei(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.sunLights.needsUpdate=K,w.sunLightShadows.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function br(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Mt},this.getActiveMipmapLevel=function(){return mt},this.getRenderTarget=function(){return Ot},this.setRenderTargetTextures=function(w,K,yt){let nt=We.get(w);nt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),We.get(w.texture).__webglTexture=K,We.get(w.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:yt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,K){let yt=We.get(w);yt.__webglFramebuffer=K,yt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(w,K=0,yt=0){Ot=w,Mt=K,mt=yt;let nt=null,dt=!1,Xt=!1;if(w){let ne=We.get(w);if(ne.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(et.FRAMEBUFFER,ne.__webglFramebuffer),Nt.copy(w.viewport),be.copy(w.scissor),He=w.scissorTest,St.viewport(Nt),St.scissor(be),St.setScissorTest(He),gt=-1;return}else if(ne.__webglFramebuffer===void 0)Ht.setupRenderTarget(w);else if(ne.__hasExternalTextures)Ht.rebindTextures(w,We.get(w.texture).__webglTexture,We.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let nn=w.depthTexture;if(ne.__boundDepthTexture!==nn){if(nn!==null&&We.has(nn)&&(w.width!==nn.image.width||w.height!==nn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(w)}}let ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Xt=!0);let Pe=We.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pe[K])?nt=Pe[K][yt]:nt=Pe[K],dt=!0):w.samples>0&&Ht.useMultisampledRTT(w)===!1?nt=We.get(w).__webglMultisampledFramebuffer:Array.isArray(Pe)?nt=Pe[yt]:nt=Pe,Nt.copy(w.viewport),be.copy(w.scissor),He=w.scissorTest}else Nt.copy(Xe).multiplyScalar(ce).floor(),be.copy(Qe).multiplyScalar(ce).floor(),He=ln;if(yt!==0&&(nt=xt),St.bindFramebuffer(et.FRAMEBUFFER,nt)&&St.drawBuffers(w,nt),St.viewport(Nt),St.scissor(be),St.setScissorTest(He),dt){let ne=We.get(w.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+K,ne.__webglTexture,yt)}else if(Xt){let ne=K;for(let ae=0;ae<w.textures.length;ae++){let Pe=We.get(w.textures[ae]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+ae,Pe.__webglTexture,yt,ne)}}else if(w!==null&&yt!==0){let ne=We.get(w.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,ne.__webglTexture,yt)}gt=-1};function Qi(w){let K=We.get(w);return(K.__readFormat!==w.format||K.__readType!==w.type)&&(K.__readFormat=w.format,K.__readType=w.type,K.__formatReadable=Bt.textureFormatReadable(w.format),K.__typeReadable=Bt.textureTypeReadable(w.type)),K}this.readRenderTargetPixels=function(w,K,yt,nt,dt,Xt,ge,ne=0){if(!(w&&w.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(ae=ae[ge],Array.isArray(ae)&&(ae=ae[0])),ae){St.bindFramebuffer(et.FRAMEBUFFER,ae);try{let Pe=w.textures[ne],nn=Pe.format,dn=Pe.type;w.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ne);let Ae=Qi(Pe);if(Ae.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-nt&&yt>=0&&yt<=w.height-dt&&et.readPixels(K,yt,nt,dt,qt.convert(nn),qt.convert(dn),Xt)}finally{let Pe=Ot!==null?We.get(Ot).__webglFramebuffer:null;St.bindFramebuffer(et.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,K,yt,nt,dt,Xt,ge,ne=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(ae=ae[ge],Array.isArray(ae)&&(ae=ae[0])),ae)if(K>=0&&K<=w.width-nt&&yt>=0&&yt<=w.height-dt){St.bindFramebuffer(et.FRAMEBUFFER,ae);let Pe=w.textures[ne],nn=Pe.format,dn=Pe.type;w.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ne);let Ae=Qi(Pe);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,an),et.bufferData(et.PIXEL_PACK_BUFFER,Xt.byteLength,et.STREAM_READ),et.readPixels(K,yt,nt,dt,qt.convert(nn),qt.convert(dn),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);let Xn=Ot!==null?We.get(Ot).__webglFramebuffer:null;St.bindFramebuffer(et.FRAMEBUFFER,Xn);let Dn=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Qd(et,Dn,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,an),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Xt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(an),et.deleteSync(Dn),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,K=null,yt=0){let nt=Math.pow(2,-yt),dt=Math.floor(w.image.width*nt),Xt=Math.floor(w.image.height*nt),ge=K!==null?K.x:0,ne=K!==null?K.y:0;Ht.setTexture2D(w,0),et.copyTexSubImage2D(et.TEXTURE_2D,yt,0,0,ge,ne,dt,Xt),St.unbindTexture()},this.copyTextureToTexture=function(w,K,yt=null,nt=null,dt=0,Xt=0){let ge,ne,ae,Pe,nn,dn,Ae,an,Xn,Dn=w.isCompressedTexture?w.mipmaps[Xt]:w.image;if(yt!==null)ge=yt.max.x-yt.min.x,ne=yt.max.y-yt.min.y,ae=yt.isBox3?yt.max.z-yt.min.z:1,Pe=yt.min.x,nn=yt.min.y,dn=yt.isBox3?yt.min.z:0;else{let gn=Math.pow(2,-dt);ge=Math.floor(Dn.width*gn),ne=Math.floor(Dn.height*gn),w.isDataArrayTexture?ae=Dn.depth:w.isData3DTexture?ae=Math.floor(Dn.depth*gn):ae=1,Pe=0,nn=0,dn=0}nt!==null?(Ae=nt.x,an=nt.y,Xn=nt.z):(Ae=0,an=0,Xn=0);let Sn=qt.convert(K.format),si=qt.convert(K.type),Ne;K.isData3DTexture?(Ht.setTexture3D(K,0),Ne=et.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ht.setTexture2DArray(K,0),Ne=et.TEXTURE_2D_ARRAY):(Ht.setTexture2D(K,0),Ne=et.TEXTURE_2D),St.activeTexture(et.TEXTURE0),St.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,K.flipY),St.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),St.pixelStorei(et.UNPACK_ALIGNMENT,K.unpackAlignment);let hi=St.getParameter(et.UNPACK_ROW_LENGTH),yn=St.getParameter(et.UNPACK_IMAGE_HEIGHT),mi=St.getParameter(et.UNPACK_SKIP_PIXELS),zn=St.getParameter(et.UNPACK_SKIP_ROWS),hs=St.getParameter(et.UNPACK_SKIP_IMAGES);St.pixelStorei(et.UNPACK_ROW_LENGTH,Dn.width),St.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Dn.height),St.pixelStorei(et.UNPACK_SKIP_PIXELS,Pe),St.pixelStorei(et.UNPACK_SKIP_ROWS,nn),St.pixelStorei(et.UNPACK_SKIP_IMAGES,dn);let he=w.isDataArrayTexture||w.isData3DTexture,xs=K.isDataArrayTexture||K.isData3DTexture;if(w.isDepthTexture){let gn=We.get(w),$n=We.get(K),je=We.get(gn.__renderTarget),Fn=We.get($n.__renderTarget);St.bindFramebuffer(et.READ_FRAMEBUFFER,je.__webglFramebuffer),St.bindFramebuffer(et.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let An=0;An<ae;An++)he&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,We.get(w).__webglTexture,dt,dn+An),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,We.get(K).__webglTexture,Xt,Xn+An)),et.blitFramebuffer(Pe,nn,Pe+ge,nn+ne,Ae,an,Ae+ge,an+ne,et.DEPTH_BUFFER_BIT,et.NEAREST);St.bindFramebuffer(et.READ_FRAMEBUFFER,null),St.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(dt!==0||w.isRenderTargetTexture||We.has(w)){let gn=We.get(w),$n=We.get(K);St.bindFramebuffer(et.READ_FRAMEBUFFER,j),St.bindFramebuffer(et.DRAW_FRAMEBUFFER,pt);for(let je=0;je<ae;je++)he?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,gn.__webglTexture,dt,dn+je):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,gn.__webglTexture,dt),xs?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,$n.__webglTexture,Xt,Xn+je):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,$n.__webglTexture,Xt),dt!==0?et.blitFramebuffer(Pe,nn,Pe+ge,nn+ne,Ae,an,Ae+ge,an+ne,et.COLOR_BUFFER_BIT,et.NEAREST):xs?et.copyTexSubImage3D(Ne,Xt,Ae,an,Xn+je,Pe,nn,ge,ne):et.copyTexSubImage2D(Ne,Xt,Ae,an,Pe,nn,ge,ne);St.bindFramebuffer(et.READ_FRAMEBUFFER,null),St.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else xs?w.isDataTexture||w.isData3DTexture?et.texSubImage3D(Ne,Xt,Ae,an,Xn,ge,ne,ae,Sn,si,Dn.data):K.isCompressedArrayTexture?et.compressedTexSubImage3D(Ne,Xt,Ae,an,Xn,ge,ne,ae,Sn,Dn.data):et.texSubImage3D(Ne,Xt,Ae,an,Xn,ge,ne,ae,Sn,si,Dn):w.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Xt,Ae,an,ge,ne,Sn,si,Dn.data):w.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Xt,Ae,an,Dn.width,Dn.height,Sn,Dn.data):et.texSubImage2D(et.TEXTURE_2D,Xt,Ae,an,ge,ne,Sn,si,Dn);St.pixelStorei(et.UNPACK_ROW_LENGTH,hi),St.pixelStorei(et.UNPACK_IMAGE_HEIGHT,yn),St.pixelStorei(et.UNPACK_SKIP_PIXELS,mi),St.pixelStorei(et.UNPACK_SKIP_ROWS,zn),St.pixelStorei(et.UNPACK_SKIP_IMAGES,hs),Xt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&et.generateMipmap(Ne),St.unbindTexture()},this.initRenderTarget=function(w){We.get(w).__webglFramebuffer===void 0&&Ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ht.setTextureCube(w,0):w.isData3DTexture?Ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ht.setTexture2DArray(w,0):Ht.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){Mt=0,mt=0,Ot=null,St.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(t),e.unpackColorSpace=xn._getUnpackColorSpace()}};var Wf={type:"change"},pu={type:"start"},qf={type:"end"},Cc=new or,Xf=new Fi,G1=Math.cos(70*bc.DEG2RAD),ii=new W,Pi=2*Math.PI,Tn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fu=1e-6,Pc=class extends oa{constructor(t,e=null){super(t,e),this.state=Tn.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:Ks.ROTATE,TWO:Ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Kn,this._lastTargetPosition=new W,this._quat=new Kn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zs,this._sphericalDelta=new Zs,this._scale=1,this._panOffset=new W,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new W,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=X1.bind(this),this._onPointerDown=W1.bind(this),this._onPointerUp=q1.bind(this),this._onContextMenu=Q1.bind(this),this._onMouseWheel=J1.bind(this),this._onKeyDown=K1.bind(this),this._onTouchStart=$1.bind(this),this._onTouchMove=j1.bind(this),this._onMouseDown=Y1.bind(this),this._onMouseMove=Z1.bind(this),this._interceptControlDown=tv.bind(this),this._interceptControlUp=ev.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Tn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wf),this.update(),this.state=Tn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ii.copy(e).sub(this.target),ii.applyQuaternion(this._quat),this._spherical.setFromVector3(ii),this.autoRotate&&this.state===Tn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pi:n>Math.PI&&(n-=Pi),s<-Math.PI?s+=Pi:s>Math.PI&&(s-=Pi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ii.setFromSpherical(this._spherical),ii.applyQuaternion(this._quatInverse),e.copy(this.target).add(ii),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ii.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new W(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ii.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Cc.origin.copy(this.object.position),Cc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cc.direction))<G1?this.object.lookAt(this.target):(Xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cc.intersectPlane(Xf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fu||this._lastTargetPosition.distanceToSquared(this.target)>fu?(this.dispatchEvent(Wf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pi/60*this.autoRotateSpeed*t:Pi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ii.setFromMatrixColumn(e,0),ii.multiplyScalar(-t),this._panOffset.add(ii)}_panUp(t,e){this.screenSpacePanning===!0?ii.setFromMatrixColumn(e,1):(ii.setFromMatrixColumn(e,0),ii.crossVectors(this.object.up,ii)),ii.multiplyScalar(t),this._panOffset.add(ii)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ii.copy(s).sub(this.target);let r=ii.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function W1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function X1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function q1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qf),this.state=Tn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Y1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Tn.DOLLY;break;case Js.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tn.ROTATE}break;case Js.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tn.PAN}break;default:this.state=Tn.NONE}this.state!==Tn.NONE&&this.dispatchEvent(pu)}function Z1(i){switch(this.state){case Tn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Tn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Tn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function J1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Tn.NONE||(i.preventDefault(),this.dispatchEvent(pu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qf))}function K1(i){this.enabled!==!1&&this._handleKeyDown(i)}function $1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ks.ROTATE:if(this.enableRotate===!1){this.state=Tn.NONE;break}this._handleTouchStartRotate(i),this.state=Tn.TOUCH_ROTATE;break;case Ks.PAN:if(this.enablePan===!1){this.state=Tn.NONE;break}this._handleTouchStartPan(i),this.state=Tn.TOUCH_PAN;break;default:this.state=Tn.NONE}break;case 2:switch(this.touches.TWO){case Ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Tn.TOUCH_DOLLY_PAN;break;case Ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Tn.TOUCH_DOLLY_ROTATE;break;default:this.state=Tn.NONE}break;default:this.state=Tn.NONE}this.state!==Tn.NONE&&this.dispatchEvent(pu)}function j1(i){switch(this._trackPointer(i),this.state){case Tn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Tn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Tn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Tn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Tn.NONE}}function Q1(i){this.enabled!==!1&&i.preventDefault()}function tv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ev(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ji(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let M=0;M<s;M++)r[3*M+0]=n.getX(M),r[3*M+1]=n.getY(M),r[3*M+2]=n.getZ(M)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let M=0;M<l;M++){let O=9*M,U=r[O+0],x=r[O+1],P=r[O+2],Q=r[O+3],X=r[O+4],tt=r[O+5],rt=r[O+6],xt=r[O+7],j=r[O+8],pt=rt-Q,Mt=xt-X,mt=j-tt,Ot=U-Q,gt=x-X,It=P-tt,Nt=Mt*It-mt*gt,be=mt*Ot-pt*It,He=pt*gt-Mt*Ot,Et=1/(Math.sqrt(Nt*Nt+be*be+He*He)||1);c[3*M+0]=Nt*Et,c[3*M+1]=be*Et,c[3*M+2]=He*Et}let h=new Int32Array(s),f=new Float64Array(s*3),u=1;for(;u<s*2;)u<<=1;let d=u-1,v=new Int32Array(u),C=0;for(let M=0;M<s;M++){let O=3*M,U=Math.trunc(r[O+0]*a),x=Math.trunc(r[O+1]*a),P=Math.trunc(r[O+2]*a),Q=(Math.imul(U,73856093)^Math.imul(x,19349663)^Math.imul(P,83492791))&d;for(;;){let X=v[Q];if(X===0){let rt=3*C;f[rt+0]=U,f[rt+1]=x,f[rt+2]=P,v[Q]=C+1,h[M]=C++;break}let tt=3*(X-1);if(f[tt+0]===U&&f[tt+1]===x&&f[tt+2]===P){h[M]=X-1;break}Q=Q+1&d}}let p=new Int32Array(C+1);for(let M=0;M<s;M++)p[h[M]+1]++;for(let M=0;M<C;M++)p[M+1]+=p[M];let m=new Int32Array(s),S=p.slice(0,C);for(let M=0;M<l;M++){let O=3*M;m[S[h[O+0]]++]=M,m[S[h[O+1]]++]=M,m[S[h[O+2]]++]=M}let I=new Float32Array(s*3);for(let M=0;M<l;M++){let O=3*M,U=c[O+0],x=c[O+1],P=c[O+2];for(let Q=0;Q<3;Q++){let X=O+Q,tt=h[X],rt=0,xt=0,j=0;for(let Mt=p[tt],mt=p[tt+1];Mt<mt;Mt++){let Ot=3*m[Mt],gt=c[Ot+0],It=c[Ot+1],Nt=c[Ot+2];U*gt+x*It+P*Nt>o&&(rt+=gt,xt+=It,j+=Nt)}let pt=1/(Math.sqrt(rt*rt+xt*xt+j*j)||1);I[3*X+0]=rt*pt,I[3*X+1]=xt*pt,I[3*X+2]=j*pt}}return e.setAttribute("normal",new Jn(I,3,!1)),e}var xr=document.getElementById("stage"),Yf=document.getElementById("msg"),Zf={r0:["\u4E0B\u306E\u5E83\u3055",3.2,2.4,4],rw:["\u304F\u3073\u308C\u306E\u7D30\u3055",2.8,1.8,3.6],hw:["\u304F\u3073\u308C\u306E\u9AD8\u3055",.7,.3,3],rt:["\u4E0A\u306E\u5E83\u3055",3.8,2.6,5],f1:["1.5\u968E\u306E\u9AD8\u3055",2.2,1.4,3.2],f2:["2\u968E\u306E\u9AD8\u3055",4.2,2.4,5.5],h:["\u88CF\u30C6\u30E9\u30B9\u306E\u9AD8\u3055",5.2,3.2,7],sw:["\u968E\u6BB5\u306E\u5E83\u3055",.9,.4,1.2,.02],sd:["\u968E\u6BB5\u306E\u5965\u884C\u304D",.31,.17,.39,.02],rp:["\u5186\u3044\u53F0\u306E\u5E83\u3055",1.7,1,2],ht:["\u9418\u697C\u306E\u9AD8\u3055",6.6,3.5,7.5]},De={},nv=()=>{for(let i in Zf)De[i]=Zf[i][1]};nv();try{let It=function(g,_,y,A,T,B){let Z=_.elements,H=Math.floor(K(Z[12]*7.3,Z[13]*5.1,Z[14]*9.7)*64),F=g[0]==="w",q=pt[F?"wood":g](H).map((L,N)=>N<2?L+(N&&F?.003:0)+.0015:L-(N===3&&F?.008:.003));return F?(q[0]=K(Z[14],Z[12],3),q[2]=Math.max(y,A,T)/3.4):g==="stone"&&H%2&&(q[0]+=q[2],q[2]*=-1),B&&(q[1]+=q[3],q[3]*=-1),[q,g==="slate"?1:g==="wood"?2:g==="woodx"?3:0]},Ln=function(g,_,y,A,T,B=0,Z=0){let H=y-_>=360,F=Math.max(2,Math.ceil((y-_)/4)),q=[A,...g===St&&De.hw>A+.01&&De.hw<T-.01?[De.hw]:[],T],L=[],N=(...R)=>{for(let z of R)L.push(...z)},k=R=>[B,R,Z],D=(R,z)=>{let[Y,J]=Bt(g(R),_+(y-_)*z/F);return[B+Y,R,Z+J]};for(let R=0;R<F;R++){for(let z=0;z<q.length-1;z++){let[Y,J]=[q[z],q[z+1]];N(D(Y,R),D(Y,R+1),D(J,R+1),D(Y,R),D(J,R+1),D(J,R))}N(k(T),D(T,R),D(T,R+1)),N(k(A),D(A,R+1),D(A,R))}if(!H)for(let R=0;R<q.length-1;R++){let[z,Y]=[q[R],q[R+1]];N(k(z),D(z,0),D(Y,0),k(z),D(Y,0),k(Y)),N(k(z),D(Y,F),D(z,F),k(z),k(Y),D(Y,F))}let G=new mn;return G.setAttribute("position",new Ie(L,3)),G.computeVertexNormals(),ji(G,.35)},We=function(g,_,y,A,T,B=96){let Z=[],H=(q,L)=>{let N=q%B*360/B,[k,D]=Bt(g(N),N);return[_+k,L,y+D]};for(let q=0;q<B;q++){let L=H(q,A),N=H(q+1,A),k=H(q+1,T),D=H(q,T);Z.push(...L,...N,...k,...L,...k,...D,_,T,y,...D,...k,_,A,y,...N,...L)}let F=new mn;return F.setAttribute("position",new Ie(Z,3)),F.computeVertexNormals(),ji(F,.35)},Gt=function(g,_,y,A,T,B){let Z=new rs(1,1,1,4,1),H=Z.attributes.position,F=ct(1,1,1),q=F.attributes.position;for(let L=0;L<q.count;L++){let N=q.getY(L)>0;q.setXYZ(L,q.getX(L)*(N?y:g),N?B:T,q.getZ(L)*(N?A:_))}return Z.dispose(),F.computeVertexNormals(),F},Lt=function(g,_,y,A){let T=[-g/2,y,_/2],B=[g/2,y,_/2],Z=[0,y+A,_/2],H=[-g/2,y,-_/2],F=[g/2,y,-_/2],q=[0,y+A,-_/2],L=[T,B,Z,F,H,q,T,Z,q,T,q,H,B,F,q,B,q,Z,T,H,F,T,F,B].flat(),N=new mn;return N.setAttribute("position",new Ie(L,3)),N.computeVertexNormals(),N},At=function(g,_,y,A,T,B,Z,H,F=0,q=0){for(let L of Z.r)Ht(g,oe(new ta(y,L[1],6,H*Math.max(3,Math.ceil((T-A)/H/4)),(T-A)*lt),H,N=>[y+A,L[0]*9+g,N*3.7+1]),_===te?en:_,N=>{N.rotation.set(-Math.PI/2,0,(A-90)*lt),N.position.set(F,B+L[0],q)});for(let L=0;L<=H;L++){let N=A+(T-A)*L/H,[k,D]=Bt(y,N);Ct(g,F+k,B,q+D,N,Z)}},qt=function(g,_,y,A,T){let B=Math.max(3,Math.ceil((A-y)/2.5)),Z=g.length,H=[],F=(N,k)=>{let D=y+(A-y)*N/B,[G,R]=g[k%Z],z=.005*nt(D*.35+k*3,R*9,_),[Y,J]=Bt(_+G+z,D);return[Y,T+R+z,J]},q=N=>{let[k,D]=Bt(_,y+(A-y)*N/B);return[k,T+g.reduce((G,R)=>G+R[1],0)/Z,D]};for(let N=0;N<Z;N++){for(let k=0;k<B;k++)H.push(...F(k,N),...F(k+1,N),...F(k+1,N+1),...F(k,N),...F(k+1,N+1),...F(k,N+1));H.push(...q(0),...F(0,N),...F(0,N+1),...q(B),...F(B,N+1),...F(B,N))}let L=new mn;return L.setAttribute("position",new Ie(H,3)),L.computeVertexNormals(),ji(L,.45)},se=function(g,_,y,A,T){let B=_*(A-y)*lt,Z=Math.max(2,Math.round(B/1.28)),H=(A-y)/Z,F=Math.SQRT2,q=R=>{let z=b(R.map(([Y,J])=>[Y*F,J]),4);return z.rotateY(Math.PI/4),z},L=(R,z)=>{let Y=new Cs(R,ee,z.length);z.forEach((J,st)=>Y.setMatrixAt(st,J)),Y.castShadow=Y.receiveShadow=!0,Y.userData.kit=1,Y.frustumCulled=!1,et[g-1].add(Y)},N=(R,z=1)=>{let[Y,J]=Bt(_,R);return he([Y,T,J],[0,R*lt]).multiply(new Fe().makeScale(z,1,z))},k=[],D=[],G=.09/_/lt;for(let R=0;R<=Z;R++)k.push(N(y+H*R));for(let R=0;R<Z;R++){let z=y+H*R+G,Y=y+H*(R+1)-G,J=Math.max(2,Math.round(_*(Y-z)*lt/.235));Ht(g,qt([[-.105,-.02],[.105,-.02],[.105,.08],[.082,.11],[-.082,.11],[-.105,.08]],_,z,Y,T),ee),Ht(g,qt([[-.078,.52],[.078,.52],[.082,.55],[.112,.565],[.112,.605],[.088,.63],[-.088,.63],[-.112,.605],[-.112,.565],[-.082,.55]],_,z,Y,T),ee);for(let st=0;st<J;st++){let it=z+(Y-z)*(st+.5)/J;D.push(N(it,1+.05*(K(it,R,st)-.5)))}}L(q([[0,-.02],[.128,-.02],[.128,.1],[.104,.125],[.104,.6],[.118,.615],[.118,.638],[.142,.655],[.142,.705],[.118,.73],[0,.742]]),k),L(V([[0,.1],[.06,.1],[.06,.135],[.04,.148],[.036,.162],[.052,.19],[.069,.235],[.067,.285],[.048,.345],[.032,.395],[.03,.43],[.045,.442],[.045,.458],[.033,.468],[.058,.485],[.058,.53],[0,.53]],14),D),L(V([[0,.72],[.062,.72],[.062,.745],[.036,.758],[.036,.772],...[...Array(9)].map((R,z)=>{let Y=(-62+152*z/8)*lt;return[Math.max(0,.096*Math.cos(Y)),.858+.096*Math.sin(Y)]})],18),[k[0],k[Z]])},jn=function(g,_,y){let A=Math.min(.03,Math.min(g,_,y)*.24),T=g/2,B=_/2,Z=y/2,H=[],F=(R,z,Y,J)=>[[R*(J===0?T:T-A),z*(J===1?B:B-A),Y*(J===2?Z:Z-A)]][0],q=(...R)=>{let z=new W(...R[1]).sub(new W(...R[0])).cross(new W(...R[2]).sub(new W(...R[0]))),Y=[0,1,2].map(J=>R[0][J]+R[1][J]+R[2][J]);z.x*Y[0]+z.y*Y[1]+z.z*Y[2]<0&&([R[1],R[2]]=[R[2],R[1]]),H.push(...R.flat())},L=(R,z,Y,J)=>{q(R,z,Y),q(R,Y,J)};for(let R of[1,-1]){L(F(R,-1,-1,0),F(R,1,-1,0),F(R,1,1,0),F(R,-1,1,0)),L(F(-1,R,-1,1),F(1,R,-1,1),F(1,R,1,1),F(-1,R,1,1)),L(F(-1,-1,R,2),F(1,-1,R,2),F(1,1,R,2),F(-1,1,R,2));for(let z of[1,-1]){L(F(R,z,-1,0),F(R,z,1,0),F(R,z,1,1),F(R,z,-1,1)),L(F(R,-1,z,0),F(R,1,z,0),F(R,1,z,2),F(R,-1,z,2)),L(F(-1,R,z,1),F(1,R,z,1),F(1,R,z,2),F(-1,R,z,2));for(let Y of[1,-1])q(F(R,z,Y,0),F(R,z,Y,1),F(R,z,Y,2))}}let N=[],k=Math.min(g,_,y)>.09?.013:.005,D=g*7+_*13+y*3;for(let R=0;R<H.length;R+=9){let z=[0,3,6].map(it=>H.slice(R+it,R+it+3)),Y=new W(...z[1]).sub(new W(...z[0])).cross(new W(...z[2]).sub(new W(...z[0]))),J=[Math.abs(Y.x),Math.abs(Y.y),Math.abs(Y.z)],st=J.indexOf(Math.max(...J));for(let it of z){let ot=it[0]/g+.5,ft=it[1]/_+.5,wt=it[2]/y+.5;N.push(...st===2?[ot,ft]:st===0?[wt,ft]:[ot,wt])}}for(let R=0;R<H.length;R+=3){let[z,Y,J]=H.slice(R,R+3);for(let st=0;st<3;st++)H[R+st]+=k*nt(z*3.1+D+st*5,Y*3.1+st*3,J*3.1+D)}let G=new mn;return G.setAttribute("position",new Ie(H,3)),G.setAttribute("uv",new Ie(N,2)),G.computeVertexNormals(),G},Si=function(g,_,y,A,T,B,Z,H){if(Rt){E(),E();return}let F=ki(_,.12),q=ki(y,.05),L=ki(A,.12),N=[F,q,L].map(it=>it.toFixed(2)).join("_"),k=g+"|"+N;Ue.has(N)||Ue.set(N,jn(F,q,L)),Vt.has(k)||Vt.set(k,{l:g,key:N,m:[],c:[],t:[],k:[]});let D=new Fe().compose(new W(...T),fo.setFromEuler(ya.set(B[0],B[1],B[2]||0,"YXZ")),new W(_/F,y/q,A/L));H&&D.premultiply(H);let G=Vt.get(k),[R,z]=It(Mt,D,_,y,A,mt);G.t.push(...R),G.k.push($||z),G.m.push(D);let Y=E(-.03,.03),J=E(-.035,.035),st=D.elements;G.c.push(Mt[0]==="w"?_s(Is||Mr[Z]||"beam",st[12],st[13],st[14]).offsetHSL(0,Y*.6,J*.6):new xe(Z).offsetHSL(0,Y,J))},Sr=function(g,_,y,A,T,B,Z=1){let H=_.map(st=>new W(...st)),F=new W(...T),q=H.length,L=H.map((st,it)=>{let ot=H[Math.min(q-1,it+1)].clone().sub(H[Math.max(0,it-1)]).normalize(),ft=new W().crossVectors(F,ot).normalize(),wt=new W().crossVectors(ot,ft).normalize(),Pt=(1+.05*Math.sin(it*2.1+y*40))*(1+(Z-1)*it/(q-1)),kt=1+(Z-1)*it/(q-1);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([we,re])=>st.clone().addScaledVector(ft,we*y/2*Pt).addScaledVector(wt,re*A/2*kt))}),N=[],k=[],D=(st,it,ot,ft,wt,Pt)=>{for(let kt of[st,it,ot,st,ot,ft])N.push(kt.x,kt.y,kt.z);k.push(0,wt,1,wt,1,Pt,0,wt,1,Pt,0,Pt)};for(let st=0;st<q-1;st++)for(let it=0;it<4;it++){let ot=(it+1)%4;D(L[st][it],L[st][ot],L[st+1][ot],L[st+1][it],st/(q-1),(st+1)/(q-1))}D(L[0][3],L[0][2],L[0][1],L[0][0],0,.05),D(L[q-1][0],L[q-1][1],L[q-1][2],L[q-1][3],0,.05);let G=new mn,R=N.length/3,z=H.slice(1).reduce((st,it,ot)=>st+it.distanceTo(H[ot]),0),Y=Math.floor(K(_[0][0]*3,_[0][1],_[0][2]*5)*4),J=new Float32Array(R*4);for(let st=0;st<R;st++)J.set([K(_[0][0],_[0][1],_[0][2]),1-(.375+.0625*(Y+1))+.004,z/3.4,.0545],st*4);return G.setAttribute("position",new Ie(N,3)),G.setAttribute("uv",new Ie(k,2)),G.setAttribute("aT",new Jn(J,4)),G.setAttribute("aK",new Jn(new Float32Array(R).fill(2),1)),G.computeVertexNormals(),Ht(g,G,Sa(!B||Mr[B]?"#"+_s(B?B==="#7a4a2c"?"beam":Mr[B]:"brace",_[0][0],_[0][1],_[0][2]).getHexString():B))},br=function(g,_,y,A,T,B,{cx:Z=0,cz:H=0,red:F=.17,ch:q=De.f1/7,hide:L,n0:N}={}){let k=typeof B=="function"?B:()=>B,D=typeof B=="function"?De.h:B,G=N||Math.max(1,Math.round((D-T)/q)),R=(D-T)/G;for(let z=0;z<G;z++){let Y=T+z*R,J=_(Y+R/2),st=J*(A-y)*lt,it=[],ot=0;for(A-y<359;ot<st-.22;){let Pt=ze(vr);it.push(Pt),ot+=Pt}let ft=st/ot,wt=0;for(let Pt of it){let kt=Pt*ft,we=y+(wt+kt/2)/J/lt;wt+=kt;let re=Math.min(R,k(we)-Y);if(re<.07||L&&L(we,Y,re))continue;let ve=Y+re/2,Ve=_(ve),bn=(_(Y+re)-_(Y))/re,Dt=E(-.012,.028),[fe,qe]=Bt(Ve-.055+Dt,we);Si(g,kt-.022,re-.02,.19,[Z+fe,ve,H+qe],[Math.atan(bn)+E(-.014,.014),we*lt+E(-.016,.016),E(-.01,.01)],Vi(F))}}},Qi=function(g,_,y,A,T,B,Z,H,{cx:F=0,cz:q=0,red:L=.14,hide:N}={}){let k=Math.max(1,Math.round(_*(A-y)*lt/H));for(let D=0;D<k;D++){let G=y+(A-y)*(D+.5)/k,[R,z]=Bt(_-Z/2,G);N&&N(F+R,q+z)||Si(g,2*_*Math.tan((A-y)*lt/k/2)*.985-.016,B,Z+E(-.02,.03),[F+R*(1+E(-.004,.006)),T+B/2+E(-.006,.008),q+z],[E(-.012,.012),G*lt+E(-.012,.012),E(-.01,.01)],Vi(L))}},dt=function(g){let A=[],T=q=>{for(let L=0;L<g.length-1;L++)if(q<=g[L+1][1]+1e-6){let[N,k]=[g[L],g[L+1]];return N[0]+(k[0]-N[0])*(q-N[1])/(k[1]-N[1])}return g.at(-1)[0]},B=g[0][1],Z=g.at(-1)[1],H=(q,L)=>{L%=96;let N=B+(Z-B)*q/30,k=L/96*Math.PI*2,D=Math.cos(k),G=Math.sin(k),R=q===30?.2:1,z=T(N),[Y,J,st]=ne(z*D,N,z*G),it=z+R*(.1*nt(D*1.4+5,N*1.1,G*1.4)+(.17+.22*st)*ae(0,.52,J)-.12+.03*nt(z*D*4,N*4,z*G*4));return[it*D,N,it*G]};for(let q=0;q<96;q++){for(let L=0;L<30;L++){let N=H(L,q),k=H(L,q+1),D=H(L+1,q+1),G=H(L+1,q);A.push(...N,...D,...k,...N,...G,...D)}A.push(0,B,0,...H(0,q),...H(0,q+1),0,Z,0,...H(30,q+1),...H(30,q))}let F=new mn;return F.setAttribute("position",new Ie(A,3)),F.computeVertexNormals(),ji(F,.4)},nn=function(g){let _=De.h/5.2,y=A=>{if(A=(A%360+360)%360,A<Pe[0][0]||A>Pe.at(-1)[0])return-1;for(let T=0;T<Pe.length-1;T++)if(A<=Pe[T+1][0]){let[B,Z]=[Pe[T],Pe[T+1]];return B[1]+(Z[1]-B[1])*yt((A-B[0])/(Z[0]-B[0]))}return-1};Xt=(A,T)=>{let B=Math.sin(A*lt)*3,Z=Math.cos(A*lt)*3;return Math.min(y(A)*_,g(A)-.42)-T+.42*nt(B*.95+4,T*1.25,Z*.95)+.2*nt(B*2.6,T*2.4+3,Z*2.6)},ge=(A,T)=>{let B=Xt(A,T);if(B<-.16)return 0;let Z=Math.sin(A*lt)*3.2,H=Math.cos(A*lt)*3.2,F=ae(-.05,.42,B),[q,L,N]=ne(Z,T,H);return Math.max(0,F*(-.02+(.14+.24*N)*ae(0,.34,L)+.08*nt(Z*.8+5,T*.9,H*.8)+.035*nt(Z*4,T*4,H*4)))}},dn=function(g,_,y=0,A=360){let T=A-y>=360,B=Math.round((A-y)/2.1),Z=Math.max(4,Math.round((_-g)/.13)),H=[],F=(L,N)=>{let k=g+(_-g)*N/Z,D=y+(A-y)*(T?L%B:L)/B,G=Xt(D,k),R=ae(-.1,.4,G),[z,Y]=Bt(St(k)-.24*(1-R)+ge(D,k)+.035*R,D);return[z,k,Y]};for(let L=0;L<B;L++){for(let N=0;N<Z;N++){let k=F(L,N),D=F(L+1,N),G=F(L+1,N+1),R=F(L,N+1);N%2?H.push(...k,...D,...G,...k,...G,...R):H.push(...k,...D,...R,...D,...G,...R)}H.push(0,_,0,...F(L,Z),...F(L+1,Z),0,g,0,...F(L+1,0),...F(L,0))}if(!T)for(let[L,N]of[[0,1],[B,-1]])for(let k=0;k<Z;k++){let D=g+(_-g)*k/Z,G=g+(_-g)*(k+1)/Z,R=[0,D,0],z=[0,G,0],Y=F(L,k),J=F(L,k+1);N>0?H.push(...R,...Y,...J,...R,...J,...z):H.push(...R,...J,...Y,...R,...z,...J)}let q=new mn;return q.setAttribute("position",new Ie(H,3)),q.computeVertexNormals(),ji(q,.4)},Xn=function(g,_,y,A,T,B,Z,H){let F=an[g]||(an[g]={v:[],u:[],c:[],t:[]}),q=new xe(H).offsetHSL(0,E(-.03,.03),E(-.035,.035)),L=Math.max(1,Math.ceil((y-_)/5)),N=.011,k=pt.stone(Math.floor(K(_,A,B)*64)).map((Y,J)=>J<2?Y+.0015:Y-.003),D=(A+T)/2,G=[[A+N,0,0],[T-N,0,0],[T-N,Z-.03,0],[T-N-.03,Z,.03],[A+N+.03,Z,.03],[A+N,Z-.03,0]],R=(Y,J,st=0)=>{let[it,ot,ft]=G[J],wt=(N+ft)/it/lt,Pt=_+wt+(y-_-2*wt)*Y/L,[kt,we]=Bt(it,Pt);return[kt,B-Z+ot,we,st===2?(it-A)/(T-A):Y/L,st?ot/Z:(it-A)/(T-A)]},z=(...Y)=>{for(let[J,st,it,ot,ft]of Y)F.v.push(J,st,it),F.u.push(ot,ft),F.c.push(q.r,q.g,q.b),F.t.push(...k)};for(let Y=0;Y<L;Y++)for(let J=0;J<6;J++){let st=(J+1)%6,it=J===3?0:1;z(R(Y,J,it),R(Y+1,J,it),R(Y+1,st,it),R(Y,J,it),R(Y+1,st,it),R(Y,st,it))}for(let Y=1;Y<5;Y++)z(R(0,0,2),R(0,Y,2),R(0,Y+1,2)),z(R(L,0,2),R(L,Y+1,2),R(L,Y,2))},Dn=function(){for(let g in an){let _=an[g],y=new mn,A=_.v.length/3;y.setAttribute("position",new Ie(_.v,3)),y.setAttribute("uv",new Ie(_.u,2)),y.setAttribute("color",new Ie(_.c,3)),y.setAttribute("aT",new Ie(_.t,4)),y.setAttribute("aK",new Ie(new Float32Array(A),1)),y.computeVertexNormals(),Ht(+g,y,Ae)}an={}},si=function(g,_,y,A){Sn=[];let T=.52,B=[];for(let q=-9;q<10;q++)for(let L=-9;L<10;L++)B.push([(q+(L&1)*.5+E(-.26,.26))*T,(L*.87+E(-.24,.24))*T]);let Z=[],H=[];for(let q of B){if(Math.hypot(...q)>_+.4)continue;let L=[...Array(26)].map((Y,J)=>Bt(_,J*360/26));for(let Y of B){let J=Y[0]-q[0],st=Y[1]-q[1],it=Math.hypot(J,st);if(!it||it>1.7)continue;let ot=J/it,ft=st/it,wt=(q[0]+Y[0])/2*ot+(q[1]+Y[1])/2*ft-.02,Pt=[];for(let kt=0;kt<L.length;kt++){let we=L[kt],re=L[(kt+1)%L.length],ve=we[0]*ot+we[1]*ft-wt,Ve=re[0]*ot+re[1]*ft-wt;if(ve<=0&&Pt.push(we),ve*Ve<0){let bn=ve/(ve-Ve);Pt.push([we[0]+(re[0]-we[0])*bn,we[1]+(re[1]-we[1])*bn])}}if(L=Pt,L.length<3)break}if(L.length<3)continue;let N=[L.reduce((Y,J)=>Y+J[0],0)/L.length,L.reduce((Y,J)=>Y+J[1],0)/L.length];if(!A(...N))continue;for(let Y=0;Y<L.length;Y++){let J=L[Y],st=L[(Y+1)%L.length],it=Math.hypot(st[0]-J[0],st[1]-J[1]);if(it<.02)continue;let ot=(st[1]-J[1])/it,ft=-(st[0]-J[0])/it,wt=(J[0]+st[0])/2,Pt=(J[1]+st[1])/2,kt=(wt-N[0])*ot+(Pt-N[1])*ft<0?-1:1,we=Math.hypot(wt,Pt)>_-.03?-.012:.02,re=[J[0]+ot*kt*we,J[1]+ft*kt*we],ve=[st[0]+ot*kt*we,st[1]+ft*kt*we],Ve=[(re[0]+ve[0])/2,(re[1]+ve[1])/2];Sn.some(bn=>Math.hypot(bn.M[0]-Ve[0],bn.M[1]-Ve[1])<.035)||Sn.push({A:re,B:ve,M:Ve,L:it})}let k=y+.045+E(-.012,.012),D=Y=>{G.multiplyScalar(1.32),Y(),G.multiplyScalar(1/1.32)},G=new xe(ze(po)).offsetHSL(0,0,E(-.03,.03)),R=(...Y)=>{for(let J of Y)Z.push(...J),H.push(G.r,G.g,G.b)},z=(Y,J)=>[N[0]+(Y[0]-N[0])*J,N[1]+(Y[1]-N[1])*J];for(let Y=0;Y<L.length;Y++){let J=L[Y],st=L[(Y+1)%L.length],it=z(J,.93),ot=z(st,.93);Math.hypot(J[0]-st[0],J[1]-st[1])<1e-4||(R([N[0],k,N[1]],[it[0],k,it[1]],[ot[0],k,ot[1]]),D(()=>{R([it[0],k,it[1]],[J[0],k-.02,J[1]],[st[0],k-.02,st[1]]),R([it[0],k,it[1]],[st[0],k-.02,st[1]],[ot[0],k,ot[1]])}),R([J[0],k-.02,J[1]],[J[0],y-.05,J[1]],[st[0],y-.05,st[1]]),R([J[0],k-.02,J[1]],[st[0],y-.05,st[1]],[st[0],k-.02,st[1]]))}}let F=new mn;F.setAttribute("position",new Ie(Z,3)),F.setAttribute("color",new Ie(H,3)),F.computeVertexNormals(),Ht(g,F,Ne)},hi=function(){for(let g of Vt.values()){let _=Ue.get(g.key),y=new mn;for(let T in _.attributes)y.setAttribute(T,_.attributes[T].clone());y.setAttribute("aT",new Ai(new Float32Array(g.t),4)),y.setAttribute("aK",new Ai(new Float32Array(g.k),1));let A=new Cs(y,rn,g.m.length);g.m.forEach((T,B)=>{A.setMatrixAt(B,T),A.setColorAt(B,g.c[B])}),A.castShadow=A.receiveShadow=!0,A.userData.kit=1,A.frustumCulled=!1,et[g.l-1].add(A)}},mi=function(g,_,y,A,T=5,B=.72){let Z=[],H=q=>{let L=q/T,N=Math.sin(Math.PI*Math.min(1,Math.pow(L,B)))*_/2*(L<1?1:0),k=g*L,D=A*L*L;return q===0||q===T?[[0,D,k]]:[[-N,D+y*.35,k],[0,D,k],[N,D+y*.35,k],[0,D-y,k]]};for(let q=0;q<T;q++){let L=H(q),N=H(q+1);for(let k=0;k<4;k++){let D=(k+1)%4;L.length===1?Z.push(...L[0],...N[k],...N[D]):N.length===1?Z.push(...L[D],...L[k],...N[0]):Z.push(...L[k],...N[k],...N[D],...L[k],...N[D],...L[D])}}let F=new mn;return F.setAttribute("position",new Ie(Z,3)),F.computeVertexNormals(),F},Dc=function(g,_,y,A,T,B,Z){let H=new fi;H.position.set(_,y,A),H.scale.setScalar(T),et[g-1].add(H),Ht(H,b(Kf,24),Jf),Ht(H,b([[0,.34],[.268,.34],[.268,.375],[.15,.4],[0,.41]],24),ba),Z(g,he([_,y,A],[0,B*lt],T).multiply(he([0,.39,0],[0,0]))),$f(g,_,y,A,.24*T,.24*T,B)},gu=function(g,_,y,A,T,B,Z){let H=new fi;H.position.set(_,y,A),H.rotation.y=B*lt,et[g-1].add(H);let F=he([_,y,A],[0,B*lt]);Ht(H,ct(T-.02,.36,.5),Lc,k=>k.position.y=.18);for(let k of[-1,1])Ht(H,ct(T+.08,.1,.07),Lc,D=>D.position.set(0,.37,k*.255)),Ht(H,ct(.07,.1,.44),Lc,D=>D.position.set(k*(T/2+.005),.37,0));Ht(H,ct(T-.1,.05,.42),ba,k=>k.position.y=.375);let q=Math.max(3,Math.round(T/.27));for(let k of[-1,1])for(let D=0;D<q;D++)je(g,"leaf",F.clone().multiply(he([(D-(q-1)/2)*(T-.22)/(q-1),.42,k*.12],[0,k>0?0:Math.PI])).multiply(he([0,0,0],[-16*lt,0],.72)),Fn[0]);let L=.19,N=Math.floor((T-.12)/L);for(let[k,D]of[[-1,0],[0,1],[1,0]]){let G=N-D;for(let R=0;R<G;R++){let z=(R-(G-1)/2)*L,Y=k*.15,J=.62-.35*(z/T)**2-1.2*Y*Y;je(g,"stem",F.clone().multiply(he([z,.4,Y],[0,0],[.8,J-.4,.8])),"#6f8a35");let st=Z[(Math.abs(2*R-(G-1))/2|0)%2^(k!==0?1:0)];Er(g,F.clone().multiply(he([z,J,Y],[k*.42,0,-z*.7])),st[0],st[1])}}},xu=function(g){if(Nc[g])return Nc[g];let _=window.TREES[g],y=new Int16Array(_u(_.v)),A=new Uint16Array(_u(_.f)),T=new mn,B=new Float32Array(y.length);for(let z=0;z<y.length;z++)B[z]=y[z]*3.4/32767;T.setAttribute("position",new Jn(B,3)),T.setIndex(new Jn(A,1)),T.computeVertexNormals();let Z=T.toNonIndexed(),H=Z.attributes.position,F=Z.attributes.normal,q=new Float32Array(H.count*3),[L,N,k]=jf[g].map(z=>new xe(z)),D=new xe("#6a523d"),G=new xe("#9b7e5c"),R=new xe;for(let z=0;z<H.count;z++){let Y=H.getX(z),J=H.getY(z),st=H.getZ(z),it=F.getY(z),ot=nt(Y*2.3+4,J*2.3,st*2.3)*.18;if(z<_.leaf*3){let ft=Math.max(0,Math.min(1,.5+.42*it+ot+(J/_.h-.6)*.35));R.copy(L).multiplyScalar(.5).lerp(N,Math.max(0,ft-.35)*(g==="willow"?.3:.45));let wt=Qf[g];H.setXYZ(z,Y-F.getX(z)*wt,J-it*wt,st-F.getZ(z)*wt)}else R.copy(D).lerp(G,Math.max(0,Math.min(1,.45+.3*it+ot*1.6)));R.toArray(q,z*3)}return Z.setAttribute("color",new Jn(q,3)),Z.userData.keep=1,T.dispose(),Nc[g]=Z},yu=function(g){if(Uc[g])return Uc[g];let _=tp[g],y=xu(g),A=y.attributes.position,T=window.TREES[g].leaf,B=new W,Z=new W,H=new W,F=new Float32Array(T),q=window.TREES[g].h,L=new Zi,N=0,k=new W,D=ft=>{B.fromBufferAttribute(A,ft*3),Z.fromBufferAttribute(A,ft*3+1),H.fromBufferAttribute(A,ft*3+2),k.crossVectors(Z.clone().sub(B),H.clone().sub(B))};for(let ft=0;ft<T;ft++)D(ft),N+=k.length(),F[ft]=N,L.expandByPoint(B);let G=ft=>(ft.y-L.min.y)/(L.max.y-L.min.y),R=L.getCenter(new W),z=vu[g].map(()=>({m:[],c:[],n:[]})),[Y,J,st]=_.pal.map(ft=>new xe(ft)),it=[],ot=(...ft)=>new W(...ft);de=g.length*977+31;for(let ft=0,wt=0;wt<_.n&&ft<_.n*30;ft++){let Pt=E()*N,kt=0,we=T-1;for(;kt<we;){let ut=kt+we>>1;F[ut]<Pt?kt=ut+1:we=ut}if(D(kt),k.normalize(),g!=="willow"&&k.y<-.55&&E()<.75||g==="cedar"&&k.y<-.1&&E()<.7||g==="willow"&&k.y<.45&&wt>120&&E()<.35||g==="willow"&&wt<=120&&(k.y<.35||G(B)<.72))continue;let re=E(),ve=E();re+ve>1&&(re=1-re,ve=1-ve);let Ve=B.clone().multiplyScalar(1-re-ve).addScaledVector(Z,re).addScaledVector(H,ve),bn=_.gap;if(it.some(ut=>ut.distanceToSquared(Ve)<bn*bn))continue;it.push(Ve.clone()),wt++;let Dt=g==="willow"?ot(Ve.x,0,Ve.z).normalize():Ve.clone().sub(ot(R.x,g==="cedar"?Ve.y-.25:R.y-.25,R.z)).normalize(),fe=ot(E(-1,1),E(-1,1),E(-1,1)),qe=g==="cedar"?ot(Dt.x*.35,1,Dt.z*.35).addScaledVector(fe,.38).normalize():k.clone().addScaledVector(Dt,.7).addScaledVector(fe,g==="willow"?.3:.62).normalize(),Tt=g==="willow"?ot(0,-1,0).addScaledVector(k,Math.max(0,k.y)*.95).addScaledVector(Dt,.12+.5*Math.max(0,k.y)).addScaledVector(fe,.1+.12*Math.max(0,k.y)):g==="cedar"?ot(Dt.x,-.16,Dt.z).addScaledVector(fe,.45):ot(Dt.x*.7+fe.y,-.45+fe.x*.75,Dt.z*.7+fe.z);Tt.addScaledVector(qe,-Tt.dot(qe)).normalize();let le=ot().crossVectors(Tt,qe),$t=E(..._.s),Re=Ve.y/q,ht=Ve.clone().addScaledVector(k,g==="beech"?.05:.02).addScaledVector(Tt,-_.h*$t*(g==="willow"?.22:.38));if(g==="willow"&&ht.y-_.h*$t<.42)continue;let Yt=k.clone().multiplyScalar(g==="cedar"?.3:.42).addScaledVector(Dt,g==="cedar"?.45:.8).add(ot(0,g==="cedar"?.65:g==="willow"?.35:.1,0)).normalize(),pe=Math.max(0,Math.min(1,.42+.34*Yt.y+.74*nt(Ve.x*1.9+7,Ve.y*1.9,Ve.z*1.9)+(Re-.65)*.7+E(-.16,.16)*.45)),Le=pe<.5?Y.clone().lerp(J,pe*2):J.clone().lerp(st,pe*2-1),Wt=nt(Ve.x*1.5+13,Ve.y*1.5+3,Ve.z*1.5)*1.7+E(-.5,.5)*.3;Le.lerp(new xe(Wt>0?_.warm:_.cool),Math.min(.66,Math.abs(Wt)*.78)),E()<.05&&Le.lerp(new xe(ze(_.odd)),.28);let at=z[wt%z.length];at.m.push(new Fe().makeBasis(le,Tt,qe).scale(ot($t,$t,$t)).setPosition(ht)),at.c.push(Le.multiplyScalar(1.06)),at.n.push(Yt.x,Yt.y,Yt.z)}return Uc[g]=z.map((ft,wt)=>{let Pt=vu[g][wt];return Pt.setAttribute("aN",new Ai(new Float32Array(ft.n),3)),{g:Pt,q:ft}})},np=function(g){if(Oc[g])return Oc[g];let _=(F,q,L)=>new W(F,q,L),y=ep[g],A=["sh","lo","mi","hi"].map(F=>new xe(y[F])),T={p:[],n:[],d:[],s:[],c:[],wood:[]},B=F=>{F=Math.max(0,Math.min(2.999,F*3));let q=Math.floor(F);return A[q].clone().lerp(A[q+1],F-q)},Z=(F,q,L,N,k,D,G,R)=>{T.p.push(F.x,F.y,F.z),T.n.push(q.x,q.y,q.z),T.d.push(L.x,L.y,L.z),T.s.push(N,k,D,G);let z=B(R);T.c.push(z.r,z.g,z.b)},H=_(-9,12,8).normalize();if(g==="beech"){de=8101;let F=[[-.12,2.16,.02,.5],[.36,2.02,.22,.4],[-.62,1.92,.18,.42],[.1,1.86,.52,.4],[-.3,1.72,-.48,.42],[.42,1.76,-.36,.4],[-.98,1.56,-.1,.36],[-.62,1.5,.52,.34],[.76,1.6,-.02,.34],[.44,1.44,.56,.32],[-.16,1.42,.7,.3],[-.78,1.38,-.48,.31],[.12,1.36,-.62,.33],[.88,1.3,.3,.25],[-1.16,1.3,.26,.24],[.7,1.26,-.42,.27],[-.12,2.5,-.1,.27],[.2,2.42,.18,.24]],q=_(-.1,1.62,0);for(let[L,N,k,D]of F){let G=_(L,N,k),R=G.clone().sub(q).normalize(),z=Math.round(13+D*26),Y=E(-.07,.07);for(let J=0;J<z;J++){let st=1-2*(J+.5)/z,it=J*2.39996+E(-.4,.4),ot=Math.sqrt(1-st*st),ft=_(Math.cos(it)*ot,st,Math.sin(it)*ot);if(ft.dot(R)<-.45)continue;let wt=G.clone().addScaledVector(ft,D*E(.52,.8)),Pt=ft.clone().multiplyScalar(.8).addScaledVector(R,.45).normalize(),kt=D*E(1.05,1.45),we=.4+.3*Pt.dot(H)+.16*Pt.y+.2*(N-1.7)+Y+E(-.06,.06),re=E()<.13;Z(wt,Pt,_(E(-1,1),E(-1,1),E(-1,1)).normalize(),kt,kt,0,re?3:Math.floor(E(0,3)),we)}if(L===F[0][0])for(let[J,st,it]of[[-.1,1.24,.02],[.14,1.3,.14],[-.34,1.3,-.06],[.02,1.34,-.26],[.3,1.3,-.1]])Z(_(J,st,it),_(0,-.8,.3).normalize(),_(E(-1,1),E(-1,1),E(-1,1)).normalize(),.44,.44,0,Math.floor(E(0,3)),.03);for(let J=0;J<5;J++)Z(G.clone().addScaledVector(_(E(-1,1),E(-1,1),E(-1,1)),D*.3).addScaledVector(R,-D*.35),R.clone().multiplyScalar(.6).add(_(0,-.6,0)).normalize(),_(E(-1,1),E(-1,1),E(-1,1)).normalize(),D*1.55,D*1.55,0,Math.floor(E(0,3)),E(-.05,.1))}}else{let F=yu(g),q=window.TREES[g].h,L=g==="cedar",N=_(),k=_(),D=_(),G=_(),R=_(),z=[];L&&(F.forEach(({q:Y})=>Y.m.forEach(J=>{G.setFromMatrixPosition(J),G.y>q*.86&&z.push(G.clone())})),z.forEach(Y=>R.add(Y)),R.multiplyScalar(1/Math.max(1,z.length))),de=8200+g.length,F.forEach(({q:Y})=>Y.m.forEach((J,st)=>{if(E()<(L?.22:.4))return;J.extractBasis(N,k,D),G.setFromMatrixPosition(J);let it=k.clone().normalize();L||(it.x*=.22,it.z*=.22,it.y=-1,it.normalize());let ot=_(Y.n[st*3],Y.n[st*3+1],Y.n[st*3+2]);if(L){let ft=Math.max(0,Math.min(1,(q*.97-G.y)/(q*.46)));if(G.y>q*.9)return;let wt=.3+.7*ft,Pt=1-ft;G.x=R.x*Pt+(G.x-R.x*Pt)*wt,G.z=R.z*Pt+(G.z-R.z*Pt)*wt,it.y+=.1+.75*(1-ft)*(1-ft),it.normalize();let kt=E(.5,.72)*(1.14-.42*G.y/q)*(.44+.56*ft),we=.36+.3*ot.dot(H)+.16*ot.y+.24*(G.y/q-.6)+.16*nt(G.x*2+3,G.y*2.4,G.z*2)+E(-.05,.05);Z(G.clone().addScaledVector(it,-.1),ot,it,kt*.92,kt,.5,4+Math.floor(E(0,2)),we)}else{let ft=Math.atan2(G.x-.08,G.z),wt=G.y/q,Pt=Math.sin(ft*4+.6)*.55+Math.sin(ft*7+2.1)*.45+.35*nt(G.x*2,1,G.z*2);if(Pt<-.12&&wt<.8||E()<.3)return;let kt=Math.min(E(.62,.95)*(Pt>.2?1.12:.82),G.y-(Pt>.35?.42:.72));if(kt<.3)return;let we=.34+.16*Pt+.26*ot.dot(H)+.12*ot.y+.18*(G.y/q-.55)+.24*nt(G.x*2.2+3,G.y*1.1,G.z*2.2)+E(-.05,.05);Z(G,ot,it,E(.42,.56),kt,.5,6+Math.floor(E(0,2)),we)}}))}if(g==="cedar"){let F=window.TREES[g].h,q=0,L=0,N=0;yu(g).forEach(({q:k})=>k.m.forEach(D=>{let G=D.elements;G[13]>F*.86&&(q+=G[12],L+=G[14],N++)})),q/=N||1,L/=N||1;for(let[k,D,G,R,z]of[[F*.8,.1,7,.42,.35],[F*.88,.07,6,.34,.55],[F*.945,.045,5,.26,.85],[F*1,.025,4,.17,1.5]])for(let Y=0;Y<G;Y++){let J=Y*6.283/G+k*3,st=_(Math.sin(J)*.8,.45,Math.cos(J)*.8).normalize(),it=_(Math.sin(J),z,Math.cos(J)).normalize();Z(_(q+Math.sin(J)*D,k,L+Math.cos(J)*D),st,it,R*.72,R,.5,4+Y%2,.46+.3*st.dot(H)+E(-.05,.05))}for(let[k,D,G]of[[F*.9,.48,.22],[F*1,.46,.14]])for(let R of[.5,2.6,4.7])Z(_(q,k,L),_(Math.sin(R)*.8,.5,Math.cos(R)*.8).normalize(),_(Math.sin(R)*.05,1,Math.cos(R)*.05).normalize(),G,D,.5,5,.62)}if(g!=="beech"){let F=window.TREES[g].h;for(let q=0;q<(g==="cedar"?46:30);q++){let L=(q+.5)/(g==="cedar"?46:30),N=q*2.4,k=g==="cedar"?1.05+L*(F-1.45):1.95+L*.75,D=g==="cedar"?.5*(1-L)+.02:.22*Math.sin(Math.PI*(.25+.6*L)),G=g==="cedar"?_(Math.sin(N),-.25,Math.cos(N)).normalize():_(0,-1,0);Z(_(Math.sin(N)*D,k,Math.cos(N)*D),_(Math.sin(N)*.7,-.6,Math.cos(N)*.7).normalize(),G,g==="cedar"?.62*(1-.62*L):.46,g==="cedar"?.62*(1-.55*L):.55,.3,g==="cedar"?4+q%2:6+q%2,E(-.03,.1))}}return Oc[g]=T},zc=function(g,_,y,A,T,B,Z,H,F){gt(()=>{de=F;let q=[],L=[],N=new xe("#66503b"),k=new xe("#947757"),D=(z,Y,J)=>new W(z,Y,J),G=D(0,1,0);for(let z=0;z<Z;z++){let Y=(360*z/Z+E(-16,16))*lt,J=E(-.35,.35),st=B*E(.78,1.12),it=T*E(.34,.46),ot=6,ft=re=>{let ve=re/ot,Ve=T*.55+(st-T*.55)*ve,bn=Y+J*ve*ve;return D(_+Math.sin(bn)*Ve,y+T*.95*Math.pow(1-ve,2.1)-.03*ve*ve+.012*Math.sin(ve*9+z),A+Math.cos(bn)*Ve)},wt=[];for(let re=0;re<=ot;re++){let ve=ft(re),Ve=ft(Math.min(ot,re+1)).sub(ft(Math.max(0,re-1))).normalize(),bn=D().crossVectors(Ve,G).normalize(),Dt=D().crossVectors(bn,Ve),fe=it*(1-.8*re/ot);wt.push([...Array(6)].map((qe,Tt)=>{let le=Tt*Math.PI/3;return ve.clone().addScaledVector(bn,Math.cos(le)*fe).addScaledVector(Dt,Math.sin(le)*fe*.8)}))}let Pt=(...re)=>{for(let ve of re){q.push(ve.x,ve.y,ve.z);let Ve=N.clone().lerp(k,Math.max(0,Math.min(1,(ve.y-y)/(T*1.2)+.35)));L.push(Ve.r,Ve.g,Ve.b)}};for(let re=0;re<ot;re++)for(let ve=0;ve<6;ve++){let Ve=(ve+1)%6;Pt(wt[re][ve],wt[re+1][ve],wt[re+1][Ve]),Pt(wt[re][ve],wt[re+1][Ve],wt[re][Ve])}let kt=ft(0),we=ft(ot);for(let re=0;re<6;re++){let ve=(re+1)%6;Pt(kt,wt[0][re],wt[0][ve]),Pt(we,wt[ot][ve],wt[ot][re])}}let R=new mn;R.setAttribute("position",new Ie(q,3)),R.setAttribute("color",new Ie(L,3)),R.computeVertexNormals(),Ht(g,ji(R,.7),Su);for(let z=0;z<46;z++){let Y=E(0,360)*lt,J=T*.7+(B*1.05-T*.7)*Math.pow(E(),.8),st=_+Math.sin(Y)*J,it=A+Math.cos(Y)*J,ot=E(.026,.052);nt(st*3+5,1,it*3)<-.12||je(g,"pad"+Math.floor(E(0,2)),new Fe().compose(D(st,y+.004,it),new Kn().setFromAxisAngle(G,E(0,6)),D(ot,ot*.55,ot*1.2)),ze(["#77853f","#5f7638","#8f9b4c","#6a7f3c"]))}for(let z=0;z<9;z++){let Y=(z*40+E(-15,15))*lt,J=T+(B-T)*E(.15,.9),st=_+Math.sin(Y)*J,it=A+Math.cos(Y)*J;for(let ot=0,ft=4+Math.floor(E(0,3)),wt=E(0,360);ot<ft;ot++)je(g,"grass",new Fe().makeTranslation(st,y-.01,it).multiply(he([0,0,0],[0,(wt+ot*360/ft+E(-16,16))*lt])).multiply(he([0,0,.01],[-E(48,80)*lt,0],E(.38,.72))),ze(["#6f9440","#88a84c","#5c8440"]))}for(let z=0;z<10;z++){let Y=E(0,360)*lt,J=T+(B*1.5-T)*E();je(g,"lf",new Fe().makeTranslation(_+Math.sin(Y)*J,y+.022,A+Math.cos(Y)*J).multiply(he([0,0,0],[E(-.25,.25),E(0,6),E(-.2,.2)],E(.45,.75))),ze(H))}})},op=function(g){let y=[],A=(R,z,Y)=>{let[J,st]=Bt(R,z);return[J,Y,st]},T=R=>R%288*360/288,B=R=>.075+.055*Math.max(0,nt(R*.16,3,0)*1.6)+.085*K(Math.round(R/1.25)%288,2,5),Z=[[-.16,0],[-.045,-.004],[.012,-.024],[.034,-.055]];for(let R=0;R<288;R++){let z=T(R),Y=T(R+1),J=(st,it)=>st<4?A(g+Qs(it)+Z[st][0],it,Z[st][1]):st===4?A(g+Qs(it)+.022,it,-B(it)):A(g+Qs(it)-.1,it,-B(it)+.02);y.push(0,0,0,...J(0,z),...J(0,Y));for(let st=0;st<5;st++)y.push(...J(st,z),...J(st+1,z),...J(st+1,Y),...J(st,z),...J(st+1,Y),...J(st,Y));y.push(0,-.05,0,...J(5,Y),...J(5,z))}let H=new mn;H.setAttribute("position",new Ie(y,3)),H.computeVertexNormals(),Ht(1,ji(H,.8),un);let F=20,q=[],L=(R,z)=>{let Y=T(R),J=Ei(Y),st=J*lt,it=.03+(_o-.02)*z/F,ot=.045*Math.sin(3*st+1)+.03*Math.sin(7*st+2)+.016*Math.sin(13*st),ft=(J>14+it*14&&J<57-it*12?.115:0)-(J>-118-it*12&&J<-70+it*12?.1:0),wt=it+ot+ft,[Pt,kt]=Bt(4.4,Y),we=wt<.15?-.035:wt<.335?-.01:wt<.43?.03:wt<.61?-.02:.05;return A(g+Qs(Y)-.055+we+.03*nt(Pt*2.4,it*7,kt*2.4)+.022*nt(Pt*6,it*12,kt*6)+.05*z/F,Y,-it)};for(let R=0;R<288;R++){for(let z=0;z<F;z++){let Y=L(R,z),J=L(R+1,z),st=L(R+1,z+1),it=L(R,z+1);q.push(...Y,...it,...st,...Y,...st,...J)}q.push(0,-.03,0,...L(R,0),...L(R+1,0),0,-_o-.01,0,...L(R+1,F),...L(R,F))}H=new mn,H.setAttribute("position",new Ie(q,3)),H.computeVertexNormals(),Ht(1,ji(H,.55),sp);let N=g+.2,k=.44,D=.3,G=[[0,0],[N-.05,0],[N-.035,-.004],[N-.022,-.028],[N-.004,-.03],[N+.01,-.012]];for(let R=1;R<=12;R++){let z=R/12*Math.PI/2;G.push([N+.01+(k-.01)*Math.sin(z),-.012-(D-.012)*(1-Math.cos(z))])}G.push([N+k-.004,-D-.022],[N+k+.03,-D-.034],[N+k+.042,-D-.052],[N+k+.042,-xo+.035],[N+k+.028,-xo+.01],[N+k+.004,-xo],[0,-xo]),Ht(1,ji(new hr(G.slice().reverse().map(R=>new zt(...R)),144),.42),rp,R=>R.position.y=-_o),x.value=g-.05,Oe.position.y=-_o-xo,X.value=4.65/(N+k+.04),e()},ap=function(g){gt(()=>{de=7719;for(let _=0;_<34;_++){let y=_*360/34+E(-5,5),A=-E(.2,.7),T=E(.035,.085)*(A<-.5?1.35:1),[B,Z]=Bt(g+Qs(y)-.055,y);je(1,"rock",new Fe().compose(new W(B,A,Z),new Kn().setFromEuler(new Oi(E(-.4,.4),y*lt+E(-.4,.4),E(-.5,.5))),new W(T*1.5,T*.85,T*.95)),ze(["#a79a83","#8c8576","#b9a888","#7b756b"]))}for(let _=0;_<46;_++){let y=E(0,360)+20*Math.sin(_),[A,T]=Bt(g+Qs(y)+E(0,.16),y),B=E(.012,.034);je(1,_%5?"crumb":"rock",new Fe().compose(new W(A,-_o+B*.35,T),new Kn().setFromAxisAngle(new W(0,1,0),E(0,6)),new W(B*1.3,B*.8,B)),ze(["#5c422d","#7a5a3c","#8c8576","#4a3424"]))}})},lp=function({Rs:g}){gt(()=>{de=62011;let _=Math.max(De.r0,St(.45))+.03,y=Math.max(g,Math.min(De.rt,4.4))+.5,A=[],T=(D,G,R)=>new W(D,G,R),B=D=>D>-71&&D<11.5,Z=D=>B(D)?g+.06:_+ge(D,.05),H=y-.24,F=(D,G,R,z,Y,J=1,st=0)=>{let[it,ot]=Bt(G,D);A.push({x:it,z:ot,cell:R,w:z,hh:Y,tint:J,lean:st,n:T(it/G*.42,1,ot/G*.42).normalize()})},q=[[60,.62,.36],[29,.5,.3],[-113,.6,.34],[-138,.62,.62],[128,.62,.68]].map(([D,G,R])=>[...Bt(Math.max(De.r0,St(.45))+.02+G,D),R]),L=[...Array(14)].map((D,G)=>{let R=G/13;return[...Bt(3.45+1.2*R,17+7*Math.sin(R*2.6)+3*R),.24-.03*R]}),N=(D,G,R=0)=>q.every(z=>Math.hypot(D-z[0],G-z[1])>z[2]+R)&&L.every(z=>Math.hypot(D-z[0],G-z[1])>z[2]+R*.4);for(let D=0;D<760;D++){let G=E(-180,180),R=Z(G),z=R+(H-R)*Math.pow(E(),.85),[Y,J]=Bt(z,G),st=.55*nt(Y*1.25+4,1,J*1.25)+.3*nt(Y*3.1,2,J*3.1+7),it=1-Math.min(1,(z-R)/.55),ot=Math.min(1,(H-z)/.4);if(st+.42*it-.2*(1-ot)<.02||!N(Y,J,.05))continue;let ft=(.24+.26*it+.18*Math.max(0,st))*(.58+.42*ot)*E(.8,1.25),wt=E(),Pt=nt(Y*.9+9,3,J*.9);F(G,z,wt<.42?Pt>0?1:0:wt<.74?Pt>0?0:1:wt<.88?2:3,ft*E(1.35,1.75),ft*(wt>.74&&wt<.88?1.45:1),1+E(-.09,.09))}let k=[[45,.3,5,.78,2,.4],[52,.66,10,.46,2,.24],[38,.74,7,.4,1,.05],[73,.28,11,.8,2,.32],[81,.6,6,.62,2,.3],[92,.34,4,.92,2,.4],[103,.7,10,.46,2,.24],[112,.28,8,1,2,.26],[148,.32,8,1.02,2,.3],[156,.7,6,.56,2,.28],[168,.34,5,.84,2,.4],[181,.62,7,.52,2,.3],[-168,.34,4,.94,2,.46],[-155,.66,11,.62,2,.28],[-124,.26,8,.98,1,.05],[-101,.36,6,.7,2,.32],[-91,.74,10,.46,2,.24],[-82,.34,4,.88,2,.36],[-74.5,.42,5,.62,1,.05],[-63,.15,11,.52,1,.04],[-50,.17,10,.4,1,.05],[-38,.16,3,.32,2,.16],[-27,.17,7,.42,1,.05],[-14,.15,3,.32,2,.16],[-4,.17,10,.42,1,.05],[66,.95,3,.3,2,.16],[120,.92,3,.32,2,.16],[-146,1,3,.32,2,.16],[88,.92,9,.3,1,.04],[-70.5,.34,9,.36,1,.03],[139,.34,9,.42,1,.05],[-106,.86,9,.3,1,.04],[23.5,.16,9,.34,1,.03],[56,.22,9,.4,1,.03]];for(let[D,G,R,z,Y,J]of k)for(let st=0;st<Y;st++){let it=D+(Y>1?(st-(Y-1)/2)*J/3.8/lt*1.05:0)+E(-.4,.4),ot=Math.min(H-.05,Z(it)+G+(Y>1?E(-.5,.5)*J:0)),[ft,wt]=Bt(ot,it);if(!N(ft,wt,R===4||R===5?.02:-.04))continue;let Pt=z*E(.84,1.12),kt={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98,3:1.5}[R]||1;if(F(it,ot,R,Pt*kt,Pt,1+E(-.05,.05),E(-.1,.1)),R!==3)for(let we=0;we<3;we++){let re=it+E(-1,1)*3.2,ve=Math.min(H,ot+E(.02,.2));F(re,ve,E()<.5?0:1,E(.34,.46),E(.2,.29),1+E(-.08,.08))}}if(Me&&ap(y),Me)for(let D=-180;D<180;D+=E(1.5,2.9)){if(D>19&&D<29||nt(D*.09,1,4)<-.42)continue;let G=y+Qs(D)-E(.03,.11),R=E(.1,.19)*(1+.5*Math.max(0,nt(D*.12,7,1)));F(D,G,E()<.12?3:E()<.6?0:1,R*E(1.4,1.9),R,1+E(-.08,.08))}bu(A,1,.004)})},bu=function(g,_,y){let A=g.length,T=Mu.clone(),B=new Cs(T,Tr,A),Z=new Float32Array(A*3),H=new Float32Array(A*4),F=new Fe,q=new xe;g.forEach((L,N)=>{B.setMatrixAt(N,F.makeTranslation(L.x,y,L.z)),L.n.toArray(Z,N*3),H.set([L.w,L.hh,L.lean,(L.cell+1)*(E()<.5?-1:1)],N*4);let k=nt(L.x*.8+3,5,L.z*.8)*.5;B.setColorAt(N,q.setRGB(L.tint*(1.06+.1*k),L.tint*1.06,L.tint*(1.02-.1*k)))}),T.setAttribute("aN",new Ai(Z,3)),T.setAttribute("aS",new Ai(H,4)),B.customDepthMaterial=Hc,B.castShadow=B.receiveShadow=!0,B.frustumCulled=!1,B.name="meadow",et[_-1].add(B)},cp=function({h:g}){gt(()=>{de=5150;let _=new Fe().makeTranslation(-.47,De.f1,-.4).multiply(new Fe().makeRotationZ(-8*lt)).multiply(new Fe().makeRotationY(-24*lt)),y=[],A=(L,N,k)=>new W(L,N,k),T=.89,B=.79,Z=(L,N)=>{let k=A(L,0,N).applyMatrix4(_),D=A(L,1,N).applyMatrix4(_);return k.lerp(D,(g+.015-k.y)/(D.y-k.y))},H=(L,N)=>L<0?Z(T+N,-B-L):L<2*T?Z(T-L,-B-N):Z(-T-N,-B+(L-2*T)),F=(L,N,k,D,G,R=0)=>{let z=H(L,N),Y=Ei(Math.atan2(z.x,z.z)/lt),J=Z(0,0),st=A(z.x-J.x,0,z.z-J.z).normalize();Y<108&&Y>-149||Math.hypot(z.x,z.z)>De.rt-.62||Me&&k>3&&bt.some(it=>Math.hypot(z.x-it[0],z.z-it[1])<it[2]*.3)||y.push({x:z.x,z:z.z,cell:k,w:D*G,hh:D,tint:1+E(-.05,.05),lean:R,n:A(st.x*.5,1,st.z*.5).normalize()})},q={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98};for(let[L,N,k,D]of hp)if(F(L,N,k,D*E(.95,1.06),q[k],E(-.06,.06)),k<6||k===8)for(let G=0;G<2;G++)F(L+E(-.2,.2),N+E(.05,.12),E()<.5?0:1,E(.15,.22),1.6);for(let L=0;L<84;L++){let N=E(-1,2.6),k=Math.pow(E(),1.3)*.66;F(N,k+.03,E()<.16?3:E()<.22?2:E()<.55?0:1,(.27-.2*k)*E(.8,1.25),E(1.35,1.7))}y.length&&bu(y,4,g+.012)})},dp=function(){for(let g of hs.values()){let _=new Cs(zn[g.k],up,g.m.length);g.m.forEach((y,A)=>{_.setMatrixAt(A,y),_.setColorAt(A,g.c[A])}),_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,_.name="plants",et[g.l-1].add(_)}},Ar=function(g,_,y,A,T){let Z=new Fe,H=N=>new W(...N),F=(N,k,D)=>{let R=H(g.at(N,k,D)),z=H(g.at(N+.02,k,D)).sub(R).normalize(),Y=H(g.at(N,k+.02,D)).sub(R).normalize(),J=z.clone().cross(Y).normalize();return Y.copy(J).cross(z),Z.clone().makeBasis(z,Y,J).setPosition(R)},q=(N,k,D,G,R)=>{if(K(D*3.7+N.k,G*5.1,2)>(N.fl||.1))return;let z=de,Y=1+Math.floor(K(D,G,5)*3);for(let J=0;J<Y;J++){let st=K(D,G,J+9)*360,it=J?.13:0,ot=D+Math.sin(st*lt)*it,ft=G+Math.cos(st*lt)*it;if(!N.ok(ot,ft))continue;let wt=(J?.92:1.18)*(1-.25*R),Pt=K(D*2,G*3,1)<.28,kt=F(ot,ft,.135).multiply(he([0,0,0],[Math.PI/2-E(.05,.45),0,E(-.3,.3)])).multiply(he([0,0,0],[0,E(0,6)],wt));for(let we=0;we<5;we++)je(k,"pet",kt.clone().multiply(he([0,0,0],[0,we*72*lt])).multiply(he([0,0,.012],[-.22,0])),Pt?"#f0e3cf":ze(["#dfa0a2","#d78f95","#e6b1ae"]));je(k,"crumb",kt.clone().multiply(he([0,.016,0],[0,0],[.03,.02,.03])),"#e3b850")}if(R<.9){let J=K(D,G,20)*360,st=D+Math.sin(J*lt)*.17,it=G+Math.abs(Math.cos(J*lt))*.17;N.ok(st,it)&&je(k,"crumb",F(st,it,.12).multiply(he([0,0,0],[0,0],[.028,.04,.028])),"#c9808a")}de=z},L=(N,k,D,G,R)=>{let z=H(g.at(N,k,0)),Y=E()<.5?-1:1,J=Math.round(G/.105);for(let st=0;st<J;st++){D+=E(-.34,.34)-D*.16;let it=N+Math.sin(D)*.105,ot=k+Math.cos(D)*.105;if(!g.ok(it,ot))break;let ft=H(g.at(it,ot,0)),wt=ft.clone().sub(z),Pt=wt.length(),kt=st/J,we=(R?.72:1.15)*(1-.5*kt),re=g.l(ot);je(re,"vine",new Fe().compose(z,new Kn().setFromUnitVectors(new W(0,1,0),wt.normalize()),new W(we,Pt*1.12,we)),"#6a4a30");let ve=.62+.75*nt(it*1.1+g.k,ot*1.1,g.k)+(R?.12:0),Ve=ve>.95||st>J-3?2:ve>.3||st%2?1:0;for(let bn=0;bn<Ve;bn++){Y=-Y;let Dt=it+Y*E(.03,.12),fe=ot+E(-.03,.07);if(!g.ok(Dt,fe))continue;let qe=E(.72,1.12)*(1-.38*kt),Tt=kt>.72&&E()<.6;je(re,"ivy",F(Dt,fe,.036+E(0,.045)).multiply(he([0,.05,0],[0,0,Y*E(.05,.75)])).multiply(he([0,0,0],[-E(.1,.42),E(-.25,.25)],qe)),ze(Tt?pp:fp))}Ve&&ot>g.y0+.25&&q(g,re,it,ot,kt),R<2&&st>1&&E()<(R?.1:.2)&&L(it,ot,D+(E()<.5?-1:1)*E(.7,1.25),(G-st*.105)*E(.35,.62)+.25,R+1),N=it,k=ot,z=ft}};L(_,y,T??E(-.2,.2),A,0)},mp=function({f1:g,f2:_,h:y,Rs:A}){let T=Me?.085:.02,B=D=>{let G=Ei(D);return G>-148&&G<-98?_+(y-_)*(Math.floor((-98-G)/50*8)+1)/9-.22:G>97||G<-98?y-.2:g-.2},Z=De.rw,H={k:3,y0:0,fl:.11,l:D=>D<g?1:3,at:(D,G,R)=>{let z=D/Z/lt,[Y,J]=Bt(St(G)+Math.max(T,ge(z,G)+(Xt(z,G)>-.1?.07:0))+R,z);return[Y,G,J]},ok:(D,G)=>{let R=D/Z/lt,z=Ei(R);return G<B(R)&&G>.03&&(z>17||z<-101)}};for(let[D,G]of[[72,3],[47,2],[116,5.2],[150,3.4],[171,6],[201,4.4],[232,5]])Ar(H,D*lt*Z,.05,G*(D>97?y/5.2:g/2.2));let F=D=>{let G=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70];for(let R=0;R<8;R++)if(D>=G[R+1])return Math.min(7,R+1)*g/7;return 0},q={k:11,y0:0,fl:.24,l:()=>2,at:(D,G,R)=>{let[z,Y]=Bt(A+(Me?.07:.02)+R,D/A/lt);return[z,G,Y]},ok:(D,G)=>{let R=D/A/lt;return R>-68.5&&R<4&&G<Math.min(F(R-1.5),F(R+1.5))-.2}};Ar(q,-58*lt*A,.04,2.6),Ar(q,-31*lt*A,.04,1.3);let[L,N]=Bt(1,97),k={k:23,y0:g,fl:.16,l:()=>3,at:(D,G,R)=>{let z=(Me?.155:.03)+R;return[L*D-N*z,G,N*D+L*z]},ok:(D,G)=>D>1.02&&D<St(G)-.1&&G>g&&G<y-.2};for(let[D,G]of[[1.22,3.3],[1.62,2.7],[2.3,2.4],[2.85,3]])Ar(k,D,g+.06,G*(y-g)/3);gt(()=>{de=2024;let D=De.ht*.57,G=new Fe().makeTranslation(-.47,g,-.4).multiply(new Fe().makeRotationZ(-8*lt)).multiply(new Fe().makeRotationY(-24*lt)),R=G.clone().invert(),z=ft=>.82+.07*(ft+.3)/(D+.3),Y=(ft,wt,Pt)=>Math.max(0,1-((ft-wt)/Pt)**2),J=ft=>-N*ft[0]+L*ft[2],st={k:31,y0:.1,fl:.045,l:()=>4,at:(ft,wt,Pt)=>new W(z(wt)+.018+Pt+.085*Math.max(Y(wt,D*.54,.17),Y(wt,.1,.2)),wt,-ft).applyMatrix4(G).toArray(),ok:(ft,wt)=>{if(ft<-.6||ft>.6||wt<.12||wt>D-.2)return!1;let Pt=st.at(ft,wt,0);return J(Pt)>(Me?.21:.08)||Pt[1]>y+.1}},it={...k,k:29,fl:.07,ok:(ft,wt)=>{if(ft>St(wt)-.1||wt<g+.05||wt>y-.2)return!1;let Pt=new W(...k.at(ft,wt,0)).applyMatrix4(R);return Pt.x>z(Pt.y)+.1||Pt.z<-.9}},ot=ft=>{let wt=.58;for(;wt>-.58&&!st.ok(wt,ft);)wt-=.02;return wt-.05};for(let[ft,wt,Pt,kt]of[[1.26,.1,2.3,-.7],[1.55,1.45,1.6,-1.35]])Ar(it,ft,g+wt*(y-g)/3,Pt,kt);for(let[ft,wt,Pt]of[[.3,3,-.25],[1.45,1.9,-1.05],[2.45,1,-.9]]){let kt=ft*D/3.76;Ar(st,ot(kt),kt,wt,Pt)}})},_p=function({px:g,pz:_,ex:y,ez:A,f1:T,f2:B,h:Z,rp:H,Rs:F,SR:q,reach:L,n:N,ri:k}){let D=(Tt,le,$t)=>new Fe().makeTranslation(Tt,le,$t),G=(Tt,le,$t,Re=5,ht=1)=>{gn=!0;let Yt=new xe(ze(gp));$t*=1.15;for(let pe=0;pe<Re*4+4;pe++){let Le=pe<4,Wt=E(0,360),at=$t*(Le?pe?E(.25,.62):0:Math.sqrt(E(.12,.98))),ut=$t*(Le?E(.46,.62):E(.17,.3)*(1.3-.6*at/$t)),vt=Le?0:Math.max(0,$t*.12*(1-at/$t));je(Tt,Le?"moss"+pe%3:"crumb",le.clone().multiply(he([Math.sin(Wt*lt)*at*ht,vt,Math.cos(Wt*lt)*at],[Le?0:E(0,3),Wt*lt],Le?[ut*1.2,ut*.46,ut]:ut)),Yt.clone().offsetHSL(E(-.012,.012),0,E(-.035,.045)))}gn=!1},R=(Tt,le,$t,Re,ht=1)=>{let Yt=5+Math.floor(E(0,4));An(Yt,E(0,360),pe=>je(Tt,"grass",D(le,$t-.01,Re).multiply(he([0,0,0],[0,(pe+E(-14,14))*lt])).multiply(he([0,0,.012],[-E(52,82)*lt,0],ht*E(.65,1.1))),ze(Eu)))},z=(Tt,le,$t,Re,ht=1,Yt)=>{let pe=D(le,$t,Re);if(An(7,E(0,360),Le=>je(Tt,"weed",pe.clone().multiply(he([0,0,0],[0,Le*lt])).multiply(he([0,.005,.015],[-E(16,34)*lt,0],ht*E(.8,1.1))),ze(Eu))),Yt)for(let[Le,Wt]of[[E(0,360),.26],[E(0,360),.19]].slice(0,Yt)){let[at,ut]=Bt(.05,Le);je(Tt,"stem",pe.clone().multiply(he([at*ht,0,ut*ht],[0,0],[.7*ht,Wt*ht,.7*ht])),"#7d9440"),je(Tt,"bead",pe.clone().multiply(he([at*ht,(Wt+.01)*ht,ut*ht],[0,0],[.045*ht,.026*ht,.045*ht])),"#e0b23c"),je(Tt,"bead",pe.clone().multiply(he([at*ht,(Wt+.028)*ht,ut*ht],[0,0],[.026*ht,.018*ht,.026*ht])),"#ecc75a")}},Y=Math.max(De.r0,St(.45))+.02,J=Math.max(F,Math.min(De.rt,4.4))+.5,st=[[60,.62],[29,.5],[-113,.6],[-138,.62],[128,.62]].map(([Tt,le])=>Bt(Y+le,Tt)),it=(Tt,le,$t,Re)=>$t.every(ht=>Math.hypot(Tt-ht[0],le-ht[1])>Re);for(let Tt=0;Tt<46;Tt++){let le=E(-180,180),$t=le>-73&&le<13,Re=Tt%3!==0,ht=$t?F+.1:Y+.1,Yt=J-.34,pe=Re?Math.min(Yt,ht+E(0,.12)):ht+(Yt-ht)*E();if(Yt<ht||le>4&&le<21)continue;let[Le,Wt]=Bt(Re&&!$t?pe+ge(le,.05):pe,le);it(Le,Wt,st,.55)&&(Tt%5===1?z(1,Le,0,Wt,E(.85,1.15),Tt%2+1):R(1,Le,0,Wt,E(.7,1.1)*(Re?1.1:.8)))}for(let Tt of[-160,-128,-97,22,38,83,104,142,168]){let[le,$t]=Bt(Y+.03+ge(Tt,.05),Tt);G(1,D(le,.01,$t).multiply(he([0,0,0],[0,Tt*lt])),E(.12,.19),6,1.5)}for(let Tt of[-66,-44,-17]){let[le,$t]=Bt(F+.07,Tt);G(2,D(le,.01,$t).multiply(he([0,0,0],[0,Tt*lt])),.11,5,1.5)}gt(()=>{for(let[Tt,le,$t]of[[47,.1,.13],[76,.14,.2],[83,.3,.11],[101,.16,.17],[112,.12,.24],[118,.34,.12],[151,.14,.15],[178,.12,.2],[186,.32,.11],[200,.14,.25],[209,.36,.13],[238,.16,.18],[262,.2,.15],[-88,.3,.2],[-79,.55,.12]]){let[Re,ht]=Bt(Y+ge(Tt,.05)+le,Tt);it(Re,ht,st,.4+$t)&&je(1,"rock",he([Re,$t*.22,ht],[E(-.2,.2),E(0,6)],[$t*1.25,$t*.72,$t]),ze(["#a99c7a","#9a8a68","#b3a684","#94704e"]))}}),gt(()=>{for(let[Tt,le,$t]of[[-67.5,.1,.33],[-64,.36,.24],[-60.5,.06,.22],[-49,.08,.26],[-45.5,.02,.17],[-14,.06,.22],[-9.5,.02,.14]]){let[Re,ht]=Bt(F+.01,Tt);je(2,"rock",he([Re,le,ht],[E(-.3,.3),Tt*lt+E(-.4,.4)],[$t*1.2,$t*.92,$t*.62]),ze(["#a99c7a","#9a8a68","#b3a684"]))}});let ot=Me?.055:0,ft=(Tt,le,$t,Re=St(le)+Math.max(ot,ge(Tt,le)+.02),ht=le<T?1:3)=>{let[Yt,pe]=Bt(Re,Tt);G(ht,D(Yt,le,pe).multiply(he([0,0,0],[0,Tt*lt])).multiply(he([0,0,0],[Math.PI/2,0])),$t*.62,6,3.4)},wt=T/7;for(let[Tt,le,$t]of[[33,2,.09],[58,3,.1],[88,1,.11],[108,3,.1],[134,2,.13],[141,5,.1],[162,1,.12],[183,3,.12],[190,6,.1],[214,2,.14],[222,4,.11],[243,2,.13],[250,5,.12],[256,3,.14]])ft(Tt,wt*le,$t);for(let[Tt,le]of[[-62,.45],[-48,.3],[-24,.22]])ft(Tt,T*le,.09,F+ot,2);let Pt=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],kt=Me?.012:0;for(let[Tt,le,$t]of[[0,1,"m"],[1,0,"t"],[2,1,"m"],[3,0,"m"],[4,1,"t"],[5,0,"t"],[6,1,"m"],[7,0,"m"]]){let Re=T*Math.min(1,(Tt+1)/7)+kt,ht=le?Pt[Tt+1]+1.6:Pt[Tt+1]+2.2,Yt=le?F-.08:St(Re)+.12,[pe,Le]=Bt(Yt,ht);$t==="m"?G(2,D(pe,Re,Le),.1,5):R(2,pe,Re,Le,.58)}let we=(Tt,le,$t,Re,ht,Yt,pe)=>{let[Le,Wt]=Bt(Re,ht);G(Tt,D(le+Le,Yt,$t+Wt).multiply(he([0,0,0],[0,ht*lt])),pe,7,1.5);let[at,ut]=Bt(Re+(Tt===2?.1:.155),ht+E(-1,1));G(Tt,D(le+at,Yt-.1,$t+ut).multiply(he([0,0,0],[0,ht*lt])).multiply(he([0,0,0],[Math.PI/2,0])),pe*.62,3,1.5)};for(let Tt of[-41,-12,8,31,69])we(2,0,0,St(T)+.02,Tt,T+(Me?.04:0),E(.1,.14));for(let Tt of[100,133,147,176,204])we(3,0,0,De.rt-.06,Tt,Z+(Me?.045:0),E(.1,.15));for(let Tt of[-120,-82,-20,14,38])we(3,g,_,H-.12,Tt,B+(Me?.035:0),E(.1,.14));let re=Bt(St(T)-.72,78),ve=T+(Me?.045:0),Ve=(Tt,le)=>{let[$t,Re]=Bt(1,97);return[$t*Tt-Re*le,Re*Tt+$t*le]};for(let[Tt,le,$t]of[[1.05,.24,"t"],[1.95,.26,"b"],[2.55,.24,"t"]]){let[Re,ht]=Ve(Tt,le);Math.hypot(Re-re[0],ht-re[1])>.42&&($t==="b"?z(2,Re,ve,ht,.75,1):R(2,Re,ve,ht,.75))}for(let Tt of[1.4,2.75]){let[le,$t]=Ve(Tt,.2);G(2,D(le,ve,$t),.13,6,1.4)}for(let[Tt,le]of[[2.72,22],[2.7,44],[2.74,63],[1.75,58],[1.9,84],[2.3,33]]){let[$t,Re]=Bt(Tt*St(T)/3.13,le);Math.hypot($t-y,Re-A)<q(0)+.12||Math.hypot($t-re[0],Re-re[1])<.5||(Tt>2.6?R(2,$t,ve,Re,.55):G(2,D($t,ve-.012,Re),.075,4,1.3))}gt(()=>{if(!Me)return;let[Tt,le]=Bt(1,97),$t=new W(-9,12,8).normalize(),Re=(vt,Ft,me)=>{if(Ft<Z&&vt*-le+me*Tt>0==0*-le+-1*Tt>0&&Math.hypot(vt,me)<St(Math.min(Ft,Z))||Math.hypot(vt+.42,me+.4)<1&&Ft<De.ht||Math.hypot(vt-g,me-_)<H&&Ft>B-.9&&Ft<B)return 1;let Se=Math.hypot(vt-y,me-A);for(let ye=0;ye<N;ye++)if(Ft<T+k*(ye+1)&&Se<q(ye))return 1;let ke=Math.hypot(vt-re[0],me-re[1]);return Ft>T+.75&&Ft<Z&&ke<.95?.8:0},ht=[];for(let vt of[22,48])for(let Ft=0;Ft<360;Ft+=45)ht.push(new W(Math.sin(Ft*lt)*Math.cos(vt*lt),Math.sin(vt*lt),Math.cos(Ft*lt)*Math.cos(vt*lt)));let Yt=(vt,Ft,me)=>{let Se=0;for(let ke=.1;ke<4.6&&(Se=Math.max(Se,Re(vt+me.x*ke,T+.05+me.y*ke,Ft+me.z*ke)),Se!==1);ke+=.14);return Se},pe=[],Le=.046;for(let vt of Sn){let Ft=Math.max(1,Math.round(vt.L/Le));for(let me=0;me<=Ft;me++){let Se=me/Ft,ke=vt.A[0]+(vt.B[0]-vt.A[0])*Se,ye=vt.A[1]+(vt.B[1]-vt.A[1])*Se,Je=(En,Hn)=>Math.pow(1-Math.min(1,Math.max(0,En)/Hn),1.4),Ge=.45*Yt(ke,ye,$t)+.55*ht.reduce((En,Hn)=>En+Yt(ke,ye,Hn),0)/ht.length,tn=Math.abs(-ke*le+ye*Tt)-.2,on=Math.hypot(ke-re[0],ye-re[1]),Pn=Math.abs(Se-.5)*2,Nn=Math.max(Je(tn,.55),Je(Math.hypot(ke-y,ye-A)-q(0),.42),.85*Je(St(T)-.31-Math.hypot(ke,ye),.36),.9*Je(on-.4,.35),.55*Je(Math.abs(on-.95),.22))+.16*Pn**3;pe.push({x:ke,z:ye,dx:(vt.B[0]-vt.A[0])/vt.L,dz:(vt.B[1]-vt.A[1])/vt.L,v:.95*Ge+.8*Nn+.42*nt(ke*1.2+4,2,ye*1.2+8)+.22*nt(ke*3.6+1,5,ye*3.6)})}}let Wt=pe.map(vt=>vt.v).sort((vt,Ft)=>vt-Ft),at=Wt[Math.floor(pe.length/3)],ut=Wt[Math.floor(pe.length*.96)];window.seam=[pe.length,pe.filter(vt=>vt.v>at).length];for(let vt of pe){if(vt.v<=at)continue;let Ft=Math.min(1,(vt.v-at)/(ut-at)),me=Math.atan2(vt.dx,vt.dz),Se=new xe("#93a44c").lerp(new xe("#58753f"),Math.min(1,.15+.75*Ft+.35*nt(vt.x*1.6,1,vt.z*1.6))),ke=(Je,Ge,tn,on,Pn,Nn,En)=>je(2,Je,he([vt.x+vt.dx*tn-vt.dz*Ge,Nn,vt.z+vt.dz*tn+vt.dx*Ge],[0,me+E(-.35,.35)],[on,En,Pn]),Se.clone().offsetHSL(E(-.012,.012),0,E(-.03,.035))),ye=.028+.052*Ft*Ft+.014*Ft;ke("pad"+Math.floor(E(0,2)),E(-.008,.008)*(1+2*Ft),0,ye*E(.8,1.22),.046*E(.95,1.3)+.018*Ft,T+.028+.012*Ft,.024+.03*Ft);for(let Je=0,Ge=Ft>.3?(Ft-.22)*3.1:0;Je<Ge;Je++){if(E()>.72)continue;let tn=E()<.5?-1:1,on=E()*E()*(.05+.17*Ft),Pn=(1-on*3.2)*(.62+.5*Ft);ke("pad"+Math.floor(E(0,2)),tn*(ye*.75+on),E(-.03,.03),E(.032,.054)*Pn,E(.038,.066)*Pn,T+.041,E(.02,.034)*Pn)}E()<.08+.16*Ft&&ke("crumb",(E()<.5?-1:1)*(ye+E(.01,.05+.1*Ft)),E(-.02,.02),E(.012,.02),E(.012,.02),T+.05,.012)}});for(let[Tt,le,$t]of[[0,30,"t"],[0,78,"m"],[1,-6,"m"],[2,52,"t"],[2,12,"m"],[3,70,"m"],[3,24,"t"]]){if(Tt>=N-1)continue;let Re=$t==="t"?q(Tt+1)+.09:q(Tt)-.05;if(Re>L(le)-.05)continue;let[ht,Yt]=Bt(Re,le),pe=T+k*(Tt+1)+kt;$t==="t"?R(3,y+ht,pe,A+Yt,.52):G(3,D(y+ht,pe,A+Yt).multiply(he([0,0,0],[0,le*lt])),.085,5,1.4)}let bn=H/1.7,Dt=[[Bt(.92*bn,-48),.34],[Bt(.9*bn,-142),.6]].map(([Tt,le])=>[g+Tt[0],_+Tt[1],le]).concat([[-1.69,-.58,.66],[-.4,-.4,1.25]]),fe=(Tt,le)=>Dt.every($t=>Math.hypot(Tt-$t[0],le-$t[1])>$t[2]);for(let[Tt,le,$t]of[[1.22,-100,0],[1.25,-75,1],[1.2,-15,0],[1.25,8,0],[.55,-85,0],[1.2,62,0],[.62,25,1]]){let[Re,ht]=Bt(Tt*bn,le);fe(g+Re,_+ht)&&($t?z(3,g+Re,B+.01,_+ht,.85,2):R(3,g+Re,B+.01,_+ht,.8))}for(let[Tt,le]of[[0,"m"],[2,"t"],[4,"m"],[5,"t"],[7,"m"]]){let $t=B+(Z-B)*(Tt+1)/9+kt,Re=-98-50*(Tt+1)/8+1.6,[ht,Yt]=Bt(le==="t"?1.55:St($t)-.32,Re);fe(ht,Yt)&&(le==="t"?R(3,ht,$t,Yt,.5):G(3,D(ht,$t,Yt),.1,5,1.3))}let qe=[121,155,189].map(Tt=>Bt(St(Z)-.62,Tt));for(let Tt=0;Tt<17;Tt++){let le=E(103,206),$t=Tt%2?St(Z)-E(.36,.46):E(1.75,St(Z)-.7),[Re,ht]=Bt($t,le);!it(Re,ht,qe,.4)||!fe(Re,ht)||(Tt%5===2?z(3,Re,Z+.015,ht,.95,Tt%3?1:2):R(3,Re,Z+.015,ht,E(.7,1)))}},Aa=function(g,_=0){let y=g.attributes.position,A=new Float32Array(y.count*3),T=new xe(_?"#c2b493":"#a0977a"),B=new xe("#7f8d40"),Z=new xe;if(_){let H=new xe("#8a6242"),F=new xe("#b08a60"),q=new Float32Array(y.count*3);for(let L=0;L<y.count;L++){let N=y.getX(L),k=y.getY(L),D=y.getZ(L),[G,R,z]=ne(N,k,D),Y=nt(N*.7+11,k*1.3,D*.7)+.3*nt(N*3,k*4,D*3),J=nt(N*1.5+2,k*1.1,D*1.5+6)+.35*nt(N*5,k*5,D*5);Z.copy(T).offsetHSL(.02*(z-.5),.02,.12*(z-.45)).multiplyScalar(1.02),Z.toArray(A,L*3),q[L*3]=Math.max(0,Math.min(1,(J+.1)*1.25)),q[L*3+1]=Math.max(0,Math.min(1,.42+Y*.95)),q[L*3+2]=ae(0,.36,R)}return g.setAttribute("aW",new Jn(q,3)),g.setAttribute("color",new Jn(A,3)),g}for(let H=0;H<y.count;H+=3){let F=(y.getX(H)+y.getX(H+1)+y.getX(H+2))/3,q=(y.getY(H)+y.getY(H+1)+y.getY(H+2))/3,L=(y.getZ(H)+y.getZ(H+1)+y.getZ(H+2))/3,N=nt(F*1.5+2,q*1.1,L*1.5+6)+.35*nt(F*5,q*5,L*5);if(Z.copy(T),_&&Z.lerp(xp,Math.max(0,Math.min(.8,(nt(F*.8+11,q*1.6,L*.8)+.4*nt(F*3,q*4,L*3)+.1)*1.7))),Z.lerp(B,Math.max(0,Math.min(_?.7:.85,(N-(_?.22:.12))*2.6))).offsetHSL(0,0,.03*nt(F*6,q*6,L*6)),_){let[k,D,G]=ne(F,q,L);Z.offsetHSL(.015*(G-.5),-.03*G,.1*(G-.45)),Z.multiplyScalar(.42+.72*ae(.02,.26,D))}for(let k=0;k<3;k++)Z.toArray(A,(H+k)*3)}return g.setAttribute("color",new Jn(A,3)),g},yp=function({px:g,pz:_,ex:y,ez:A,f1:T,f2:B,h:Z,rp:H,Rs:F,SR:q,reach:L,n:N,ri:k}){gt(()=>{de=4711;let D=(at,ut,vt)=>new W(at,ut,vt),G=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],R=T/7,z=H/1.7,Y=D(-9,12,8).normalize(),J=Bt(St(T)-.72,78),st=Bt(.92*z,-48),it=Bt(.9*z,-142),ot=8,ft=at=>at>-148&&at<-98?B+(Z-B)*(Math.min(7,Math.floor((-98-at)/50*8))+1)/9:at>97||at<-98?Z:T,wt=at=>{if(at>=11||at<=-70)return 0;for(let ut=0;ut<8;ut++)if(at>=G[ut+1])return Math.min(7,ut+1)*R;return 0},Pt=Math.hypot,kt=(at,ut,vt)=>{if(ut<0)return 1;let Ft=Pt(at,vt),me=Ei(Math.atan2(at,vt)/lt);if(ut<Z&&Ft<St(ut)-.03&&ut<ft(me)||ut<T&&Ft<F-.03&&ut<wt(me))return 1;let Se=Pt(at-g,vt-_);if(ut<B&&ut>T*.4&&Se<(ut>B-.42?H-.03:.55+(H-.7)*Math.max(0,(ut-T*.4)/(B-T*.4))))return 1;let ke=Pt(at-y,vt-A);if(ut>T&&ut<B){for(let ye=0;ye<N;ye++)if(ut<T+k*(ye+1)&&ke<q(ye)-.03)return 1}if(ut>T&&ut<T+3.8&&Pt(at+.47-.14*(ut-T),vt+.4)<.92||ut>T+6.4&&ut<T+7.6&&Pt(at-.5,vt+.4)<1.25||ut>T&&ut<B+3.1&&Pt(at+1.69,vt+.58)<(ut>B+1.8?.75:.46))return 1;if(Ra){let ye=Pt(at-g-st[0],(ut-B-1.5)*1.1,vt-_-st[1]);if(ye<.92*z||(ye=Pt(at-g-it[0],vt-_-it[1]),ut>B+1&&ut<B+2.9&&ye<.95*z*(B+3.1-ut)/2.1)||ut>T+.8&&ut<Z&&Pt(at-J[0],vt-J[1])<.95)return .8}return 0},we=[];for(let[at,ut]of[[20,5],[52,4]])for(let vt=0;vt<ut;vt++){let Ft=(vt+.4)*360/ut;we.push(D(Math.sin(Ft*lt)*Math.cos(at*lt),Math.sin(at*lt),Math.cos(Ft*lt)*Math.cos(at*lt)))}let re=(at,ut)=>{let vt=0;for(let Ft=.12;Ft<4.4&&(vt=Math.max(vt,kt(at.x+ut.x*Ft,at.y+ut.y*Ft,at.z+ut.z*Ft)),vt!==1);Ft+=.21);return vt},ve=(at,ut)=>{let vt=at.clone().addScaledVector(ut,.07),Ft=0,me=0;for(let Se of we)ut.dot(Se)>.1&&(Ft+=re(vt,Se),me++);return .5*(ut.dot(Y)<=.02?1:re(vt,Y))+.5*(me?Ft/me:1)},Ve=(at,ut)=>Math.pow(1-Math.min(1,Math.max(0,at)/ut),1.4),bn=D(0,1,0),Dt={},fe=(at,ut,vt,{w0:Ft=.026,w1:me=.05,ln:Se=.048,flat:ke=1,pre:ye=0,lean:Je=0,spill:Ge=1,drape:tn=0}={})=>{let on=tn?.45:1;for(let Ye of ut)Ye.v=.62*Ye.wet+.4*on*nt(Ye.p.x*1.25+4,Ye.p.y*1.25+2,Ye.p.z*1.25+8)+.2*on*nt(Ye.p.x*3.7,Ye.p.y*3.7,Ye.p.z*3.7+5);if(ye){let Ye=ut.map(cn=>cn.v).sort((cn,_t)=>cn-_t)[Math.floor(ut.length*ye)];ut=ut.filter(cn=>cn.v>=Ye),vt/=1-ye}for(let Ye of ut)Ye.v+=1*ve(Ye.p,Ye.n);let Pn=ut.map(Ye=>Ye.v).sort((Ye,cn)=>Ye-cn),Nn=Pn[Math.floor(Pn.length*(1-vt))],En=Pn[Math.floor(Pn.length*.985)],Hn=0;for(let Ye of ut){if(Ye.v<=Nn)continue;Hn++;let cn=Math.min(1,(Ye.v-Nn)/Math.max(.08,En-Nn)),_t=Ye.n.clone().cross(Ye.d).normalize(),Zt=new xe("#93a44c").lerp(new xe("#58753f"),Math.max(0,Math.min(1,.12+.7*cn+.35*nt(Ye.p.x*1.6,Ye.p.y,Ye.p.z*1.6)))),Qt=(On,qn,Rn,Yn,vn,di,Ii,wn=Ye.n,Li=Ye.p)=>{let Gi=Li.clone().addScaledVector(_t,qn).addScaledVector(Ye.d,Rn).addScaledVector(wn,di),Wi=E(-.35,.35),Di=Ye.d.clone().multiplyScalar(Math.cos(Wi)).addScaledVector(_t,Math.sin(Wi)),La=wn.clone().cross(Di).normalize();je(Ye.l,On,new Fe().makeBasis(La.multiplyScalar(Yn),wn.clone().multiplyScalar(Ii),Di.multiplyScalar(vn)).setPosition(Gi),Zt.clone().offsetHSL(E(-.012,.012),0,E(-.03,.035)))},Ze=()=>"pad"+Math.floor(E(0,2)),_n=Ft+me*cn*cn+.012*cn;Qt(Ze(),Je*_n*.45+E(-.008,.008)*(1+2*cn),0,_n*E(.8,1.22),Se*E(.95,1.3)+.016*cn,0,(.02+.03*cn)*ke);for(let On=0,qn=cn>.35?(cn-.25)*2.6*Ge:0;On<qn;On++){if(E()>.7)continue;let Rn=Je||(E()<.5?-1:1),Yn=E()*E()*(.05+.16*cn),vn=(1-Yn*3.2)*(.62+.5*cn);Qt(Ze(),Rn*(_n*.8+Yn),E(-.03,.03),E(.032,.054)*vn,E(.038,.066)*vn,-.002,E(.02,.034)*vn*ke)}if(E()<.06+.12*cn&&Qt("crumb",(Je||(E()<.5?-1:1))*(_n+E(.01,.12)),E(-.02,.02),E(.012,.02),E(.012,.02),.004,.012),tn&&cn>.4&&E()<.55){let On=D(Ye.p.x-Ye.c[0],0,Ye.p.z-Ye.c[1]).normalize(),qn=Ye.p.clone().addScaledVector(On,Ye.lip);for(let Rn=0;Rn<2;Rn++){let Yn=E(.03,.05+.1*cn);Qt(Ze(),0,E(-.03,.03),E(.034,.052),E(.03,.05),.004,.024,On,qn.clone().addScaledVector(bn,-Yn))}}}Dt[at]=[ut.length,Hn]},qe=.052,Tt=(at,ut,vt,Ft,me,{cx:Se=0,cz:ke=0,N:ye,l:Je,step:Ge=qe}={})=>{let tn=[],on=Math.max(1,Math.round((typeof at=="function"?at(ut):at)*(vt-ut)*lt/Ge));for(let Pn=0;Pn<=on;Pn++){let Nn=ut+(vt-ut)*Pn/on,En=typeof at=="function"?at(Nn):at,[Hn,Ye]=Bt(En,Nn),cn=me(Nn,Se+Hn,ke+Ye);if(cn===null)continue;let _t=Bt(1,Nn);tn.push({p:D(Se+Hn,typeof Ft=="function"?Ft(Nn):Ft,ke+Ye),d:D(_t[1],0,-_t[0]),n:ye==="out"?D(_t[0],0,_t[1]):bn.clone(),wet:cn,l:Je,a:Nn})}return tn},le=(at,ut,vt,Ft,me,Se)=>{let ke=[],ye=Bt(1,at),Je=Math.max(1,Math.round((vt-ut)/qe));if(vt<=ut)return ke;for(let Ge=0;Ge<=Je;Ge++){let tn=ut+(vt-ut)*Ge/Je,on=me(tn,ye[0]*tn,ye[1]*tn);on!==null&&ke.push({p:D(ye[0]*tn,Ft,ye[1]*tn),d:D(ye[0],0,ye[1]),n:bn.clone(),wet:on,l:Se,a:at})}return ke},$t=Me?.017:.004,Re=Math.max(De.r0,St(.45))+.03;fe("foot",Tt(at=>at>-70&&at<11?F+.055:Re+ge(at,.05),-180,179,.012,at=>.75+.25*ae(0,.6,Xt(at,.1)),{l:1,step:.07}),.5,{lean:0,w1:.075,ln:.062});let ht=[];for(let at=0;at<6;at++){let ut=T*(at+1)/7+$t;ht.push(...le(G[at+1]+1.75,St(ut)+.07,F-.04,ut,vt=>.85+.15*Ve(vt-St(ut),.4),2)),ht.push(...Tt(St(ut)+.062,G[at+1]+1.9,G[at]-.5,ut,vt=>.8+.2*Ve((vt-G[at+1])*lt*St(ut),.3),{l:2}))}ht.push(...Tt(F-.45,-69,-53,T+$t,()=>.35,{l:2})),fe("stair",ht,.6);let Yt=(at,ut)=>Pt(at-g,ut-_)<H-.1||ut<A-.72;ht=[];for(let at=0;at<N-1;at++)ht.push(...Tt(q(at+1)+.066,-180,180,T+k*(at+1)+$t,(ut,vt,Ft)=>Yt(vt,Ft)||q(at+1)+.1>L(ut)?null:.7+.3*Ve(Pt(vt-g,Ft-_)-H+.05,.35),{cx:y,cz:A,l:3}));fe("round",ht,.42,{w1:.04}),ht=[];for(let at=0;at<7;at++){let ut=B+(Z-B)*(at+1)/9+$t,vt=-98-50*(at+1)/8+2.1;ht.push(...le(vt,.95,St(ut)-.24,ut,(Ft,me,Se)=>Pt(me+1.69,Se+.58)<.6||Pt(me+.47-.3,Se+.4)<1?null:.7+.2*Ve(Pt(me+1.69,Se+.58)-.6,.4),3))}fe("back",ht,.55),ht=[];let pe=(Z-T)/Math.round((Z-T)/R),Le=(at,ut,vt,Ft,me)=>Tt(Se=>St(at)+.03,ut,vt,at,Se=>Xt(Se,at)>-.06||!me(Ei(Se))?null:.95*ae(1.5,0,at)+.45*Ve(ft(Ei(Se))-.15-at,.35)+.55*ae(-.55,-.06,Xt(Se,at)),{N:"out",l:Ft,step:.1});for(let at=1;at<7;at++)ht.push(...Le(at*R,13,290,1,ut=>ut>13||ut<-72));for(let at=0;T+at*pe<Z-.3;at++)ht.push(...Le(T+at*pe,99,261,3,ut=>T+at*pe<ft(ut)-.22));for(let at=1;at<7;at++)ht.push(...Tt(F+.03,-69,10,at*R,ut=>at*R>wt(ut)-.2?null:.95*ae(1.5,0,at*R)+.4*Ve(wt(ut)-.15-at*R,.3),{N:"out",l:2,step:.1}));fe("joint",ht,.15,{w0:.02,w1:.026,ln:.08,flat:.75,pre:.45,spill:.5});let Wt=(at,ut,vt)=>at.map(Ft=>({...Ft,c:ut,lip:vt}));if(fe("copeA",Wt(Tt(St(T)+.03,-50,96,T+.045,()=>.3,{l:2}),[0,0],.082),.2,{w0:.03,w1:.07,drape:1}),fe("copeB",Wt(Tt(De.rt-.02,99,211,Z+.05,()=>.3,{l:3}),[0,0],.102),.3,{w0:.03,w1:.07,drape:1}),fe("copeC",Wt(Tt(H-.05,-178,180,B+.043,(at,ut,vt)=>Pt(ut,vt)<St(B)+.05||Pt(ut-y,vt-A)<q(N-1)+.1?null:.3,{cx:g,cz:_,l:3}),[g,_],.1),.34,{w0:.03,w1:.07,drape:1}),bt.length){let at=Z+.017,ut=new xe("#8fa246"),vt=new xe("#577a3c"),Ft=(Se,ke,ye,Je,Ge,tn,on)=>je(3,"pad"+Math.floor(E(0,2)),new Fe().compose(D(Se,ke,ye),new Kn().setFromAxisAngle(bn,on),D(Je,tn,Ge)),ut.clone().lerp(vt,Math.max(0,Math.min(1,.35+.5*nt(Se*1.7,1,ye*1.7)+E(-.15,.15))))),me=(Se,ke,ye)=>{for(let Je=0,Ge=4+Math.floor(E(0,3)),tn=E(0,360);Je<Ge;Je++)je(3,"grass",new Fe().makeTranslation(Se,at-.01,ke).multiply(he([0,0,0],[0,(tn+Je*360/Ge+E(-16,16))*lt])).multiply(he([0,0,.01],[-E(50,80)*lt,0],ye*E(.6,1.05))),ze(["#6f9440","#88a84c","#5c8440"]))};bt.forEach(([Se,ke,ye,Je,Ge],tn)=>{let on=Math.cos(Ge),Pn=Math.sin(Ge),Nn=(En,Hn)=>[Se+En*on+Hn*Pn,ke-En*Pn+Hn*on];for(let[En,Hn]of[[ye,(Ye,cn)=>[Ye,cn*(Je/2+.012)]],[Je,(Ye,cn)=>[cn*(ye/2+.012),Ye]]])for(let Ye of[-1,1])for(let cn=-En/2;cn<=En/2;cn+=.052){let[_t,Zt]=Nn(...Hn(cn+E(-.012,.012),Ye)),Qt=.5+.5*nt(_t*3.4+3,2,Zt*3.4)+E(-.1,.1);if(Qt<.54)continue;let Ze=.62+1.5*(Qt-.54);Ft(_t,at,Zt,E(.032,.056)*Ze,E(.038,.064)*Ze,E(.02,.034)*Ze,Ge+(En===ye?Math.PI/2:0)+E(-.4,.4))}if(E()<.52){let[En,Hn]=Nn((E()<.5?-1:1)*(ye/2+.03),(E()<.5?-1:1)*(Je/2+.02));me(En,Hn,E(.42,.66))}})}window.mossLog=Dt})},Mp=function(g){let{px:_,pz:y,f1:A,f2:T,h:B,rp:Z,Rs:H}=g;hs=new Map;let F=Z/1.7;{let[N,k]=Bt(.92*F,-48),D=Bc(3,"beech",_+N,T-.05,y+k,.9*Math.min(1.1,F),12);zc(3,_+N,T+.012,y+k,.2,.46,7,["#b3a548","#9bb04c","#c08a3c","#7d9a42"],3301)}{let[N,k]=Bt(.9*F,-142),D=_+N,G=y+k,R=.44;Ht(3,b([[0,T-.05],[R-.05,T-.05],[R-.05,T+.27],[0,T+.27]],24),Qe,z=>z.position.set(D,0,G)),Ht(3,b([[0,T+.2],[R-.14,T+.2],[R-.14,T+.3],[0,T+.31]],20),ba,z=>z.position.set(D,0,G)),Me&&(Qi(3,R,0,360,T+.01,.155,.2,.32,{cx:D,cz:G}),Qi(3,R+.02,14,374,T+.165,.155,.24,.34,{cx:D,cz:G})),Bc(3,"cedar",D,T+.24,G,.86*Math.min(1.1,F),25),zc(3,D,T+.3,G,.15,.29,6,["#58885a","#8aa65a","#6f7f45"],3302)}{let[N,k]=Bt(St(A)-.72,78),D=.4;Me&&Qi(2,D,0,360,A+.02,.15,.18,.3,{cx:N,cz:k}),Ht(2,b([[0,A-.03],[D-.08,A-.03],[D-.08,A+.12],[0,A+.14]],20),ba,G=>G.position.set(N,0,k)),Bc(2,"willow",N,A+.06,k,Math.max(.7,Math.min(1.25,(B-A+.12)/2.98)),-20),zc(2,N,A+.128,k,.16,.31,6,["#c0c660","#d8cc70","#95a648"],3303)}let q=(N,k,D,G,R)=>{let[z,Y]=kc(N,k);Dc(1,z,0,Y,D,G,R)},L=Math.max(De.r0,St(.45))+.02;q(60,L+.62,1.1,0,(N,k)=>{ri(N,k,"leaf",8,1,22),ri(N,k,"leaf",8,.85,48,22.5),An(3,60,D=>{let[G,R]=Bt(.13,D);Ic(N,k.clone().multiply(he([G,0,R],[0,D*lt])).multiply(he([0,0,0],[9*lt,0])),.92)}),Ic(N,k,1.08)}),q(29,L+.5,.78,0,(N,k)=>{ri(N,k,"leaf",8,.8,38);let D=(G,R,z,Y)=>{let[J,st]=Bt(G,Y),it=k.clone().multiply(he([J,R,st],[0,Y*lt])).multiply(he([0,0,0],[z*lt,0],1.25));je(N,"stem",k.clone().multiply(he([J*.4,0,st*.4],[0,Y*lt])).multiply(he([0,0,0],[z*.6*lt,0],[1,R+.02,1])),"#6f8a35"),Er(N,it,...wu)};D(0,.27,0,0),An(6,0,G=>D(.14,.2,34,G))}),q(-113,L+.6,.95,0,(N,k)=>{ri(N,k,"leaf",8,.85,32),ri(N,k,"leaf",8,.8,56,22.5),Ic(N,k,.95)});{let[N,k]=kc(-138,L+.62);gu(1,N,0,k,1,-138,[Tu,Au])}{let[N,k]=kc(128,L+.62);gu(1,N,0,k,1.15,128,[wu,Tu])}{let[N,k]=Bt(H-.34,-57);Dc(2,N,A+.005,k,.86,0,(D,G)=>{ri(D,G,"blade",6,1,56),ri(D,G,"blade",6,.85,74,30),An(6,0,R=>{let[z,Y]=Bt(.05,R);mu(D,G.clone().multiply(he([z,0,Y],[0,R*lt])).multiply(he([0,0,0],[15*lt,0])),.85,.46)}),An(3,30,R=>{mu(D,G.clone().multiply(he([0,0,0],[0,R*lt])).multiply(he([0,0,.02],[5*lt,0])),.85,.62)})})}for(let N of[121,155,189]){let[k,D]=Bt(St(B)-.62,N);Dc(3,k,B+.012,D,.82,N,(G,R)=>{ri(G,R,"leaf",8,.9,30);let z=(Y,J,st,it)=>{let[ot,ft]=Bt(Y,it);je(G,"stem",R.clone().multiply(he([ot*.4,0,ft*.4],[0,it*lt])).multiply(he([0,0,0],[st*.6*lt,0],[1,J+.02,1])),"#6f8a35"),Er(G,R.clone().multiply(he([ot,J,ft],[0,it*lt])).multiply(he([0,0,0],[st*lt,0],1.25)),...Au)};z(0,.3,0,0),An(6,0,Y=>z(.14,.22,34,Y))})}mp({f1:A,f2:T,h:B,Rs:H}),$n=!0,_p(g),$n=!1,yp(g),lp(g),cp(g),dp()},Ru=function(){de=7,Vt=new Map;let g=Me?"#8c8a72":null;In.color.set(g||"#c9b08c"),Xe.color.set(g||"#b7b58f"),Qe.color.set(g||"#a9b6ae"),ln.color.set(Me?"#f3e7c8":"#ecdfc2"),bt.length=0;for(let Dt of et)Dt.traverse(fe=>{fe.isInstancedMesh?(fe.dispose(),fe.userData.kit&&fe.geometry.dispose()):fe.geometry&&!fe.geometry.userData.keep&&fe.geometry.dispose()}),Dt.clear();let{f1:_,f2:y,h:A,rp:T,ht:B}=De,Z=De.r0+.85,H=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],F=Me?.036:0;Ht(1,Ln(St,0,360,0,_),In);let q=Math.max(Z,Math.min(De.rt,4.4))+.5;ce.scale.set(q,1,q),ce.position.y=-.275,ce.material=He,ce.visible=!Me,Me?op(q):(Oe.position.y=-.55,X.value=1);for(let Dt=0;Dt<8;Dt++)Ht(2,Ln(()=>Z,H[Dt+1],H[Dt],0,_*Math.min(1,(Dt+1)/7)+(Dt>5?-.004:0)-F),Xe);se(2,St(_)-.16,12,86,_+.03);let L=St(_)-.05,[N,k]=Bt(L,-83),D=5,G=(y-_)/(D+1);Me?(Ht(3,Aa(dt([[.55,_*.3],[.85,_*.8],[1,_+.2],[T-.25,y-.75],[T-.1,y-.4]]),1),Ta,Dt=>Dt.position.set(N,0,k)),Ht(3,b([[0,y-.45],[T-.06,y-.45],[T-.06,y-.03],[0,y-.03]]),Qe,Dt=>Dt.position.set(N,0,k)),Ht(3,b([[0,y-.1],[T-.26,y-.1],[T-.26,y+.01],[0,y+.01]]),un,Dt=>Dt.position.set(N,0,k))):Ht(3,b([[0,_*.45],[.35,_*.45],[.7,_],[T-.06,y-.42],[T,y-.38],[T,y],[0,y]]),Qe,Dt=>Dt.position.set(N,0,k));let R=N*(1-T/L),z=k*(1-T/L)+.1;{let Dt=T-.15,fe=Wt=>{let[at,ut]=Bt(Dt,Wt);return[N+at,k+ut]},qe=-83,Tt=-83;for(;qe>-250;){let[Wt,at]=fe(qe-2),ut=Math.atan2(Wt,at)/lt;if((ut<-97||ut>90)&&Math.hypot(Wt,at)<St(y)+.16)break;qe-=2}for(;Tt<90;){let[Wt,at]=fe(Tt+2);if(Math.hypot(Wt-R,at-z)<De.sw+.38)break;Tt+=2}let le=Math.max(5,Math.round(Dt*(Tt-qe)*lt/.7)),$t=3;At(3,te,Dt,qe,Tt-(Tt-qe)*$t/le,y+.02,Jt,le-$t,N,k);let[Re,ht]=fe(qe),Yt=Math.atan2(Re,ht)/lt,pe=[[Re,y+.02,ht]],Le=(Wt,at,ut)=>{let[vt,Ft]=Bt(at,Wt);return pe.push([vt,ut,Ft]),[vt,Ft]};for(let Wt=0;Wt<8;Wt++){let at=-98-50*(Wt+.5)/8;if(at>Yt-5||Wt%2&&Wt<7||Wt===6)continue;let ut=y+(A-y)*(Wt+1)/9,[vt,Ft]=Le(at,St(ut)-.13,ut);Ct(3,vt,ut,Ft,at,Jt)}Le(206,De.rt-.18,A);for(let Wt=1;Wt<pe.length;Wt++)for(let[at,ut]of Jt.r){let vt=new W(...pe[Wt-1]),Ft=new W(...pe[Wt]);vt.y+=at,Ft.y+=at;let me=Ft.clone().sub(vt),Se=me.length();Ht(3,oe((ke=>{let ye=ke.attributes.uv;for(let Je=0;Je<ye.count;Je++)ye.setX(Je,ye.getY(Je));return ke})(new rs(ut,ut,Se,6,3)),1,()=>[Wt*2.3,at*9,Wt*5.1+2]),en,ke=>{ke.position.copy(vt).add(Ft).multiplyScalar(.5),ke.quaternion.setFromUnitVectors(new W(0,1,0),me.normalize())})}window.railA=[qe,Tt]}let Y=Dt=>De.sw+De.sd*(D-1-Dt),J=St(_)-.04,st=Dt=>{let fe=Math.sin(Dt*lt),qe=Math.cos(Dt*lt),Tt=R*fe+z*qe;return-Tt+Math.sqrt(Math.max(0,Tt*Tt+J*J-R*R-z*z))};for(let Dt=0;Dt<D;Dt++)Ht(3,We(fe=>Math.min(Y(Dt),st(fe)),R,z,_-.05,_+G*(Dt+1)-F),Qe);for(let Dt=0;Dt<8;Dt++)Ht(3,Ln(St,-98-50*(Dt+1)/8,-98-50*Dt/8,_-.05,y+(A-y)*(Dt+1)/9-F),Qe);Ht(3,Ln(St,97,212,_-.05,A),Qe),At(3,te,De.rt-.18,104,206,A,Jt,9);let[it,ot]=[-1.69,-.58],ft=y+2.1;Ht(4,b([[0,_],[.46,_],[.42,y+1],[.46,ft],[0,ft]],10),Ee,Dt=>Dt.position.set(it,0,ot)),Me||Ht(4,b([[0,ft-.06],[.7,ft-.06],[.36,ft+.55],[.15,ft+1.15],[0,ft+1.5]],10),Be,Dt=>Dt.position.set(it,0,ot));let wt=new fi,Pt=new fi;wt.position.set(-.47,_,-.4),wt.rotation.z=-8*lt,Pt.rotation.y=-24*lt,wt.add(Pt),et[3].add(wt);let kt=B*.57;{let Dt=Gt(1.64,1.5,1.78,1.56,-.3,kt),fe=Dt.attributes.uv;for(let qe=0;qe<fe.count;qe++)fe.setX(qe,fe.getX(qe)*.49+(Math.floor(qe/4)===4||Math.floor(qe/4)===1?.005:.505));Ht(Pt,Dt,Me?ie:ln)}Ht(Pt,ct(1.96,.2,1.76),te,Dt=>Dt.position.y=kt);let we=2.62,re=1.36;if(!Me){for(let Dt of[-1,1])for(let fe of[-1,1])Ht(Pt,ct(.24,B-kt,.24),te,qe=>qe.position.set(Dt*.8,(B+kt)/2,fe*.68));Ht(Pt,ct(1.94,.18,1.7),te,Dt=>Dt.position.y=B),Ht(Pt,Lt(1.78,1.5,B+.05,1.08),ln);for(let Dt of[-1,1]){let fe=Math.hypot(we/2,re*.98);Ht(Pt,ct(fe+.06,.13,2.25),Be,qe=>{qe.position.set(Dt*we/4,B-.1+re/2+.05,0),qe.rotation.z=-Dt*Math.atan2(re*.98,we/2)})}}let ve=(B-kt)*.42;Ht(Pt,V([[0,.6],[.29,.585],[.36,.3],[.5,.035],[.565,-.03],[.605,-.045],[.645,-.02],[.655,.02],[.64,.055],[.605,.085],[.575,.115],[.583,.128],[.583,.15],[.56,.165],[.515,.235],[.475,.33],[.448,.44],[.432,.54],[.44,.552],[.44,.585],[.428,.597],[.417,.67],[.424,.68],[.424,.7],[.412,.712],[.385,.8],[.335,.89],[.255,.955],[.15,.99],[0,1]],72),pn,Dt=>{Dt.scale.setScalar(ve),Dt.position.y=B-.16-ve}),Ht(Pt,new fs(.1,1),jt,Dt=>Dt.position.y=B-.2-ve*1.02),Ht(Pt,new rs(.035,.035,.3,8),te,Dt=>Dt.position.y=B-.12);{let Dt=fe=>{let qe=Ei(fe);return qe>-148&&qe<-98?y+(A-y)*(Math.floor((-98-qe)/50*8)+1)/9:qe>97||qe<-98?A:_};Me?(an={},nn(Dt),Ht(1,Aa(dn(0,_),1),Ta),Ht(3,Aa(dn(_,A-.2,99,211),1),Ta),Ht(3,Aa(dn(_,y,210,264),1),Ta)):(Xt=()=>-9,ge=()=>0)}if(Me){wt.updateWorldMatrix(!0,!0);let Dt=Pt.matrixWorld.clone(),fe=_/7,qe=ht=>{if(ht=Ei(ht),ht>H[0]||ht<-70)return 0;for(let Yt=0;Yt<8;Yt++)if(ht>=H[Yt+1])return Math.min(7,Yt+1)*fe;return 0};br(1,St,0,360,0,_,{ch:fe,hide:(ht,Yt,pe)=>{let Le=Ei(ht),Wt=Math.min(qe(Le-3),qe(Le+3));return Xt(ht,Yt+pe/2)>.24||Yt+pe<=Wt+.01||Le<-52&&Le>-70}}),Qi(1,St(_)+.09,-52,97,_-.13,.16,.4,.62,{red:.08});for(let ht=0;ht<7;ht++)br(2,()=>Z,-70,H[Math.max(0,ht)]-0,ht*fe,Yt=>Math.min((ht+1)*fe,qe(Yt)-.14),{ch:fe,n0:1,hide:(Yt,pe,Le)=>qe(Yt)-.14-pe<.05});for(let ht=0;ht<8;ht++){let Yt=_*Math.min(1,(ht+1)/7),pe=(H[ht]+H[ht+1])/2,Le=(H[ht]-H[ht+1])*lt,Wt=St(Yt)-.05,at=2,ut=(Z+.05-Wt)/at;for(let vt=0;vt<at;vt++){let Ft=Wt+ut*(vt+.5),me=Le*Ft>.95?2:1;for(let Se=0;Se<me;Se++){let ke=(H[ht]-H[ht+1])/me,ye=Yt+.005+E(-.004,.006);E(),E(),Xn(2,H[ht+1]+ke*Se,H[ht+1]+ke*(Se+1)+(Se===me-1?1.5:0),Wt+ut*vt,Wt+ut*(vt+1)+(vt===at-1?.02:0),ye,.15,Vi(.12))}}if(ht<7)for(let vt=0;vt<3;vt++){let Ft=(Z-Wt)/3,[me,Se]=Bt(Wt+Ft*(vt+.5),H[ht]-.35);Si(2,.12,fe-.17,Ft-.02,[me,Yt-.145-(fe-.15)/2,Se],[0,H[ht]*lt,0],Vi())}}for(let ht=0;ht<7;ht++){let Yt=St(ht*fe)-.05,pe=Z-Yt,Le=0;for(;Le<pe-.1;){let Wt=Math.min(pe-Le,ze(vr)),[at,ut]=Bt(Yt+Le+Wt/2,-70);Si(2,.16,fe-.02-(ht===6?.14:0),Wt-.02,[at+.03*Math.sin(-160*lt),(ht+.5)*fe-(ht===6?.07:0),ut+.03*Math.cos(-160*lt)],[0,-70*lt,0],Vi()),Le+=Wt}}let Tt=(A-_)/Math.round((A-_)/fe),le=ht=>{let Yt=Ei(ht);return Yt>-148&&Yt<-98?y+(A-y)*(Math.floor((-98-Yt)/50*8)+1)/9:A};br(3,St,97,262,_,ht=>le(ht)-.13,{ch:Tt,red:.09,hide:(ht,Yt,pe)=>Xt(ht,Yt+pe/2)>.24}),Qi(3,De.rt+.06,97,212,A-.13,.17,.38,.6,{red:.08});for(let ht=0;ht<8;ht++){let Yt=y+(A-y)*(ht+1)/9,pe=-98-50*(ht+1)/8,Le=-98-50*ht/8,Wt=St(Yt)+.05,at=5,ut=(Wt-.75)/at;for(let vt=0;vt<at;vt++){let Ft=Yt+.005+E(-.004,.006);E(),E(),Xn(3,pe,Le+1.5,.75+ut*vt,.75+ut*(vt+1),Ft,.15,Vi(.1))}}{let[ht,Yt]=Bt(1,97),pe=De.rt-.05;for(let Wt=0,at=Math.round((A-_)/fe);Wt<at;Wt++){let ut=(A-.13-_)/at,vt=_+(Wt+.5)*ut,Ft=St(vt)-.02,me=.35;for(;me<Ft-.08;){let Se=Math.min(Ft-me,ze(vr));Si(3,Se-.02,ut-.02,.17,[ht*(me+Se/2)+.035*Math.sin(7*lt)*-1+-0,vt,Yt*(me+Se/2)+.045+E(-.008,.016)],[E(-.012,.012),7*lt,E(-.008,.008)],Vi(.1)),me+=Se}}let Le=.4;for(;Le<pe;){let Wt=Math.min(pe-Le,.62);Si(3,Wt-.018,.17,.36,[ht*(Le+Wt/2),A-.045,Yt*(Le+Wt/2)-.08],[0,7*lt,0],Vi(.08)),Le+=Wt}}Ht(3,Ln(ht=>De.rt-.3,99,212.6,A-.05,A+.015),un),gt(()=>{de=9127;let ht=Bt(1,212),Yt=[-ht[1],ht[0]],pe=De.rt/3.8,Le=A+.015,Wt=(at,ut,vt,Ft,me,Se,ke=.12,ye=.034)=>{let Je=ht[0]*at+Yt[0]*ut,Ge=ht[1]*at+Yt[1]*ut;if(Math.hypot(Je,Ge)+vt*.4>De.rt-.36||Math.hypot(Je+.05,Ge+.4)<1+vt*.5)return;let on=Math.atan2(-ht[1],ht[0])+me;$=.7,Si(3,vt,ke,Ft,[Je,Le+ye-ke/2+E(-.006,.008),Ge],[E(-.022,.022),on,E(-.022,.022)],Se||ze(["#d8d3c0","#dccfae","#c4c7bc","#e2d9bf"])),$=0,bt.push([Je,Ge,vt,Ft,on])};for(let at=1.16;at<De.rt-.44;){let ut=Math.min(ze([.4,.52,.64]),De.rt-.4-at);if(ut<.16)break;let vt=E(.22,.4);Wt(at+ut/2,vt/2-.055,ut-.024,vt,E(-.025,.025),0,.14),at+=ut}for(let[at,ut,vt]of[[.47,.74,.05],[.74,.46,.09]])for(let Ft=1.22+at*.55;Ft<De.rt-.5;){let me=ze([.34,.44,.54]);E()<ut&&Wt(Ft+me/2+E(-vt,vt),at+E(-vt,vt),me-.05,E(.19,.25),E(-vt,vt)*2.4),Ft+=me+E(0,.1)}for(let[at,ut,vt,Ft,me,Se]of[[1.02,1.72,.44,.26,.24],[1.06,2.3,.4,.24,-.18],[1.42,1.98,.42,.26,.12,"#b8694c"],[1.8,1.78,.4,.25,-.36],[2.16,2.02,.38,.25,.22],[2.58,1.84,.34,.23,-.2],[3.02,1.98,.3,.21,.3]])Wt(ut*pe,at*pe,vt,Ft,me,Se,.12,.026)}),br(3,()=>T-.03,0,360,y-.42,y-.14,{cx:N,cz:k,n0:1,red:.2}),Qi(3,T+.03,0,360,y-.14,.17,.36,.52,{cx:N,cz:k,red:.14});let $t=(ht,Yt)=>Math.hypot(ht-N,Yt-k)<T-.25||Yt<z-.75,Re=(ht,Yt,pe,Le,Wt,at)=>{let ut=[],vt=null;for(let Ft=0;Ft<=240;Ft++){let me=-180+Ft*1.5,[Se,ke]=Bt(ht(me),me),ye=[R+Se,z+ke];if($t(...ye)){vt=null;continue}vt||ut.push(vt=[]),vt.push(ye)}for(let Ft of ut){let me=[0];for(let tn=1;tn<Ft.length;tn++)me.push(me[tn-1]+Math.hypot(Ft[tn][0]-Ft[tn-1][0],Ft[tn][1]-Ft[tn-1][1]));let Se=me.at(-1);if(Se<.2)continue;let ke=tn=>{let on=1;for(;on<me.length-1&&me[on]<tn;)on++;let Pn=(tn-me[on-1])/(me[on]-me[on-1]||1);return[Ft[on-1][0]+(Ft[on][0]-Ft[on-1][0])*Pn,Ft[on-1][1]+(Ft[on][1]-Ft[on-1][1])*Pn]},ye=Math.max(1,Math.round(Se/.46)),Je=Se/ye,Ge=at?Je/2:0;for(let tn=0;tn<ye+(at?1:0);tn++){let on=Math.max(0,tn*Je-Ge),Pn=Math.min(Se,(tn+1)*Je-Ge);if(Pn-on<.08)continue;let Nn=ke(on),En=ke(Pn),Hn=En[0]-Nn[0],Ye=En[1]-Nn[1],cn=Math.hypot(Hn,Ye),_t=Math.min(.09,cn*cn/8/Math.max(.3,Math.hypot((Nn[0]+En[0])/2-R,(Nn[1]+En[1])/2-z))),Zt=Ye/cn,Qt=-Hn/cn,Ze=((Nn[0]+En[0])/2-R)*Zt+((Nn[1]+En[1])/2-z)*Qt<0?-1:1,_n=Zt*Ze,On=Qt*Ze;Si(3,cn-.018,pe,Le,[(Nn[0]+En[0])/2+_n*(Wt+_t-Le/2),Yt+pe/2+E(-.004,.005),(Nn[1]+En[1])/2+On*(Wt+_t-Le/2)],[E(-.008,.008),Math.atan2(_n,On)+E(-.008,.008),E(-.006,.006)],Vi(.14))}}};for(let ht=0;ht<D;ht++){let Yt=Y(ht),pe=_+G*(ht+1),Le=Wt=>Math.min(Yt,st(Wt));if(Re(Le,pe-.15,.155,Math.min(.44,Yt*.9),.04,ht%2),Re(Le,pe-G+.005,G-.165,.17,.02,!(ht%2)),ht===D-1)for(let Wt=1;Yt-Wt*.42>.12;Wt++)Re(at=>Math.min(Yt,st(at))-Wt*.42,pe-.155,.155,.44,.03,Wt%2)}Ht(2,b([[0,_-.06],[St(_)-.29,_-.06],[St(_)-.29,_+.012],[0,_+.012]],72),vp),si(2,St(_)-.3,_,(ht,Yt)=>{let pe=Ei(Math.atan2(ht,Yt)/lt);return!(pe>97||pe<-98)&&Math.hypot(ht-R,Yt-z)>Y(0)-.12&&Math.hypot(ht+.47,Yt+.4)>.75&&!(Ra&&Math.hypot(ht-Bt(St(_)-.72,78)[0],Yt-Bt(St(_)-.72,78)[1])<.36)}),gt(()=>{let Le=B+re+.1,Wt=_t=>.17*(_t/1.2)**2-.05,at=_t=>Le-1.62*(.46*_t+.54*(1-Math.pow(Math.max(0,1-_t),1.65))),ut=_t=>Math.atan2(at(_t-.01)-at(Math.min(1,_t+.01)),1.46*(Math.min(1,_t+.01)-_t+.01)),vt=(_t,Zt,Qt,Ze,_n,On,qn=9,Rn=[0,0,1])=>Sr(Pt,[...Array(qn+1)].map((Yn,vn)=>{let di=vn/qn,Ii=Math.sin(Math.PI*di)*Qt,wn=Zt[0]-_t[0],Li=Zt[1]-_t[1],Gi=Math.hypot(wn,Li)||1;return[_t[0]+wn*di-Li/Gi*Ii,_t[1]+Li*di+wn/Gi*Ii,_t[2]+(Zt[2]-_t[2])*di]}),Ze,_n,Rn,On),Ft="#a9793f";Ot("wood",()=>{for(let _t of[-1,1])for(let Zt of[-1,1])bi("low",()=>w(4,[_t*.86,-.05,Zt*.78],[_t*.92,kt-.05,Zt*.8],.25,.25,Dt)),bi("sunpost",()=>w(4,[_t*.83,kt+.05,Zt*.7],[_t*.79,B+.02,Zt*.68],.23,.23,Dt));for(let _t of[-1,1])bi("lowbeam",()=>{w(4,[-.9,.1,_t*.82],[.9,.1,_t*.82],.2,.15,Dt),w(4,[-1.1,kt-.02,_t*.9],[1.1,kt+.02,_t*.9],.26,.2,Dt)}),bi("sunbeam",()=>w(4,[-1.04,B+.03,_t*.74],[1.04,B-.01,_t*.74],.22,.2,Dt)),Rt=_t<0,bi("lowbrace",()=>w(4,[-.3,kt-.74,_t*.815],[.3,kt-.74,_t*.815],.1,.08,Dt)),Rt=!1;for(let _t of[-1,1])bi("lowbeam",()=>w(4,[_t*.98,kt,-.84],[_t*.98,kt,.84],.24,.2,Dt)),bi("sunbeam",()=>w(4,[_t*.9,B+.01,-.72],[_t*.9,B+.01,.72],.2,.18,Dt)),bi("lowbeam",()=>{w(4,[_t*.88,.1,-.7],[_t*.88,.1,.7],.18,.13,Dt),w(4,[_t*.905,kt*.54,-.7],[_t*.905,kt*.54,.7],.14,.1,Dt)});for(let _t=0;_t<6;_t++)Si(4,1.86,.05,.265,[0,kt+.1+.006*(_t%2),-.7+.28*_t],[0,.01*(_t%3-1),0],"#8a5633",Dt)});for(let _t of[-1,1])for(let Zt of[-1,1])vt([Zt*.82,kt-1.02,_t*.82],[Zt*.16,kt-.1,_t*.82],Zt*.12,.15,.11,"#7a5030"),vt([Zt*.76,B-.74,_t*.7],[Zt*.24,B-.06,_t*.7],Zt*.13,.13,.12),Sr(Pt,[[.52,0],[.4,.02],[.27,.07],[.17,.15],[.11,.22]].map(([Qt,Ze])=>[Zt*.88,kt-Qt,_t*(.86+Ze)]),.16,.16,[1,0,0],"#7a5030");let me=new Vs,Se=9;me.moveTo(-.9,B);for(let _t=Se;_t>=-Se;_t--){let Zt=Math.abs(_t)/Se*.62;me.lineTo(-Math.sign(_t)*1.46*Zt,Math.max(B+.02,at(Zt)-.1))}me.lineTo(.9,B),Ht(Pt,new $o(me,{depth:1.44,bevelEnabled:!1}),ln,_t=>_t.position.z=-.72),Ot("wood",()=>{for(let _t of[-1,1]){bi("sunpost",()=>w(4,[0,B+.05,_t*.735],[0,Le-.22,_t*.735],.15,.09,Dt));for(let Zt of[-1,1])w(4,[Zt*.62,B+.06,_t*.735],[Zt*.08,B+.62,_t*.735],.11,.08,Dt)}});let ke=[],ye=10,Je=8,Ge=(_t,Zt,Qt,Ze)=>{let _n=Zt/ye,On=-1.2+2*1.2*Qt/Je,qn=ut(_n);return[_t*(1.46*_n+Math.sin(qn)*Ze*(Zt?1:0)),at(_n)+Wt(On)+Math.cos(qn)*Ze,On]},tn=(_t,...Zt)=>{let[Qt,Ze,_n,On]=_t?Zt:[Zt[0],Zt[3],Zt[2],Zt[1]];ke.push(...Qt,...Ze,..._n,...Qt,..._n,...On)};for(let _t of[-1,1]){let Zt=_t>0;for(let Qt=0;Qt<ye;Qt++)for(let Ze=0;Ze<Je;Ze++)tn(Zt,Ge(_t,Qt,Ze,.03),Ge(_t,Qt,Ze+1,.03),Ge(_t,Qt+1,Ze+1,.03),Ge(_t,Qt+1,Ze,.03)),tn(Zt,Ge(_t,Qt,Ze,-.07),Ge(_t,Qt+1,Ze,-.07),Ge(_t,Qt+1,Ze+1,-.07),Ge(_t,Qt,Ze+1,-.07));for(let Qt=0;Qt<ye;Qt++)tn(Zt,Ge(_t,Qt,0,-.07),Ge(_t,Qt,0,.03),Ge(_t,Qt+1,0,.03),Ge(_t,Qt+1,0,-.07)),tn(Zt,Ge(_t,Qt,Je,.03),Ge(_t,Qt,Je,-.07),Ge(_t,Qt+1,Je,-.07),Ge(_t,Qt+1,Je,.03));for(let Qt=0;Qt<Je;Qt++)tn(Zt,Ge(_t,ye,Qt,.03),Ge(_t,ye,Qt+1,.03),Ge(_t,ye,Qt+1,-.07),Ge(_t,ye,Qt,-.07)),tn(Zt,Ge(_t,0,Qt,.03),Ge(_t,0,Qt,-.07),Ge(_t,0,Qt+1,-.07),Ge(_t,0,Qt+1,.03))}let on=new mn;on.setAttribute("position",new Ie(ke,3)),on.computeVertexNormals(),Ht(Pt,on,jt);let Pn=10,Nn=9;for(let _t of[-1,1])Ot("slate",()=>{for(let Zt=0;Zt<Pn;Zt++){let Qt=-1.23,Ze=0;for(;Qt<1.2-.02;){let _n=Math.min(1.23-Qt,2.4/Nn*E(.72,1.28)),On=1.2+.03-Qt-_n<.12?1.2+.03-Qt:_n,qn=Qt+On/2;Qt+=On;let Rn=Math.min(1,(Zt+.55+E(-.05,.09))/Pn),Yn=ut(Math.min(.97,Rn)),vn=.085+E(0,.03),di=1-Rn,Ii=Math.max(0,Math.min(.92,(di-.5)*1.6+E(-.35,.35)+.25*nt(qn*1.6+_t,Zt*.5,4))),wn=new xe(ze(cs));E()<.16&&wn.lerp(new xe("#8fc4bd"),.5),Ii>0&&wn.lerp(new xe(ze(["#a9b545","#8a9a3a","#c0c558"])),Ii),Si(4,.268+(Zt===Pn-1?.03:0),.052,On-.014,[_t*(1.46*Rn+Math.sin(Yn)*vn),at(Rn)+Wt(qn)+Math.cos(Yn)*vn,qn],[E(-.03,.03),E(-.035,.035),-_t*(Yn-.1)+E(-.02,.02)],"#"+wn.getHexString(),Dt)}}},_t<0?1:0);for(let _t=0;_t<9;_t++)Ot("stone",()=>{let Zt=-1.2+2.4*(_t+.5)/9,Qt=(Wt(Zt+.13)-Wt(Zt-.13))/.26;Si(4,.3,.13,.285,[E(-.012,.012),Le+Wt(Zt)+.105+E(-.01,.012),Zt],[-Math.atan(Qt),E(-.04,.04),E(-.05,.05)],ze(_t>2&&_t<7?["#a9b545","#b9c052","#93a23e"]:["#2f8a80","#46a091","#2b7086"]),Dt)});for(let _t of[-1,1])Sr(Pt,[[-.05,.2],[.07,.09],[.19,.01],[.31,-.04],[.42,-.05]].map(([Zt,Qt])=>[0,Le+Wt(1.2)+Zt,_t*(1.2-Qt)]),.23,.23,[1,0,0],"#3f9f8f",.38);Ot("wood",()=>{for(let _t of[-1,1])for(let Zt of[-1,1]){let Qt=Ze=>[Zt*1.46*Ze*1.012,at(Ze)+Wt(1.2)-.075,_t*(1.165+.004*Zt)];Sr(Pt,[...Array(11)].map((Ze,_n)=>Qt(_n/10*1.015)),.22,.11,[0,0,1],"#8a5a30");for(let Ze of[.3,.6,.88]){let _n=Qt(Ze);w(4,[_n[0]-Zt*.05,_n[1]-.17,_t*(1.2-.42)],[_n[0]-Zt*.05,_n[1]-.17+.01,_t*(1.2+.05)],.13,.12,Dt,Ft)}}for(let _t of[-1,1])for(let Zt=0;Zt<6;Zt++){let Qt=-.92+.368*Zt;w(4,[_t*1.46*.6,at(.6)+Wt(Qt)-.16,Qt],[_t*1.46*.985,at(.985)+Wt(Qt)-.13,Qt],.1,.11,Dt,Ft)}});let En=(_t,Zt,Qt,Ze=1,_n="#7a4a2c")=>{let On=.018+.036*Zt,qn=(vn,di,Ii,wn,Li)=>{let Gi=vn.length>2,Wi=wn<.7?.05:.08*(Ze>1?1.7:1),Di=On*wn*(wn<.7?1:Ze)-Wi/2;bi(Li==="#7a4a2c"?"frame":null,()=>w(4,[vn[0],vn[1],Di],[di[0],di[1],Di],Ii,Wi,_t,Li))},Rn=Zt/2,Yn=Qt-Rn;Ht(et[3],ct(1,1,1),Ut,vn=>{vn.matrixAutoUpdate=!1,vn.matrix.copy(_t.clone().multiply(new Fe().makeTranslation(0,(Yn+Rn*.4)/2,-.01)).multiply(new Fe().makeScale(Zt,Yn+Rn*.4,.03)))}),Ht(et[3],new rs(Rn,Rn,.03,14).rotateX(Math.PI/2),Ut,vn=>{vn.matrixAutoUpdate=!1,vn.matrix.copy(_t.clone().multiply(new Fe().makeTranslation(0,Yn,-.01)))}),Ot("wood",()=>{let vn=Zt*.2;for(let wn of[-1,1])qn([wn*(Rn+vn*.3),-.02],[wn*(Rn+vn*.3),Yn+.02],vn,1,_n);let di=5;for(let wn=0;wn<di;wn++){let Li=180*wn/di-4,Gi=180*(wn+1)/di+4,Wi=Di=>[Math.cos(Di*lt)*(Rn+vn*.3),Yn+Math.sin(Di*lt)*(Rn+vn*.3)];qn(Wi(Li),Wi(Gi),vn*1.05,1.12,wn===2?Ft:_n)}qn([-Rn-vn*1.3,-vn*.4],[Rn+vn*1.3,-vn*.4],vn*1.1,1.7,_n);let Ii=Zt*.055;for(let wn=-3;wn<=3;wn++)for(let Li of[-1,1]){let Gi=[];for(let Wi=0;Wi<=24;Wi++){let Di=Qt*Wi/24,La=Li*(Di-Qt/2)*.62+wn*Zt*.3,Ap=Di<Yn?Rn:Math.sqrt(Math.max(0,Rn*Rn-(Di-Yn)**2));Math.abs(La)<Ap&&Gi.push([La,Di])}Gi.length>3&&qn(Gi[0],Gi.at(-1),Ii,Li>0?.5:.42,"#9a6a40")}})};En(Dt.clone().multiply(he([0,kt-1.92,.766],[.0074,0])),.5,.86,2.15),Rt=!0,En(Dt.clone().multiply(he([0,kt-1.92,-.766],[.0074,Math.PI])),.5,.86,2.15),En(Dt.clone().multiply(he([.87,kt-1.15,0],[.0172,Math.PI/2])),.42,.62),Rt=!1;{let _t;for(let Zt of[-18,162]){_t=de;let[Qt,Ze]=Bt(.405,Zt);En(he([it+Qt,y+1.16,ot+Ze],[.0346,Zt*lt]),.19,.42)}de=de+(de-_t)|0}let Hn=[[.86,ft-.1],[.6,ft+.16],[.4,ft+.56],[.25,ft+1.05],[.12,ft+1.55],[0,ft+2]],Ye=_t=>{for(let Zt=0;Zt<Hn.length-1;Zt++)if(_t<=Hn[Zt+1][1]){let[Qt,Ze]=[Hn[Zt],Hn[Zt+1]];return Qt[0]+(Ze[0]-Qt[0])*(_t-Qt[1])/(Ze[1]-Qt[1])}return 0},cn=[15,14,12,11,9,8,7,5];Ht(4,b([[0,ft-.1],[.8,ft-.1],...Hn.slice(1).map(([_t,Zt])=>[Math.max(0,_t-.03),Zt])],14),jt,_t=>_t.position.set(it,0,ot)),Ot("slate",()=>cn.forEach((_t,Zt)=>{let Qt=ft-.13+[0,.16,.35,.56,.78,1.02,1.26,1.48][Zt],Ze=.3,_n=Ye(Qt),On=Ye(Qt+Ze),qn=(On-_n)/Ze,Rn=(_n+On)/2+.045;for(let Yn=0;Yn<_t;Yn++){let vn=360*(Yn+Zt%2*.5+E(-.06,.06))/_t,[di,Ii]=Bt(Rn+E(0,.016),vn),wn=new xe(ze(cs));E()<.16&&wn.lerp(new xe("#8fc4bd"),.5),Si(4,2*(_n+.05)*Math.tan(Math.PI/_t)*E(.92,1.02),Ze*Math.hypot(1,qn)*.98,.055,[it+di,Qt+Ze/2+E(-.025,.012),ot+Ii],[Math.atan(qn)-.07,vn*lt,E(-.03,.03)],"#"+wn.getHexString())}}),0),Ht(4,b([[0,ft+1.6],[.155,ft+1.6],[.17,ft+1.66],[.085,ft+1.8],[.04,ft+2.14],[.034,ft+2.18],[.062,ft+2.23],[.062,ft+2.28],[0,ft+2.33]],10),jt,_t=>_t.position.set(it,0,ot)),Ot("wood",()=>{for(let _t=0;_t<8;_t++){let[Zt,Qt]=Bt(.47,_t*45+15),[Ze,_n]=Bt(.66,_t*45+15);w(4,[it+Zt,ft-.42,ot+Qt],[it+Ze,ft-.12,ot+_n],.09,.09,null,Ft)}}),Qi(4,.5,0,360,y,.17,.16,.3,{cx:it,cz:ot}),Qi(4,.49,0,360,y+.17,.15,.14,.3,{cx:it,cz:ot})})}for(let Dt=0;Dt<tt;Dt++)for(let fe=0;fe<tt;fe++){let qe=((fe+.5)/tt-.5)*9,Tt=((Dt+.5)/tt-.5)*9,le=(()=>{let $t=Math.hypot(qe,Tt),Re=Ei(Math.atan2(qe,Tt)/lt);if($t<De.rt){if(Re>97||Re<=-148)return A;if(Re<-98)return y+(A-y)*(Math.min(7,Math.floor((-98-Re)/50*8))+1)/9}if(Math.hypot(qe-N,Tt-k)<T)return y;let ht=Math.hypot(qe-R,Tt-z);for(let Yt=D-1;Yt>=0;Yt--)if(ht<Y(Yt)&&$t<St(_))return _+G*(Yt+1);return $t<St(_)?_:0})();rt[(Dt*tt+fe)*4]=Math.round(le/8*255),rt[(Dt*tt+fe)*4+3]=255}xt.value.needsUpdate=!0,Dn(),de=1760306975,M.value=Math.max(De.r0,St(.45)),O.value.set(Me?1:0,y),U.value=_,P.value.set(R,z,Y(0)+.07,De.sd),Q.value.set(_,G,y),Ra&&Mp({px:N,pz:k,ex:R,ez:z,f1:_,f2:y,h:A,rp:T,Rs:Z,SR:Y,reach:st,n:D,ri:G}),hi(),e(),et.forEach((Dt,fe)=>Dt.visible=fe<Gn),_i.stale=!0;let[Ve,bn]=Bt(De.r0+.36,-12);Kt.position.set(Ve,_*3/7,bn),Gn<2&&Kt.position.set(...(([Dt,fe])=>[Dt,_,fe])(Bt(1.4,10)))},Pu=function(g,_){let y=Cu(0,g==="top"?De.h:(De.f1+De.ht+1.2)*.46-.42,0),A=xr.clientWidth/xr.clientHeight,T=Cu(...Sp[g]).normalize().multiplyScalar(Math.max(29.4,28.2/A)*(De.f1+De.ht+4)/11.5),B=y.clone().add(T);_?(ui.target.copy(y),gi.position.copy(B)):vs=[y,B]},bp=function(){_i.stale=!1,et.forEach(H=>H.updateWorldMatrix(!0,!0));let g=new io,_=new W(0,-1,0),y=[];n.traverse(H=>{H.name==="plants"&&y.push(H)});let A=Math.max(De.r0,St(.45))+.02,T=De.r0+.85,B=[[60,A+.62,3],[155,St(De.h)-.62,9],[-57,T-.34,5],[-138,A+.62,3]],Z=0;for(let H of _i.list){if(H.kind!=="f")continue;let[F,q,L]=B[Z++],[N,k]=Bt(q,F),[D,G]=Bt(1,F),R=-9;for(let[Y,J]of[[0,0],[.05,0],[-.05,0],[0,.05],[0,-.05]]){g.set(new W(N+Y,L===9?De.h+2.2:L===5?De.f1+2:2.6,k+J),_);let st=g.intersectObjects(y,!1)[0];st&&st.point.y>R&&(R=st.point.y,H.perch=st.point.clone().setY(R+.015))}H.on=R>-9,H.out=[D,G];let z=L===5?.95:.42;H.amp=L===5?.72:1,H.home=H.on&&H.perch.clone().add(new W(D*z,L===5?.22:.55,G*z)),H.face=new W(G*.75+D*.5,0,-D*.75+G*.5).normalize()}},Lu=function(g){_i.stale&&bp();let _=Ra&&Gn===4;if(_i.scene.visible=_,!!_)for(let y of _i.list){let A=y.g;if(A.visible=y.kind!=="f"||y.on,!A.visible)continue;let T=0;if(y.kind==="f"){let L=(g+y.sd*2.3)/(17+y.sd%5)%1;T=Vc(.5,.6,L)*(1-Vc(.93,1,L))}_i.calm&&y.kind==="f"&&(T=1),Ca(y,g,Pa),Ca(y,g+.05,Iu),ys.copy(Iu).sub(Pa);let B=Math.max(-.6,Math.min(.6,ys.y/Math.max(.004,Math.hypot(ys.x,ys.z))));ys.y=0,ys.normalize(),T>0&&(Pa.lerp(y.perch,T),ys.lerp(y.face,T).normalize()),A.position.copy(Pa),A.rotation.set(-B*.35*(1-T)-.12*T,Math.atan2(ys.x,ys.z),0,"YXZ");let Z=Vc(-.55,.15,Math.sin(g*.9+y.sd)),H=.18+(.12+.88*Z)*(.52+.62*Math.sin(g*27+y.sd*3)),F=.72+.52*Math.sin(g*1.5+y.sd),q=Math.max(-.45,H*(1-T)+F*T);y.R.rotation.z=q,y.L.rotation.z=-q,y.m.color.setScalar(1.12-.16*Math.abs(Math.sin(q))),y.lm.color.setScalar(1.1-.24*Math.max(0,Math.sin(q)))}},wp=function(){let g=i.getDrawingBufferSize(new zt);if(Un.q||(Un.q=new ti(new Gs(2,2),new Ji({uniforms:{a:{value:null},b:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D a;uniform highp sampler2D b;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(a,v).rgb,1.);gl_FragDepth=texture2D(b,v).r;}",depthFunc:Gr,toneMapped:!1})),Un.q.frustumCulled=!1,Un.s=new rr,Un.s.add(Un.q),Un.c=new ur),!Un.t||Un.t.image.width!==g.x||Un.t.image.height!==g.y){Un.t?.dispose(),Un.d?.dispose(),Un.t=new Bo(g.x,g.y),Un.t.minFilter=Un.t.magFilter=Wn,Un.d=new Ti(g.x,g.y,{depthTexture:new ss(g.x,g.y,Hi),minFilter:Wn,magFilter:Wn});let A=Un.q.material.uniforms;A.a.value=Un.t,A.b.value=Un.d.depthTexture}i.render(n,gi),i.copyFramebufferToTexture(Un.t);let _=[],y=n.background;n.traverse(A=>{A.isMesh&&(_.push([A,A.material]),A.material=A.customDepthMaterial||Ep)}),n.background=null,i.setRenderTarget(Un.d),i.clear(),i.render(n,gi),i.setRenderTarget(null);for(let[A,T]of _)A.material=T;n.background=y,Un.ok=!0},Fu=function(){let g=xr.clientWidth,_=xr.clientHeight;i.setSize(g,_),gi.aspect=g/_,gi.updateProjectionMatrix(),t=!0},i=new Tc({antialias:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.autoUpdate=!1;let t=!0,e=()=>{i.shadowMap.needsUpdate=!0,t=!0};i.toneMapping=la,i.toneMappingExposure=1.06,xr.prepend(i.domElement);let n=new rr;{let g=document.createElement("canvas");g.width=g.height=256;let _=g.getContext("2d"),y=_.createRadialGradient(118,84,10,128,120,200);y.addColorStop(0,"#faf3dc"),y.addColorStop(.5,"#efe6cf"),y.addColorStop(1,"#d8ccb0"),_.fillStyle=y,_.fillRect(0,0,256,256);let A=new lr(g);A.colorSpace=ai,n.background=A}n.add(new sa("#9dbdff","#aeb8d6",2.35));for(let[g,_,y,A]of[[7,9,8,1.15],[-8,9,-6,1.35],[8,8,-8,1.5],[-1,15,2,.7]]){let T=new eo("#94b9fa",A);T.position.set(g,_,y),T.castShadow=!0,T.shadow.mapSize.set(1024,1024),Object.assign(T.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:1,far:34}),T.shadow.bias=-8e-4,T.shadow.normalBias=.05,T.shadow.radius=5,T.target.position.set(0,3.5,0),n.add(T,T.target)}let s=new eo("#ffcf86",5);s.position.set(-9,12,8),s.castShadow=!0,s.shadow.mapSize.set(4096,4096),s.shadow.radius=1.2,Object.assign(s.shadow.camera,{left:-10,right:10,top:11,bottom:-10,near:1,far:44}),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,n.add(s);let r=g=>new Promise(_=>{let y=new Image;y.onload=()=>_(y),y.onerror=()=>_(null),y.src=g||""}),o=(g,_)=>{let y=g?new ci(g):new zs(new Uint8Array([200,200,200,255]),1,1);return y.colorSpace=ai,y.wrapS=_||qi,y.generateMipmaps=!0,y.minFilter=os,y.magFilter=li,y.anisotropy=8,y.needsUpdate=!0,y},a=async g=>{window.progress&&progress(g),await new Promise(_=>setTimeout(_,40))},[l,c,h,f,u]=await Promise.all([r(window.PAINT&&PAINT.sheet),r(window.PAINT&&PAINT.plaster),r(window.GRASS),r(window.DAB),r(window.HERB)]),d=o(l,Xr),v=o(c),C=o(h,qr);C.flipY=!1,C.anisotropy=8;let p=o(f);p.colorSpace=$i;let m=o(u);m.colorSpace=$i;let S=`varying vec3 vWp; uniform float uG; uniform vec2 uM;uniform vec3 uJ;uniform float uF;uniform float uB; uniform vec4 uE; uniform vec3 uEy;uniform sampler2D uGT;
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
float dab(vec2 p){vec2 i=floor(p);float b=.35;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(x,y);float r=h2(g);vec2 d=rot(p-g-vec2(h2(g+3.1),h2(g+7.7)),r*3.+.4)*vec2(1.,2.1);float m=smoothstep(.62,.50,length(d));b=mix(b,h2(g+1.7),m);}return b;}`,I=(g,{a:_=.22,b:y=.16,kind:A=0,mortar:T=0,age:B=0,rock:Z=0,leaf:H=0}={})=>(g.onBeforeCompile=F=>{F.uniforms.uG=M,F.uniforms.uM=O,F.uniforms.uJ=j,F.uniforms.uF=U,F.uniforms.uB=x,F.uniforms.uE=P,F.uniforms.uEy=Q,F.uniforms.uGT=xt,A===1&&(F.uniforms.uLW={value:C}),F.vertexShader=`varying vec3 vWp;
`+(H?`varying vec3 vLf;
`:"")+(Z?`attribute vec3 aW; varying vec3 vW;
`:"")+(A>4?`varying vec3 vLo;
`:"")+F.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 wq=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   wq=instanceMatrix*wq;
  #endif
  vWp=(modelMatrix*wq).xyz;`+(A>4?`
 vLo=position;`:"")+(Z?`
 vW=aW;`:"")+(H?`
#ifdef USE_INSTANCING
 vLf=vec3(position.xy,fract(dot(instanceMatrix[3].xyz,vec3(7.3,3.1,5.7))));
#else
 vLf=vec3(0.);
#endif`:"")),g.userData.cell&&(F.vertexShader=`attribute vec4 aT; attribute float aK; varying float vK; varying vec2 vU;
`+F.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vK=aK; vU=aK>.5&&aK<2.5?uv.yx:uv; vMapUv=aT.xy+(aK>.5&&aK<2.5?uv.yx:uv)*aT.zw;`)),F.fragmentShader=S+(H?`
varying vec3 vLf;
`:"")+(A===1?`
uniform sampler2D uLW;
`:"")+(Z?`
varying vec3 vW;
`:"")+(A>4?`
varying vec3 vLo;
`:"")+(g.userData.cell?`
varying float vK; varying vec2 vU;`:"")+`
`+F.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {vec3 wn=inverseTransformDirection(normal,viewMatrix),w=abs(wn);vec2 q=w.y>max(w.x,w.z)?vWp.xz:(w.x>w.z?vWp.zy:vWp.xy);vec3 c=diffuseColor.rgb;
  float lo=n2(q*.9+5.);
  ${g.userData.cell?"float ky=floor((vWp.y-uEy.x-.012)/uEy.y),mk=1.-step(length(vWp.xz-uE.xy),uE.z-uE.w*max(ky,0.))*step(uEy.x+.05,vWp.y)*step(vWp.y,uEy.z+.03);":""}
  ${T?`if(uM.x>.5){c=${T===2?"mix(uJ,vec3(.755,.757,.745),step(.6,wn.y))":"vec3(.755,.757,.745)"}+.04*(n2(q*2.2+8.)-.5);c*=c;}`:""}
  ${A===1?"c=texture2D(uLW,vWp.xz/9.4+.5).rgb;c*=mix(.72,1.,smoothstep(.2,.8,wn.y));if(vWp.y<.2){float r=length(vWp.xz);c*=mix(vec3(.50,.55,.66),vec3(1.),smoothstep(uG-.1,uG+.55,r));}":A===2?`float leaf=step(c.r,c.g);float bw=q.x*15.+2.6*n2(q*vec2(2.2,1.3)+4.)+q.y*1.1;float b1=n2(vec2(bw,q.y*1.5)),b2=n2(vec2(bw*2.3+7.,q.y*2.6));float d=mix(b1*.72+b2*.28,dab(q*vec2(6.2,6.2)),leaf);if(leaf<.5){vec2 p=vec2((w.x>w.z?vWp.z:vWp.x)+.10*sin(vWp.y*3.1),vWp.y);float e=dab(p*vec2(9.,4.)),h_=vWp.y-gnd(vWp,wn)-.02; c*=.90+.20*e; c=mix(c,c*vec3(.44,.43,.48),dry(p,vec2(11.,1.7),.46,2.1)*.85); c=mix(c,c*vec3(1.62,1.46,1.18),dry(p,vec2(13.,2.),.34,7.3)*.80);
   float ug=clamp(1.-h_/(.30+.60*n3(vWp*3.+8.)),0.,1.); c=mix(c,vec3(.10,.070,.043),dry(p,vec2(10.,3.),.85*ug*ug,3.7)*.85); c=mix(c,mix(vec3(.14,.19,.05),vec3(.31,.38,.11),step(.5,e)),dry(p,vec2(9.,3.2),.80*ug*smoothstep(.36,.60,n3(vWp*2.6+31.)),9.4)*.92);}else c*=.58+.86*d;c=mix(c,c*vec3(1.20,1.06,.70),leaf*smoothstep(.62,.9,d));`:A===7?`float an=atan(vWp.x,vWp.z),s=an*4.4,y=-vWp.y,wv=.045*sin(3.*an+1.)+.030*sin(7.*an+2.)+.016*sin(13.*an);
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
  c=mix(c,vec3(.035,.022,.016),(1.-smoothstep(.006,.030,fl+(e-.5)*.012))*.92); c*=1.-.50*(1.-smoothstep(.02,.15,y)); c*=1.-.45*smoothstep(.66,.80,y);`:A===8?`vec3 P=vLo;float rd=length(P.xz),tp=step(rd,uB+.24)*step(.5,wn.y),v=P.y*1.3-rd;vec3 Q=mix(vec3(P.x*.55,v,P.z*.55),vec3(P.x*.9,P.z,3.),tp);float gr=n3(vec3(Q.x,Q.y*17.,Q.z)),g2=n3(vec3(Q.x*2.4+4.,Q.y*52.,Q.z*2.4)),bw=n3(vec3(Q.x*.5+7.,Q.y*4.5,Q.z*.5)),d=dab(vec2((Q.x+Q.z)*2.2,Q.y*13.));
  c*=.72+.40*gr+.22*bw; c*=mix(.62,1.,smoothstep(.30,.42,g2)); c=mix(c,c*vec3(1.34,1.22,1.10),smoothstep(.60,.68,gr)*.60); c=mix(c,c*vec3(1.10,.90,.84),smoothstep(.45,.62,bw)*.7); c*=.92+.16*d;
  float sh=smoothstep(.35,.62,wn.y)*(1.-smoothstep(.80,.97,wn.y)); c=mix(c,c*vec3(1.55,1.46,1.40)+vec3(.012,.010,.011),sh*dry(vec2(v*1.6,P.x+P.z),vec2(9.,1.1),.62,3.1)*.60);   // the shoulder catches the light in broad strokes
  c*=1.-.62*(1.-smoothstep(uB-.02,uB+.22,rd))*step(.9,wn.y); c*=mix(vec3(.62,.58,.62),vec3(1.),smoothstep(-.74,-.56,P.y));`:A===5||A===6?`vec3 P=vWp*${A===5?"1.":".92"};float y=${A===5?"vLo.y":"vWp.y"},d=dab(q*vec2(9.,6.)),e=dab(rot(q,.8)*17.+5.),up=max(wn.y,0.),hi=.32;
  float al=${A===5?"atan(vLo.z,vLo.x)*.27":"(w.x>w.z?P.z:P.x)"};vec2 pp=vec2(y,al); c*=.90+.26*d+.10*(e-.5); float hu=step(.5,d);c*=mix(${A===5?"vec3(1.10,.86,.74),vec3(.98,1.12,1.16)":"vec3(.86,1.06,.92),vec3(1.06,1.00,1.10)"},hu*.85+.08);
  // chalky bloom where water dries on the wall of the pot
  float ch=n3(P*vec3(4.,3.,4.)+13.); c=mix(c,${A===5?"vec3(.70,.55,.42)":"vec3(.36,.50,.45)"}*(.88+.24*d),dry(pp,vec2(15.,5.),(smoothstep(.38,.62,ch)*.52)*(1.-step(hi,y)),3.3)*.85);
  // chips along the rim and the corners
  float cp_=n3(P*19.+7.)*.65+n3(P*43.)*.35+.10*smoothstep(hi+.05,hi+.10,y),cw=max(.012,fwidth(cp_)*.8); c=mix(c,${A===5?"vec3(.74,.36,.19)":"vec3(.33,.21,.12)"}*(.8+.4*e),smoothstep(.79-cw,.79+cw,cp_)*.85);
  c*=1.-.28*smoothstep(hi-.075,hi-.005,y)*(1.-smoothstep(hi-.005,hi+.01,y));
  // soil washed over the rim, running down in tongues that thin out
  float tg=n3(vec3(P.x*8.,P.y*1.3,P.z*8.)+21.)*.78+n3(P*vec3(26.,6.,26.))*.22, dn=clamp((hi+.12-y)/(hi+.12),0.,1.), dr=tg-.34*dn+.06*up, dw=max(.014,fwidth(dr)*.8);
  vec3 mud=mix(vec3(.135,.085,.048),vec3(.27,.18,.105),clamp(.15+.7*d+.4*(e-.5),0.,1.)); c=mix(c,mud,smoothstep(.560-dw,.560+dw,dr)*.84); c=mix(c,mud*1.5,dry(pp.yx,vec2(15.,6.),.55*smoothstep(.38,.56,dr),5.5)*.80);
  // mud splashed up from the ground : solid at the foot, a ragged edge, then loose spots
  float sp=n3(P*8.+31.)*.55+n3(P*21.+3.)*.45, ed=y-(.030+.30*(sp-.36)), ew=max(.010,fwidth(ed)*.8); c=mix(c,mix(mud,c,.16),(1.-smoothstep(-ew,ew,ed))*.94);
  float dn_=1.-smoothstep(.05,.36,y); c=mix(c,mud,spat(pp*21.,.46*dn_)*.92); c=mix(c,mud,spat(pp*44.+3.,.42*dn_+.06)*.88);
  // a little green at the damp foot
  c=mix(c,mix(vec3(.13,.19,.05),vec3(.32,.39,.12),step(.5,e)),dry(pp.yx,vec2(16.,8.),.75*smoothstep(.40,.62,n3(P*5.+51.))*(1.-smoothstep(.02,.20,y)),9.1)*.9);
  c*=1.-.22*(1.-smoothstep(.0,.05,y));`:A===4?`vec3 P=vWp;float y=P.y-uF,d=dab(q*vec2(5.,3.2)),e=dab(rot(q,.6)*11.+3.),up=max(wn.y,0.),t=n2(q*2.1+7.),px=max(.010,fwidth(P.y)*1.2);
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
  c*=mix(vec3(.80,.80,.88),vec3(1.),smoothstep(-.55,.10,wn.y));`:A===3?"float t=n3(vec3(vWp.x*1.7,vWp.y*26.,vWp.z*1.7)),b=n3(vWp*vec3(1.4,2.,1.4)+6.);c*=mix(.76,1.18,smoothstep(.25,.75,t));c*=mix(vec3(1.12,.95,.80),vec3(.92,1.03,1.12),smoothstep(.3,.7,b));":`float st=mix(n2(rot(q,.5)*vec2(2.4,12.)),n2(rot(q,-1.)*vec2(2.6,10.)),smoothstep(.42,.58,n2(q*1.5+9.)));st=mix(st,floor(st*4.+.5)/4.,.6);c*=1.+(st-.5)*${_.toFixed(2)}+(lo-.5)*${y.toFixed(2)};c*=mix(vec3(1.03,1.,.94),vec3(.95,.99,1.07),lo);`}
  ${g.userData.tread?"if(wn.y>.5){vec2 p=rot(q,.35);float wetp=n3(vWp*1.9+23.),e=dab(q*vec2(8.,5.));c=mix(c,mix(vec3(.165,.225,.055),vec3(.30,.375,.095),step(.5,e)),dry(p,vec2(6.,2.6),smoothstep(.50,.72,wetp)*.55*mk,5.7)*(c.r>c.g*1.7?.80:.88));c=mix(c,vec3(.21,.27,.07),spat(q*15.,.14*smoothstep(.45,.65,wetp))*.85*mk);}":""}
  ${g.userData.cell?`if(vK<1.5&&!(${g.userData.tread?"true":"false"}&&wn.y>.5)){float up=smoothstep(.25,.95,wn.y),mm=n2(q*1.25+3.)*.62+n2(q*5.5+1.)*.38,wet=smoothstep(1.3,-.1,vWp.y),k=smoothstep(.55,.72,mm+.13*up+.17*wet-.06)*(.30+.62*up)*(vK>.5?.45:1.);float g=dab(q*9.);if(c.r>c.g*1.7)k=smoothstep(.30,.44,k)*.95;k*=mk;c=mix(c,mix(vec3(.23,.29,.07),vec3(.50,.56,.15),clamp(.25+.7*g*(.55+.45*up),0.,1.)),k*.82);}
  else{float al=vU.x,n=n2(q*1.3+4.),st=n2(vec2(al*3.+vWp.x+vWp.z,vU.y*7.+vWp.y*.0));float g=smoothstep(.0,.95,al+.45*(n-.5));c*=mix(vec3(.82,.75,.80),vec3(1.12,1.10,1.02),g);c*=mix(vec3(1.10,.95,.80),vec3(.93,1.03,1.10),smoothstep(.30,.72,n2(q*.9+11.)));c=mix(c,c*vec3(1.30,1.24,1.08),smoothstep(.56,.74,st)*.55);
  float L=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(1.22,1.08,.86)*L*1.12,max(wn.y,0.)*.42*smoothstep(.30,.65,n));}`:""}
  ${H===1?`{vec2 p=vLf.xy*vec2(1.5,1.)+vLf.z*vec2(9.,4.);float br=bris(p),lw=n2(p*vec2(13.,6.)+3.),k=(br-.5)*.95+(lw-.5)*.75,aa=max(.03,fwidth(k)*.6),tp=clamp(vLf.y/.40,0.,1.),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));
   float dk=smoothstep(-aa,aa,k+.20-.95*tp),lt=smoothstep(-aa,aa,-k-.62+.95*tp); dk=mix(dk,.25,far); lt=mix(lt,.22,far);
   c=mix(c,c*vec3(.56,.70,.76),dk*.80); c=mix(c,c*vec3(1.26,1.20,.96)+vec3(.012,.012,.0),lt*.80);}`:""}
  ${H===2?"{vec2 p=rot(q,.7);float k=(bris(p*1.2)-.5)*.95+(n2(p*9.+vLf.z*7.)-.5)*.8,aa=max(.03,fwidth(k)*.6),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));c=mix(c,c*vec3(.70,.78,.84),mix(smoothstep(-aa,aa,k-.17),.2,far)*.75); c=mix(c,c*vec3(1.20,1.15,.98),mix(smoothstep(-aa,aa,-k-.17),.2,far)*.75);}":""}
  ${Z?`{vec2 p=rot(q,.45);float br=bris(p),S=strk(p*vec2(5.5,2.6),br),e=dab(q*vec2(6.,4.)),k=(S-.5)*.34+(br-.5)*.55,aa=max(.02,fwidth(k)*.55);
   c*=.96+.10*step(.5,e);
   c=mix(c,vec3(.44,.275,.125)*(.88+.24*e),smoothstep(-aa,aa,vW.y+k-.50)*.80);
   c*=1.-.30*smoothstep(aa,-aa,vW.z+k*.55-.34); c=mix(c,c*vec3(1.22,1.18,1.08),smoothstep(-aa,aa,vW.z*.45+max(wn.y,0.)*.40+k*.9-.72)*.8);
   c=mix(c,mix(vec3(.165,.22,.060),vec3(.34,.41,.12),step(.48,e)),smoothstep(-aa,aa,vW.x+k*1.1-.46)*.92);
   c=mix(c,vec3(.30,.37,.11),spat(q*11.,.30*smoothstep(.10,.40,vW.x))*.9); c=mix(c,vec3(.20,.14,.09),spat(q*17.+4.,.34*smoothstep(.50,.68,n3(vWp*1.7+5.)))*.7);}`:""}
  ${B?`{vec3 c0=c,A=vWp;float h_=A.y-gnd(A,wn)-${B>1?".24":"0."};vec2 p=vec2(w.x>w.z?A.z:A.x,A.y);float n1=n3(vec3(A.x*2.6,A.y*.5,A.z*2.6)+40.),gn=n3(A*vec3(2.6,1.4,2.6)+77.),e=dab(p*vec2(8.,5.)),u1=clamp(1.-h_/(.75+1.35*n1),0.,1.),u2=clamp(1.-h_/(.38+.95*n1),0.,1.),u3=clamp(1.-h_/(.25+1.0*gn),0.,1.),cl=smoothstep(.46,.66,n3(A*2.3+61.));
   c=mix(c,vec3(.60,.455,.275)*(.92+.16*e),dry(p,vec2(7.,2.2),.98*pow(u1,1.05),1.3)*.80);          // thin ochre, dragged upward
   c=mix(c,vec3(.335,.235,.140)*(.84+.32*e),dry(p,vec2(8.5,2.7),1.02*pow(u2,1.05),4.1)*.90);          // earth
   c=mix(c,mix(vec3(.175,.235,.070),vec3(.36,.43,.135),step(.5,e)),dry(p,vec2(9.5,3.6),smoothstep(.36,.60,gn)*.92*pow(u3,1.15),8.7)*.94);   // green
   float dn=clamp(1.-h_/1.55,0.,1.); c=mix(c,vec3(.29,.20,.115),spat(p*11.,.46*dn*dn*cl)*.92); c=mix(c,vec3(.29,.20,.115),spat(p*26.+5.,.62*dn*(.10+cl))*.88); c=mix(c,vec3(.25,.32,.095),spat(p*16.+11.,.40*dn*dn*cl)*.92);
   // what is left of the dirt is dragged sideways too, so that no upright hairs cross the strokes
   vec2 sw=vec2(A.y,${B>1?"dot(A.xz,normalize(vec2(wn.z,-wn.x)+1e-4))+floor(atan(wn.z,-wn.x)*1.3+.5)*1.7":"p.x"}); float br_=bris(sw+1.7),ft=smoothstep(-.03,.03,h_+.06-.13*n1+(br_-.5)*.16),k_=u1*.85+(br_-.5)*.55+(strk(sw*vec2(7.,1.5)+3.,br_)-.5)*.35,ak=max(.03,fwidth(k_)*.6);
   vec3 sm=mix(c0,mix(vec3(.50,.40,.27),vec3(.40,.35,.21),step(.55,gn)),smoothstep(.42-ak,.42+ak,k_)*.62); c=mix(c,sm,ft);
   float s1=dry(sw,vec2(6.,1.15),mix(.46,.68,ft),2.6),s2=dry(sw+vec2(.07,.4),vec2(8.5,1.6),mix(.16,.46,ft),9.8),tn=h2(floor(sw*vec2(6.,1.15)+5.));
   vec3 wh=max(c0,vec3(.70,.66,.57)); c=mix(c,wh*(.93+.06*tn),s1*.95); c=mix(c,wh*1.02,s2*.92); c=mix(c,c0,max(smoothstep(1.32,1.55,c0.r/max(c0.g,.001)),1.-smoothstep(.36,.50,c0.g)));   // bare brick stays bare
  }`:""}
  ${g.userData.cell?`if(vK>1.5){vec3 A=vWp;if(length(A.xz-vec2(-.35,-.40))<1.42){float h_=A.y-gnd(A,wn);if(h_<1.5){vec2 p=vec2(w.x>w.z?A.z:A.x,A.y);float n1=n3(A*vec3(3.,.8,3.)+15.),e=dab(p*vec2(10.,6.));
   c=mix(c,vec3(.085,.050,.030),dry(p,vec2(11.,2.6),.80*pow(clamp(1.-h_/(.40+.70*n1),0.,1.),1.2),2.2)*.80); c=mix(c,mix(vec3(.12,.165,.045),vec3(.29,.35,.11),step(.5,e)),dry(p,vec2(12.,3.6),.85*pow(clamp(1.-h_/(.22+.60*n1),0.,1.),1.2),6.4)*.92);
   float dn=clamp(1.-h_/1.1,0.,1.);c=mix(c,vec3(.075,.045,.027),spat(p*20.,.40*dn*smoothstep(.45,.65,n3(A*3.1+9.)))*.8);}}}`:""}
  c*=mix(vec3(.76,.86,1.04),vec3(1.),smoothstep(-1.,.25,wn.y)); c=mix(c,c*vec3(1.13,1.05,.86),max(wn.y,0.)*.6);
  c*=mix(vec3(.91,.94,1.0),vec3(1.04,1.03,1.02),smoothstep(-.4,4.2,vWp.y));
  diffuseColor.rgb=c;}`)},g.customProgramCacheKey=()=>"p"+_+"_"+y+"_"+A+"_"+T+"_"+B+"_"+Z+"_"+H+(g.userData.tread?"t":"")+(g.userData.cell?1:0),g),M={value:3.2},O={value:new zt(0,4.4)},U={value:2.2},x={value:4.55},P={value:new Bn(0,0,0,0)},Q={value:new W(2.2,.3,4.4)},X={value:1},tt=128,rt=new Uint8Array(tt*tt*4),xt={value:(()=>{let g=new zs(rt,tt,tt);return g.magFilter=g.minFilter=li,g})()},j={value:new W(.482,.494,.48)},pt={stone:g=>{let _=g%8;return[_%4*.25,1-(Math.floor(_/4)+1)*.125,.25,.125]},slate:g=>[g%8*.125,1-.375,.125,.125],wood:g=>[0,1-(.375+.0625*(g%4+1)),1,.0625]},Mt="stone",mt=0,Ot=(g,_,y=0)=>{let A=Mt,T=mt;Mt=g,mt=y,_(),Mt=A,mt=T},gt=g=>{let _=de;g(),de=_},Nt=(()=>{let g=document.createElement("canvas");g.width=1024,g.height=512;let _=g.getContext("2d"),y=_.createLinearGradient(0,0,0,512);for(let[H,F]of[[0,"#fff6dc"],[.24,"#d8caa4"],[.4,"#8f8062"],[.45,"#2c2318"],[.58,"#17130e"],[.64,"#4a3b22"],[.8,"#74603a"],[1,"#2e2415"]])y.addColorStop(H,F);_.fillStyle=y,_.fillRect(0,0,1024,512);let A=(H,F,q,L,N,k)=>{_.save(),_.translate(H*1024,F*512),_.scale(q,L);let D=_.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,N),D.addColorStop(.55,N),D.addColorStop(1,"rgba(255,240,200,0)"),_.globalAlpha=k,_.fillStyle=D,_.fillRect(-1,-1,2,2),_.restore()};for(let H of[-1,0,1]){A(.36+H,.3,70,130,"#ffffff",1),A(.36+H,.52,34,120,"#fff1c8",.9),A(.8+H,.34,90,60,"#cfe3ee",.9),A(.1+H,.36,30,110,"#fff3d4",.7);for(let F=0;F<9;F++)A(F/9+.03+H,.47,30+F%3*14,18+F%4*9,"#1d1810",.7)}let T=new lr(g);T.mapping=ao,T.colorSpace=ai;let B=new ho(i),Z=B.fromEquirectangular(T).texture;return T.dispose(),Z})(),be=new Vn({color:"#cdbca4",roughness:.92}),He=new Vn({color:"#b9a68c",roughness:.95}),Et=new Vn({color:"#2f5d57",roughness:.9}),ue=(g,_)=>{let y=new ti(g,_);return y.castShadow=y.receiveShadow=!0,n.add(y),y},Ce=new ea({color:"#7aa2e0",opacity:.4});Ce.onBeforeCompile=g=>{g.uniforms.uFK=X,g.vertexShader=`varying vec2 vFl;
`+g.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vFl=(modelMatrix*vec4(position,1.)).xz;`),g.fragmentShader=`varying vec2 vFl; uniform float uFK;
`+g.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","max(opacity*(1.-getShadow(directionalShadowMap[4],directionalLightShadows[4].shadowMapSize,directionalLightShadows[4].shadowIntensity,directionalLightShadows[4].shadowBias,directionalLightShadows[4].shadowRadius,vDirectionalShadowCoord[4])),.34*pow(1.-smoothstep(4.2,6.6,length(vFl)*uFK),1.8))")};let Oe=ue(new Vo(60,48),Ce);Oe.rotation.x=-Math.PI/2,Oe.position.y=-.55,Oe.castShadow=!1;let ce=ue(new rs(1,1,.55,96),He);ce.position.y=-.275;let Te=(g,_)=>I(new Vn({color:g,roughness:.92,flatShading:!1}),_),In=Te("#c9b08c",{mortar:2}),Xe=Te("#b7b58f",{mortar:2}),Qe=Te("#a9b6ae",{mortar:1}),ln=Te("#ecdfc2"),Ut=Te("#231f28"),jt=Te("#6b4630",{a:.34}),ie=I(new Vn({map:v,roughness:.92}),{a:.06,age:1}),Ee=Te("#ecdfc2",{age:2}),te=Te("#6f4430",{a:.36,kind:3}),en=I(new Vn({vertexColors:!0,roughness:.92}),{a:.2,kind:3}),Be=Te("#3f7f78"),pn=I(new Vn({color:"#b9975a",roughness:.23,metalness:1,envMap:Nt,envMapIntensity:1.15}),{a:.3,b:.55}),un=Te("#9aab5c",{kind:1}),Mn=I(new Vn({color:"#8f876a",roughness:.95,flatShading:!0}),{a:.3}),et=[1,2,3,4].map(()=>{let g=new fi;return n.add(g),g}),Gn=4,lt=Math.PI/180,Bt=(g,_)=>[g*Math.sin(_*lt),g*Math.cos(_*lt)],St=g=>g<=De.hw?De.r0+(De.rw-De.r0)*g/De.hw:De.rw+(De.rt-De.rw)*(g-De.hw)/Math.max(.1,De.h-De.hw),Ht=(g,_,y,A)=>{if(Rt)return;let T=new ti(_,y);return T.castShadow=T.receiveShadow=!0,A&&A(T),(g.isObject3D?g:et[g-1]).add(T),T},V=(g,_)=>{let y=new hr(g.map(A=>new zt(...A)),_);return ji(y,.75)},b=(g,_=48)=>ji(new hr(g.map(y=>new zt(...y)),_),.35),ct=(g,_,y)=>new ks(g,_,y),Jt={r:[[.62,.045],[.34,.045]],p:.13,h:.8},oe=(g,_,y)=>{g=g.toNonIndexed();let A=g.attributes.uv,T=new Float32Array(A.count*3);for(let B=0;B<A.count;B+=3){let Z=(A.getX(B)+A.getX(B+1)+A.getX(B+2))/3,H=Math.min(_-1,Math.floor(Z*_)),F=_s("fence",...y(H));for(let q=0;q<3;q++){let L=A.getX(B+q)*_-H,N=.8+.24*Math.pow(Math.sin(Math.PI*Math.max(0,Math.min(1,L))),.6);T.set([F.r*N,F.g*N*(.97+.03*N),F.b*N],(B+q)*3)}}return g.setAttribute("color",new Jn(T,3)),g},Ct=(g,_,y,A,T,B)=>gt(()=>Ot("wood",()=>bi("fence",()=>{let Z=K(_,y,A)-.5;w(g,[0,-.02,0],[Z*.03,B.h-.02+Z*.06,0],B.p*1.14,B.p*1.1,he([_,y,A],[0,T*lt+Z*.2]))}))),Kt=new fi;for(let[g,_]of[[new jr(.42,.95,6,20),.9],[new Qo(.5,24,16),2.17]]){let y=ue(g,Et);y.position.y=_,Kt.add(y)}n.add(Kt),Kt.visible=!1;let $=0,Rt=!1,bt=[],ee=I(new Vn({color:"#efe7d2",roughness:.94}),{a:.16,b:.1,kind:4}),Ue=new Map,rn=new Vn({map:d,roughness:.88,flatShading:!0});rn.color.setRGB(1.62,1.6,1.55),rn.userData.cell=1,I(rn,{a:.05,b:.14});let Vt,de=7,Me=!0,E=(g=0,_=1)=>{de=de+1831565813|0;let y=Math.imul(de^de>>>15,1|de);return y=y+Math.imul(y^y>>>7,61|y)^y,g+(_-g)*(((y^y>>>14)>>>0)/4294967296)},ze=g=>g[Math.floor(E(0,g.length))],ki=(g,_)=>Math.max(_,Math.round(g/_)*_),ya=new Oi,fo=new Kn,po=["#b4b7a8","#cdc09c","#a9b08c","#a5aaa0","#dacfac"],Ma=["#a8553c","#b8694c","#93493a"],cs=["#1d6a63","#28857a","#36a088","#4bb39a","#256f78","#6cc4ae"],mo=["#6b4027","#7a4a2c","#8a5633"],Vi=(g=.17)=>E()<g*.62?ze(Ma):ze(po),vr=[.44,.6,.78],yr={low:["#6f452a","#744a2d","#6b4028","#784d30"],lowbeam:["#75482b","#6e4228","#7b4d2f"],lowbrace:["#83522f","#7a4b2c","#8a5934"],sunpost:["#a3743a","#96683a","#ac7d40","#9c6f34"],sunbeam:["#ab7a3c","#9b6c36","#b58645","#a27238"],post:["#6e4a38","#83583a","#8d5f3c","#74503f"],beam:["#9a5731","#87482d","#a86b38","#8e5834"],brace:["#a9713a","#94602f","#b5813f","#8a5a38"],honey:["#b98842","#a4713a","#c4964e","#96683c"],fence:["#9a7850","#84664a","#a98a5c","#7a5a40","#8f6a44","#94805f"],board:["#a87242","#7a4e36","#bd8c54","#93603f","#a07a55"],bench:["#b98a4e","#a06a3c","#c49a62","#ab7c4a"],leg:["#75492f","#825638"],frame:["#7d3f2a","#8c4a2e","#74402f"],lat:["#b98d55","#a67844"]},Is=null,bi=(g,_)=>{let y=Is;Is=g,_(),Is=y},_s=(g,_,y,A)=>{let T=yr[g];return new xe(T[Math.floor(K(_*11.3+1,y*7.7+2,A*9.1+3)*T.length)%T.length]).offsetHSL((K(A*5+1,_*9,y*3)-.5)*.016,(K(y*9,A*4+2,_*7)-.5)*.08,(K(_*3+5,A*8,y*6)-.5)*.05)},Mr={"#a9793f":"honey","#8a5633":"board","#8a5a30":"sunbeam","#7a5030":"lowbrace","#7a4a2c":"board","#9a6a40":"lat","#8f5f3a":"bench","#a06d44":"bench","#7a4e2e":"leg"},go={},Sa=g=>go[g]||(go[g]=(()=>{let _=new Vn({map:d,roughness:.88,flatShading:!0});return _.color.set(g),_.color.r*=1.62,_.color.g*=1.6,_.color.b*=1.55,_.userData.cell=1,I(_,{a:.05,b:.14})})()),Ei=g=>((g+180)%360+360)%360-180,w=(g,_,y,A,T,B,Z)=>{let H=new W(..._),F=new W(...y),q=F.clone().sub(H),L=q.length(),N=H.clone().add(F).multiplyScalar(.5),k=new Fe().compose(N,new Kn().setFromUnitVectors(new W(0,1,0),q.normalize()),new W(1,1,1));B&&k.premultiply(B);let D=Z||ze(mo),G=Math.abs(q.y);bi(Is||(Z?Mr[Z]:Math.max(A,T)<.13||G>.25&&G<.93?"brace":G>.8?"post":"beam"),()=>Si(g,A,L,T,[0,0,0],[0,0,0],D,k))},K=(g,_,y)=>{let A=Math.sin(g*127.1+_*311.7+y*74.7)*43758.5453;return A-Math.floor(A)},yt=g=>g*g*(3-2*g),nt=(g,_,y)=>{let A=Math.floor(g),T=Math.floor(_),B=Math.floor(y),Z=yt(g-A),H=yt(_-T),F=yt(y-B),q=(N,k,D)=>N+(k-N)*D,L=(N,k,D)=>K(A+N,T+k,B+D);return q(q(q(L(0,0,0),L(1,0,0),Z),q(L(0,1,0),L(1,1,0),Z),H),q(q(L(0,0,1),L(1,0,1),Z),q(L(0,1,1),L(1,1,1),Z),H),F)*2-1},Xt=()=>-9,ge=()=>0,ne=(g,_,y)=>{g*=1.18,_*=1.18*1.25,y*=1.18,g+=.35*nt(g*1.3,_*1.3,y*1.3+2),_+=.3*nt(g*1.2+7,_*1.4,y*1.2);let T=Math.floor(g),B=Math.floor(_),Z=Math.floor(y),H=9,F=9,q=0,L=0;for(let N=-1;N<2;N++)for(let k=-1;k<2;k++)for(let D=-1;D<2;D++){let G=T+N,R=B+k,z=Z+D,Y=G+K(G,R,z)-g,J=R+K(R+3,z,G)-_,st=z+K(z,G+5,R)-y,it=Math.hypot(Y,J,st);it<H?(F=H,H=it,q=K(G+2,R+8,z+4),L=-J):it<F&&(F=it)}return[H,F-H,q,L]},ae=(g,_,y)=>{let A=Math.max(0,Math.min(1,(y-g)/(_-g)));return A*A*(3-2*A)},Pe=[[14,-1],[24,-.5],[33,.45],[45,1.25],[57,1.65],[70,1.5],[81,1.05],[92,1.35],[104,2.1],[117,3.3],[130,3.9],[143,3.2],[155,2],[168,1.45],[180,1.9],[192,3.1],[206,4.1],[219,3.9],[231,2.9],[243,2.7],[254,3.4],[268,3.6],[279,2.4],[290,1.5],[300,-1]],Ae=new Vn({map:d,vertexColors:!0,roughness:.88,flatShading:!0});Ae.color.setRGB(1.62,1.6,1.55),Ae.userData.cell=1,Ae.userData.tread=1,I(Ae,{a:.05,b:.14});let an={},Sn=[],Ne=I(new Vn({vertexColors:!0,roughness:.9,flatShading:!0,side:pi}),{a:.26,b:.22}),yn=(g,_,y,A=6)=>new rs(_,g,y,A).translate(0,y/2,0),zn={leaf:mi(.36,.16,.018,.07),blade:mi(.44,.12,.018,.05),petal:mi(.108,.112,.016,.012,5,1.5),cup:mi(.25,.2,.03,-.1,5,.85),bead:new fs(1,1),stem:yn(.016,.013,1,5)},hs,he=(g,_,y=1)=>new Fe().compose(new W(...g),new Kn().setFromEuler(new Oi(_[0],_[1],_[2]||0,"YXZ")),Array.isArray(y)?new W(...y):new W(y,y,y)),xs={leaf:1,blade:1,ivy:1,weed:1,grass:1},gn=!1,$n=!1,je=(g,_,y,A)=>{if(gn||g===1&&(_==="grass"||_==="weed"||_==="blade"&&$n)){E();return}let T=g+"|"+_;hs.has(T)||hs.set(T,{l:g,k:_,m:[],c:[]});let B=hs.get(T);B.m.push(y);let Z=new xe(A).offsetHSL(0,0,E(-.02,.02));if(xs[_]){let H=y.elements,F=nt(H[12]*1.4+3,H[13]*1.4,H[14]*1.4+9)*.9+(K(H[12]*9,H[13]*7,H[14]*8)-.5)*1.1;Z.offsetHSL(Math.max(-.045,Math.min(.105,F*(F>0?.1:.05))),F>0?.02:.04,F>0?-.012:.018)}B.c.push(Z)},Fn=["#6f8a35","#87a043","#5d7a35"],An=(g,_,y)=>{for(let A=0;A<g;A++)y(360*A/g+_,A)},ri=(g,_,y,A,T,B,Z=0,H)=>An(A,Z,F=>je(g,y,_.clone().multiply(he([0,0,0],[0,F*lt])).multiply(he([0,0,.05*T],[-B*lt,0],T)),H||Fn[A%3])),Er=(g,_,y,A)=>{An(5,0,T=>je(g,"petal",_.clone().multiply(he([0,0,0],[0,T*lt])).multiply(he([0,0,.018],[-.1,0])),y)),je(g,"bead",_.clone().multiply(he([0,.016,0],[0,0],[.036,.022,.036])),A)},Ic=(g,_,y)=>{let A=_.clone().multiply(he([0,0,0],[0,0],y));je(g,"stem",A.clone().multiply(he([0,0,0],[0,0],[1,.78,1])),"#6f8a35");for(let T=0;T<8;T++){let B=.082*(1-T/9.5),Z=.041*(1-T/14),H=.27+T*.066;An(T<6?7:5,T*26,F=>{let[q,L]=Bt(B,F);je(g,"bead",A.clone().multiply(he([q,H,L],[0,F*lt],[Z,Z*.95,Z*1.12])),T<2?"#8e79bd":T<6?"#9f8ccb":"#b7a8d8")})}je(g,"bead",A.clone().multiply(he([0,.8,0],[0,0],[.022,.034,.022])),"#c2b6de")},mu=(g,_,y,A)=>{let T=_.clone().multiply(he([0,0,0],[0,0],y));je(g,"stem",T.clone().multiply(he([0,0,0],[0,0],[1.2,A,1.2])),"#6f8a35");for(let[B,Z]of[[0,0],[60,.012]])An(3,B,H=>je(g,"cup",T.clone().multiply(he([0,A-.01,0],[0,H*lt])).multiply(he([0,0,.03+Z],[-84*lt,0])),Z?"#c23f31":"#a9322b"));je(g,"bead",T.clone().multiply(he([0,A+.03,0],[0,0],[.05,.06,.05])),"#8b2a26")},Jf=Te("#c06a42",{kind:5}),ba=Te("#4f3a2a"),Lc=Te("#2f6f69",{kind:6}),Kf=[[0,0],[.195,0],[.21,.015],[.275,.315],[.31,.315],[.325,.33],[.325,.415],[.31,.43],[.275,.43],[.265,.37],[0,.37]],$f=(g,_,y,A,T,B,Z)=>gt(()=>{de=Math.floor(K(_*3,A*5,y)*9e6);let H=E(0,360);for(let F=0;F<9;F++){let q=(F<6?H+E(-48,48):E(0,360))*lt,L=1+E(.06,.62)*(F<6?1:.7),N=Math.sin(q)*T*L,k=Math.cos(q)*B*L,D=Math.cos(Z*lt),G=Math.sin(Z*lt),R=E(.012,.03);je(g,"crumb",new Fe().compose(new W(_+N*D+k*G,y+(g>1?.004:.012),A-N*G+k*D),new Kn().setFromAxisAngle(new W(0,1,0),E(0,6)),new W(R*1.25,R*.62,R)),ze(["#4a3424","#5c422d","#3d2b1e"]))}}),jf={beech:["#3f5520","#758c33","#b3bd52"],cedar:["#29452f","#4c6e3e","#869b50"],willow:["#4a611f","#82962f","#bcc757"]},Nc={},_u=g=>Uint8Array.from(atob(g),_=>_.charCodeAt(0)).buffer,Qf={beech:.24,cedar:.05,willow:.1},Ea=(g,_)=>{let y=[],A=[],T=(H,...F)=>{for(let q of F)y.push(q.x,q.y,q.z),A.push(...H)},B=(H,F,q)=>new W(H,F,q);for(let[H,F,q,L,N,k,D,G,R,z]of g){let Y=new Fe().makeTranslation(H,F,q).multiply(new Fe().makeRotationZ(-L*lt)).multiply(new Fe().makeRotationX(N*lt)).multiply(new Fe().makeRotationY((z||0)*lt)),J=4,st=ot=>Math.sin(Math.PI*Math.pow(ot,R))*D/2,it=(ot,ft)=>B(ft*st(ot),ot*k,-k*.22*ot*ot-(ft?0:D*.16)*Math.sin(Math.PI*ot)).applyMatrix4(Y);for(let ot=0;ot<J;ot++){let ft=ot/J,wt=(ot+1)/J;for(let Pt of[-1,1]){let kt=[.94,.97,1].map(we=>we*G*(Pt>0?1.07:.93)*(.86+.18*(ft+wt)/2));ot<J-1&&T(kt,it(ft,0),it(wt,0),it(wt,Pt)),ot>0&&ot<J&&T(kt,it(ft,0),it(wt,Pt),it(ft,Pt)),J-1}}}if(_){let[H,F]=_;for(let q of[0,120,240]){let L=N=>B(Math.sin(N*lt)*H,0,Math.cos(N*lt)*H-.01);T([.62,.5,.4],L(q),L(q+120),B(0,F,-.02))}}let Z=new mn;return Z.setAttribute("position",new Ie(y,3)),Z.setAttribute("color",new Ie(A,3)),Z.computeVertexNormals(),Z},vu={beech:[Ea([[0,.02,-.02,-78,8,.27,.17,.8,.72],[0,.02,-.02,74,6,.26,.165,.86,.72],[0,.07,0,-34,-4,.3,.185,.96,.72],[0,.08,.01,30,-8,.29,.18,1.04,.72],[0,.05,.035,-2,14,.25,.165,1.14,.72]]),Ea([[0,.02,-.02,-62,4,.28,.175,.84,.72],[0,.02,-.02,86,10,.25,.16,.78,.72],[0,.07,0,-12,-6,.31,.19,1,.72],[0,.06,.03,46,12,.27,.175,1.12,.72]])],cedar:[Ea([[0,.02,0,-64,2,.21,.085,.8,.8],[0,.03,0,62,2,.21,.085,.86,.8],[0,.12,0,-48,0,.2,.082,.94,.8],[0,.13,0,46,0,.2,.082,1,.8],[0,.22,0,-32,0,.18,.078,1.04,.8],[0,.23,0,30,0,.18,.078,1.1,.8],[0,.28,.005,0,0,.18,.08,1.16,.8]],[.016,.34])],willow:[Ea([[0,.04,0,-46,8,.23,.075,.82,.8],[0,.1,0,42,4,.24,.078,.9,.8],[0,.2,0,-38,6,.24,.076,.98,.8],[0,.28,0,36,2,.23,.074,1.04,.8],[0,.38,0,-32,4,.22,.072,1.08,.8],[0,.45,0,26,2,.2,.068,1.12,.8],[0,.5,0,-4,0,.19,.066,1.14,.8]],[.013,.56])]},wa=I(new Vn({vertexColors:!0,roughness:.85,side:pi}),{a:.1,b:.1,leaf:1});{let g=wa.onBeforeCompile,_=wa.customProgramCacheKey;wa.customProgramCacheKey=()=>_()+"leaf",wa.onBeforeCompile=y=>{g(y),y.vertexShader=`attribute vec3 aN;
`+y.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 {vec3 fn=normalize(mat3(instanceMatrix)*normal); fn*=dot(fn,aN)<0.?-1.:1.; transformedNormal=normalMatrix*normalize(fn*.62+aN*.55);}`),y.fragmentShader=y.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}let tp={beech:{n:330,h:.36,gap:.105,s:[.86,1.18],pal:["#446b3b","#698a42","#8ea34c"],warm:"#97a246",cool:"#3f8466",odd:["#c4b04a"]},cedar:{n:440,h:.44,gap:.09,s:[.8,1.15],pal:["#33684f","#58885a","#8aa65a"],warm:"#8fa244",cool:"#2f7a80",odd:["#a3a650"]},willow:{n:500,h:.66,gap:.066,s:[.78,1.12],pal:["#5c7d40","#889b49","#adb75c"],warm:"#b9b554",cool:"#5a9c6e",odd:["#d8cc70"]}},Uc={},wr=I(new Vn({roughness:.95,alphaMap:p,alphaTest:.5}),{a:0,b:.05}),Fc=new Ws({depthPacking:Mc,alphaMap:p,alphaTest:.5});wr.shadowSide=pi;{let g=`attribute vec3 aN; attribute vec3 aD; attribute vec4 aS; varying vec3 vBn;
`,_=`#include <begin_vertex>
  {vec3 cr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 g=vec2(dot(aD,cr),dot(aD,cu));float gl=length(g);g=gl>.04?g/gl:vec2(0.,1.);
   vec2 o=vec2(position.x*aS.x,(position.y+aS.z)*aS.y*mix(.62,1.,gl)),k=vec2(g.y*o.x+g.x*o.y,g.y*o.y-g.x*o.x);transformed=cr*k.x+cu*k.y;}`,y=`
 vAlphaMapUv=vec2((uv.x+mod(aS.w,4.))*.25,1.-(floor(aS.w/4.)+1.-uv.y)*.5);`,A=wr.onBeforeCompile,T=wr.customProgramCacheKey;wr.customProgramCacheKey=()=>T()+"bunch",wr.onBeforeCompile=B=>{A(B),B.vertexShader=g+B.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN; vBn=aN;`).replace("#include <begin_vertex>",_).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+aN*.30+vec3(-.12,.16,.10),1.);
#endif`),B.fragmentShader=`varying vec3 vBn;
`+B.fragmentShader.replace("#include <alphamap_fragment>","vec3 dabT=texture2D(alphaMap,vAlphaMapUv).rgb; diffuseColor.a*=dabT.g;").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  {vec3 c=diffuseColor.rgb;float t=(dabT.r-.5)*2.,far=smoothstep(.030,.075,fwidth(vWp.x)+fwidth(vWp.y));t*=mix(1.,.7,far);c*=t<0.?mix(vec3(1.),vec3(.34,.50,.60),-t*1.15):mix(vec3(1.),vec3(1.62,1.50,1.02),t*1.10);
   c=mix(c,vec3(.62,.36,.16)*(.7+.6*dabT.r),dabT.b*step(.5,dabT.b)*step(.80,fract(vWp.x*1.7+vWp.y*2.3+vWp.z*1.1))*.55);diffuseColor.rgb=c;}`)},Fc.onBeforeCompile=B=>{B.vertexShader=g+B.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <begin_vertex>",_)},Fc.customProgramCacheKey=()=>"bunchdepth"}let Mu=new Gs(1,1),ep={beech:{sh:"#234f4b",lo:"#3c6a48",mi:"#6f9047",hi:"#a6b355"},cedar:{sh:"#1d474a",lo:"#2c5a4b",mi:"#487247",hi:"#738f4f"},willow:{sh:"#33594a",lo:"#557a48",mi:"#86994c",hi:"#b9bb60"}},Oc={},ip=(g,_,y)=>gt(()=>{let A=np(_),T=A.p.length/3,B=Mu.clone(),Z=new Cs(B,wr,T),H=new Float32Array(T*3),F=new Float32Array(T*3),q=new Float32Array(A.s),L=new W,N=new Fe,k=new xe,D=y.scale.x;y.updateMatrix();for(let G=0;G<T;G++)L.fromArray(A.p,G*3).applyMatrix4(y.matrix),Z.setMatrixAt(G,N.makeTranslation(L.x,L.y,L.z)),L.fromArray(A.n,G*3).applyQuaternion(y.quaternion).toArray(H,G*3),L.fromArray(A.d,G*3).applyQuaternion(y.quaternion).toArray(F,G*3),q[G*4]*=D,q[G*4+1]*=D,Z.setColorAt(G,k.fromArray(A.c,G*3));return B.setAttribute("aN",new Ai(H,3)),B.setAttribute("aD",new Ai(F,3)),B.setAttribute("aS",new Ai(q,4)),Z.customDepthMaterial=Fc,Z.castShadow=Z.receiveShadow=!0,Z.frustumCulled=!1,Z.name=_,et[g-1].add(Z),y}),Su=I(new Vn({vertexColors:!0,roughness:.92}),{kind:2}),Bc=(g,_,y,A,T,B,Z)=>{let H;return Ht(g,xu(_),Su,F=>{F.position.set(y,A,T),F.scale.setScalar(B),F.rotation.y=Z*lt,F.name=_,H=F,F.geometry.setDrawRange(window.TREES[_].leaf*3,1/0)}),ip(g,_,H),H},Tr=I(new Vn({roughness:.95,alphaMap:m,alphaTest:.5}),{a:0,b:.05}),Hc=new Ws({depthPacking:Mc,alphaMap:m,alphaTest:.5});Tr.shadowSide=pi;{let g=`attribute vec3 aN; attribute vec4 aS; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`,_=`#include <begin_vertex>
  {vec3 cr=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])),cu=normalize(mix(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),vec3(0.,1.,0.),.62));
   transformed=cr*(position.x*aS.x+aS.z*(position.y+.5)*aS.y)+cu*(position.y+.5)*aS.y;}`,y=`
 vCe=uv; {float fl=aS.w<0.?1.:0.,ce=abs(aS.w)-1.;vAlphaMapUv=vec2((mix(uv.x,1.-uv.x,fl)*.985+.0075+mod(ce,4.))*.25,.5-(floor(ce/4.)+1.-uv.y*.99-.005)/6.);}`,A=Tr.onBeforeCompile,T=Tr.customProgramCacheKey;Tr.customProgramCacheKey=()=>T()+"herb",Tr.onBeforeCompile=B=>{A(B),B.uniforms.uLw2={value:C},B.vertexShader=g+B.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN;`).replace("#include <begin_vertex>",_+`
 vHy=(position.y+.5)*aS.y; vHb=instanceMatrix[3].xz+transformed.xz*.8;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+vec3(0.,aS.y*mix(.45,.85,position.y+.5),0.)+aN*.10,1.);
#endif`),B.fragmentShader=`uniform sampler2D uLw2; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`+B.fragmentShader.replace("#include <alphamap_fragment>",`vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x); float hbA=ce_k*texture2D(alphaMap,vAlphaMapUv).g,far=smoothstep(.006,.022,fwidth(vHb.x)+fwidth(vHb.y)+fwidth(vHy)); diffuseColor.a*=hbA*mix(1.,1.35,far);
   {vec3 k=pow(texture2D(alphaMap,vAlphaMapUv+vec2(0.,.5)).rgb,vec3(2.2)); k*=diffuseColor.rgb; vec3 g=textureLod(uLw2,vHb/9.4+.5,3.).rgb; g=mix(g,vec3(g.g*.80,g.g,g.g*.42),.85*smoothstep(.92,1.04,g.r/max(g.g,.001))); float nb=n2(vec2((vHb.x+vHb.y)*38.,(vHb.x-vHb.y)*9.)),up_=smoothstep(.0,.105,vHy-.055*nb); diffuseColor.a*=step(.030*nb,vHy); diffuseColor.rgb=mix(g*1.02,k*mix(vec3(.70,.80,.80),vec3(1.),smoothstep(.04,.20,vHy)),up_);}`)},Hc.onBeforeCompile=B=>{B.fragmentShader=`varying vec2 vCe;
`+B.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
 {vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x);diffuseColor.a*=ce_k;}`),B.vertexShader=g+B.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <begin_vertex>",_+`
 {float ce_=abs(aS.w)-1.;if(ce_<1.5||abs(ce_-3.)<.5)transformed*=0.;}`)},Hc.customProgramCacheKey=()=>"herbdepth"}let sp=Te("#7a5a3c",{kind:7}),rp=I(new Vn({color:"#4b2b22",roughness:.55}),{kind:8}),_o=.78,xo=.72,Qs=g=>{let _=g*lt;return-.15+.05*Math.sin(3*_+1)+.04*Math.sin(5*_+2.2)+.028*Math.sin(11*_+.5)+.016*Math.sin(23*_)},hp=[[-.8,.22,4,.46],[-.5,.22,5,.56],[-.18,.3,4,.6],[.08,.42,5,.56],[.3,.34,4,.5],[.2,.6,10,.32],[.26,.6,6,.34],[.44,.15,8,.68],[.64,.17,8,.62],[.6,.42,6,.38],[.88,.2,4,.66],[1.18,.26,4,.56],[1,.5,11,.4],[1.42,.22,11,.54],[1.34,.48,10,.32],[1.62,.36,5,.56],[1.84,.34,4,.5],[1.7,.58,11,.36],[1.99,.24,5,.46],[2.2,.16,6,.36],[2.42,.14,10,.3],[-.44,.46,6,.32]],up=I(new Vn({color:"#fff",roughness:.85}),{a:.16,b:.12,leaf:2});for(let g=0;g<2;g++)zn["pad"+g]=(()=>{let _=new fs(1,1),y=_.attributes.position,A=[];for(let B=0;B<y.count;B+=3){let Z=[0,1,2].map(H=>[y.getX(B+H),y.getY(B+H),y.getZ(B+H)]);if(!(Z[0][1]+Z[1][1]+Z[2][1]<-.6))for(let[H,F,q]of Z){let L=1+.2*nt(H*1.6+g*7,F*1.6,q*1.6+3);A.push(H*L,F*L,q*L)}}let T=new mn;return T.setAttribute("position",new Ie(A,3)),T.computeVertexNormals(),T})();zn.rock=(()=>{let g=new fs(1,1),_=g.attributes.position;for(let y=0;y<_.count;y++){let A=[_.getX(y),_.getY(y),_.getZ(y)],T=1+.22*nt(A[0]*1.7+3,A[1]*1.7,A[2]*1.7+8);_.setXYZ(y,...A.map(B=>B*T))}return g.computeVertexNormals(),g})(),zn.lf=mi(.13,.075,.008,.015,2,1),zn.pet=mi(.122,.1,.014,.016,4,1.7),zn.vine=yn(.017,.014,1,4),zn.ivy=(()=>{let g=[[0,.012],[.075,.055],[.128,.03],[.098,-.04],[.172,-.095],[.08,-.14],[0,-.275]],_=[...g,...g.slice(1,-1).reverse().map(([H,F])=>[-H,F])],y=[],A=[0,-.085,.04],T=[0,-.085,-.014],B=_.length;for(let H=0;H<B;H++){let F=[..._[H],0],q=[..._[(H+1)%B],0];y.push(...A,...q,...F,...T,...F,...q)}let Z=new mn;return Z.setAttribute("position",new Ie(y,3)),Z.computeVertexNormals(),Z})();let fp=["#566f3a","#66803f","#758f4a","#4b6235"],pp=["#93a955","#a2b562"];Object.assign(zn,(()=>{let g={};for(let y=0;y<3;y++){let A=new fs(1,1),T=A.attributes.position;for(let B=0;B<T.count;B++){let Z=T.getX(B),H=T.getY(B),F=T.getZ(B),q=1+.26*nt(Z*1.9+y*9,H*1.9,F*1.9);T.setXYZ(B,Z*q,H*q,F*q)}A.computeVertexNormals(),g["moss"+y]=A}let _=new fs(1,0);return g.crumb=_,g})(),{grass:mi(.34,.042,.012,-.1,4,.6),weed:mi(.22,.085,.012,-.05,4,1.2)});let gp=["#77853f","#87934a","#697739","#8f9850"],Eu=["#7d9440","#91a64c","#6a8138"],xp=new xe("#a57f5a"),vp=Te("#56643a",{a:.3,b:.55}),Ta=I(new Vn({vertexColors:!0,roughness:.95}),{a:.24,b:.1,rock:1}),iv=I(new Vn({vertexColors:!0,roughness:.95,flatShading:!0}),{a:.42,b:.3}),Ra=!0,wu=["#d98b3a","#6b3d22"],Tu=["#a08fcb","#e0b64a"],Au=["#efe8d6","#e0b64a"],kc=(g,_)=>Bt(_,g),gi=new wi(28,1,.8,160),ui=new Pc(gi,i.domElement);ui.enableDamping=!0,ui.enablePan=!1,ui.minDistance=8,ui.maxDistance=60,ui.maxPolarAngle=1.56;let vs=null,Cu=(g,_,y)=>new W(g,_,y),Sp={all:[-.22,.34,1],side:[0,.03,1],back:[.35,.5,-1],top:[0,1,.02]};ui.addEventListener("start",()=>{vs=null,document.body.classList.add("touched")}),ui.maxDistance=48,xr.addEventListener("keydown",g=>{let _={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[g.key];if(!_)return;g.preventDefault(),vs=null;let y=new Zs().setFromVector3(gi.position.clone().sub(ui.target));y.theta+=_[0],y.phi=Math.min(ui.maxPolarAngle,Math.max(.05,y.phi+_[1])),gi.position.setFromSpherical(y).add(ui.target),t=!0,document.body.classList.add("touched")});let _i={stale:!0,list:[],scene:new rr,calm:matchMedia("(prefers-reduced-motion:reduce)").matches};{let A=(z,Y,J,st)=>{let it=document.createElement("canvas");it.width=it.height=256;let ot=it.getContext("2d"),ft=st,wt=()=>(ft=ft*16807%2147483647)/2147483647,Pt=(re,ve)=>[re/.36*256,(.34-ve)/(.34- -.3)*256];ot.fillStyle=z,ot.fillRect(0,0,256,256);let[kt,we]=Pt(0,.02);for(let re=0;re<150;re++){let ve=(wt()-.5)*2.9,Ve=20+wt()*210,bn=18+wt()*40;ot.save(),ot.translate(kt+Math.cos(ve)*Ve,we+Math.sin(ve)*Ve),ot.rotate(ve+(wt()-.5)*.25),ot.globalAlpha=.16+wt()*.2;let Dt=wt()<Math.max(.45,1.05-Ve/260);ot.fillStyle=Dt?J:Y,Dt||(ot.globalAlpha*=.38),ot.beginPath(),ot.ellipse(0,0,bn,3+wt()*6,0,0,7),ot.fill(),ot.restore()}ot.strokeStyle=Y,ot.lineCap="round";for(let[re,ve]of[[-1.02,1],[-.74,1.1],[-.46,1.05],[-.18,.9],[.34,.85],[.68,.9],[1.02,.85]])ot.globalAlpha=.42,ot.lineWidth=2.8,ot.beginPath(),ot.moveTo(kt,we),ot.quadraticCurveTo(kt+Math.cos(re-.12)*110*ve,we+Math.sin(re-.12)*110*ve,kt+Math.cos(re)*235*ve,we+Math.sin(re)*235*ve),ot.stroke();return ot.globalAlpha=1,{x:ot,P:Pt,k:it,edge:Y,glow:J}},T=[[0,.05],[.1,.24,.26,.36,.335,.3],[.36,.24,.33,.12,.27,.05],[.2,-.01,.1,-.02,0,-.02]],B=[[0,.03],[.1,.03,.21,.05,.25,-.03],[.28,-.12,.22,-.25,.14,-.27],[.08,-.27,.03,-.16,0,-.06]],Z=z=>{let Y=new Vs;Y.moveTo(...z[0]);for(let J of z.slice(1))Y.bezierCurveTo(...J);return Y},H=(z,Y)=>{let J=new jo(Z(z),7),st=J.attributes.position,it=J.attributes.uv;for(let ot=0;ot<st.count;ot++){let ft=st.getX(ot),wt=st.getY(ot);it.setXY(ot,ft/.36,(wt- -.3)/(.34- -.3)),st.setXYZ(ot,ft,Y+.1*ft*ft,wt)}return J},F=H(T,.006),q=H(B,0),L=(z,Y)=>{let{x:J,P:st}=z;J.beginPath(),J.moveTo(...st(...Y[0]));for(let it of Y.slice(1))J.bezierCurveTo(...st(it[0],it[1]),...st(it[2],it[3]),...st(it[4],it[5]))},N=(z,Y,J,st)=>{let it=A(z,Y,J,st),{x:ot,P:ft}=it;for(let Pt of[B,T])ot.save(),L(it,Pt),ot.strokeStyle=Y,ot.lineWidth=24,ot.stroke(),ot.restore();ot.fillStyle=J;for(let[Pt,kt,we]of[[.3,.268,5],[.318,.215,4.5],[.303,.155,4.5],[.276,.095,4],[.232,-.055,4.5],[.225,-.115,5],[.195,-.18,5],[.148,-.236,4.5]]){let[re,ve]=ft(Pt,kt);ot.beginPath(),ot.ellipse(re,ve,we*1.15,we,.4,0,7),ot.fill()}let wt=new lr(it.k);return wt.colorSpace=ai,wt.anisotropy=8,wt},k=[["#74b4ea","#34507f","#dff2fc",7],["#ffab42","#7a3f22","#ffeab4",19],["#ef98b4","#7d3f5c","#ffe6ec",31],["#ffe06a","#86682e","#fff8d6",43]].map(z=>N(...z)),D=new ar({color:"#2e2320"}),G=new jr(.014,.19,4,8).rotateX(Math.PI/2).translate(0,.004,-.01),R=new rs(.0035,.0035,.17,4).translate(0,.085,0);for(let[z,Y,J,st]of[[0,"f",3,1],[1,"f",11,.94],[3,"f",23,.92],[2,"f",37,1],[0,"o",5,1.12],[1,"o",29,1.06],[2,"h",41,1]]){let it=new fi,ot=new ar({map:k[z],side:pi}),ft=new fi,wt=new fi,Pt=ot.clone();for(let kt of[q,F])ft.add(new ti(kt,ot)),wt.add(new ti(kt,Pt));wt.scale.x=-1,it.add(ft,wt,new ti(G,D));for(let kt of[-1,1]){let we=new ti(R,D);we.position.set(kt*.006,.01,.1),we.rotation.set(1.05,0,-kt*.42),it.add(we)}it.scale.setScalar(st),_i.scene.add(it),_i.list.push({g:it,R:ft,L:wt,m:ot,lm:Pt,kind:Y,sd:J})}}let Ca=(g,_,y)=>{let A=g.sd,T=Math.sin;if(g.kind==="o"){let Z=A===5?1:-1,H=(A===5?-40:150)*lt+Z*(_*.125+.35*T(_*.19+A)),F=6.05+.38*T(_*.41+A)+.12*T(_*1.7+A);return y.set(F*Math.sin(H),De.f1+3.1+1.55*T(_*.23+A*2)+.42*T(_*.83+A)+.1*T(_*3.3+A),F*Math.cos(H))}if(g.kind==="h"){let Z=(70+13*T(_*.31+1)+5*T(_*.9))*lt,H=De.rt+.95+.3*T(_*.47+2);return y.set(H*Math.sin(Z),De.f1+1.55+.95*T(_*.37)+.28*T(_*1.1+3)+.07*T(_*3.7),H*Math.cos(Z))}let B=g.amp;return y.set(g.home.x+B*(.55*T(_*.61+A)+.17*T(_*1.63+A*3)),g.home.y+B*(.3*T(_*.79+A*2)+.09*T(_*3.1+A)),g.home.z+B*(.55*Math.cos(_*.53+A*1.7)+.17*T(_*1.41+A)))},Vc=(g,_,y)=>(y=Math.max(0,Math.min(1,(y-g)/(_-g))),y*y*(3-2*y)),Pa=new W,Iu=new W,ys=new W,Un={ok:!1,q:null},Ep=new Ws({side:pi}),Du=()=>{i.autoClear=!1,i.render(_i.scene,gi),i.autoClear=!0},Nu=g=>{Lu(g),i.render(n,gi),Du(),Un.ok=!1},Uu=g=>{Lu(g),Un.ok||wp(),i.render(Un.s,Un.c),Du()};new ResizeObserver(Fu).observe(xr),await a(.84),Fu(),Ru(),Pu("all",!0),await a(.93),window.hold||await Promise.race([i.compileAsync(n,gi).catch(()=>{}),new Promise(g=>setTimeout(g,6e3))]),await a(.97),ui.update(),i.render(n,gi),t=!0,await a(1),Yf.textContent="",document.body.classList.add("ready"),window.ready=1,window.go=Pu,window.S=De,window.cam=gi,window.UJ=j,window.view=(g,_)=>{vs=null,gi.position.set(...g),ui.target.set(..._),ui.maxPolarAngle=3,ui.update()},window.stat=()=>{let g=0,_=0;return n.traverse(y=>{y.isInstancedMesh?(g+=y.count,_+=y.count*y.geometry.attributes.position.count/3):y.isMesh&&(_+=(y.geometry.index?y.geometry.index.count:y.geometry.attributes.position.count)/3)}),{copies:g,kinds:Ue.size,tris:Math.round(_),calls:i.info.render.calls}},window.build=Ru,window.all=()=>{let g=[];return n.traverse(_=>{_.isMesh&&_!==Oe&&!_.geometry.attributes.color&&g.push(_.geometry)}),g};let Ou=()=>(vs&&(ui.target.lerp(vs[0],.12),gi.position.lerp(vs[1],.12),gi.position.distanceTo(vs[1])<.02&&(vs=null),t=!0),ui.update());window.frame=(g=0,_)=>{Ou(),(_?Uu:Nu)(g),t=!1},window.FLY=_i,window.fhit=(g,_,y,A)=>{let T=_i.list[g],B=[],Z=new io,H=new W,F=new W;n.traverse(L=>{L.isMesh&&L.name!=="meadow"&&L.name!=="plants"&&!L.customDepthMaterial&&L.visible&&L!==Oe&&L!==ce&&B.push(L)}),n.updateMatrixWorld(!0);let q=[];Ca(T,_,H);for(let L=_+A;L<y;L+=A){Ca(T,L,F);let N=F.clone().sub(H),k=N.length();Z.set(H,N.normalize()),Z.far=k,Z.intersectObjects(B,!1).length&&q.push([+L.toFixed(1),...F.toArray().map(D=>+D.toFixed(2))]),H.copy(F)}return q};let Ia=-99,Tp=performance.now();(function g(_=0){if(!window.hold){let y=Ou()||t,A=(performance.now()-Tp)/1e3;y?(Nu(_i.calm?0:A),t=!1,Ia=_):(!_i.calm&&_-Ia>30||!Un.ok&&_i.calm&&_-Ia>200)&&(Uu(_i.calm?0:A),Ia=_)}window.hold||requestAnimationFrame(g)})()}catch(i){Yf.textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u7ACB\u4F53\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",console.error(i)}
