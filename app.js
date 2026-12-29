var Js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,Eh=1,vd=2;var aa=1,yd=2,io=3,$s=0,Ri=1,pi=2,hr=0,so=1,wh=2,Th=3,Ah=4,Md=5;var ur=100,Sd=101,bd=102,Ed=103,wd=104,Td=200,Ad=201,Rd=202,Cd=203,Rh=204,Ch=205,Pd=206,Id=207,Ld=208,Dd=209,Nd=210,Ud=211,Fd=212,Od=213,Bd=214,sl=0,kr=1,rl=2,Vr=3,ol=4,al=5,ll=6,cl=7,Ph=0,zd=1,Hd=2,ps=0,Ih=1,Lh=2,Dh=3,Nh=4,Uh=5,Fh=6,la=7;var Oh=300,dr=301,ro=302,oo=303,Fl=304,Gr=1e3,qi=1001,Wr=1002,Wn=1003,kd=1004;var ca=1005;var oi=1006,Ol=1007;var rs=1008;var Ci=1009,Bh=1010,zh=1011,ao=1012,Bl=1013,Hi=1014,Ki=1015,os=1016,zl=1017,Hl=1018,fr=1020,Hh=35902,kh=35899,Vh=1021,Gh=1022,as=1023,As=1026,Ps=1027,kl=1028,Vl=1029,js=1030,Gl=1031;var Wl=1033,ha=33776,ua=33777,da=33778,fa=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,Jl=36196,Kl=37492,$l=37496,jl=37488,Ql=37489,pa=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,_c=36495,xc=36283,vc=36284,ma=36285,yc=36286;var Po=2300,hl=2301,nl=2302,dh=2303,fh=2400,ph=2401,mh=2402;var Vd=3200,Mc=3201;var Sc=0,Gd=1,$i="",di="srgb",Io="srgb-linear",Lo="linear",Cn="srgb";var il=7680;var Wd=519,Xd=512,qd=513,Yd=514,Wh=515,Zd=516,Jd=517,Xh=518,qh=519,Kd=35044;var Yh="300 es",Yi=2e3,Xr=2001;function Rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=Do("canvas");return i.style.display="block",i}var Bu={},qr=null;function Zh(...i){let t="THREE."+i.shift();qr?qr("log",t,...i):console.log(t,...i)}function jd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=jd(i);let t="THREE."+i.shift();if(qr)qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $e(...i){i=jd(i);let t="THREE."+i.shift();if(qr)qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wo(...i){let t=i.join(" ");t in Bu||(Bu[t]=!0,Ke(...i))}function Qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tf={[sl]:sl,[rl]:ll,[ol]:ol,[Vr]:al,[kr]:kr,[ll]:rl,[cl]:cl,[al]:Vr},is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zu=1234567,To=Math.PI/180,Yr=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]).toLowerCase()}function hn(i,t,e){return Math.max(t,Math.min(e,i))}function Jh(i,t){return(i%t+t)%t}function Pp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ip(i,t,e){return i!==t?(e-i)/(t-i):0}function Ao(i,t,e){return(1-e)*i+e*t}function Lp(i,t,e,n){return Ao(i,t,1-Math.exp(-e*n))}function Dp(i,t=1){return t-Math.abs(Jh(i,t*2)-t)}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Op(i,t){return i+Math.random()*(t-i)}function Bp(i){return i*(.5-Math.random())}function zp(i){i!==void 0&&(zu=i);let t=zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hp(i){return i*To}function kp(i){return i*Yr}function Vp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*d,a*h,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,t){if(t.constructor===Float32Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nf(i,t){if(t.constructor===Float32Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bc={DEG2RAD:To,RAD2DEG:Yr,generateUUID:pr,clamp:hn,euclideanModulo:Jh,mapLinear:Pp,inverseLerp:Ip,lerp:Ao,damp:Lp,pingpong:Dp,smoothstep:Np,smootherstep:Up,randInt:Fp,randFloat:Op,randFloatSpread:Bp,seededRandom:zp,degToRad:Hp,radToDeg:kp,isPowerOfTwo:Vp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:Wp,normalize:nf,denormalize:ef},zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],v=r[o+2],C=r[o+3];if(f!==C||l!==u||c!==d||h!==v){let p=l*u+c*d+h*v+f*C;p<0&&(u=-u,d=-d,v=-v,C=-C,p=-p);let m=1-a;if(p<.9995){let S=Math.acos(p),L=Math.sin(S);m=Math.sin(m*S)/L,a=Math.sin(a*S)/L,l=l*m+u*a,c=c*m+d*a,h=h*m+v*a,f=f*m+C*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+v*a,f=f*m+C*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*f+l*d-c*u,t[e+1]=l*v+h*u+c*f-a*d,t[e+2]=c*v+h*d+a*u-l*f,t[e+3]=h*v-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"YXZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"ZXY":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"ZYX":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"YZX":this._x=u*h*f+c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f-u*d*v;break;case"XZY":this._x=u*h*f-c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f+u*d*v;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this.z=hn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this.z=hn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new X,Hu=new Kn,sn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],v=n[8],C=s[0],p=s[3],m=s[6],S=s[1],L=s[4],M=s[7],O=s[2],F=s[5],x=s[8];return r[0]=o*C+a*S+l*O,r[3]=o*p+a*L+l*F,r[6]=o*m+a*M+l*x,r[1]=c*C+h*S+f*O,r[4]=c*p+h*L+f*F,r[7]=c*m+h*M+f*x,r[2]=u*C+d*S+v*O,r[5]=u*p+d*L+v*F,r[8]=u*m+d*M+v*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,v=e*f+n*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/v;return t[0]=f*C,t[1]=(s*c-h*n)*C,t[2]=(a*n-s*o)*C,t[3]=u*C,t[4]=(h*e-s*l)*C,t[5]=(s*r-a*e)*C,t[6]=d*C,t[7]=(n*l-c*e)*C,t[8]=(o*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new sn,ku=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Cn&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Cn&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Io]:{primaries:t,whitePoint:n,transfer:Lo,toXYZ:ku,fromXYZ:Vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:n,transfer:Cn,toXYZ:ku,fromXYZ:Vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),i}var xn=Xp();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tr===void 0&&(Tr=Do("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ts(e[n]/255)*255):e[n]=Ts(e[n]);return{data:e,width:t.width,height:t.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Yp=0,qc=new X,ai=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=oi,o=rs,a=as,l=Ci,c=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=pr(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Oh;ai.DEFAULT_ANISOTROPY=1;var Bn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],v=l[9],C=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-C)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+C)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,M=(d+1)/2,O=(m+1)/2,F=(h+u)/4,x=(f+C)/4,P=(v+p)/4;return L>M&&L>O?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=F/n,r=x/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=F/s,r=P/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=x/r,s=P/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-v)*(p-v)+(f-C)*(f-C)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-v)/S,this.y=(f-C)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this.z=hn(this.z,t.z,e.z),this.w=hn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this.z=hn(this.z,t,e),this.w=hn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Bn(0,0,t,e),this.scissorTest=!1,this.viewport=new Bn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,v,C,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,v,C,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,v,C,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=v,m[11]=C,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,v=a*h,C=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+v*c,e[5]=u-C*c,e[9]=-a*l,e[2]=C-u*c,e[6]=v+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,v=c*h,C=c*f;e[0]=u+C*a,e[4]=v*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=C+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,v=c*h,C=c*f;e[0]=u-C*a,e[4]=-o*f,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=C-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,v=a*h,C=a*f;e[0]=l*h,e[4]=v*c-d,e[8]=u*c+C,e[1]=l*f,e[5]=C*c+u,e[9]=d*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,v=a*l,C=a*c;e[0]=l*h,e[4]=C-u*f,e[8]=v*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+v,e[10]=u-C*f}else if(t.order==="XZY"){let u=o*l,d=o*c,v=a*l,C=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+C,e[5]=o*h,e[9]=d*f-v,e[2]=v*f-d,e[6]=a*h,e[10]=C*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,Jp)}lookAt(t,e,n){let s=this.elements;return Ni.subVectors(t,e),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Ls.crossVectors(n,Ni),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Ls.crossVectors(n,Ni)),Ls.normalize(),Da.crossVectors(Ni,Ls),s[0]=Ls.x,s[4]=Da.x,s[8]=Ni.x,s[1]=Ls.y,s[5]=Da.y,s[9]=Ni.y,s[2]=Ls.z,s[6]=Da.z,s[10]=Ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],v=n[2],C=n[6],p=n[10],m=n[14],S=n[3],L=n[7],M=n[11],O=n[15],F=s[0],x=s[4],P=s[8],j=s[12],q=s[1],Q=s[5],it=s[9],gt=s[13],$=s[2],dt=s[6],vt=s[10],ft=s[14],Ft=s[3],pt=s[7],Ct=s[11],It=s[15];return r[0]=o*F+a*q+l*$+c*Ft,r[4]=o*x+a*Q+l*dt+c*pt,r[8]=o*P+a*it+l*vt+c*Ct,r[12]=o*j+a*gt+l*ft+c*It,r[1]=h*F+f*q+u*$+d*Ft,r[5]=h*x+f*Q+u*dt+d*pt,r[9]=h*P+f*it+u*vt+d*Ct,r[13]=h*j+f*gt+u*ft+d*It,r[2]=v*F+C*q+p*$+m*Ft,r[6]=v*x+C*Q+p*dt+m*pt,r[10]=v*P+C*it+p*vt+m*Ct,r[14]=v*j+C*gt+p*ft+m*It,r[3]=S*F+L*q+M*$+O*Ft,r[7]=S*x+L*Q+M*dt+O*pt,r[11]=S*P+L*it+M*vt+O*Ct,r[15]=S*j+L*gt+M*ft+O*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],v=t[3],C=t[7],p=t[11],m=t[15],S=l*d-c*u,L=a*d-c*f,M=a*u-l*f,O=o*d-c*h,F=o*u-l*h,x=o*f-a*h;return e*(C*S-p*L+m*M)-n*(v*S-p*O+m*F)+s*(v*L-C*O+m*x)-r*(v*M-C*F+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],v=t[12],C=t[13],p=t[14],m=t[15],S=e*a-n*o,L=e*l-s*o,M=e*c-r*o,O=n*l-s*a,F=n*c-r*a,x=s*c-r*l,P=h*C-f*v,j=h*p-u*v,q=h*m-d*v,Q=f*p-u*C,it=f*m-d*C,gt=u*m-d*p,$=S*gt-L*it+M*Q+O*q-F*j+x*P;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let dt=1/$;return t[0]=(a*gt-l*it+c*Q)*dt,t[1]=(s*it-n*gt-r*Q)*dt,t[2]=(C*x-p*F+m*O)*dt,t[3]=(u*F-f*x-d*O)*dt,t[4]=(l*q-o*gt-c*j)*dt,t[5]=(e*gt-s*q+r*j)*dt,t[6]=(p*M-v*x-m*L)*dt,t[7]=(h*x-u*M+d*L)*dt,t[8]=(o*it-a*q+c*P)*dt,t[9]=(n*q-e*it-r*P)*dt,t[10]=(v*F-C*M+m*S)*dt,t[11]=(f*M-h*F-d*S)*dt,t[12]=(a*j-o*Q-l*P)*dt,t[13]=(e*Q-n*j+s*P)*dt,t[14]=(C*L-v*O-p*S)*dt,t[15]=(h*O-f*L+u*S)*dt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,v=r*f,C=o*h,p=o*f,m=a*f,S=l*c,L=l*h,M=l*f,O=n.x,F=n.y,x=n.z;return s[0]=(1-(C+m))*O,s[1]=(d+M)*O,s[2]=(v-L)*O,s[3]=0,s[4]=(d-M)*F,s[5]=(1-(u+m))*F,s[6]=(p+S)*F,s[7]=0,s[8]=(v+L)*x,s[9]=(p-S)*x,s[10]=(1-(u+C))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ar.set(s[0],s[1],s[2]).length(),a=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ts.copy(this);let c=1/o,h=1/a,f=1/l;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=h,ts.elements[5]*=h,ts.elements[6]*=h,ts.elements[8]*=f,ts.elements[9]*=f,ts.elements[10]*=f,e.setFromRotationMatrix(ts),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Yi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),v,C;if(l)v=r/(o-r),C=o*r/(o-r);else if(a===Yi)v=-(o+r)/(o-r),C=-2*o*r/(o-r);else if(a===Xr)v=-o/(o-r),C=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=C,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),v,C;if(l)v=1/(o-r),C=o/(o-r);else if(a===Yi)v=-2/(o-r),C=-(o+r)/(o-r);else if(a===Xr)v=-1/(o-r),C=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=C,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ar=new X,ts=new Ne,Zp=new X(0,0,0),Jp=new X(1,1,1),Ls=new X,Da=new X,Ni=new X,Gu=new Ne,Wu=new Kn,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,Xu=new X,Rr=new Kn,Ms=new Ne,Na=new X,xo=new X,$p=new X,jp=new Kn,qu=new X(1,0,0),Yu=new X(0,1,0),Zu=new X(0,0,1),Ju={type:"added"},Qp={type:"removed"},Cr={type:"childadded",child:null},Yc={type:"childremoved",child:null},yi=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Oi,n=new Kn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new sn}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(xo,Na,this.up):Ms.lookAt(Na,xo,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Ms),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yi.DEFAULT_UP=new X(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let C of t.hand.values()){let p=e.getJointPose(C,n),m=this._getHandJoint(c,C);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xn.workingColorSpace){if(t=Jh(t,1),e=hn(e,0,1),n=hn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return xn.colorSpaceToWorking(this,s),this}setStyle(t,e=di){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let n=sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return xn.workingToColorSpace(vi.copy(this),t),Math.round(hn(vi.r*255,0,255))*65536+Math.round(hn(vi.g*255,0,255))*256+Math.round(hn(vi.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.workingToColorSpace(vi.copy(this),e);let n=vi.r,s=vi.g,r=vi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xn.workingColorSpace){return xn.workingToColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=di){xn.workingToColorSpace(vi.copy(this),t);let e=vi.r,n=vi.g,s=vi.b;return t!==di?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(Ua);let n=Ao(Ds.h,Ua.h,e),s=Ao(Ds.s,Ua.s,e),r=Ao(Ds.l,Ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new xe;xe.NAMES=sf;var rr=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},es=new X,Ss=new X,Jc=new X,bs=new X,Pr=new X,Ir=new X,Ku=new X,Kc=new X,$c=new X,jc=new X,Qc=new Bn,th=new Bn,eh=new Bn,Os=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),es.subVectors(t,e),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){es.subVectors(s,e),Ss.subVectors(n,e),Jc.subVectors(t,e);let o=es.dot(es),a=es.dot(Ss),l=es.dot(Jc),c=Ss.dot(Ss),h=Ss.dot(Jc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,v=(o*h-a*l)*u;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(o,bs.y),l.addScaledVector(a,bs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qc.setScalar(0),th.setScalar(0),eh.setScalar(0),Qc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,n),eh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(th,r.y),o.addScaledVector(eh,r.z),o}static isFrontFacing(t,e,n,s){return es.subVectors(n,e),Ss.subVectors(t,e),es.cross(Ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return es.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),es.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Ir.subVectors(r,n),Kc.subVectors(t,n);let l=Pr.dot(Kc),c=Ir.dot(Kc);if(l<=0&&c<=0)return e.copy(n);$c.subVectors(t,s);let h=Pr.dot($c),f=Ir.dot($c);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Pr,o);jc.subVectors(t,r);let d=Pr.dot(jc),v=Ir.dot(jc);if(v>=0&&d<=v)return e.copy(r);let C=d*c-l*v;if(C<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Ir,a);let p=h*v-d*f;if(p<=0&&f-h>=0&&d-v>=0)return Ku.subVectors(r,s),a=(f-h)/(f-h+(d-v)),e.copy(s).addScaledVector(Ku,a);let m=1/(p+C+u);return o=C*m,a=u*m,e.copy(n).addScaledVector(Pr,o).addScaledVector(Ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ns.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ns.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ns.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ns):ns.fromBufferAttribute(r,o),ns.applyMatrix4(t.matrixWorld),this.expandByPoint(ns);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ns),ns.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),Oa.subVectors(this.max,vo),Lr.subVectors(t.a,vo),Dr.subVectors(t.b,vo),Nr.subVectors(t.c,vo),Ns.subVectors(Dr,Lr),Us.subVectors(Nr,Dr),tr.subVectors(Lr,Nr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-tr.z,tr.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,tr.z,0,-tr.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-tr.y,tr.x,0];return!nh(e,Lr,Dr,Nr,Oa)||(e=[1,0,0,0,1,0,0,0,1],!nh(e,Lr,Dr,Nr,Oa))?!1:(Ba.crossVectors(Ns,Us),e=[Ba.x,Ba.y,Ba.z],nh(e,Lr,Dr,Nr,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ns).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ns).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new X,new X,new X,new X,new X,new X,new X,new X],ns=new X,Fa=new Zi,Lr=new X,Dr=new X,Nr=new X,Ns=new X,Us=new X,tr=new X,vo=new X,Oa=new X,Ba=new X,er=new X;function nh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=t.dot(er),c=e.dot(er),h=n.dot(er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qn=new X,za=new zt,em=0,Jn=class extends is{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kd,this.updateRanges=[],this.gpuType=Ki,this.version=0,this._normalizationScale=t!==void 0?$h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix3(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}};var Uo=class extends Jn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fo=class extends Jn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends Jn{constructor(t,e,n){super(new Float32Array(t),e,n)}},nm=new Zi,yo=new X,ih=new X,Bs=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(ih)),this.expandByPoint(yo.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},im=0,Xi=new Ne,sh=new yi,Ur=new X,Ui=new Zi,Mo=new Zi,ri=new X,mn=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?Fo:Uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xi.makeRotationFromQuaternion(t),this.applyMatrix4(Xi),this}rotateX(t){return Xi.makeRotationX(t),this.applyMatrix4(Xi),this}rotateY(t){return Xi.makeRotationY(t),this.applyMatrix4(Xi),this}rotateZ(t){return Xi.makeRotationZ(t),this.applyMatrix4(Xi),this}translate(t,e,n){return Xi.makeTranslation(t,e,n),this.applyMatrix4(Xi),this}scale(t,e,n){return Xi.makeScale(t,e,n),this.applyMatrix4(Xi),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(ri.addVectors(Ui.min,Mo.min),Ui.expandByPoint(ri),ri.addVectors(Ui.max,Mo.max),Ui.expandByPoint(ri)):(Ui.expandByPoint(Mo.min),Ui.expandByPoint(Mo.max))}Ui.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ri.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ri));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ri.fromBufferAttribute(a,c),l&&(Ur.fromBufferAttribute(t,c),ri.add(Ur)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let j=0;j<n.count;j++)a[j]=new X,l[j]=new X;let h=new X,f=new X,u=new X,d=new zt,v=new zt,C=new zt,p=new X,m=new X;function S(j,q,Q){c[j]=c[q]=c[Q]=1,h.fromBufferAttribute(n,j),f.fromBufferAttribute(n,q),u.fromBufferAttribute(n,Q),d.fromBufferAttribute(r,j),v.fromBufferAttribute(r,q),C.fromBufferAttribute(r,Q),f.sub(h),u.sub(h),v.sub(d),C.sub(d);let it=1/(v.x*C.y-C.x*v.y);isFinite(it)&&(p.copy(f).multiplyScalar(C.y).addScaledVector(u,-v.y).multiplyScalar(it),m.copy(u).multiplyScalar(v.x).addScaledVector(f,-C.x).multiplyScalar(it),a[j].add(p),a[q].add(p),a[Q].add(p),l[j].add(m),l[q].add(m),l[Q].add(m))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let j=0,q=L.length;j<q;++j){let Q=L[j],it=Q.start,gt=Q.count;for(let $=it,dt=it+gt;$<dt;$+=3)S(t.getX($+0),t.getX($+1),t.getX($+2))}let M=new X,O=new X,F=new X,x=new X;function P(j){F.fromBufferAttribute(s,j),x.copy(F);let q=a[j];M.copy(q),M.sub(F.multiplyScalar(F.dot(q))).normalize(),O.crossVectors(x,q);let it=O.dot(l[j])<0?-1:1;o.setXYZW(j,M.x,M.y,M.z,it)}for(let j=0,q=n.count;j<q;++j)c[j]&&P(j);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Jn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),C=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,C),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,C),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(C,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,v=0;for(let C=0,p=l.length;C<p;C++){a.isInterleavedBufferAttribute?d=l[C]*a.data.stride+a.offset:d=l[C]*h;for(let m=0;m<h;m++)u[v++]=c[d++]}return new Jn(u,h,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rh=new X,sm=new X,rm=new sn,Fi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rh.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rm.getNormalMatrix(t),s=this.coplanarPoint(rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},om=0,Rs=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=so,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ws=new X,oh=new X,Ha=new X,ka=new X,or=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,e),ws.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oh.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(oh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ha),a=ka.dot(this.direction),l=-ka.dot(Ha),c=ka.lengthSq(),h=Math.abs(1-o*o),f,u,d,v;if(h>0)if(f=o*l-a,u=o*a-l,v=r*h,f>=0)if(u>=-v)if(u<=v){let C=1/h;f*=C,u*=C,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oh).addScaledVector(Ha,u),d}intersectSphere(t,e){if(t.radius<0)return null;ws.subVectors(t.center,this.origin);let n=ws.dot(this.direction),s=ws.dot(ws)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,v=e.x-o.x,C=e.y-o.y,p=e.z-o.z,m=n.x-o.x,S=n.y-o.y,L=n.z-o.z,M=Math.abs(l),O=Math.abs(c),F=Math.abs(h),x,P,j,q,Q,it,gt,$,dt,vt,ft,Ft;if(M>=O&&M>=F?(j=l,it=f,dt=v,Ft=m,l>=0?(x=c,P=h,q=u,Q=d,gt=C,$=p,vt=S,ft=L):(x=h,P=c,q=d,Q=u,gt=p,$=C,vt=L,ft=S)):O>=F?(j=c,it=u,dt=C,Ft=S,c>=0?(x=h,P=l,q=d,Q=f,gt=p,$=v,vt=L,ft=m):(x=l,P=h,q=f,Q=d,gt=v,$=p,vt=m,ft=L)):(j=h,it=d,dt=p,Ft=L,h>=0?(x=l,P=c,q=f,Q=u,gt=v,$=C,vt=m,ft=S):(x=c,P=l,q=u,Q=f,gt=C,$=v,vt=S,ft=m)),j===0)return null;let pt=x/j,Ct=P/j,It=1/j,Se=q-pt*it,Be=Q-Ct*it,Et=gt-pt*dt,he=$-Ct*dt,Ae=vt-pt*Ft,Ue=ft-Ct*Ft,le=Ae*he-Ue*Et,Ee=Se*Ue-Be*Ae,In=Et*Be-he*Se;if(s){if(le<0||Ee<0||In<0)return null}else if((le<0||Ee<0||In<0)&&(le>0||Ee>0||In>0))return null;let We=le+Ee+In;if(We===0)return null;let Qe=It*(le*it+Ee*dt+In*Ft);return(We>0?Qe<0:Qe>0)?null:this.at(Qe/We,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kr=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$u=new Ne,nr=new or,Va=new Bs,ju=new X,Ga=new X,Wa=new X,Xa=new X,ah=new X,qa=new X,Qu=new X,Ya=new X,li=class extends yi{constructor(t=new mn,e=new Kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(ah.fromBufferAttribute(f,t),o?qa.addScaledVector(ah,h):qa.addScaledVector(ah.sub(e),h))}e.add(qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(Va.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Va,ju)===null||nr.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&($u.copy(r).invert(),nr.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,C=u.length;v<C;v++){let p=u[v],m=o[p.materialIndex],S=Math.max(p.start,d.start),L=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,O=L;M<O;M+=3){let F=a.getX(M),x=a.getX(M+1),P=a.getX(M+2);s=Za(this,m,t,n,c,h,f,F,x,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),C=Math.min(a.count,d.start+d.count);for(let p=v,m=C;p<m;p+=3){let S=a.getX(p),L=a.getX(p+1),M=a.getX(p+2);s=Za(this,o,t,n,c,h,f,S,L,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,C=u.length;v<C;v++){let p=u[v],m=o[p.materialIndex],S=Math.max(p.start,d.start),L=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,O=L;M<O;M+=3){let F=M,x=M+1,P=M+2;s=Za(this,m,t,n,c,h,f,F,x,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),C=Math.min(l.count,d.start+d.count);for(let p=v,m=C;p<m;p+=3){let S=p,L=p+1,M=p+2;s=Za(this,o,t,n,c,h,f,S,L,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function am(i,t,e,n,s,r,o,a){let l;if(t.side===Ri?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===$s,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ya);return c<e.near||c>e.far?null:{distance:c,point:Ya.clone(),object:i}}function Za(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ga),i.getVertexPosition(l,Wa),i.getVertexPosition(c,Xa);let h=am(i,t,e,n,Ga,Wa,Xa,Qu);if(h){let f=new X;Os.getBarycoord(Qu,Ga,Wa,Xa,f),s&&(h.uv=Os.getInterpolatedAttribute(s,a,l,c,f,new zt)),r&&(h.uv1=Os.getInterpolatedAttribute(r,a,l,c,f,new zt)),o&&(h.normal=Os.getInterpolatedAttribute(o,a,l,c,f,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new X,materialIndex:0};Os.getNormal(Ga,Wa,Xa,u.normal),h.face=u,h.barycoord=f}return h}var zs=class extends ai{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Wn,h=Wn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends Jn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Ne,td=new Ne,Ja=[],ed=new Zi,lm=new Ne,So=new li,bo=new Bs,Cs=class extends li{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),ed.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),bo.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),td.multiplyMatrices(n,Fr),So.matrixWorld=td,So.raycast(t,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=r,l.object=this,e.push(l)}Ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(s*this.count),s,this.count,kl,Ki));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ir=new Bs,cm=new zt(.5,.5),Ka=new X,Hs=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],v=r[8],C=r[9],p=r[10],m=r[11],S=r[12],L=r[13],M=r[14],O=r[15];if(s[0].setComponents(c-o,d-h,m-v,O-S).normalize(),s[1].setComponents(c+o,d+h,m+v,O+S).normalize(),s[2].setComponents(c+a,d+f,m+C,O+L).normalize(),s[3].setComponents(c-a,d-f,m-C,O-L).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,m-p,O-M).normalize();else if(s[4].setComponents(c-l,d-u,m-p,O-M).normalize(),e===Yi)s[5].setComponents(c+l,d+u,m+p,O+M).normalize();else if(e===Xr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=cm.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ka.x=s.normal.x>0?t.max.x:t.min.x,Ka.y=s.normal.y>0?t.max.y:t.min.y,Ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new Ne,pl=class i{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Oo=class extends ai{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Wn,this.minFilter=Wn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this}};var Bo=class extends ai{constructor(t=[],e=dr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$r=class extends ai{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends ai{constructor(t,e,n=Hi,s,r,o,a=Wn,l=Wn,c,h=As,f=1){if(h!==As&&h!==Ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends ss{constructor(t,e=Hi,n=dr,s,r,o=Wn,a=Wn,l,c=As){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ho=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class i extends mn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(f,2));function v(C,p,m,S,L,M,O,F,x,P,j){let q=M/x,Q=O/P,it=M/2,gt=O/2,$=F/2,dt=x+1,vt=P+1,ft=0,Ft=0,pt=new X;for(let Ct=0;Ct<vt;Ct++){let It=Ct*Q-gt;for(let Se=0;Se<dt;Se++){let Be=Se*q-it;pt[C]=Be*S,pt[p]=It*L,pt[m]=$,c.push(pt.x,pt.y,pt.z),pt[C]=0,pt[p]=0,pt[m]=F>0?1:-1,h.push(pt.x,pt.y,pt.z),f.push(Se/x),f.push(1-Ct/P),ft+=1}}for(let Ct=0;Ct<P;Ct++)for(let It=0;It<x;It++){let Se=u+It+dt*Ct,Be=u+It+dt*(Ct+1),Et=u+(It+1)+dt*(Ct+1),he=u+(It+1)+dt*Ct;l.push(Se,Be,he),l.push(Be,Et,he),Ft+=6}a.addGroup(d,Ft,j),d+=Ft,u+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ko=class i extends mn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,v=n*2+r,C=s+1,p=new X,m=new X;for(let S=0;S<=v;S++){let L=0,M=0,O=0,F=0;if(S<=n){let j=S/n,q=j*Math.PI/2;M=-h-t*Math.cos(q),O=t*Math.sin(q),F=-t*Math.cos(q),L=j*f}else if(S<=n+r){let j=(S-n)/r;M=-h+j*e,O=t,F=0,L=f+j*u}else{let j=(S-n-r)/n,q=j*Math.PI/2;M=h+t*Math.sin(q),O=t*Math.cos(q),F=t*Math.sin(q),L=f+u+j*f}let x=Math.max(0,Math.min(1,L/d)),P=0;S===0?P=.5/s:S===v&&(P=-.5/s);for(let j=0;j<=s;j++){let q=j/s,Q=q*Math.PI*2,it=Math.sin(Q),gt=Math.cos(Q);m.x=-O*gt,m.y=M,m.z=O*it,a.push(m.x,m.y,m.z),p.set(-O*gt,F,O*it),p.normalize(),l.push(p.x,p.y,p.z),c.push(q+P,x)}if(S>0){let j=(S-1)*C;for(let q=0;q<s;q++){let Q=j+q,it=j+q+1,gt=S*C+q,$=S*C+q+1;o.push(Q,it,gt),o.push(it,$,gt)}}}this.setIndex(o),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Vo=class i extends mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(a,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ds=class i extends mn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],v=0,C=[],p=n/2,m=0;S(),o===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(d,2));function S(){let M=new X,O=new X,F=0,x=(e-t)/n;for(let P=0;P<=r;P++){let j=[],q=P/r,Q=q*(e-t)+t;for(let it=0;it<=s;it++){let gt=it/s,$=gt*l+a,dt=Math.sin($),vt=Math.cos($);O.x=Q*dt,O.y=-q*n+p,O.z=Q*vt,f.push(O.x,O.y,O.z),M.set(dt,x,vt).normalize(),u.push(M.x,M.y,M.z),d.push(gt,1-q),j.push(v++)}C.push(j)}for(let P=0;P<s;P++)for(let j=0;j<r;j++){let q=C[j][P],Q=C[j+1][P],it=C[j+1][P+1],gt=C[j][P+1];(t>0||j!==0)&&(h.push(q,Q,gt),F+=3),(e>0||j!==r-1)&&(h.push(Q,it,gt),F+=3)}c.addGroup(m,F,0),m+=F}function L(M){let O=v,F=new zt,x=new X,P=0,j=M===!0?t:e,q=M===!0?1:-1;for(let it=1;it<=s;it++)f.push(0,p*q,0),u.push(0,q,0),d.push(.5,.5),v++;let Q=v;for(let it=0;it<=s;it++){let $=it/s*l+a,dt=Math.cos($),vt=Math.sin($);x.x=j*vt,x.y=p*q,x.z=j*dt,f.push(x.x,x.y,x.z),u.push(0,q,0),F.x=dt*.5+.5,F.y=vt*.5*q+.5,d.push(F.x,F.y),v++}for(let it=0;it<s;it++){let gt=O+it,$=Q+it;M===!0?h.push($,$+1,gt):h.push($+1,$,gt),P+=3}c.addGroup(m,P,M===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ml=class i extends mn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let L=new X,M=new X,O=new X;for(let F=0;F<e.length;F+=3)d(e[F+0],L),d(e[F+1],M),d(e[F+2],O),l(L,M,O,S)}function l(S,L,M,O){let F=O+1,x=[];for(let P=0;P<=F;P++){x[P]=[];let j=S.clone().lerp(M,P/F),q=L.clone().lerp(M,P/F),Q=F-P;for(let it=0;it<=Q;it++)it===0&&P===F?x[P][it]=j:x[P][it]=j.clone().lerp(q,it/Q)}for(let P=0;P<F;P++)for(let j=0;j<2*(F-P)-1;j++){let q=Math.floor(j/2);j%2===0?(u(x[P][q+1]),u(x[P+1][q]),u(x[P][q])):(u(x[P][q+1]),u(x[P+1][q+1]),u(x[P+1][q]))}}function c(S){let L=new X;for(let M=0;M<r.length;M+=3)L.x=r[M+0],L.y=r[M+1],L.z=r[M+2],L.normalize().multiplyScalar(S),r[M+0]=L.x,r[M+1]=L.y,r[M+2]=L.z}function h(){let S=new X;for(let L=0;L<r.length;L+=3){S.x=r[L+0],S.y=r[L+1],S.z=r[L+2];let M=p(S)/2/Math.PI+.5,O=m(S)/Math.PI+.5;o.push(M,1-O)}v(),f()}function f(){for(let S=0;S<o.length;S+=6){let L=o[S+0],M=o[S+2],O=o[S+4],F=Math.max(L,M,O),x=Math.min(L,M,O);F>.9&&x<.1&&(L<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),O<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function d(S,L){let M=S*3;L.x=t[M+0],L.y=t[M+1],L.z=t[M+2]}function v(){let S=new X,L=new X,M=new X,O=new X,F=new zt,x=new zt,P=new zt;for(let j=0,q=0;j<r.length;j+=9,q+=6){S.set(r[j+0],r[j+1],r[j+2]),L.set(r[j+3],r[j+4],r[j+5]),M.set(r[j+6],r[j+7],r[j+8]),F.set(o[q+0],o[q+1]),x.set(o[q+2],o[q+3]),P.set(o[q+4],o[q+5]),O.copy(S).add(L).add(M).divideScalar(3);let Q=p(O);C(F,q+0,S,Q),C(x,q+2,L,Q),C(P,q+4,M,Q)}}function C(S,L,M,O){O<0&&S.x===1&&(o[L]=S.x-1),M.x===0&&M.z===0&&(o[L]=O/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new Ne;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(hn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(hn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends Bi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gl=class extends jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var id=new X,sd=new X,lh=new jh,ch=new jh,hh=new jh,_l=class extends Bi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(sd.subVectors(s[0],s[1]).add(s[0]),c=sd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(id.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),d),C=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);C<1e-4&&(C=1),v<1e-4&&(v=C),p<1e-4&&(p=C),lh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,C,p),ch.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,C,p),hh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,C,p)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ch.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),hh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function hm(i,t){let e=1-i;return e*e*t}function um(i,t){return 2*(1-i)*i*t}function dm(i,t){return i*i*t}function Ro(i,t,e,n){return hm(i,t)+um(i,e)+dm(i,n)}function fm(i,t){let e=1-i;return e*e*e*t}function pm(i,t){let e=1-i;return 3*e*e*i*t}function mm(i,t){return 3*(1-i)*i*i*t}function gm(i,t){return i*i*i*t}function Co(i,t,e,n,s){return fm(i,t)+pm(i,e)+mm(i,n)+gm(i,s)}var Go=class extends Bi{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends Bi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Bi{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Bi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Bi{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Bi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y),Ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(rd(a,l.x,c.x,h.x,f.x),rd(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:_l,CubicBezierCurve:Go,CubicBezierCurve3:xl,EllipseCurve:jr,LineCurve:Wo,LineCurve3:vl,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:yl,SplineCurve:qo}),Ml=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yo=class extends Ml{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wo(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xo(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Go(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new jr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vs=class extends Yo{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yo().fromJSON(s))}return this}};function _m(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Sm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],v=i[u+1];d<a&&(a=d),v<l&&(l=v),d>h&&(h=d),v>f&&(f=v)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Zo(r,o,e,a,l,c,0),o}function rf(i,t,e,n,s){let r;if(s===Dm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=od(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=od(o/n|0,i[o],i[o+1],r);return r&&Qr(r,r.next)&&(Ko(r),r=r.next),r}function ar(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qr(e,e.next)||Zn(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Am(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vm(i,n,s,r):xm(i)){t.push(l.i,i.i,c.i),Ko(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ym(ar(i),t),Zo(i,t,e,n,s,r,2)):o===2&&Mm(i,t,e,n,s,r):Zo(ar(i),t,e,n,s,r,1);break}}}function xm(i){let t=i.prev,e=i,n=i.next;if(Zn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=u&&v.y>=f&&v.y<=d&&Eo(s,a,r,l,o,c,v.x,v.y)&&Zn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function vm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Zn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),v=Math.min(h,f,u),C=Math.max(a,l,c),p=Math.max(h,f,u),m=_h(d,v,t,e,n),S=_h(C,p,t,e,n),L=i.prevZ,M=i.nextZ;for(;L&&L.z>=m&&M&&M.z<=S;){if(L.x>=d&&L.x<=C&&L.y>=v&&L.y<=p&&L!==s&&L!==o&&Eo(a,h,l,f,c,u,L.x,L.y)&&Zn(L.prev,L,L.next)>=0||(L=L.prevZ,M.x>=d&&M.x<=C&&M.y>=v&&M.y<=p&&M!==s&&M!==o&&Eo(a,h,l,f,c,u,M.x,M.y)&&Zn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;L&&L.z>=m;){if(L.x>=d&&L.x<=C&&L.y>=v&&L.y<=p&&L!==s&&L!==o&&Eo(a,h,l,f,c,u,L.x,L.y)&&Zn(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=C&&M.y>=v&&M.y<=p&&M!==s&&M!==o&&Eo(a,h,l,f,c,u,M.x,M.y)&&Zn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ym(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qr(n,s)&&af(n,e,e.next,s)&&Jo(n,s)&&Jo(s,n)&&(t.push(n.i,e.i,s.i),Ko(e),Ko(e.next),e=i=s),e=e.next}while(e!==i);return ar(e)}function Mm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pm(o,a)){let l=lf(o,a);o=ar(o,o.next),l=ar(l,l.next),Zo(o,t,e,n,s,r,0),Zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=rf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cm(c))}s.sort(bm);for(let r=0;r<s.length;r++)e=Em(s[r],e);return e}function bm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Em(i,t){let e=wm(i,t);if(!e)return t;let n=lf(e,i);return ar(n,n.next),ar(e,e.next)}function wm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Qr(i,e))return e;do{if(Qr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&of(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Jo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Tm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Tm(i,t){return Zn(i.prev,i,t.prev)<0&&Zn(t.next,i,i.next)<0}function Am(i,t,e,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rm(s)}function Rm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function of(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Eo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&of(i,t,e,n,s,r,o,a)}function Pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Im(i,t)&&(Jo(i,t)&&Jo(t,i)&&Lm(i,t)&&(Zn(i.prev,i,t.prev)||Zn(i,t.prev,t))||Qr(i,t)&&Zn(i.prev,i,i.next)>0&&Zn(t.prev,t,t.next)>0)}function Zn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qr(i,t){return i.x===t.x&&i.y===t.y}function af(i,t,e,n){let s=ja(Zn(i,t,e)),r=ja(Zn(i,t,n)),o=ja(Zn(e,n,i)),a=ja(Zn(e,n,t));return!!(s!==r&&o!==a||s===0&&$a(i,e,t)||r===0&&$a(i,n,t)||o===0&&$a(e,i,n)||a===0&&$a(e,t,n))}function $a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ja(i){return i>0?1:i<0?-1:0}function Im(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&af(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jo(i,t){return Zn(i.prev,i,i.next)<0?Zn(i,t,i.next)>=0&&Zn(i,i.prev,t)>=0:Zn(i,t,i.prev)<0||Zn(i,i.next,t)<0}function Lm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lf(i,t){let e=xh(i.i,i.x,i.y),n=xh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function od(i,t,e,n){let s=xh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var vh=class{static triangulate(t,e,n=2){return _m(t,e,n)}},us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ad(t),ld(n,t);let o=t.length;e.forEach(ad);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ld(n,e[l]);let a=vh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ad(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ld(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $o=class i extends mn{constructor(t=new Vs([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,C=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Nm,L,M=!1,O,F,x,P;if(m){L=m.getSpacedPoints(h),M=!0,u=!1;let Lt=m.isCatmullRomCurve3?m.closed:!1;O=m.computeFrenetFrames(h,Lt),F=new X,x=new X,P=new X}u||(p=0,d=0,v=0,C=0);let j=a.extractPoints(c),q=j.shape,Q=j.holes;if(!us.isClockWise(q)){q=q.reverse();for(let Lt=0,$t=Q.length;Lt<$t;Lt++){let ie=Q[Lt];us.isClockWise(ie)&&(Q[Lt]=ie.reverse())}}function gt(Lt){let ie=10000000000000001e-36,be=Lt[0];for(let Qt=1;Qt<=Lt.length;Qt++){let en=Qt%Lt.length,Fe=Lt[en],pn=Fe.x-be.x,un=Fe.y-be.y,Mn=pn*pn+un*un,et=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(be.x),Math.abs(be.y)),Gn=ie*et*et;if(Mn<=Gn){Lt.splice(en,1),Qt--;continue}be=Fe}}gt(q),Q.forEach(gt);let $=Q.length,dt=q;for(let Lt=0;Lt<$;Lt++){let $t=Q[Lt];q=q.concat($t)}function vt(Lt,$t,ie){return $t||$e("ExtrudeGeometry: vec does not exist"),Lt.clone().addScaledVector($t,ie)}let ft=q.length;function Ft(Lt,$t,ie){let be,Qt,en,Fe=Lt.x-$t.x,pn=Lt.y-$t.y,un=ie.x-Lt.x,Mn=ie.y-Lt.y,et=Fe*Fe+pn*pn,Gn=Fe*Mn-pn*un;if(Math.abs(Gn)>Number.EPSILON){let at=Math.sqrt(et),Bt=Math.sqrt(un*un+Mn*Mn),Mt=$t.x-pn/at,Ln=$t.y+Fe/at,Ge=ie.x-Mn/Bt,Ht=ie.y+un/Bt,k=((Ge-Mt)*Mn-(Ht-Ln)*un)/(Fe*Mn-pn*un);be=Mt+Fe*k-Lt.x,Qt=Ln+pn*k-Lt.y;let b=be*be+Qt*Qt;if(b<=2)return new zt(be,Qt);en=Math.sqrt(b/2)}else{let at=!1;Fe>Number.EPSILON?un>Number.EPSILON&&(at=!0):Fe<-Number.EPSILON?un<-Number.EPSILON&&(at=!0):Math.sign(pn)===Math.sign(Mn)&&(at=!0),at?(be=-pn,Qt=Fe,en=Math.sqrt(et)):(be=Fe,Qt=pn,en=Math.sqrt(et/2))}return new zt(be/en,Qt/en)}let pt=[];for(let Lt=0,$t=dt.length,ie=$t-1,be=Lt+1;Lt<$t;Lt++,ie++,be++)ie===$t&&(ie=0),be===$t&&(be=0),pt[Lt]=Ft(dt[Lt],dt[ie],dt[be]);let Ct=[],It,Se=pt.concat();for(let Lt=0,$t=$;Lt<$t;Lt++){let ie=Q[Lt];It=[];for(let be=0,Qt=ie.length,en=Qt-1,Fe=be+1;be<Qt;be++,en++,Fe++)en===Qt&&(en=0),Fe===Qt&&(Fe=0),It[be]=Ft(ie[be],ie[en],ie[Fe]);Ct.push(It),Se=Se.concat(It)}let Be;if(p===0)Be=us.triangulateShape(dt,Q);else{let Lt=[],$t=[];for(let ie=0;ie<p;ie++){let be=ie/p,Qt=d*Math.cos(be*Math.PI/2),en=v*Math.sin(be*Math.PI/2)+C;for(let Fe=0,pn=dt.length;Fe<pn;Fe++){let un=vt(dt[Fe],pt[Fe],en);Ee(un.x,un.y,-Qt),be===0&&Lt.push(un)}for(let Fe=0,pn=$;Fe<pn;Fe++){let un=Q[Fe];It=Ct[Fe];let Mn=[];for(let et=0,Gn=un.length;et<Gn;et++){let at=vt(un[et],It[et],en);Ee(at.x,at.y,-Qt),be===0&&Mn.push(at)}be===0&&$t.push(Mn)}}Be=us.triangulateShape(Lt,$t)}let Et=Be.length,he=v+C;for(let Lt=0;Lt<ft;Lt++){let $t=u?vt(q[Lt],Se[Lt],he):q[Lt];M?(x.copy(O.normals[0]).multiplyScalar($t.x),F.copy(O.binormals[0]).multiplyScalar($t.y),P.copy(L[0]).add(x).add(F),Ee(P.x,P.y,P.z)):Ee($t.x,$t.y,0)}for(let Lt=1;Lt<=h;Lt++)for(let $t=0;$t<ft;$t++){let ie=u?vt(q[$t],Se[$t],he):q[$t];M?(x.copy(O.normals[Lt]).multiplyScalar(ie.x),F.copy(O.binormals[Lt]).multiplyScalar(ie.y),P.copy(L[Lt]).add(x).add(F),Ee(P.x,P.y,P.z)):Ee(ie.x,ie.y,f/h*Lt)}for(let Lt=p-1;Lt>=0;Lt--){let $t=Lt/p,ie=d*Math.cos($t*Math.PI/2),be=v*Math.sin($t*Math.PI/2)+C;for(let Qt=0,en=dt.length;Qt<en;Qt++){let Fe=vt(dt[Qt],pt[Qt],be);Ee(Fe.x,Fe.y,f+ie)}for(let Qt=0,en=Q.length;Qt<en;Qt++){let Fe=Q[Qt];It=Ct[Qt];for(let pn=0,un=Fe.length;pn<un;pn++){let Mn=vt(Fe[pn],It[pn],be);M?Ee(Mn.x,Mn.y+L[h-1].y,L[h-1].x+ie):Ee(Mn.x,Mn.y,f+ie)}}}Ae(),Ue();function Ae(){let Lt=s.length/3;if(u){let $t=0,ie=ft*$t;for(let be=0;be<Et;be++){let Qt=Be[be];In(Qt[2]+ie,Qt[1]+ie,Qt[0]+ie)}$t=h+p*2,ie=ft*$t;for(let be=0;be<Et;be++){let Qt=Be[be];In(Qt[0]+ie,Qt[1]+ie,Qt[2]+ie)}}else{for(let $t=0;$t<Et;$t++){let ie=Be[$t];In(ie[2],ie[1],ie[0])}for(let $t=0;$t<Et;$t++){let ie=Be[$t];In(ie[0]+ft*h,ie[1]+ft*h,ie[2]+ft*h)}}n.addGroup(Lt,s.length/3-Lt,0)}function Ue(){let Lt=s.length/3,$t=0;le(dt,$t),$t+=dt.length;for(let ie=0,be=Q.length;ie<be;ie++){let Qt=Q[ie];le(Qt,$t),$t+=Qt.length}n.addGroup(Lt,s.length/3-Lt,1)}function le(Lt,$t){let ie=Lt.length;for(;--ie>=0;){let be=ie,Qt=ie-1;Qt<0&&(Qt=Lt.length-1);for(let en=0,Fe=h+p*2;en<Fe;en++){let pn=ft*en,un=ft*(en+1),Mn=$t+be+pn,et=$t+Qt+pn,Gn=$t+Qt+un,at=$t+be+un;We(Mn,et,Gn,at)}}}function Ee(Lt,$t,ie){l.push(Lt),l.push($t),l.push(ie)}function In(Lt,$t,ie){Qe(Lt),Qe($t),Qe(ie);let be=s.length/3,Qt=S.generateTopUV(n,s,be-3,be-2,be-1);ln(Qt[0]),ln(Qt[1]),ln(Qt[2])}function We(Lt,$t,ie,be){Qe(Lt),Qe($t),Qe(be),Qe($t),Qe(ie),Qe(be);let Qt=s.length/3,en=S.generateSideWallUV(n,s,Qt-6,Qt-3,Qt-2,Qt-1);ln(en[0]),ln(en[1]),ln(en[3]),ln(en[1]),ln(en[2]),ln(en[3])}function Qe(Lt){s.push(l[Lt*3+0]),s.push(l[Lt*3+1]),s.push(l[Lt*3+2])}function ln(Lt){r.push(Lt.x),r.push(Lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Um(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gh[s.type]().fromJSON(s)),new i(n,t.options)}},Nm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new zt(r,o),new zt(a,l),new zt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],v=t[s*3+2],C=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new zt(o,1-l),new zt(c,1-f),new zt(u,1-v),new zt(C,1-m)]:[new zt(a,1-l),new zt(h,1-f),new zt(d,1-v),new zt(p,1-m)]}};function Um(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class i extends ml{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},lr=class i extends mn{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=hn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new X,u=new zt,d=new X,v=new X,C=new X,p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,C.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:C.normalize(),l.push(C.x,C.y,C.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.x+=C.x,d.y+=C.y,d.z+=C.z,d.normalize(),l.push(d.x,d.y,d.z),C.copy(v)}for(let S=0;S<=e;S++){let L=n+S*h*s,M=Math.sin(L),O=Math.cos(L);for(let F=0;F<=t.length-1;F++){f.x=t[F].x*M,f.y=t[F].y,f.z=t[F].x*O,o.push(f.x,f.y,f.z),u.x=S/e,u.y=F/(t.length-1),a.push(u.x,u.y);let x=l[3*F+0]*M,P=l[3*F+1],j=l[3*F+0]*O;c.push(x,P,j)}}for(let S=0;S<e;S++)for(let L=0;L<t.length-1;L++){let M=L+S*t.length,O=M,F=M+t.length,x=M+t.length+1,P=M+1;r.push(O,F,P),r.push(x,P,F)}this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("uv",new Ce(a,2)),this.setAttribute("normal",new Ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Gs=class i extends mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],v=[],C=[],p=[];for(let m=0;m<h;m++){let S=m*u-o;for(let L=0;L<c;L++){let M=L*f-r;v.push(M,-S,0),C.push(0,0,1),p.push(L/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let L=S+c*m,M=S+c*(m+1),O=S+1+c*(m+1),F=S+1+c*m;d.push(L,M,F),d.push(M,O,F)}this.setIndex(d),this.setAttribute("position",new Ce(v,3)),this.setAttribute("normal",new Ce(C,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var jo=class i extends mn{constructor(t=new Vs([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,v=u.holes;us.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=v.length;p<m;p++){let S=v[p];us.isClockWise(S)===!0&&(v[p]=S.reverse())}let C=us.triangulateShape(d,v);for(let p=0,m=v.length;p<m;p++){let S=v[p];d=d.concat(S)}for(let p=0,m=d.length;p<m;p++){let S=d[p];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let p=0,m=C.length;p<m;p++){let S=C[p],L=S[0]+f,M=S[1]+f,O=S[2]+f;n.push(L,M,O),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Fm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Qo=class i extends mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new X,u=new X,d=[],v=[],C=[],p=[];for(let m=0;m<=n;m++){let S=[],L=m/n,M=o+L*a,O=t*Math.cos(M),F=Math.sqrt(t*t-O*O),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){let j=P/e,q=s+j*r;f.x=-F*Math.cos(q),f.y=O,f.z=F*Math.sin(q),v.push(f.x,f.y,f.z),u.copy(f).normalize(),C.push(u.x,u.y,u.z),p.push(j+x,1-L),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){let L=h[m][S+1],M=h[m][S],O=h[m+1][S],F=h[m+1][S+1];(m!==0||o>0)&&d.push(L,M,F),(m!==n-1||l<Math.PI)&&d.push(M,O,F)}this.setIndex(d),this.setAttribute("position",new Ce(v,3)),this.setAttribute("normal",new Ce(C,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ta=class i extends mn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new X,d=new X,v=new X;for(let C=0;C<=n;C++){let p=o+C/n*a;for(let m=0;m<=s;m++){let S=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(S),d.y=(t+e*Math.cos(p))*Math.sin(S),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),v.subVectors(d,u).normalize(),h.push(v.x,v.y,v.z),f.push(m/s),f.push(C/n)}}for(let C=1;C<=n;C++)for(let p=1;p<=s;p++){let m=(s+1)*C+p-1,S=(s+1)*(C-1)+p-1,L=(s+1)*(C-1)+p,M=(s+1)*C+p;l.push(m,S,M),l.push(S,L,M)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ea=class extends Rs{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new xe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(cd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Mi(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var cf={clone:mr,merge:Mi},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sl=class extends Ji{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ws=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ph:r=t,a=2*e-n;break;case mh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:o=t,l=2*n-e;break;case mh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),C=v*v,p=C*v,m=-u*p+2*u*C-u*v,S=(1+u)*p+(-1.5-2*u)*C+(-.5+u)*v+1,L=(-1-d)*p+(1.5+d)*C+.5*v,M=d*p-d*C;for(let O=0;O!==a;++O)r[O]=m*o[h+O]+S*o[c+O]+L*o[l+O]+M*o[f+O];return r}},wl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Tl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Al=class extends Xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-e)/(s-e),C=1-v;for(let p=0;p!==a;++p)r[p]=o[c+p]*C+o[l+p]*v;return r}let u=a*2,d=t-1;for(let v=0;v!==a;++v){let C=o[c+v],p=o[l+v],m=d*u+v*2,S=f[m],L=f[m+1],M=t*u+v*2,O=h[M],F=h[M+1],x=km(n,e,S,O,s);r[v]=hf(x,C,L,F,p)}return r}};function hf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function km(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=hf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Hm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qa(t.settings)&&(n.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break;case dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qa(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qa(this.settings)&&(ud(this.settings.inTangents,t),ud(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let v=0;v!==n;++v){let C=e[f+v];if(C!==e[u+v]||C!==e[d+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=hl;var qs=class extends zi{constructor(t,e,n){super(t,e,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Po;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="color";var Cl=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="number";var Pl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},na=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends zi{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Po;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="vector";var Ll=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new Ll,Dl=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=class extends yi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sa=class extends ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uh=new Ne,dd=new X,fd=new X,Nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tl=new X,el=new Kn,hs=new X,cr=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,hs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(tl,el,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new X,pd=new zt,md=new zt,wi=class extends cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ra=class extends cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yh=class extends Nl{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Br=-90,zr=1,eo=class extends yi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wi(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new wi(Br,zr,t,e);r.layers=this.layers,this.add(r);let o=new wi(Br,zr,t,e);o.layers=this.layers,this.add(o);let a=new wi(Br,zr,t,e);a.layers=this.layers,this.add(a);let l=new wi(Br,zr,t,e);l.layers=this.layers,this.add(l);let c=new wi(Br,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ul=class extends wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tu="\\[\\]\\.:\\/",Vm=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",Gm="[^"+tu.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",eu),Xm=/(WCOD+)?/.source.replace("WCOD",Gm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),Ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),Zm=new RegExp("^"+Wm+Xm+qm+Ym+"$"),Jm=["material","materials","bones","map"],Mh=class{constructor(t,e,n){let s=n||kn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},kn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(t){let e=Zm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kn.Composite=Mh;kn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kn.prototype.GetterByBindingType=[kn.prototype._getValue_direct,kn.prototype._getValue_array,kn.prototype._getValue_arrayElement,kn.prototype._getValue_toArray];kn.prototype.SetterByBindingTypeAndVersioning=[[kn.prototype._setValue_direct,kn.prototype._setValue_direct_setNeedsUpdate,kn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_array,kn.prototype._setValue_array_setNeedsUpdate,kn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_arrayElement,kn.prototype._setValue_arrayElement_setNeedsUpdate,kn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_fromArray,kn.prototype._setValue_fromArray_setNeedsUpdate,kn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var gd=new Ne,no=class{constructor(t,e,n=0,s=1/0){this.ray=new or(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(t,e=!0,n=[]){return Sh(t,this,n,e),n.sort(_d),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sh(t[s],this,n,e);return n.sort(_d),n}};function _d(i,t){return i.distance-t.distance}function Sh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Sh(r[o],t,e,!0)}}var Zs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=hn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(hn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var oa=class extends is{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function nu(i,t,e,n){let s=Km(n);switch(e){case Vh:return i*t;case kl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case js:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case Gh:return i*t*3/s.components*s.byteLength;case as:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(i,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case Kl:case jl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $l:case pa:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Km(i){switch(i){case Ci:case Bh:return{byteLength:1,components:1};case ao:case zh:case os:return{byteLength:2,components:1};case zl:case Hl:return{byteLength:2,components:4};case Hi:case Bl:case Ki:return{byteLength:4,components:1};case Hh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Df(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function i0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<f.length;d++){let v=f[u],C=f[d];C.start<=v.start+v.count+1?v.count=Math.max(v.count,C.start+C.count-v.start):(++u,f[u]=C)}f.length=u+1;for(let d=0,v=f.length;d<v;d++){let C=f[d];i.bufferSubData(c,C.start*h.BYTES_PER_ELEMENT,h,C.start,C.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var s0=`#ifdef USE_ALPHAHASH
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
}`,fn={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:o0,alphamap_pars_fragment:a0,alphatest_fragment:l0,alphatest_pars_fragment:c0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:d0,batching_vertex:f0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:_0,bumpmap_pars_fragment:x0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:S0,color_fragment:b0,color_pars_fragment:E0,color_pars_vertex:w0,color_vertex:T0,common:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:P0,emissivemap_fragment:I0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:N0,envmap_fragment:U0,envmap_common_pars_fragment:F0,envmap_pars_fragment:O0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:J0,envmap_vertex:z0,fog_vertex:H0,fog_pars_vertex:k0,fog_fragment:V0,fog_pars_fragment:G0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:Z0,lights_toon_fragment:K0,lights_toon_pars_fragment:$0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,lightprobes_pars_fragment:rg,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:cg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:dg,map_particle_pars_fragment:fg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphinstance_vertex:gg,morphcolor_vertex:_g,morphnormal_vertex:xg,morphtarget_pars_vertex:vg,morphtarget_vertex:yg,normal_fragment_begin:Mg,normal_fragment_maps:Sg,normal_pars_fragment:bg,normal_pars_vertex:Eg,normal_vertex:wg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Pg,opaque_fragment:Ig,packing:Lg,premultiplied_alpha_fragment:Dg,project_vertex:Ng,dithering_fragment:Ug,dithering_pars_fragment:Fg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Hg,shadowmap_vertex:kg,shadowmask_pars_fragment:Vg,skinbase_vertex:Gg,skinning_pars_vertex:Wg,skinning_vertex:Xg,skinnormal_vertex:qg,specularmap_fragment:Yg,specularmap_pars_fragment:Zg,tonemapping_fragment:Jg,tonemapping_pars_fragment:Kg,transmission_fragment:$g,transmission_pars_fragment:jg,uv_pars_fragment:Qg,uv_pars_vertex:t_,uv_vertex:e_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:o_,cube_vert:a_,cube_frag:l_,depth_vert:c_,depth_frag:h_,distance_vert:u_,distance_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:__,meshbasic_frag:x_,meshlambert_vert:v_,meshlambert_frag:y_,meshmatcap_vert:M_,meshmatcap_frag:S_,meshnormal_vert:b_,meshnormal_frag:E_,meshphong_vert:w_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:P_,points_vert:I_,points_frag:L_,shadow_vert:D_,shadow_frag:N_,sprite_vert:U_,sprite_frag:F_},ge={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},gs={basic:{uniforms:Mi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:fn.meshbasic_vert,fragmentShader:fn.meshbasic_frag},lambert:{uniforms:Mi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:fn.meshlambert_vert,fragmentShader:fn.meshlambert_frag},phong:{uniforms:Mi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fn.meshphong_vert,fragmentShader:fn.meshphong_frag},standard:{uniforms:Mi([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag},toon:{uniforms:Mi([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new xe(0)}}]),vertexShader:fn.meshtoon_vert,fragmentShader:fn.meshtoon_frag},matcap:{uniforms:Mi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:fn.meshmatcap_vert,fragmentShader:fn.meshmatcap_frag},points:{uniforms:Mi([ge.points,ge.fog]),vertexShader:fn.points_vert,fragmentShader:fn.points_frag},dashed:{uniforms:Mi([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fn.linedashed_vert,fragmentShader:fn.linedashed_frag},depth:{uniforms:Mi([ge.common,ge.displacementmap]),vertexShader:fn.depth_vert,fragmentShader:fn.depth_frag},normal:{uniforms:Mi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:fn.meshnormal_vert,fragmentShader:fn.meshnormal_frag},sprite:{uniforms:Mi([ge.sprite,ge.fog]),vertexShader:fn.sprite_vert,fragmentShader:fn.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fn.background_vert,fragmentShader:fn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:fn.backgroundCube_vert,fragmentShader:fn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fn.cube_vert,fragmentShader:fn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fn.equirect_vert,fragmentShader:fn.equirect_frag},distance:{uniforms:Mi([ge.common,ge.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fn.distance_vert,fragmentShader:fn.distance_frag},shadow:{uniforms:Mi([ge.lights,ge.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:fn.shadow_vert,fragmentShader:fn.shadow_frag}};gs.physical={uniforms:Mi([gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag};var Ec={r:0,b:0,g:0},O_=new Ne,Nf=new sn;Nf.set(-1,0,0,0,1,0,0,0,1);function B_(i,t,e,n,s,r){let o=new xe(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(S){let L=S.isScene===!0?S.background:null;if(L&&L.isTexture){let M=S.backgroundBlurriness>0;L=t.get(L,M)}return L}function v(S){let L=!1,M=d(S);M===null?p(o,a):M&&M.isColor&&(p(M,1),L=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?e.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(S,L){let M=d(L);M&&M.isCubeTexture?(c===void 0&&(c=new li(new ks(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:mr(gs.backgroundCube.uniforms),vertexShader:gs.backgroundCube.vertexShader,fragmentShader:gs.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(O,F,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O_.makeRotationFromEuler(L.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nf),c.material.toneMapped=xn.getTransfer(M.colorSpace)!==Cn,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new li(new Gs(2,2),new Ji({name:"BackgroundMaterial",uniforms:mr(gs.background.uniforms),vertexShader:gs.background.vertexShader,fragmentShader:gs.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=xn.getTransfer(M.colorSpace)!==Cn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,L){S.getRGB(Ec,Qh(i)),e.buffers.color.setClear(Ec.r,Ec.g,Ec.b,L,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,L=1){o.set(S),a=L,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:v,addToRenderList:C,dispose:m}}function z_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(Q,it,gt,$,dt){let vt=!1,ft=f(Q,$,gt,it);r!==ft&&(r=ft,c(r.object)),vt=d(Q,$,gt,dt),vt&&v(Q,$,gt,dt),dt!==null&&t.update(dt,i.ELEMENT_ARRAY_BUFFER),(vt||o)&&(o=!1,M(Q,it,gt,$),dt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(dt).buffer))}function l(){return i.createVertexArray()}function c(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function f(Q,it,gt,$){let dt=$.wireframe===!0,vt=n[it.id];vt===void 0&&(vt={},n[it.id]=vt);let ft=Q.isInstancedMesh===!0?Q.id:0,Ft=vt[ft];Ft===void 0&&(Ft={},vt[ft]=Ft);let pt=Ft[gt.id];pt===void 0&&(pt={},Ft[gt.id]=pt);let Ct=pt[dt];return Ct===void 0&&(Ct=u(l()),pt[dt]=Ct),Ct}function u(Q){let it=[],gt=[],$=[];for(let dt=0;dt<e;dt++)it[dt]=0,gt[dt]=0,$[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:it,enabledAttributes:gt,attributeDivisors:$,object:Q,attributes:{},index:null}}function d(Q,it,gt,$){let dt=r.attributes,vt=it.attributes,ft=0,Ft=gt.getAttributes();for(let pt in Ft)if(Ft[pt].location>=0){let It=dt[pt],Se=vt[pt];if(Se===void 0&&(pt==="instanceMatrix"&&Q.instanceMatrix&&(Se=Q.instanceMatrix),pt==="instanceColor"&&Q.instanceColor&&(Se=Q.instanceColor)),It===void 0||It.attribute!==Se||Se&&It.data!==Se.data)return!0;ft++}return r.attributesNum!==ft||r.index!==$}function v(Q,it,gt,$){let dt={},vt=it.attributes,ft=0,Ft=gt.getAttributes();for(let pt in Ft)if(Ft[pt].location>=0){let It=vt[pt];It===void 0&&(pt==="instanceMatrix"&&Q.instanceMatrix&&(It=Q.instanceMatrix),pt==="instanceColor"&&Q.instanceColor&&(It=Q.instanceColor));let Se={};Se.attribute=It,It&&It.data&&(Se.data=It.data),dt[pt]=Se,ft++}r.attributes=dt,r.attributesNum=ft,r.index=$}function C(){let Q=r.newAttributes;for(let it=0,gt=Q.length;it<gt;it++)Q[it]=0}function p(Q){m(Q,0)}function m(Q,it){let gt=r.newAttributes,$=r.enabledAttributes,dt=r.attributeDivisors;gt[Q]=1,$[Q]===0&&(i.enableVertexAttribArray(Q),$[Q]=1),dt[Q]!==it&&(i.vertexAttribDivisor(Q,it),dt[Q]=it)}function S(){let Q=r.newAttributes,it=r.enabledAttributes;for(let gt=0,$=it.length;gt<$;gt++)it[gt]!==Q[gt]&&(i.disableVertexAttribArray(gt),it[gt]=0)}function L(Q,it,gt,$,dt,vt,ft){ft===!0?i.vertexAttribIPointer(Q,it,gt,dt,vt):i.vertexAttribPointer(Q,it,gt,$,dt,vt)}function M(Q,it,gt,$){C();let dt=$.attributes,vt=gt.getAttributes(),ft=it.defaultAttributeValues;for(let Ft in vt){let pt=vt[Ft];if(pt.location>=0){let Ct=dt[Ft];if(Ct===void 0&&(Ft==="instanceMatrix"&&Q.instanceMatrix&&(Ct=Q.instanceMatrix),Ft==="instanceColor"&&Q.instanceColor&&(Ct=Q.instanceColor)),Ct!==void 0){let It=Ct.normalized,Se=Ct.itemSize,Be=t.get(Ct);if(Be===void 0)continue;let Et=Be.buffer,he=Be.type,Ae=Be.bytesPerElement,Ue=he===i.INT||he===i.UNSIGNED_INT||Ct.gpuType===Bl;if(Ct.isInterleavedBufferAttribute){let le=Ct.data,Ee=le.isInterleavedBuffer===!0?le.stride:le.itemSize,In=Ct.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let We=0;We<pt.locationSize;We++)m(pt.location+We,le.meshPerAttribute);Q.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let We=0;We<pt.locationSize;We++)p(pt.location+We);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let We=0;We<pt.locationSize;We++)L(pt.location+We,Se/pt.locationSize,he,It,Ee*Ae,(In+Se/pt.locationSize*We)*Ae,Ue)}else{if(Ct.isInstancedBufferAttribute){for(let le=0;le<pt.locationSize;le++)m(pt.location+le,Ct.meshPerAttribute);Q.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let le=0;le<pt.locationSize;le++)p(pt.location+le);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let le=0;le<pt.locationSize;le++)L(pt.location+le,Se/pt.locationSize,he,It,Se*Ae,Se/pt.locationSize*le*Ae,Ue)}}else if(ft!==void 0){let It=ft[Ft];if(It!==void 0)switch(It.length){case 2:i.vertexAttrib2fv(pt.location,It);break;case 3:i.vertexAttrib3fv(pt.location,It);break;case 4:i.vertexAttrib4fv(pt.location,It);break;default:i.vertexAttrib1fv(pt.location,It)}}}}S()}function O(){j();for(let Q in n){let it=n[Q];for(let gt in it){let $=it[gt];for(let dt in $){let vt=$[dt];for(let ft in vt)h(vt[ft].object),delete vt[ft];delete $[dt]}}delete n[Q]}}function F(Q){if(n[Q.id]===void 0)return;let it=n[Q.id];for(let gt in it){let $=it[gt];for(let dt in $){let vt=$[dt];for(let ft in vt)h(vt[ft].object),delete vt[ft];delete $[dt]}}delete n[Q.id]}function x(Q){for(let it in n){let gt=n[it];for(let $ in gt){let dt=gt[$];if(dt[Q.id]===void 0)continue;let vt=dt[Q.id];for(let ft in vt)h(vt[ft].object),delete vt[ft];delete dt[Q.id]}}}function P(Q){for(let it in n){let gt=n[it],$=Q.isInstancedMesh===!0?Q.id:0,dt=gt[$];if(dt!==void 0){for(let vt in dt){let ft=dt[vt];for(let Ft in ft)h(ft[Ft].object),delete ft[Ft];delete dt[vt]}delete gt[$],Object.keys(gt).length===0&&delete n[it]}}}function j(){q(),o=!0,r!==s&&(r=s,c(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:j,resetDefaultState:q,dispose:O,releaseStatesOfGeometry:F,releaseStatesOfObject:P,releaseStatesOfProgram:x,initAttributes:C,enableAttribute:p,disableUnusedAttributes:S}}function H_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==as&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let P=x===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ci&&x!==Ki&&!P&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),F=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:C,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:L,maxFragmentUniforms:M,maxSamples:O,samples:F}}function V_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new sn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let v=f.clippingPlanes,C=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,L=S*4,M=m.clippingState||null;l.value=M,M=h(v,u,L,d);for(let O=0;O!==L;++O)M[O]=e[O];m.clippingState=M,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,v){let C=f!==null?f.length:0,p=null;if(C!==0){if(p=l.value,v!==!0||p===null){let m=d+C*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let L=0,M=d;L!==C;++L,M+=4)o.copy(f[L]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,p}}var xa=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ri,blending:hr});r.uniforms.tEquirect.value=e;let o=new li(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=oi),new eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},df=256,G_=3,W_=20,Uf=256,Ff=16,X_=3,q_=new X,Y_=new xe,co=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new li(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=q_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,C=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,C===null&&(t.background=l.getClearColor(Y_));let p=new eo(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,t.background=C,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(df,Kh(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===ro?this._setSize(t.image.length===0?df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ff(t,!1,!1),n=Math.log2(t)-G_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===ro?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z_(),this._integrationMaterial=J_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ff);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-X_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Uf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ff(i,t,e){return new xa(i,{minFilter:rs,generateMipmaps:t,type:os,colorSpace:Io,depthBuffer:e})}function va(i,t,e){return new Ji({name:i,uniforms:t,vertexShader:fn.cube_vert,fragmentShader:e,side:Ri,blending:hr,depthTest:!1,depthWrite:!1})}function Z_(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function $_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===oo||d===Fl)if(t.has(u)){let v=t.get(u).texture;return a(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let C=new xa(v.height);return C.fromEquirectangularTexture(i,u),t.set(u,C),u.addEventListener("dispose",c),a(C.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===oo||d===Fl,C=d===dr||d===ro;if(v||C){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new co(i)),p=v?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return v&&S&&S.height>0||C&&S&&l(S)?(n===null&&(n=new co(i)),p=v?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===oo?u.mapping=dr:d===Fl&&(u.mapping=ro),u}function l(u){let d=0,v=6;for(let C=0;C<v;C++)u[C]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function j_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wo("WebGLRenderer: "+n+" extension not supported."),s}}}function Q_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let C=r.get(v);C&&(t.remove(C),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,C){return s[C.id]!==void 0||(C.addEventListener("dispose",a),s[C.id]=new WeakRef(C),o.register(C,C.id,C),e.memory.geometries++),C}function h(v){let C=v.attributes;for(let p in C)t.update(C[p],i.ARRAY_BUFFER)}function f(v){let C=v.index,p=v.attributes.position,m=0;if(p===void 0)return;let S=C!==null?C.array.length:p.array.length/3-1,L=p.count>=65535?Fo:Uo,M=new L(Math.ceil(S/3)*6,1),O=M.array;if(C!==null){let x=C.array;m=C.version;for(let P=0,j=0;P<S;P+=3){let q=x[P+0],Q=x[P+1],it=x[P+2];O[j++]=q,O[j++]=Q,O[j++]=Q,O[j++]=it,O[j++]=it,O[j++]=q}}else{m=p.version;for(let x=0,P=0;x<S;x+=3){let j=x+0,q=x+1,Q=x+2;O[P++]=j,O[P++]=q,O[P++]=q,O[P++]=Q,O[P++]=Q,O[P++]=j}}M.version=m;let F=r.get(v);F&&t.remove(F),r.set(v,M)}function u(v){let C=r.get(v);if(C){let p=v.index;p!==null&&C.version<p.version&&f(v)}else f(v);return r.get(v)}function d(){for(let v in s){let C=s[v].deref();C!==void 0&&l(C)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function tx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let C=0;for(let p=0;p<d;p++)C+=u[p];e.update(C,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,t,e){let n=new WeakMap,s=new Bn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let j=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",j)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,C=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],L=0;d===!0&&(L=1),v===!0&&(L=2),C===!0&&(L=3);let M=a.attributes.position.count*L,O=1;M>t.maxTextureSize&&(O=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let F=new Float32Array(M*O*4*f),x=new No(F,M,O,f);x.type=Ki,x.needsUpdate=!0;let P=L*4;for(let q=0;q<f;q++){let Q=p[q],it=m[q],gt=S[q],$=M*O*4*q;for(let dt=0;dt<Q.count;dt++){let vt=dt*P;d===!0&&(s.fromBufferAttribute(Q,dt),F[$+vt+0]=s.x,F[$+vt+1]=s.y,F[$+vt+2]=s.z,F[$+vt+3]=0),v===!0&&(s.fromBufferAttribute(it,dt),F[$+vt+4]=s.x,F[$+vt+5]=s.y,F[$+vt+6]=s.z,F[$+vt+7]=0),C===!0&&(s.fromBufferAttribute(gt,dt),F[$+vt+8]=s.x,F[$+vt+9]=s.y,F[$+vt+10]=s.z,F[$+vt+11]=gt.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new zt(M,O)},n.set(a,u),a.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let C=0;C<c.length;C++)d+=c[C];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ix(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var sx={[Ih]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[la]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function rx(i,t,e,n,s,r){let o=new Ti(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new mn;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let f=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new li(h,f),d=new ra(-1,1,1,-1,0,1),v=null,C=null,p=!1,m,S=null,L=[],M=!1;this.setSize=function(O,F){o.setSize(O,F),a!==null&&a.setSize(O,F),l!==null&&l.setSize(O,F);for(let x=0;x<L.length;x++){let P=L[x];P.setSize&&P.setSize(O,F)}},this.setEffects=function(O){L=O,M=L.length>0&&L[0].isRenderPass===!0;let F=o.width,x=o.height;L.length>0&&a===null&&(a=new Ti(F,x,{type:os,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(F,x,{type:os,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&L.some(j=>j.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new ss(F,x),r===!0&&(c.format=Ps,c.type=fr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let j=0;j<L.length;j++){let q=L[j];q.setSize&&q.setSize(F,x),P&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(c)}},this.begin=function(O,F){if(p||O.toneMapping===ps&&L.length===0)return!1;if(S=F,F!==null){let x=F.width,P=F.height;(o.width!==x||o.height!==P)&&this.setSize(x,P)}return M===!1&&O.setRenderTarget(o),m=O.toneMapping,O.toneMapping=ps,!0},this.hasRenderPass=function(){return M},this.end=function(O,F){O.toneMapping=m,p=!0;let x=o,P=a;for(let j=0;j<L.length;j++){let q=L[j];q.enabled!==!1&&(q.render(O,P,x,F),q.needsSwap!==!1&&(x=P,P=P===a?l:a))}if(v!==O.outputColorSpace||C!==O.toneMapping){v=O.outputColorSpace,C=O.toneMapping,f.defines={},xn.getTransfer(v)===Cn&&(f.defines.SRGB_TRANSFER="");let j=sx[C];j&&(f.defines[j]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,O.setRenderTarget(S),O.render(u,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Of=new ai,Bf=new ss(1,1),zf=new zo(1),Hf=new No,kf=new fl,Vf=new Bo,gf=[],_f=[],xf=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ti(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ei(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ac(i,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;i.uniform2fv(this.addr,t),ei(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;i.uniform3fv(this.addr,t),ei(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;i.uniform4fv(this.addr,t),ei(e,t)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ti(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),ei(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ti(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),ei(e,n)}}function dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ti(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),ei(e,n)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;i.uniform2iv(this.addr,t),ei(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;i.uniform3iv(this.addr,t),ei(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;i.uniform4iv(this.addr,t),ei(e,t)}}function _x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;i.uniform2uiv(this.addr,t),ei(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;i.uniform3uiv(this.addr,t),ei(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;i.uniform4uiv(this.addr,t),ei(e,t)}}function Rc(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Bf):r=Of,e.setTexture2D(t||r,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kf,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(zf):r=Vf,e.setTextureCube(t||r,s)}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hf,s)}function wx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return xx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Tx(i,t){i.uniform1fv(this.addr,t)}function Ax(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function Rx(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function Cx(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function Px(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ix(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lx(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dx(i,t){i.uniform1iv(this.addr,t)}function Nx(i,t){i.uniform2iv(this.addr,t)}function Ux(i,t){i.uniform3iv(this.addr,t)}function Fx(i,t){i.uniform4iv(this.addr,t)}function Ox(i,t){i.uniform1uiv(this.addr,t)}function Bx(i,t){i.uniform2uiv(this.addr,t)}function zx(i,t){i.uniform3uiv(this.addr,t)}function Hx(i,t){i.uniform4uiv(this.addr,t)}function kx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ti(n,r)||(i.uniform1iv(this.addr,r),ei(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rc(Bf):o=Of;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Vx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ti(n,r)||(i.uniform1iv(this.addr,r),ei(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kf,r[o])}function Gx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ti(n,r)||(i.uniform1iv(this.addr,r),ei(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rc(zf):o=Vf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Wx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ti(n,r)||(i.uniform1iv(this.addr,r),ei(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hf,r[o])}function Xx(i){switch(i){case 5126:return Tx;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Wx}}var ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}},ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function qx(i,t,e){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),o=iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mf(e,c===void 0?new ru(a,i,t):new ou(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new au(a),Mf(e,f)),e=f}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);qx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yx=37297,Zx=0;function Jx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bf=new sn;function Kx(i){xn._getMatrix(bf,xn.workingColorSpace,i);let t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(i)){case Lo:return[t,"LinearTransferOETF"];case Cn:return[t,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jx(i.getShaderSource(t),a)}else return r}function $x(i,t){let e=Kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[Ih]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Nh]:"ACESFilmic",[Fh]:"AgX",[la]:"Neutral",[Uh]:"Custom"};function Qx(i,t){let e=jx[t];return e===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new X;function t1(){xn.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}var l1={[aa]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function c1(i){return l1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h1={[ro]:"ENVMAP_MODE_REFRACTION"};function u1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d1={[Ph]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function f1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d1[i.combine]||"ENVMAP_BLENDING_NONE"}function p1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=c1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u1(e),f=f1(e),u=e1(e),d=n1(r),v=s.createProgram(),C,p,m=e.glslVersion?"#version "+e.glslVersion+`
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
`+p);let S=m+C+o,L=m+p+a,M=Sf(s,s.VERTEX_SHADER,S),O=Sf(s,s.FRAGMENT_SHADER,L);s.attachShader(v,M),s.attachShader(v,O),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function F(q){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(v)||"",it=s.getShaderInfoLog(M)||"",gt=s.getShaderInfoLog(O)||"",$=Q.trim(),dt=it.trim(),vt=gt.trim(),ft=!0,Ft=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ft=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,O);else{let pt=Ef(s,M,"vertex"),Ct=Ef(s,O,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+$+`
`+pt+`
`+Ct)}else $!==""?Ke("WebGLProgram: Program Info Log:",$):(dt===""||vt==="")&&(Ft=!1);Ft&&(q.diagnostics={runnable:ft,programLog:$,vertexShader:{log:dt,prefix:C},fragmentShader:{log:vt,prefix:p}})}s.deleteShader(M),s.deleteShader(O),x=new lo(s,v),P=i1(s,v)}let x;this.getUniforms=function(){return x===void 0&&F(this),x};let P;this.getAttributes=function(){return P===void 0&&F(this),P};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(v,Yx)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=O,this}var m1=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hu(t),e.set(t,n)),n}},hu=class{constructor(t){this.id=m1++,this.code=t,this.usedTimes=0}};function g1(i){return i===js||i===pa||i===ma}function _1(i,t,e,n,s,r){let o=new Zr,a=new cu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,P,j,q,Q,it){let gt=q.fog,$=Q.geometry,dt=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?q.environment:null,vt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ft=t.get(x.envMap||dt,vt),Ft=u[x.type],pt=n.precision;x.precision!==null&&(pt=n.getMaxPrecision(x.precision),pt!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",pt,"instead."));let Ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,It=Ct!==void 0?Ct.length:0,Se=0;$.morphAttributes.position!==void 0&&(Se=1),$.morphAttributes.normal!==void 0&&(Se=2),$.morphAttributes.color!==void 0&&(Se=3);let Be,Et,he,Ae;if(Ft){let E=gs[Ft];Be=E.vertexShader,Et=E.fragmentShader}else{Be=x.vertexShader,Et=x.fragmentShader;let E=a.getVertexShaderStage(x),Oe=a.getFragmentShaderStage(x);a.update(x,E,Oe),he=E.id,Ae=Oe.id}let Ue=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Ee=Q.isInstancedMesh===!0,In=Q.isBatchedMesh===!0,We=!!x.map,Qe=!!x.matcap,ln=!!ft,Lt=ln&&ft.isPMREMTexture===!0,$t=!!x.aoMap,ie=!!x.lightMap,be=!!x.bumpMap&&x.wireframe===!1,Qt=!!x.normalMap,en=!!x.displacementMap,Fe=!!x.emissiveMap,pn=!!x.metalnessMap,un=!!x.roughnessMap,Mn=x.anisotropy>0,et=x.clearcoat>0,Gn=x.diffuseRoughness>0,at=x.dispersion>0,Bt=x.retroreflectivity>0,Mt=x.iridescence>0,Ln=x.sheen>0,Ge=x.transmission>0,Ht=Mn&&!!x.anisotropyMap,k=et&&!!x.clearcoatMap,b=et&&!!x.clearcoatNormalMap,lt=et&&!!x.clearcoatRoughnessMap,Vt=Gn&&!!x.diffuseRoughnessMap,Pt=Mt&&!!x.iridescenceMap,Zt=Mt&&!!x.iridescenceThicknessMap,re=Ln&&!!x.sheenColorMap,Tt=Ln&&!!x.sheenRoughnessMap,Rt=!!x.specularMap,Jt=!!x.specularColorMap,K=!!x.specularIntensityMap,At=Ge&&!!x.transmissionMap,St=Ge&&!!x.thicknessMap,te=!!x.gradientMap,Xt=!!x.alphaMap,se=x.alphaTest>0,De=!!x.alphaHash,rn=!!x.extensions,kt=ps;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(kt=i.toneMapping);let ue=Lt?ft.isCompressedCubeTexture?ft.image[0].mipmaps:ft.mipmaps:null,ye={shaderID:Ft,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:Et,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:pt,batching:In,batchingColor:In&&Q._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&Q.instanceColor!==null,instancingMorph:Ee&&Q.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:Qe,envMap:ln,envMapMode:ln&&ft.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?ue.length-1:null,envMapSize:Lt?ue[0].width:null,aoMap:$t,lightMap:ie,bumpMap:be,normalMap:Qt,displacementMap:en,emissiveMap:Fe,normalMapObjectSpace:Qt&&x.normalMapType===Gd,normalMapTangentSpace:Qt&&x.normalMapType===Sc,packedNormalMap:Qt&&x.normalMapType===Sc&&g1(x.normalMap.format),metalnessMap:pn,roughnessMap:un,anisotropy:Mn,anisotropyMap:Ht,clearcoat:et,clearcoatMap:k,clearcoatNormalMap:b,clearcoatRoughnessMap:lt,diffuseRoughness:Gn,diffuseRoughnessMap:Vt,dispersion:at,retroreflection:Bt,iridescence:Mt,iridescenceMap:Pt,iridescenceThicknessMap:Zt,sheen:Ln,sheenColorMap:re,sheenRoughnessMap:Tt,specularMap:Rt,specularColorMap:Jt,specularIntensityMap:K,transmission:Ge,transmissionMap:At,thicknessMap:St,gradientMap:te,opaque:x.transparent===!1&&x.blending===so&&x.alphaToCoverage===!1,alphaMap:Xt,alphaTest:se,alphaHash:De,combine:x.combine,mapUv:We&&d(x.map.channel),aoMapUv:$t&&d(x.aoMap.channel),lightMapUv:ie&&d(x.lightMap.channel),bumpMapUv:be&&d(x.bumpMap.channel),normalMapUv:Qt&&d(x.normalMap.channel),displacementMapUv:en&&d(x.displacementMap.channel),emissiveMapUv:Fe&&d(x.emissiveMap.channel),metalnessMapUv:pn&&d(x.metalnessMap.channel),roughnessMapUv:un&&d(x.roughnessMap.channel),anisotropyMapUv:Ht&&d(x.anisotropyMap.channel),clearcoatMapUv:k&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Vt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Pt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:re&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&d(x.sheenRoughnessMap.channel),specularMapUv:Rt&&d(x.specularMap.channel),specularColorMapUv:Jt&&d(x.specularColorMap.channel),specularIntensityMapUv:K&&d(x.specularIntensityMap.channel),transmissionMapUv:At&&d(x.transmissionMap.channel),thicknessMapUv:St&&d(x.thicknessMap.channel),alphaMapUv:Xt&&d(x.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Qt||Mn),vertexNormals:!!$.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!$.attributes.uv&&(We||Xt),fog:!!gt,useFog:x.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||$.attributes.normal===void 0&&Qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Se,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:it.filter(E=>E.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&xn.getTransfer(x.map.colorSpace)===Cn,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&xn.getTransfer(x.emissiveMap.colorSpace)===Cn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pi,flipSided:x.side===Ri,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:rn&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rn&&x.extensions.multiDraw===!0||In)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function C(x){let P=[];if(x.shaderID?P.push(x.shaderID):(P.push(x.customVertexShaderID),P.push(x.customFragmentShaderID)),x.defines!==void 0)for(let j in x.defines)P.push(j),P.push(x.defines[j]);return x.isRawShaderMaterial===!1&&(p(P,x),m(P,x),P.push(i.outputColorSpace)),P.push(x.customProgramCacheKey),P.join()}function p(x,P){x.push(P.precision),x.push(P.outputColorSpace),x.push(P.envMapMode),x.push(P.envMapPMREM),x.push(P.envMapMaxLod),x.push(P.envMapSize),x.push(P.mapUv),x.push(P.alphaMapUv),x.push(P.lightMapUv),x.push(P.aoMapUv),x.push(P.bumpMapUv),x.push(P.normalMapUv),x.push(P.displacementMapUv),x.push(P.emissiveMapUv),x.push(P.metalnessMapUv),x.push(P.roughnessMapUv),x.push(P.anisotropyMapUv),x.push(P.clearcoatMapUv),x.push(P.clearcoatNormalMapUv),x.push(P.clearcoatRoughnessMapUv),x.push(P.diffuseRoughnessMapUv),x.push(P.iridescenceMapUv),x.push(P.iridescenceThicknessMapUv),x.push(P.sheenColorMapUv),x.push(P.sheenRoughnessMapUv),x.push(P.specularMapUv),x.push(P.specularColorMapUv),x.push(P.specularIntensityMapUv),x.push(P.transmissionMapUv),x.push(P.thicknessMapUv),x.push(P.combine),x.push(P.fogExp2),x.push(P.sizeAttenuation),x.push(P.morphTargetsCount),x.push(P.numSunLights),x.push(P.numDirLights),x.push(P.numPointLights),x.push(P.numSpotLights),x.push(P.numSpotLightMaps),x.push(P.numHemiLights),x.push(P.numRectAreaLights),x.push(P.numSunLightShadows),x.push(P.numDirLightShadows),x.push(P.numPointLightShadows),x.push(P.numSpotLightShadows),x.push(P.numSpotLightShadowsWithMaps),x.push(P.numLightProbes),x.push(P.numLightProbeGrids),x.push(P.shadowMapType),x.push(P.toneMapping),x.push(P.numClippingPlanes),x.push(P.numClipIntersection),x.push(P.depthPacking)}function m(x,P){o.disableAll(),P.instancing&&o.enable(0),P.instancingColor&&o.enable(1),P.instancingMorph&&o.enable(2),P.matcap&&o.enable(3),P.envMap&&o.enable(4),P.normalMapObjectSpace&&o.enable(5),P.normalMapTangentSpace&&o.enable(6),P.clearcoat&&o.enable(7),P.iridescence&&o.enable(8),P.alphaTest&&o.enable(9),P.vertexColors&&o.enable(10),P.vertexAlphas&&o.enable(11),P.vertexUv1s&&o.enable(12),P.vertexUv2s&&o.enable(13),P.vertexUv3s&&o.enable(14),P.vertexTangents&&o.enable(15),P.anisotropy&&o.enable(16),P.alphaHash&&o.enable(17),P.batching&&o.enable(18),P.dispersion&&o.enable(19),P.retroreflection&&o.enable(24),P.diffuseRoughness&&o.enable(25),P.batchingColor&&o.enable(20),P.gradientMap&&o.enable(21),P.packedNormalMap&&o.enable(22),P.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),P.fog&&o.enable(0),P.useFog&&o.enable(1),P.flatShading&&o.enable(2),P.logarithmicDepthBuffer&&o.enable(3),P.reversedDepthBuffer&&o.enable(4),P.skinning&&o.enable(5),P.morphTargets&&o.enable(6),P.morphNormals&&o.enable(7),P.morphColors&&o.enable(8),P.premultipliedAlpha&&o.enable(9),P.shadowMapEnabled&&o.enable(10),P.doubleSided&&o.enable(11),P.flipSided&&o.enable(12),P.useDepthPacking&&o.enable(13),P.dithering&&o.enable(14),P.transmission&&o.enable(15),P.sheen&&o.enable(16),P.opaque&&o.enable(17),P.pointsUvs&&o.enable(18),P.decodeVideoTexture&&o.enable(19),P.decodeVideoTextureEmissive&&o.enable(20),P.alphaToCoverage&&o.enable(21),P.numLightProbeGrids>0&&o.enable(22),P.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let P=u[x.type],j;if(P){let q=gs[P];j=cf.clone(q.uniforms)}else j=x.uniforms;return j}function L(x,P){let j=h.get(P);return j!==void 0?++j.usedTimes:(j=new p1(i,P,x,s),c.push(j),h.set(P,j)),j}function M(x){if(--x.usedTimes===0){let P=c.indexOf(x);c[P]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function O(x){a.remove(x)}function F(){a.dispose()}return{getParameters:v,getProgramCacheKey:C,getUniforms:S,acquireProgram:L,releaseProgram:M,releaseShaderCache:O,programs:c,dispose:F}}function x1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,v,C,p,m){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:d,material:v,materialVariant:o(u),groupOrder:C,renderOrder:u.renderOrder,z:p,group:m},i[t]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=v,S.materialVariant=o(u),S.groupOrder=C,S.renderOrder=u.renderOrder,S.z=p,S.group=m),t++,S}function l(u,d,v,C,p,m,S){S.reversedDepth===!0&&(p=-p);let L=a(u,d,v,C,p,m);v.transmission>0?n.push(L):v.transparent===!0?s.push(L):e.push(L)}function c(u,d,v,C,p,m){let S=a(u,d,v,C,p,m);v.transmission>0?n.unshift(S):v.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,d){e.length>1&&e.sort(u||v1),n.length>1&&n.sort(d||Cf),s.length>1&&s.sort(d||Cf)}function f(){for(let u=t,d=i.length;u<d;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function y1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pf,i.set(n,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function M1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new xe};break;case"SpotLight":e={position:new X,direction:new X,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function S1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b1=0;function E1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w1(i){let t=new M1,e=S1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new Ne,o=new Ne;function a(c){let h=0,f=0,u=0;for(let it=0;it<9;it++)n.probe[it].set(0,0,0);let d=0,v=0,C=0,p=0,m=0,S=0,L=0,M=0,O=0,F=0,x=0,P=0,j=0,q=0;c.sort(E1);for(let it=0,gt=c.length;it<gt;it++){let $=c[it],dt=$.color,vt=$.intensity,ft=$.distance,Ft=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===js?Ft=$.shadow.map.texture:Ft=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)h+=dt.r*vt,f+=dt.g*vt,u+=dt.b*vt;else if($.isLightProbe){for(let pt=0;pt<9;pt++)n.probe[pt].addScaledVector($.sh.coefficients[pt],vt);q++}else if($.isSunLight){let pt=t.get($);if(pt.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let Ct=$.shadow,It=e.get($);It.shadowIntensity=Ct.intensity,It.shadowBias=Ct.bias,It.shadowNormalBias=Ct.normalBias,It.shadowRadius=Ct.radius,It.shadowMapSize.copy(Ct.mapSize).multiply(Ct.getFrameExtents()),n.sunShadow[v]=It,n.sunShadowMap[v]=Ft;let Se=Ct.getViewportCount();for(let Be=0;Be<Se;Be++)n.sunShadowMatrix[C+Be]=Ct.getMatrix(Be),n.sunShadowCascade[C+Be]=Ct._cascadeData[Be];C+=Se,v++}n.sun[d]=pt,d++}else if($.isDirectionalLight){let pt=t.get($);if(pt.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let Ct=$.shadow,It=e.get($);It.shadowIntensity=Ct.intensity,It.shadowBias=Ct.bias,It.shadowNormalBias=Ct.normalBias,It.shadowRadius=Ct.radius,It.shadowMapSize=Ct.mapSize,n.directionalShadow[p]=It,n.directionalShadowMap[p]=Ft,n.directionalShadowMatrix[p]=$.shadow.matrix,O++}n.directional[p]=pt,p++}else if($.isSpotLight){let pt=t.get($);pt.position.setFromMatrixPosition($.matrixWorld),pt.color.copy(dt).multiplyScalar(vt),pt.distance=ft,pt.coneCos=Math.cos($.angle),pt.penumbraCos=Math.cos($.angle*(1-$.penumbra)),pt.decay=$.decay,n.spot[S]=pt;let Ct=$.shadow;if($.map&&(n.spotLightMap[P]=$.map,P++,Ct.updateMatrices($),$.castShadow&&j++),n.spotLightMatrix[S]=Ct.matrix,$.castShadow){let It=e.get($);It.shadowIntensity=Ct.intensity,It.shadowBias=Ct.bias,It.shadowNormalBias=Ct.normalBias,It.shadowRadius=Ct.radius,It.shadowMapSize=Ct.mapSize,n.spotShadow[S]=It,n.spotShadowMap[S]=Ft,x++}S++}else if($.isRectAreaLight){let pt=t.get($);pt.color.copy(dt).multiplyScalar(vt),pt.halfWidth.set($.width*.5,0,0),pt.halfHeight.set(0,$.height*.5,0),n.rectArea[L]=pt,L++}else if($.isPointLight){let pt=t.get($);if(pt.color.copy($.color).multiplyScalar($.intensity),pt.distance=$.distance,pt.decay=$.decay,$.castShadow){let Ct=$.shadow,It=e.get($);It.shadowIntensity=Ct.intensity,It.shadowBias=Ct.bias,It.shadowNormalBias=Ct.normalBias,It.shadowRadius=Ct.radius,It.shadowMapSize=Ct.mapSize,It.shadowCameraNear=Ct.camera.near,It.shadowCameraFar=Ct.camera.far,n.pointShadow[m]=It,n.pointShadowMap[m]=Ft,n.pointShadowMatrix[m]=$.shadow.matrix,F++}n.point[m]=pt,m++}else if($.isHemisphereLight){let pt=t.get($);pt.skyColor.copy($.color).multiplyScalar(vt),pt.groundColor.copy($.groundColor).multiplyScalar(vt),n.hemi[M]=pt,M++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let Q=n.hash;(Q.sunLength!==d||Q.directionalLength!==p||Q.pointLength!==m||Q.spotLength!==S||Q.rectAreaLength!==L||Q.hemiLength!==M||Q.numSunShadows!==v||Q.numDirectionalShadows!==O||Q.numPointShadows!==F||Q.numSpotShadows!==x||Q.numSpotMaps!==P||Q.numLightProbes!==q)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=L,n.point.length=m,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=F,n.pointShadowMap.length=F,n.pointShadowMatrix.length=F,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+P-j,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=j,n.numLightProbes=q,Q.sunLength=d,Q.directionalLength=p,Q.pointLength=m,Q.spotLength=S,Q.rectAreaLength=L,Q.hemiLength=M,Q.numSunShadows=v,Q.numDirectionalShadows=O,Q.numPointShadows=F,Q.numSpotShadows=x,Q.numSpotMaps=P,Q.numLightProbes=q,n.version=b1++)}function l(c,h){let f=0,u=0,d=0,v=0,C=0,p=0,m=h.matrixWorldInverse;for(let S=0,L=c.length;S<L;S++){let M=c[S];if(M.isSunLight){let O=n.sun[f];O.direction.setFromMatrixPosition(M.matrixWorld),O.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let O=n.directional[u];O.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(m),u++}else if(M.isSpotLight){let O=n.spot[v];O.position.setFromMatrixPosition(M.matrixWorld),O.position.applyMatrix4(m),O.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(m),v++}else if(M.isRectAreaLight){let O=n.rectArea[C];O.position.setFromMatrixPosition(M.matrixWorld),O.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),O.halfWidth.set(M.width*.5,0,0),O.halfHeight.set(0,M.height*.5,0),O.halfWidth.applyMatrix4(o),O.halfHeight.applyMatrix4(o),C++}else if(M.isPointLight){let O=n.point[d];O.position.setFromMatrixPosition(M.matrixWorld),O.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let O=n.hemi[p];O.direction.setFromMatrixPosition(M.matrixWorld),O.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function If(i){let t=new w1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function T1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new If(i),t.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var A1=`void main() {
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
}`,C1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],P1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Lf=new Ne,ga=new X,su=new X;function I1(i,t,e){let n=new Hs,s=new zt,r=new zt,o=new Bn,a=new Ws,l=new bl,c={},h=e.maxTextureSize,f={[$s]:Ri,[Ri]:$s,[pi]:pi},u=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:A1,fragmentShader:R1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new mn;v.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new li(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let m=this.type;this.render=function(F,x,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||F.length===0)return;this.type===yd&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let j=i.getRenderTarget(),q=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),it=i.state;it.setBlending(hr),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let gt=m!==this.type;gt&&x.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(dt=>dt.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,dt=F.length;$<dt;$++){let vt=F[$],ft=vt.shadow;if(ft===void 0){Ke("WebGLShadowMap:",vt,"has no shadow.");continue}if(ft.autoUpdate===!1&&ft.needsUpdate===!1)continue;s.copy(ft.mapSize);let Ft=ft.getFrameExtents();s.multiply(Ft),r.copy(ft.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ft.x),s.x=r.x*Ft.x,ft.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ft.y),s.y=r.y*Ft.y,ft.mapSize.y=r.y));let pt=i.state.buffers.depth.getReversed();if(ft.camera._reversedDepth=pt,ft.map===null||gt===!0){if(ft.map!==null&&(ft.map.depthTexture!==null&&(ft.map.depthTexture.dispose(),ft.map.depthTexture=null),ft.map.dispose()),this.type===io){if(vt.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ft.map=new Ti(s.x,s.y,{format:js,type:os,minFilter:oi,magFilter:oi,generateMipmaps:!1}),ft.map.texture.name=vt.name+".shadowMap",ft.map.depthTexture=new ss(s.x,s.y,Ki),ft.map.depthTexture.name=vt.name+".shadowMapDepth",ft.map.depthTexture.format=As,ft.map.depthTexture.compareFunction=null,ft.map.depthTexture.minFilter=Wn,ft.map.depthTexture.magFilter=Wn}else vt.isPointLight?(ft.map=new xa(s.x),ft.map.depthTexture=new zo(s.x,Hi)):(ft.map=new Ti(s.x,s.y),ft.map.depthTexture=new ss(s.x,s.y,Hi)),ft.map.depthTexture.name=vt.name+".shadowMap",ft.map.depthTexture.format=As,this.type===aa?(ft.map.depthTexture.compareFunction=pt?Xh:Wh,ft.map.depthTexture.minFilter=oi,ft.map.depthTexture.magFilter=oi):(ft.map.depthTexture.compareFunction=null,ft.map.depthTexture.minFilter=Wn,ft.map.depthTexture.magFilter=Wn);ft.camera.updateProjectionMatrix()}ft.map.isWebGLCubeRenderTarget!==!0&&(ft.map.width!==s.x||ft.map.height!==s.y)&&ft.map.setSize(s.x,s.y);let Ct=ft.map.isWebGLCubeRenderTarget?6:ft.getViewportCount();vt.isPointLight!==!0&&ft.updateMatrices(vt,P);let It=(ft.camera.layers.mask&4294967294)!==0?ft.camera.layers:P.layers;for(let Se=0;Se<Ct;Se++){let Be=ft.getCamera(Se);if(vt.isPointLight){let Et=ft.camera,he=ft.matrix,Ae=vt.distance||Et.far;Ae!==Et.far&&(Et.far=Ae,Et.updateProjectionMatrix()),ga.setFromMatrixPosition(vt.matrixWorld),Et.position.copy(ga),su.copy(Et.position),su.add(C1[Se]),Et.up.copy(P1[Se]),Et.lookAt(su),Et.updateMatrixWorld(),he.makeTranslation(-ga.x,-ga.y,-ga.z),Lf.multiplyMatrices(Et.projectionMatrix,Et.matrixWorldInverse),ft._frustum.setFromProjectionMatrix(Lf,Et.coordinateSystem,Et.reversedDepth)}if(ft.map.isWebGLCubeRenderTarget)i.setRenderTarget(ft.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(ft.map),i.clear());let Et=ft.getViewport(Se);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),it.viewport(o)}n=ft.getFrustum(Se),M(x,P,Be,vt,It,this.type)}ft.isPointLightShadow!==!0&&this.type===io&&S(ft,P),ft.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(j,q,Q)};function S(F,x){let P=t.update(C);u.defines.VSM_SAMPLES!==F.blurSamples&&(u.defines.VSM_SAMPLES=F.blurSamples,d.defines.VSM_SAMPLES=F.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),F.mapPass===null?F.mapPass=new Ti(s.x,s.y,{format:js,type:os}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),u.uniforms.shadow_pass.value=F.map.depthTexture,u.uniforms.resolution.value.set(F.map.width,F.map.height),u.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(x,null,P,u,C,null),d.uniforms.shadow_pass.value=F.mapPass.texture,d.uniforms.resolution.value.set(F.map.width,F.map.height),d.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(x,null,P,d,C,null)}function L(F,x,P,j){let q=null,Q=P.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(Q!==void 0)q=Q;else if(q=P.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let it=q.uuid,gt=x.uuid,$=c[it];$===void 0&&($={},c[it]=$);let dt=$[gt];dt===void 0&&(dt=q.clone(),$[gt]=dt,x.addEventListener("dispose",O)),q=dt}if(q.visible=x.visible,q.wireframe=x.wireframe,j===io?q.side=x.shadowSide!==null?x.shadowSide:x.side:q.side=x.shadowSide!==null?x.shadowSide:f[x.side],q.alphaMap=x.alphaMap,q.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,q.map=x.map,q.clipShadows=x.clipShadows,q.clippingPlanes=x.clippingPlanes,q.clipIntersection=x.clipIntersection,q.displacementMap=x.displacementMap,q.displacementScale=x.displacementScale,q.displacementBias=x.displacementBias,q.wireframeLinewidth=x.wireframeLinewidth,q.linewidth=x.linewidth,P.isPointLight===!0&&q.isMeshDistanceMaterial===!0){let it=i.properties.get(q);it.light=P}return q}function M(F,x,P,j,q,Q){if(F.visible===!1)return;if(F.layers.test(q)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&Q===io)&&(!F.frustumCulled||F.intersectsFrustum(n))){F.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,F.matrixWorld);let $=t.update(F),dt=F.material;if(Array.isArray(dt)){let vt=$.groups;for(let ft=0,Ft=vt.length;ft<Ft;ft++){let pt=vt[ft],Ct=dt[pt.materialIndex];if(Ct&&Ct.visible){let It=L(F,Ct,j,Q);F.onBeforeShadow(i,F,x,P,$,It,pt),i.renderBufferDirect(P,null,$,It,F,pt),F.onAfterShadow(i,F,x,P,$,It,pt)}}}else if(dt.visible){let vt=L(F,dt,j,Q);F.onBeforeShadow(i,F,x,P,$,vt,null),i.renderBufferDirect(P,null,$,vt,F,null),F.onAfterShadow(i,F,x,P,$,vt,null)}}let gt=F.children;for(let $=0,dt=gt.length;$<dt;$++)M(gt[$],x,P,j,q,Q)}function O(F){F.target.removeEventListener("dispose",O);for(let P in c){let j=c[P],q=F.target.uuid;q in j&&(j[q].dispose(),delete j[q])}}}function L1(i,t){function e(){let K=!1,At=new Bn,St=null,te=new Bn(0,0,0,0);return{setMask:function(Xt){St!==Xt&&!K&&(i.colorMask(Xt,Xt,Xt,Xt),St=Xt)},setLocked:function(Xt){K=Xt},setClear:function(Xt,se,De,rn,kt){kt===!0&&(Xt*=rn,se*=rn,De*=rn),At.set(Xt,se,De,rn),te.equals(At)===!1&&(i.clearColor(Xt,se,De,rn),te.copy(At))},reset:function(){K=!1,St=null,te.set(-1,0,0,0)}}}function n(){let K=!1,At=!1,St=null,te=null,Xt=null;return{setReversed:function(se){if(At!==se){let De=t.get("EXT_clip_control");se?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),At=se;let rn=Xt;Xt=null,this.setClear(rn)}},getReversed:function(){return At},setTest:function(se){se?le(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(se){St!==se&&!K&&(i.depthMask(se),St=se)},setFunc:function(se){if(At&&(se=tf[se]),te!==se){switch(se){case sl:i.depthFunc(i.NEVER);break;case kr:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=se}},setLocked:function(se){K=se},setClear:function(se){Xt!==se&&(Xt=se,At&&(se=1-se),i.clearDepth(se))},reset:function(){K=!1,St=null,te=null,Xt=null,At=!1}}}function s(){let K=!1,At=null,St=null,te=null,Xt=null,se=null,De=null,rn=null,kt=null;return{setTest:function(ue){K||(ue?le(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(ue){At!==ue&&!K&&(i.stencilMask(ue),At=ue)},setFunc:function(ue,ye,E){(St!==ue||te!==ye||Xt!==E)&&(i.stencilFunc(ue,ye,E),St=ue,te=ye,Xt=E)},setOp:function(ue,ye,E){(se!==ue||De!==ye||rn!==E)&&(i.stencilOp(ue,ye,E),se=ue,De=ye,rn=E)},setLocked:function(ue){K=ue},setClear:function(ue){kt!==ue&&(i.clearStencil(ue),kt=ue)},reset:function(){K=!1,At=null,St=null,te=null,Xt=null,se=null,De=null,rn=null,kt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,v=[],C=null,p=!1,m=null,S=null,L=null,M=null,O=null,F=null,x=null,P=new xe(0,0,0),j=0,q=!1,Q=null,it=null,gt=null,$=null,dt=null,vt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ft=!1,Ft=0,pt=i.getParameter(i.VERSION);pt.indexOf("WebGL")!==-1?(Ft=parseFloat(/^WebGL (\d)/.exec(pt)[1]),ft=Ft>=1):pt.indexOf("OpenGL ES")!==-1&&(Ft=parseFloat(/^OpenGL ES (\d)/.exec(pt)[1]),ft=Ft>=2);let Ct=null,It={},Se=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Et=new Bn().fromArray(Se),he=new Bn().fromArray(Be);function Ae(K,At,St,te){let Xt=new Uint8Array(4),se=i.createTexture();i.bindTexture(K,se),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<St;De++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(At+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return se}let Ue={};Ue[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(Vr),be(!1),Qt(Eh),le(i.CULL_FACE),$t(hr);function le(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function Ee(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function In(K,At){return u[K]!==At?(i.bindFramebuffer(K,At),u[K]=At,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function We(K,At){let St=v,te=!1;if(K){St=d.get(At),St===void 0&&(St=[],d.set(At,St));let Xt=K.textures;if(St.length!==Xt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let se=0,De=Xt.length;se<De;se++)St[se]=i.COLOR_ATTACHMENT0+se;St.length=Xt.length,te=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,te=!0);te&&i.drawBuffers(St)}function Qe(K){return C!==K?(i.useProgram(K),C=K,!0):!1}let ln={[ur]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};ln[Ed]=i.MIN,ln[wd]=i.MAX;let Lt={[Td]:i.ZERO,[Ad]:i.ONE,[Rd]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Ld]:i.DST_COLOR,[Pd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Id]:i.ONE_MINUS_DST_ALPHA,[Ud]:i.CONSTANT_COLOR,[Fd]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[Bd]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(K,At,St,te,Xt,se,De,rn,kt,ue){if(K===hr){p===!0&&(Ee(i.BLEND),p=!1);return}if(p===!1&&(le(i.BLEND),p=!0),K!==Md){if(K!==m||ue!==q){if((S!==ur||O!==ur)&&(i.blendEquation(i.FUNC_ADD),S=ur,O=ur),ue)switch(K){case so:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",K);break}else switch(K){case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",K);break}L=null,M=null,F=null,x=null,P.set(0,0,0),j=0,m=K,q=ue}return}Xt=Xt||At,se=se||St,De=De||te,(At!==S||Xt!==O)&&(i.blendEquationSeparate(ln[At],ln[Xt]),S=At,O=Xt),(St!==L||te!==M||se!==F||De!==x)&&(i.blendFuncSeparate(Lt[St],Lt[te],Lt[se],Lt[De]),L=St,M=te,F=se,x=De),(rn.equals(P)===!1||kt!==j)&&(i.blendColor(rn.r,rn.g,rn.b,kt),P.copy(rn),j=kt),m=K,q=!1}function ie(K,At){K.side===pi?Ee(i.CULL_FACE):le(i.CULL_FACE);let St=K.side===Ri;At&&(St=!St),be(St),K.blending===so&&K.transparent===!1?$t(hr):$t(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let te=K.stencilWrite;a.setTest(te),te&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Fe(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(K){Q!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),Q=K)}function Qt(K){K!==xd?(le(i.CULL_FACE),K!==it&&(K===Eh?i.cullFace(i.BACK):K===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),it=K}function en(K){K!==gt&&(ft&&i.lineWidth(K),gt=K)}function Fe(K,At,St){K?(le(i.POLYGON_OFFSET_FILL),($!==At||dt!==St)&&($=At,dt=St,o.getReversed()&&(At=-At,St=-St),i.polygonOffset(At,St))):Ee(i.POLYGON_OFFSET_FILL)}function pn(K){K?le(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function un(K){K===void 0&&(K=i.TEXTURE0+vt-1),Ct!==K&&(i.activeTexture(K),Ct=K)}function Mn(K,At,St){St===void 0&&(Ct===null?St=i.TEXTURE0+vt-1:St=Ct);let te=It[St];te===void 0&&(te={type:void 0,texture:void 0},It[St]=te),(te.type!==K||te.texture!==At)&&(Ct!==St&&(i.activeTexture(St),Ct=St),i.bindTexture(K,At||Ue[K]),te.type=K,te.texture=At)}function et(){let K=It[Ct];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Gn(){try{i.compressedTexImage2D(...arguments)}catch(K){$e("WebGLState:",K)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(K){$e("WebGLState:",K)}}function Bt(){try{i.texSubImage2D(...arguments)}catch(K){$e("WebGLState:",K)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(K){$e("WebGLState:",K)}}function Ln(){try{i.compressedTexSubImage2D(...arguments)}catch(K){$e("WebGLState:",K)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(K){$e("WebGLState:",K)}}function Ht(){try{i.texStorage2D(...arguments)}catch(K){$e("WebGLState:",K)}}function k(){try{i.texStorage3D(...arguments)}catch(K){$e("WebGLState:",K)}}function b(){try{i.texImage2D(...arguments)}catch(K){$e("WebGLState:",K)}}function lt(){try{i.texImage3D(...arguments)}catch(K){$e("WebGLState:",K)}}function Vt(K){return f[K]!==void 0?f[K]:i.getParameter(K)}function Pt(K,At){f[K]!==At&&(i.pixelStorei(K,At),f[K]=At)}function Zt(K){Et.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),Et.copy(K))}function re(K){he.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),he.copy(K))}function Tt(K,At){let St=c.get(At);St===void 0&&(St=new WeakMap,c.set(At,St));let te=St.get(K);te===void 0&&(te=i.getUniformBlockIndex(At,K.name),i.uniformBlockBinding(At,te,te),St.set(K,te))}function Rt(K,At,St){let Xt=c.get(At).get(K);l[Xt]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Xt,St),l[Xt]=St)}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Ct=null,It={},u={},l={},d=new WeakMap,v=[],C=null,p=!1,m=null,S=null,L=null,M=null,O=null,F=null,x=null,P=new xe(0,0,0),j=0,q=!1,Q=null,it=null,gt=null,$=null,dt=null,Et.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Ee,bindFramebuffer:In,drawBuffers:We,useProgram:Qe,setBlending:$t,setMaterial:ie,setFlipSided:be,setCullFace:Qt,setLineWidth:en,setPolygonOffset:Fe,setScissorTest:pn,activeTexture:un,bindTexture:Mn,unbindTexture:et,compressedTexImage2D:Gn,compressedTexImage3D:at,texImage2D:b,texImage3D:lt,pixelStorei:Pt,getParameter:Vt,updateUBOMapping:Tt,uniformBlockBinding:Rt,texStorage2D:Ht,texStorage3D:k,texSubImage2D:Bt,texSubImage3D:Mt,compressedTexSubImage2D:Ln,compressedTexSubImage3D:Ge,scissor:Zt,viewport:re,reset:Jt}}function D1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,f=new Set,u,d=new WeakMap,v=new Set,C=new FinalizationRegistry(k=>v.delete(k)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,b){return p?new OffscreenCanvas(k,b):Do("canvas")}function S(k,b,lt){let Vt=1,Pt=Ht(k);if((Pt.width>lt||Pt.height>lt)&&(Vt=lt/Math.max(Pt.width,Pt.height)),Vt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Zt=Math.floor(Vt*Pt.width),re=Math.floor(Vt*Pt.height);u===void 0&&(u=m(Zt,re));let Tt=b?m(Zt,re):u;return Tt.width=Zt,Tt.height=re,Tt.getContext("2d").drawImage(k,0,0,Zt,re),Ke("WebGLRenderer: Texture has been resized from ("+Pt.width+"x"+Pt.height+") to ("+Zt+"x"+re+")."),Tt}else return"data"in k&&Ke("WebGLRenderer: Image in DataTexture is too big ("+Pt.width+"x"+Pt.height+")."),k;return k}function L(k){return k.generateMipmaps}function M(k){i.generateMipmap(k)}function O(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(k,b,lt,Vt,Pt,Zt=!1){if(k!==null){if(i[k]!==void 0)return i[k];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let re;Vt&&(re=t.get("EXT_texture_norm16"),re||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Tt=b;if(b===i.RED&&(lt===i.FLOAT&&(Tt=i.R32F),lt===i.HALF_FLOAT&&(Tt=i.R16F),lt===i.UNSIGNED_BYTE&&(Tt=i.R8),lt===i.UNSIGNED_SHORT&&re&&(Tt=re.R16_EXT),lt===i.SHORT&&re&&(Tt=re.R16_SNORM_EXT)),b===i.RED_INTEGER&&(lt===i.UNSIGNED_BYTE&&(Tt=i.R8UI),lt===i.UNSIGNED_SHORT&&(Tt=i.R16UI),lt===i.UNSIGNED_INT&&(Tt=i.R32UI),lt===i.BYTE&&(Tt=i.R8I),lt===i.SHORT&&(Tt=i.R16I),lt===i.INT&&(Tt=i.R32I)),b===i.RG&&(lt===i.FLOAT&&(Tt=i.RG32F),lt===i.HALF_FLOAT&&(Tt=i.RG16F),lt===i.UNSIGNED_BYTE&&(Tt=i.RG8),lt===i.UNSIGNED_SHORT&&re&&(Tt=re.RG16_EXT),lt===i.SHORT&&re&&(Tt=re.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(lt===i.UNSIGNED_BYTE&&(Tt=i.RG8UI),lt===i.UNSIGNED_SHORT&&(Tt=i.RG16UI),lt===i.UNSIGNED_INT&&(Tt=i.RG32UI),lt===i.BYTE&&(Tt=i.RG8I),lt===i.SHORT&&(Tt=i.RG16I),lt===i.INT&&(Tt=i.RG32I)),b===i.RGB_INTEGER&&(lt===i.UNSIGNED_BYTE&&(Tt=i.RGB8UI),lt===i.UNSIGNED_SHORT&&(Tt=i.RGB16UI),lt===i.UNSIGNED_INT&&(Tt=i.RGB32UI),lt===i.BYTE&&(Tt=i.RGB8I),lt===i.SHORT&&(Tt=i.RGB16I),lt===i.INT&&(Tt=i.RGB32I)),b===i.RGBA_INTEGER&&(lt===i.UNSIGNED_BYTE&&(Tt=i.RGBA8UI),lt===i.UNSIGNED_SHORT&&(Tt=i.RGBA16UI),lt===i.UNSIGNED_INT&&(Tt=i.RGBA32UI),lt===i.BYTE&&(Tt=i.RGBA8I),lt===i.SHORT&&(Tt=i.RGBA16I),lt===i.INT&&(Tt=i.RGBA32I)),b===i.RGB&&(lt===i.UNSIGNED_SHORT&&re&&(Tt=re.RGB16_EXT),lt===i.SHORT&&re&&(Tt=re.RGB16_SNORM_EXT),lt===i.UNSIGNED_INT_5_9_9_9_REV&&(Tt=i.RGB9_E5),lt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Tt=i.R11F_G11F_B10F)),b===i.RGBA){let Rt=Zt?Lo:xn.getTransfer(Pt);lt===i.FLOAT&&(Tt=i.RGBA32F),lt===i.HALF_FLOAT&&(Tt=i.RGBA16F),lt===i.UNSIGNED_BYTE&&(Tt=Rt===Cn?i.SRGB8_ALPHA8:i.RGBA8),lt===i.UNSIGNED_SHORT&&re&&(Tt=re.RGBA16_EXT),lt===i.SHORT&&re&&(Tt=re.RGBA16_SNORM_EXT),lt===i.UNSIGNED_SHORT_4_4_4_4&&(Tt=i.RGBA4),lt===i.UNSIGNED_SHORT_5_5_5_1&&(Tt=i.RGB5_A1)}return(Tt===i.R16F||Tt===i.R32F||Tt===i.RG16F||Tt===i.RG32F||Tt===i.RGBA16F||Tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}function x(k,b){let lt;return k?b===null||b===Hi||b===fr?lt=i.DEPTH24_STENCIL8:b===Ki?lt=i.DEPTH32F_STENCIL8:b===ao&&(lt=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===fr?lt=i.DEPTH_COMPONENT24:b===Ki?lt=i.DEPTH_COMPONENT32F:b===ao&&(lt=i.DEPTH_COMPONENT16),lt}function P(k,b){return L(k)===!0||k.isFramebufferTexture&&k.minFilter!==Wn&&k.minFilter!==oi?Math.log2(Math.max(b.width,b.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?b.mipmaps.length:1}function j(k){let b=new WeakRef(k);n.get(k).__ref=b,v.add(b),C.register(k,b,b)}function q(k){let b=n.get(k).__ref;b!==void 0&&(v.delete(b),C.unregister(b))}function Q(k){gt(k.target)}function it(k){$(k.target)}function gt(k){k.removeEventListener("dispose",Q),q(k),vt(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&f.delete(k)}function $(k){k.removeEventListener("dispose",it),q(k),Ft(k)}function dt(){for(let k of v){let b=k.deref();b!==void 0&&(b.isRenderTarget===!0?$(b):gt(b))}v.clear(),f.clear()}function vt(k){let b=n.get(k);if(b.__webglInit===void 0)return;let lt=k.source,Vt=d.get(lt);if(Vt){let Pt=Vt[b.__cacheKey];Pt.usedTimes--,Pt.usedTimes===0&&ft(k),Object.keys(Vt).length===0&&d.delete(lt)}n.remove(k)}function ft(k){let b=n.get(k);i.deleteTexture(b.__webglTexture);let lt=k.source,Vt=d.get(lt);delete Vt[b.__cacheKey],o.memory.textures--}function Ft(k){let b=n.get(k);b.__depthDisposeCallback&&b.__depthDisposeCallback();let lt=k.depthTexture;if(lt&&lt.renderTarget===k&&gt(lt),k.isWebGLCubeRenderTarget)for(let Pt=0;Pt<6;Pt++){if(Array.isArray(b.__webglFramebuffer[Pt]))for(let Zt=0;Zt<b.__webglFramebuffer[Pt].length;Zt++)i.deleteFramebuffer(b.__webglFramebuffer[Pt][Zt]);else i.deleteFramebuffer(b.__webglFramebuffer[Pt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Pt])}else{if(Array.isArray(b.__webglFramebuffer))for(let Pt=0;Pt<b.__webglFramebuffer.length;Pt++)i.deleteFramebuffer(b.__webglFramebuffer[Pt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Pt=0;Pt<b.__webglColorRenderbuffer.length;Pt++)b.__webglColorRenderbuffer[Pt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Pt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Vt=k.textures;for(let Pt=0,Zt=Vt.length;Pt<Zt;Pt++){let re=n.get(Vt[Pt]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(Vt[Pt])}n.remove(k)}let pt=0;function Ct(){pt=0}function It(){return pt}function Se(k){pt=k}function Be(){let k=pt;return k>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),pt+=1,k}function Et(k){let b=[];return b.push(k.wrapS),b.push(k.wrapT),b.push(k.wrapR||0),b.push(k.magFilter),b.push(k.minFilter),b.push(k.anisotropy),b.push(k.internalFormat),b.push(k.format),b.push(k.type),b.push(k.generateMipmaps),b.push(k.mipmapsAutoUpdate),b.push(k.premultiplyAlpha),b.push(k.flipY),b.push(k.unpackAlignment),b.push(k.colorSpace),b.join()}function he(k,b){let lt=n.get(k);if(k.isVideoTexture&&Ln(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&lt.__version!==k.version){let Vt=k.image;if(Vt===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Vt.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(lt,k,b);return}}else k.isExternalTexture&&(lt.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture,i.TEXTURE0+b)}function Ae(k,b){let lt=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&lt.__version!==k.version){ie(lt,k,b);return}else k.isExternalTexture&&(lt.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,lt.__webglTexture,i.TEXTURE0+b)}function Ue(k,b){let lt=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&lt.__version!==k.version){ie(lt,k,b);return}e.bindTexture(i.TEXTURE_3D,lt.__webglTexture,i.TEXTURE0+b)}function le(k,b){let lt=n.get(k);if(k.version>0&&lt.__version!==k.version){be(lt,k,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture,i.TEXTURE0+b)}let Ee={[Gr]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},In={[Wn]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Ol]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},We={[Xd]:i.NEVER,[qh]:i.ALWAYS,[qd]:i.LESS,[Wh]:i.LEQUAL,[Yd]:i.EQUAL,[Xh]:i.GEQUAL,[Zd]:i.GREATER,[Jd]:i.NOTEQUAL};function Qe(k,b){if(b.type===Ki&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===oi||b.magFilter===Ol||b.magFilter===ca||b.magFilter===rs||b.minFilter===oi||b.minFilter===Ol||b.minFilter===ca||b.minFilter===rs)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,Ee[b.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,Ee[b.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,Ee[b.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,In[b.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,In[b.minFilter]),b.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,We[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wn||b.minFilter!==ca&&b.minFilter!==rs||b.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ln(k,b){let lt=!1;k.__webglInit===void 0&&(k.__webglInit=!0,b.addEventListener("dispose",Q),j(b));let Vt=b.source,Pt=d.get(Vt);Pt===void 0&&(Pt={},d.set(Vt,Pt));let Zt=Et(b);if(Zt!==k.__cacheKey){Pt[Zt]===void 0&&(Pt[Zt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,lt=!0),Pt[Zt].usedTimes++;let re=Pt[k.__cacheKey];re!==void 0&&(Pt[k.__cacheKey].usedTimes--,re.usedTimes===0&&ft(b)),k.__cacheKey=Zt,k.__webglTexture=Pt[Zt].texture}return lt}function Lt(k,b,lt){return Math.floor(Math.floor(k/lt)/b)}function $t(k,b,lt,Vt){let Zt=k.updateRanges;if(Zt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,lt,Vt,b.data);else{Zt.sort((K,At)=>K.start-At.start);let re=0;for(let K=1;K<Zt.length;K++){let At=Zt[re],St=Zt[K],te=At.start+At.count,Xt=Lt(St.start,b.width,4),se=Lt(At.start,b.width,4);St.start<=te+1&&Xt===se&&Lt(St.start+St.count-1,b.width,4)===Xt?At.count=Math.max(At.count,St.start+St.count-At.start):(++re,Zt[re]=St)}Zt.length=re+1;let Tt=e.getParameter(i.UNPACK_ROW_LENGTH),Rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Jt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let K=0,At=Zt.length;K<At;K++){let St=Zt[K],te=Math.floor(St.start/4),Xt=Math.ceil(St.count/4),se=te%b.width,De=Math.floor(te/b.width),rn=Xt,kt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,De),e.texSubImage2D(i.TEXTURE_2D,0,se,De,rn,kt,lt,Vt,b.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt)}}function ie(k,b,lt){let Vt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Vt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Vt=i.TEXTURE_3D);let Pt=ln(k,b),Zt=b.source;e.bindTexture(Vt,k.__webglTexture,i.TEXTURE0+lt);let re=n.get(Zt);if(Zt.version!==re.__version||Pt===!0){if(e.activeTexture(i.TEXTURE0+lt),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let kt=xn.getPrimaries(xn.workingColorSpace),ue=b.colorSpace===$i?null:xn.getPrimaries(b.colorSpace),ye=b.colorSpace===$i||kt===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Rt=S(b.image,!1,s.maxTextureSize);Rt=Ge(b,Rt);let Jt=r.convert(b.format,b.colorSpace),K=r.convert(b.type),At=F(b.internalFormat,Jt,K,b.normalized,b.colorSpace,b.isVideoTexture);Qe(Vt,b);let St,te=b.mipmaps,Xt=b.isVideoTexture!==!0,se=re.__version===void 0||Pt===!0,De=Zt.dataReady,rn=P(b,Rt);if(b.isDepthTexture)At=x(b.format===Ps,b.type),se&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,At,Rt.width,Rt.height):e.texImage2D(i.TEXTURE_2D,0,At,Rt.width,Rt.height,0,Jt,K,null));else if(b.isDataTexture)if(te.length>0){Xt&&se&&e.texStorage2D(i.TEXTURE_2D,rn,At,te[0].width,te[0].height);for(let kt=0,ue=te.length;kt<ue;kt++)St=te[kt],Xt?De&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,St.width,St.height,Jt,K,St.data):e.texImage2D(i.TEXTURE_2D,kt,At,St.width,St.height,0,Jt,K,St.data);b.generateMipmaps=!1}else Xt?(se&&e.texStorage2D(i.TEXTURE_2D,rn,At,Rt.width,Rt.height),De&&$t(b,Rt,Jt,K)):e.texImage2D(i.TEXTURE_2D,0,At,Rt.width,Rt.height,0,Jt,K,Rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rn,At,te[0].width,te[0].height,Rt.depth);for(let kt=0,ue=te.length;kt<ue;kt++)if(St=te[kt],b.format!==as)if(Jt!==null)if(Xt){if(De)if(b.layerUpdates.size>0){let ye=nu(St.width,St.height,b.format,b.type);for(let E of b.layerUpdates){let Oe=St.data.subarray(E*ye/St.data.BYTES_PER_ELEMENT,(E+1)*ye/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,E,St.width,St.height,1,Jt,Oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,St.width,St.height,Rt.depth,Jt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,kt,At,St.width,St.height,Rt.depth,0,St.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?De&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,St.width,St.height,Rt.depth,Jt,K,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,kt,At,St.width,St.height,Rt.depth,0,Jt,K,St.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Xt&&se&&e.texStorage2D(i.TEXTURE_2D,rn,At,te[0].width,te[0].height);for(let kt=0,ue=te.length;kt<ue;kt++)St=te[kt],b.format!==as?Jt!==null?Xt?De&&e.compressedTexSubImage2D(i.TEXTURE_2D,kt,0,0,St.width,St.height,Jt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,kt,At,St.width,St.height,0,St.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?De&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,St.width,St.height,Jt,K,St.data):e.texImage2D(i.TEXTURE_2D,kt,At,St.width,St.height,0,Jt,K,St.data)}else if(b.isDataArrayTexture)if(Xt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rn,At,Rt.width,Rt.height,Rt.depth),De)if(b.layerUpdates.size>0){let kt=nu(Rt.width,Rt.height,b.format,b.type);for(let ue of b.layerUpdates){let ye=Rt.data.subarray(ue*kt/Rt.data.BYTES_PER_ELEMENT,(ue+1)*kt/Rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,Rt.width,Rt.height,1,Jt,K,ye)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Jt,K,Rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,Rt.width,Rt.height,Rt.depth,0,Jt,K,Rt.data);else if(b.isData3DTexture)Xt?(se&&e.texStorage3D(i.TEXTURE_3D,rn,At,Rt.width,Rt.height,Rt.depth),De&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Jt,K,Rt.data)):e.texImage3D(i.TEXTURE_3D,0,At,Rt.width,Rt.height,Rt.depth,0,Jt,K,Rt.data);else if(b.isFramebufferTexture){if(se)if(Xt)e.texStorage2D(i.TEXTURE_2D,rn,At,Rt.width,Rt.height);else{let kt=Rt.width,ue=Rt.height;for(let ye=0;ye<rn;ye++)e.texImage2D(i.TEXTURE_2D,ye,At,kt,ue,0,Jt,K,null),kt>>=1,ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let kt=i.canvas;if(kt.hasAttribute("layoutsubtree")||kt.setAttribute("layoutsubtree","true"),Rt.parentNode!==kt){kt.appendChild(Rt),f.add(b),kt.onpaint=ue=>{let ye=ue.changedElements;for(let E of f)ye.includes(E.image)&&(E.needsUpdate=!0)},kt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Rt);else{let ye=i.RGBA,E=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,E,Oe,Rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(Xt&&se){let kt=Ht(te[0]);e.texStorage2D(i.TEXTURE_2D,rn,At,kt.width,kt.height)}for(let kt=0,ue=te.length;kt<ue;kt++)St=te[kt],Xt?De&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,Jt,K,St):e.texImage2D(i.TEXTURE_2D,kt,At,Jt,K,St);b.generateMipmaps=!1}else if(Xt){if(se){let kt=Ht(Rt);e.texStorage2D(i.TEXTURE_2D,rn,At,kt.width,kt.height)}De&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Jt,K,Rt)}else e.texImage2D(i.TEXTURE_2D,0,At,Jt,K,Rt);L(b)&&b.mipmapsAutoUpdate===!0&&M(Vt),re.__version=Zt.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version}function be(k,b,lt){if(b.image.length!==6)return;let Vt=ln(k,b),Pt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+lt);let Zt=n.get(Pt);if(Pt.version!==Zt.__version||Vt===!0){e.activeTexture(i.TEXTURE0+lt);let re=xn.getPrimaries(xn.workingColorSpace),Tt=b.colorSpace===$i?null:xn.getPrimaries(b.colorSpace),Rt=b.colorSpace===$i||re===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,K=b.image[0]&&b.image[0].isDataTexture,At=[];for(let E=0;E<6;E++)!Jt&&!K?At[E]=S(b.image[E],!0,s.maxCubemapSize):At[E]=K?b.image[E].image:b.image[E],At[E]=Ge(b,At[E]);let St=At[0],te=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type),se=F(b.internalFormat,te,Xt,b.normalized,b.colorSpace),De=b.isVideoTexture!==!0,rn=Zt.__version===void 0||Vt===!0,kt=Pt.dataReady,ue=P(b,St);Qe(i.TEXTURE_CUBE_MAP,b);let ye;if(b.isDepthTexture){if(se=x(b.format===Ps,b.type),rn)if(De)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,St.width,St.height);else for(let E=0;E<6;E++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,se,St.width,St.height,0,te,Xt,null)}else if(Jt){De&&rn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,se,St.width,St.height);for(let E=0;E<6;E++){ye=At[E].mipmaps;for(let Oe=0;Oe<ye.length;Oe++){let jn=ye[Oe];b.format!==as?te!==null?De?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,Oe,0,0,jn.width,jn.height,te,jn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,Oe,se,jn.width,jn.height,0,jn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,Oe,0,0,jn.width,jn.height,te,Xt,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,Oe,se,jn.width,jn.height,0,te,Xt,jn.data)}}}else{if(ye=b.mipmaps,De&&rn){ye.length>0&&ue++;let E=Ht(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,se,E.width,E.height)}for(let E=0;E<6;E++)if(K){De?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,At[E].width,At[E].height,te,Xt,At[E].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,se,At[E].width,At[E].height,0,te,Xt,At[E].data);for(let Oe=0;Oe<ye.length;Oe++){let ki=ye[Oe].image[E].image;De?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,Oe+1,0,0,ki.width,ki.height,te,Xt,ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,Oe+1,se,ki.width,ki.height,0,te,Xt,ki.data)}}else{De?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,te,Xt,At[E]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,se,te,Xt,At[E]);for(let Oe=0;Oe<ye.length;Oe++){let jn=ye[Oe];De?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,Oe+1,0,0,te,Xt,jn.image[E]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+E,Oe+1,se,te,Xt,jn.image[E])}}}L(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Zt.__version=Pt.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version}function Qt(k,b,lt,Vt,Pt,Zt){let re=r.convert(lt.format,lt.colorSpace),Tt=r.convert(lt.type),Rt=F(lt.internalFormat,re,Tt,lt.normalized,lt.colorSpace),Jt=n.get(b),K=n.get(lt);if(K.__renderTarget=b,!Jt.__hasExternalTextures){let At=Math.max(1,b.width>>Zt),St=Math.max(1,b.height>>Zt);Pt===i.TEXTURE_3D||Pt===i.TEXTURE_2D_ARRAY?e.texImage3D(Pt,Zt,Rt,At,St,b.depth,0,re,Tt,null):e.texImage2D(Pt,Zt,Rt,At,St,0,re,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,Pt,K.__webglTexture,0,Bt(b)):(Pt===i.TEXTURE_2D||Pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Vt,Pt,K.__webglTexture,Zt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(k,b,lt){if(i.bindRenderbuffer(i.RENDERBUFFER,k),b.depthBuffer){let Vt=b.depthTexture,Pt=Vt&&Vt.isDepthTexture?Vt.type:null,Zt=x(b.stencilBuffer,Pt),re=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(b),Zt,b.width,b.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(b),Zt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Zt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,k)}else{let Vt=b.textures;for(let Pt=0;Pt<Vt.length;Pt++){let Zt=Vt[Pt],re=r.convert(Zt.format,Zt.colorSpace),Tt=r.convert(Zt.type),Rt=F(Zt.internalFormat,re,Tt,Zt.normalized,Zt.colorSpace);Mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(b),Rt,b.width,b.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(b),Rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(k,b,lt){let Vt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Pt=n.get(b.depthTexture);Pt.__renderTarget=b;let Zt=Vt?b.depthTexture.image[0]:b.depthTexture.image;(!Pt.__webglTexture||Zt.width!==b.width||Zt.height!==b.height)&&(Zt.width=b.width,Zt.height=b.height,b.depthTexture.needsUpdate=!0),Vt?le(b.depthTexture,0):he(b.depthTexture,0);let re=Pt.__webglTexture,Tt=Bt(b),Rt=Vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+lt:i.TEXTURE_2D,Jt=b.depthTexture.format===Ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===As)Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Jt,Rt,re,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,Jt,Rt,re,0);else if(b.depthTexture.format===Ps)Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Jt,Rt,re,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,Jt,Rt,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(k){let b=n.get(k),lt=k.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==k.depthTexture){let Vt=k.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Vt){let Pt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Vt.removeEventListener("dispose",Pt)};Vt.addEventListener("dispose",Pt),b.__depthDisposeCallback=Pt}b.__boundDepthTexture=Vt}if(k.depthTexture&&!b.__autoAllocateDepthBuffer)if(lt)for(let Vt=0;Vt<6;Vt++)Fe(b.__webglFramebuffer[Vt],k,Vt);else k.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],k,0):Fe(b.__webglFramebuffer,k,0);else if(lt){b.__webglDepthbuffer=[];for(let Vt=0;Vt<6;Vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Vt]),b.__webglDepthbuffer[Vt]===void 0)b.__webglDepthbuffer[Vt]=i.createRenderbuffer(),en(b.__webglDepthbuffer[Vt],k,!1);else{let Pt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=b.__webglDepthbuffer[Vt];i.bindRenderbuffer(i.RENDERBUFFER,Zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Zt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),en(b.__webglDepthbuffer,k,!1);else{let Pt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Zt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function un(k,b,lt){let Vt=n.get(k);b!==void 0&&Qt(Vt.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),lt!==void 0&&pn(k)}function Mn(k){let b=k.texture,lt=n.get(k),Vt=n.get(b);k.addEventListener("dispose",it),j(k);let Pt=k.textures,Zt=k.isWebGLCubeRenderTarget===!0,re=Pt.length>1;if(re||(Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture()),Vt.__version=b.version,o.memory.textures++),Zt){lt.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(b.mipmaps.length>0){lt.__webglFramebuffer[Tt]=[];for(let Rt=0;Rt<b.mipmaps.length;Rt++)lt.__webglFramebuffer[Tt][Rt]=i.createFramebuffer()}else lt.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){lt.__webglFramebuffer=[];for(let Tt=0;Tt<b.mipmaps.length;Tt++)lt.__webglFramebuffer[Tt]=i.createFramebuffer()}else lt.__webglFramebuffer=i.createFramebuffer();if(re)for(let Tt=0,Rt=Pt.length;Tt<Rt;Tt++){let Jt=n.get(Pt[Tt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Mt(k)===!1){lt.__webglMultisampledFramebuffer=i.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let Tt=0;Tt<Pt.length;Tt++){let Rt=Pt[Tt];lt.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,lt.__webglColorRenderbuffer[Tt]);let Jt=r.convert(Rt.format,Rt.colorSpace),K=r.convert(Rt.type),At=F(Rt.internalFormat,Jt,K,Rt.normalized,Rt.colorSpace,k.isXRRenderTarget===!0),St=Bt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,At,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(lt.__webglDepthRenderbuffer=i.createRenderbuffer(),en(lt.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Zt){e.bindTexture(i.TEXTURE_CUBE_MAP,Vt.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,b);for(let Tt=0;Tt<6;Tt++)if(b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)Qt(lt.__webglFramebuffer[Tt][Rt],k,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Rt);else Qt(lt.__webglFramebuffer[Tt],k,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);L(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(re){for(let Tt=0,Rt=Pt.length;Tt<Rt;Tt++){let Jt=Pt[Tt],K=n.get(Jt),At=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(At=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,K.__webglTexture),Qe(At,Jt),Qt(lt.__webglFramebuffer,k,Jt,i.COLOR_ATTACHMENT0+Tt,At,0),L(Jt)&&M(At)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Tt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Vt.__webglTexture),Qe(Tt,b),b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)Qt(lt.__webglFramebuffer[Rt],k,b,i.COLOR_ATTACHMENT0,Tt,Rt);else Qt(lt.__webglFramebuffer,k,b,i.COLOR_ATTACHMENT0,Tt,0);L(b)?M(Tt):b.mipmaps.length>0&&i.texParameteri(Tt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&pn(k)}function et(k){let b=k.textures;for(let lt=0,Vt=b.length;lt<Vt;lt++){let Pt=b[lt];if(L(Pt)&&Pt.mipmapsAutoUpdate===!0){let Zt=O(k),re=n.get(Pt).__webglTexture;e.bindTexture(Zt,re),M(Zt),e.unbindTexture()}}}let Gn=[];function at(k){if(k.samples>0){if(Mt(k)===!1){let b=k.textures,lt=k.width,Vt=k.height,Pt=i.COLOR_BUFFER_BIT,Zt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(k),Tt=b.length>1;if(Tt)for(let Jt=0;Jt<b.length;Jt++)e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Jt=0;Jt<b.length;Jt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Pt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Pt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[Jt]);let K=n.get(b[Jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,lt,Vt,0,0,lt,Vt,Pt,i.NEAREST),l===!0&&(Gn.length=0,Gn.push(i.COLOR_ATTACHMENT0+Jt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Gn.push(Zt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Jt=0;Jt<b.length;Jt++){e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,re.__webglColorRenderbuffer[Jt]);let K=n.get(b[Jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let b=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Bt(k){return Math.min(s.maxSamples,k.samples)}function Mt(k){let b=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ln(k){let b=o.render.frame;h.get(k)!==b&&(h.set(k,b),k.update())}function Ge(k,b){let lt=k.colorSpace,Vt=k.format,Pt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||lt!==Io&&lt!==$i&&(xn.getTransfer(lt)===Cn?(Vt!==as||Pt!==Ci)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",lt)),b}function Ht(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=Ct,this.getTextureUnits=It,this.setTextureUnits=Se,this.setTexture2D=he,this.setTexture2DArray=Ae,this.setTexture3D=Ue,this.setTextureCube=le,this.rebindTextures=un,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=Mt,this.dispose=dt}function N1(i,t){function e(n,s=$i){let r,o=xn.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===zh)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Ki)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===as)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===js)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(o===Cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===pa||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===Kl)return o===Cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return o===Cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===vc||n===ma||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var U1=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ji({vertexShader:U1,fragmentShader:F1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new li(new Gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends is{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,v=null,C=typeof XRWebGLBinding<"u",p=new uu,m={},S=e.getContextAttributes(),L=null,M=null,O=[],F=[],x=new zt,P=null,j=null,q=new wi;q.viewport=new Bn;let Q=new wi;Q.viewport=new Bn;let it=[q,Q],gt=new Ul,$=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Et){let he=O[Et];return he===void 0&&(he=new Jr,O[Et]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Et){let he=O[Et];return he===void 0&&(he=new Jr,O[Et]=he),he.getGripSpace()},this.getHand=function(Et){let he=O[Et];return he===void 0&&(he=new Jr,O[Et]=he),he.getHandSpace()};function vt(Et){let he=F.indexOf(Et.inputSource);if(he===-1)return;let Ae=O[he];Ae!==void 0&&(Ae.update(Et.inputSource,Et.frame,c||o),Ae.dispatchEvent({type:Et.type,data:Et.inputSource}))}function ft(){s.removeEventListener("select",vt),s.removeEventListener("selectstart",vt),s.removeEventListener("selectend",vt),s.removeEventListener("squeeze",vt),s.removeEventListener("squeezestart",vt),s.removeEventListener("squeezeend",vt),s.removeEventListener("end",ft),s.removeEventListener("inputsourceschange",Ft);for(let Et=0;Et<O.length;Et++){let he=F[Et];he!==null&&(F[Et]=null,O[Et].disconnect(he))}$=null,dt=null,p.reset();for(let Et in m)delete m[Et];if(t.setRenderTarget(L),d=null,u=null,f=null,s=null,M=null,Be.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(x.width,x.height,!1),j!==null){let Et=j.camera;Et.fov=j.fov,Et.zoom=j.zoom,Et.updateProjectionMatrix(),j=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Et){r=Et,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Et){a=Et,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Et){c=Et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&C&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Et){if(s=Et,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",vt),s.addEventListener("selectstart",vt),s.addEventListener("selectend",vt),s.addEventListener("squeeze",vt),s.addEventListener("squeezestart",vt),s.addEventListener("squeezeend",vt),s.addEventListener("end",ft),s.addEventListener("inputsourceschange",Ft),S.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(x),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ue=null,le=null;S.depth&&(le=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ae=S.stencil?Ps:As,Ue=S.stencil?fr:Hi);let Ee={colorFormat:e.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ee),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ti(u.textureWidth,u.textureHeight,{format:as,type:Ci,depthTexture:new ss(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ae),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ti(d.framebufferWidth,d.framebufferHeight,{format:as,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Ft(Et){for(let he=0;he<Et.removed.length;he++){let Ae=Et.removed[he],Ue=F.indexOf(Ae);Ue>=0&&(F[Ue]=null,O[Ue].disconnect(Ae))}for(let he=0;he<Et.added.length;he++){let Ae=Et.added[he],Ue=F.indexOf(Ae);if(Ue===-1){for(let Ee=0;Ee<O.length;Ee++)if(Ee>=F.length){F.push(Ae),Ue=Ee;break}else if(F[Ee]===null){F[Ee]=Ae,Ue=Ee;break}if(Ue===-1)break}let le=O[Ue];le&&le.connect(Ae)}}function pt(Et,he){he===null?Et.matrixWorld.copy(Et.matrix):Et.matrixWorld.multiplyMatrices(he.matrixWorld,Et.matrix),Et.matrixWorldInverse.copy(Et.matrixWorld).invert()}this.updateCamera=function(Et){if(s===null)return;let he=Et.near,Ae=Et.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),gt.near=Q.near=q.near=he,gt.far=Q.far=q.far=Ae,($!==gt.near||dt!==gt.far)&&(s.updateRenderState({depthNear:gt.near,depthFar:gt.far}),$=gt.near,dt=gt.far),gt.layers.mask=Et.layers.mask|6,q.layers.mask=gt.layers.mask&-5,Q.layers.mask=gt.layers.mask&-3;let Ue=Et.parent,le=gt.cameras;pt(gt,Ue);for(let Ee=0;Ee<le.length;Ee++)pt(le[Ee],Ue);gt.projectionMatrix.copy(q.projectionMatrix),gt.projectionMatrixInverse.copy(q.projectionMatrixInverse),j===null&&Et.isPerspectiveCamera&&(j={camera:Et,fov:Et.fov,zoom:Et.zoom}),Ct(Et,gt,Ue)};function Ct(Et,he,Ae){Ae===null?Et.matrix.copy(he.matrixWorld):(Et.matrix.copy(Ae.matrixWorld),Et.matrix.invert(),Et.matrix.multiply(he.matrixWorld)),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.updateMatrixWorld(!0),Et.projectionMatrix.copy(he.projectionMatrix),Et.projectionMatrixInverse.copy(he.projectionMatrixInverse),Et.isPerspectiveCamera&&(Et.fov=Yr*2*Math.atan(1/Et.projectionMatrix.elements[5]),Et.zoom=1)}this.getCamera=function(){return gt},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Et){l=Et,u!==null&&(u.fixedFoveation=Et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(gt)},this.getCameraTexture=function(Et){return m[Et]};let It=null;function Se(Et,he){if(h=he.getViewerPose(c||o),v=he,h!==null){let Ae=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ue=!1;Ae.length!==gt.cameras.length&&(gt.cameras.length=0,Ue=!0);for(let We=0;We<Ae.length;We++){let Qe=Ae[We],ln=null;if(d!==null)ln=d.getViewport(Qe);else{let $t=f.getViewSubImage(u,Qe);ln=$t.viewport,We===0&&(t.setRenderTargetTextures(M,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(M))}let Lt=it[We];Lt===void 0&&(Lt=new wi,Lt.layers.enable(We),Lt.viewport=new Bn,it[We]=Lt),Lt.matrix.fromArray(Qe.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Qe.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(ln.x,ln.y,ln.width,ln.height),We===0&&(gt.matrix.copy(Lt.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale)),Ue===!0&&gt.cameras.push(Lt)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){f=n.getBinding();let We=f.getDepthInformation(Ae[0]);We&&We.isValid&&We.texture&&p.init(We,s.renderState)}if(le&&le.includes("camera-access")&&C){t.state.unbindTexture(),f=n.getBinding();for(let We=0;We<Ae.length;We++){let Qe=Ae[We].camera;if(Qe){let ln=m[Qe];ln||(ln=new Ho,m[Qe]=ln);let Lt=f.getCameraImage(Qe);ln.sourceTexture=Lt}}}}for(let Ae=0;Ae<O.length;Ae++){let Ue=F[Ae],le=O[Ae];Ue!==null&&le!==void 0&&le.update(Ue,he,c||o)}It&&It(Et,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),v=null}let Be=new Df;Be.setAnimationLoop(Se),this.setAnimationLoop=function(Et){It=Et},this.dispose=function(){}}},O1=new Ne,Gf=new sn;Gf.set(-1,0,0,0,1,0,0,0,1);function B1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,L,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),C(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,L):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ri&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ri&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=t.get(m),L=S.envMap,M=S.envMapRotation;L&&(p.envMap.value=L,p.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(M)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,L){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=L*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ri&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function C(p,m){let S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z1(i,t,e,n){let s={},r={};function o(S,L){let M=L.program;n.uniformBlockBinding(S,M,s[S.id])}function a(S,L){let M=s[S.id];M===void 0&&(v(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let O=L.program;n.updateUBOMapping(S,O);let F=t.render.frame;r[S.id]!==F&&(c(S),r[S.id]=F)}function l(S){let L=i.createBuffer(),M=S.__size,O=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,M,O),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(S){let L=s[S.id],M=S.uniforms,O=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let F=0,x=M.length;F<x;F++){let P=M[F];if(Array.isArray(P))for(let j=0,q=P.length;j<q;j++)h(P[j],F,j,O);else h(P,F,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,L,M,O){if(u(S,L,M,O)===!0){let F=S.__offset,x=S.value;if(Array.isArray(x)){let P=0;for(let j=0;j<x.length;j++){let q=x[j],Q=C(q,!0);f(q,S.__data,P),P+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,F,S.__data)}}function f(S,L,M){typeof S=="number"||typeof S=="boolean"?L[M]=S:S.isMatrix3?(L[M]=S.elements[0],L[M+1]=S.elements[1],L[M+2]=S.elements[2],L[M+3]=0,L[M+4]=S.elements[3],L[M+5]=S.elements[4],L[M+6]=S.elements[5],L[M+7]=0,L[M+8]=S.elements[6],L[M+9]=S.elements[7],L[M+10]=S.elements[8],L[M+11]=0):ArrayBuffer.isView(S)?L.set(S.subarray(0,L.length-M),M):S.toArray(L,M)}function u(S,L,M,O){let F=S.value,x=L+"_"+M;if(Array.isArray(F)){O[x]===void 0&&(O[x]=[]);let P=O[x],j=!1;for(let q=0;q<F.length;q++)d(F[q],P,q)===!0&&(j=!0);return j}return d(F,O,x)}function d(S,L,M){if(L[M]===void 0)return typeof S=="number"||typeof S=="boolean"?L[M]=S:ArrayBuffer.isView(S)?L[M]=S.slice():L[M]=S.clone(),!0;{let O=L[M];if(typeof S=="number"||typeof S=="boolean"){if(O!==S)return L[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(O.equals(S)===!1)return O.copy(S),!0}}return!1}function v(S){let L=S.uniforms,M=0,O=16;for(let x=0,P=L.length;x<P;x++){let j=Array.isArray(L[x])?L[x]:[L[x]];for(let q=0,Q=j.length;q<Q;q++){let it=j[q],gt=Array.isArray(it.value)?it.value:[it.value],$=Array.isArray(L[x])||Array.isArray(it.value),dt=M;for(let ft=0,Ft=gt.length;ft<Ft;ft++){let pt=gt[ft],Ct=C(pt,$),It=M%O,Se=It%Ct.boundary,Be=It+Se;M+=Se,Be!==0&&O-Be<Ct.storage&&(M+=O-Be),ft===0&&(dt=M),M+=Ct.storage}let vt=it.type==="int"?Int32Array:it.type==="uint"?Uint32Array:Float32Array;it.__data=new vt((M-dt)/Float32Array.BYTES_PER_ELEMENT),it.__offset=dt}}let F=M%O;return F>0&&(M+=O-F),S.__size=M,S.__cache={},this}function C(S,L){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",S),L===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let L=S.target;L.removeEventListener("dispose",p),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var H1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ms=null;function k1(){return ms===null&&(ms=new zs(H1,16,16,js,os),ms.name="DFG_LUT",ms.minFilter=oi,ms.magFilter=oi,ms.wrapS=qi,ms.wrapT=qi,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}var Tc=class{constructor(t={}){let{canvas:e=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ci}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let C=d,p=new Set([Wl,Gl,Vl]),m=new Set([Ci,Hi,ao,fr,zl,Hl]),S=new Uint32Array(4),L=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},O=null,F=null,x=[],P=[],j=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let q=this,Q=!1,it=null,gt=null,$=null,dt=null;this._outputColorSpace=di;let vt=0,ft=0,Ft=null,pt=-1,Ct=null,It=new Bn,Se=new Bn,Be=null,Et=new xe(0),he=0,Ae=e.width,Ue=e.height,le=1,Ee=null,In=null,We=new Bn(0,0,Ae,Ue),Qe=new Bn(0,0,Ae,Ue),ln=!1,Lt=new Hs,$t=new pl,ie=!1,be=!1,Qt=new Ne,en=new X,Fe=new Bn,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function Mn(){return Ft===null?le:1}let et=n;function Gn(w,J){return e.getContext(w,J)}let at,Bt,Mt,Ln,Ge,Ht,k,b,lt,Vt,Pt,Zt,re,Tt,Rt,Jt,K,At,St,te,Xt,se,De;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",E,!1),et===null){let J="webgl2";if(et=Gn(J,w),et===null)throw Gn(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rn()}catch(w){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",E,!1),$e("WebGLRenderer: "+w.message),w}function rn(){at=new j_(et),at.init(),Xt=new N1(et,at),Bt=new k_(et,at,t,Xt),Mt=new L1(et,at),Bt.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),gt=et.createFramebuffer(),$=et.createFramebuffer(),dt=et.createFramebuffer(),Ln=new ex(et),Ge=new x1,Ht=new D1(et,at,Mt,Ge,Bt,Xt,Ln),k=new $_(q),b=new i0(et),se=new z_(et,b),lt=new Q_(et,b,Ln,se),Vt=new ix(et,lt,b,se,Ln),At=new nx(et,Bt,Ht),Rt=new V_(Ge),Pt=new _1(q,k,at,Bt,se,Rt),Zt=new B1(q,Ge),re=new y1,Tt=new T1(at),K=new B_(q,k,Mt,Vt,v,l),Jt=new I1(q,Vt,Bt),De=new z1(et,Ln,Bt,Mt),St=new H_(et,at,Ln),te=new tx(et,at,Ln),Ln.programs=Pt.programs,q.capabilities=Bt,q.extensions=at,q.properties=Ge,q.renderLists=re,q.shadowMap=Jt,q.state=Mt,q.info=Ln}C!==Ci&&(j=new rx(C,e.width,e.height,a,s,r));let kt=new du(q,et);this.xr=kt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let w=at.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=at.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(w){w!==void 0&&(le=w,this.setSize(Ae,Ue,!1))},this.getSize=function(w){return w.set(Ae,Ue)},this.setSize=function(w,J,xt=!0){if(kt.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=w,Ue=J,e.width=Math.floor(w*le),e.height=Math.floor(J*le),xt===!0&&(e.style.width=w+"px",e.style.height=J+"px"),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(Ae*le,Ue*le).floor()},this.setDrawingBufferSize=function(w,J,xt){Ae=w,Ue=J,le=xt,e.width=Math.floor(w*xt),e.height=Math.floor(J*xt),this.setViewport(0,0,w,J)},this.setEffects=function(w){if(C===Ci){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let J=0;J<w.length;J++)if(w[J].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(It)},this.getViewport=function(w){return w.copy(We)},this.setViewport=function(w,J,xt,nt){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,J,xt,nt),Mt.viewport(It.copy(We).multiplyScalar(Mn()).round())},this.getScissor=function(w){return w.copy(Qe)},this.setScissor=function(w,J,xt,nt){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,J,xt,nt),Mt.scissor(Se.copy(Qe).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return ln},this.setScissorTest=function(w){Mt.setScissorTest(ln=w)},this.setOpaqueSort=function(w){Ee=w},this.setTransparentSort=function(w){In=w},this.getClearColor=function(w){return w.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,xt=!0){let nt=0;if(w){let ut=!1;if(Ft!==null){let Wt=Ft.texture.format;ut=p.has(Wt)}if(ut){let Wt=Ft.texture.type,me=m.has(Wt),ee=K.getClearColor(),oe=K.getClearAlpha(),Re=ee.r,nn=ee.g,dn=ee.b;me?(S[0]=Re,S[1]=nn,S[2]=dn,S[3]=oe,et.clearBufferuiv(et.COLOR,0,S)):(L[0]=Re,L[1]=nn,L[2]=dn,L[3]=oe,et.clearBufferiv(et.COLOR,0,L))}else nt|=et.COLOR_BUFFER_BIT}J&&(nt|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(nt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&et.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),it=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",E,!1),K.dispose(),re.dispose(),Tt.dispose(),Ht.dispose(),Ge.dispose(),k.dispose(),Vt.dispose(),lt.dispose(),se.dispose(),De.dispose(),Pt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",fo),kt.removeEventListener("sessionend",Ma),ls.stop()};function ue(w){w.preventDefault(),Zh("WebGLRenderer: Context Lost."),Q=!0}function ye(){Zh("WebGLRenderer: Context Restored."),Q=!1;let w=Ln.autoReset,J=Jt.enabled,xt=Jt.autoUpdate,nt=Jt.needsUpdate,ut=Jt.type;rn(),Ln.autoReset=w,Jt.enabled=J,Jt.autoUpdate=xt,Jt.needsUpdate=nt,Jt.type=ut}function E(w){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Oe(w){let J=w.target;J.removeEventListener("dispose",Oe),jn(J)}function jn(w){ki(w),Ge.remove(w)}function ki(w){let J=Ge.get(w).programs;J!==void 0&&(J.forEach(function(xt){Pt.releaseProgram(xt)}),w.isShaderMaterial&&Pt.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,xt,nt,ut,Wt){J===null&&(J=pn);let me=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,ee=yr(w,J,xt,nt,ut);Mt.setMaterial(nt,me);let oe=xt.index,Re=1;if(nt.wireframe===!0){if(oe=lt.getWireframeAttribute(xt),oe===void 0)return;Re=2}let nn=xt.drawRange,dn=xt.attributes.position,we=nn.start*Re,an=(nn.start+nn.count)*Re;Wt!==null&&(we=Math.max(we,Wt.start*Re),an=Math.min(an,(Wt.start+Wt.count)*Re)),oe!==null?(we=Math.max(we,0),an=Math.min(an,oe.count)):dn!=null&&(we=Math.max(we,0),an=Math.min(an,dn.count));let Xn=an-we;if(Xn<0||Xn===1/0)return;se.setup(ut,nt,ee,xt,oe);let Dn,Sn=St;if(oe!==null&&(Dn=b.get(oe),Sn=te,Sn.setIndex(Dn)),ut.isMesh)nt.wireframe===!0?(Mt.setLineWidth(nt.wireframeLinewidth*Mn()),Sn.setMode(et.LINES)):Sn.setMode(et.TRIANGLES);else if(ut.isLine){let ii=nt.linewidth;ii===void 0&&(ii=1),Mt.setLineWidth(ii*Mn()),ut.isLineSegments?Sn.setMode(et.LINES):ut.isLineLoop?Sn.setMode(et.LINE_LOOP):Sn.setMode(et.LINE_STRIP)}else ut.isPoints?Sn.setMode(et.POINTS):ut.isSprite&&Sn.setMode(et.TRIANGLES);if(ut.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Sn.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let ii=ut._multiDrawStarts,Le=ut._multiDrawCounts,ci=ut._multiDrawCount,yn=oe?b.get(oe).bytesPerElement:1,mi=Ge.get(nt).currentProgram.getUniforms();for(let zn=0;zn<ci;zn++)mi.setValue(et,"_gl_DrawID",zn),Sn.render(ii[zn]/yn,Le[zn])}else if(ut.isInstancedMesh)Sn.renderInstances(we,Xn,ut.count);else if(xt.isInstancedBufferGeometry){let ii=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,Le=Math.min(xt.instanceCount,ii);Sn.renderInstances(we,Xn,Le)}else Sn.render(we,Xn)};function ya(w,J,xt,nt){it!==null&&w.isNodeMaterial&&it.setObject(nt,w),ie===!0&&Rt.setState(w,xt,!1),w.transparent===!0&&w.side===pi&&w.forceSinglePass===!1?(w.side=Ri,w.needsUpdate=!0,_s(w,J,nt),w.side=$s,w.needsUpdate=!0,_s(w,J,nt),w.side=pi):_s(w,J,nt)}this.compile=function(w,J,xt=null){xt===null&&(xt=w),it!==null&&it.renderStart(w,J,xt),F=Tt.get(xt),F.init(J),P.push(F),xt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(J.layers)&&(F.pushLight(ut),ut.castShadow&&F.pushShadow(ut))}),w!==xt&&w.traverseVisible(function(ut){ut.isLight&&ut.layers.test(J.layers)&&(F.pushLight(ut),ut.castShadow&&F.pushShadow(ut))}),F.setupLights(),it!==null&&it.updateLights(F.state.lightsArray),be=this.localClippingEnabled,ie=Rt.init(this.clippingPlanes,be),ie===!0&&Rt.setGlobalState(this.clippingPlanes,J),it!==null&&Jt.render(F.state.shadowsArray,xt,J);let nt=new Set;return w.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Wt=ut.material;if(Wt)if(Array.isArray(Wt))for(let me=0;me<Wt.length;me++){let ee=Wt[me];ya(ee,xt,J,ut),nt.add(ee)}else ya(Wt,xt,J,ut),nt.add(Wt)}),F=P.pop(),it!==null&&it.renderEnd(),nt},this.compileAsync=function(w,J,xt=null){let nt=this.compile(w,J,xt);return new Promise(ut=>{function Wt(){if(nt.forEach(function(me){let oe=Ge.get(me).currentProgram;(oe===void 0||oe.isReady())&&nt.delete(me)}),nt.size===0){ut(w);return}setTimeout(Wt,10)}at.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let uo=null;function Si(w){uo&&uo(w)}function fo(){ls.stop()}function Ma(){ls.start()}let ls=new Df;ls.setAnimationLoop(Si),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(w){uo=w,kt.setAnimationLoop(w),w===null?ls.stop():ls.start()},kt.addEventListener("sessionstart",fo),kt.addEventListener("sessionend",Ma),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;it!==null&&it.renderStart(w,J);let xt=kt.enabled===!0&&kt.isPresenting===!0,nt=j!==null&&(Ft===null||xt)&&j.begin(q,Ft);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(J),J=kt.getCamera()),w.isScene===!0&&w.onBeforeRender(q,w,J,Ft),F=Tt.get(w,P.length),F.init(J),F.state.textureUnits=Ht.getTextureUnits(),P.push(F),Qt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?$t.setFromArrayCamera(J):Lt.setFromProjectionMatrix(Qt,Yi,J.reversedDepth),be=this.localClippingEnabled,ie=Rt.init(this.clippingPlanes,be),O=re.get(w,x.length),O.init(),x.push(O),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let me=q.xr.getDepthSensingMesh();me!==null&&po(me,J,-1/0,q.sortObjects)}po(w,J,0,q.sortObjects),O.finish(),it!==null&&it.updateLights(F.state.lightsArray),q.sortObjects===!0&&O.sort(Ee,In),un=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,un&&K.addToRenderList(O,w),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Rt.beginShadows();let ut=F.state.shadowsArray;if(Jt.render(ut,w,J),ie===!0&&Rt.endShadows(),(nt&&j.hasRenderPass())===!1){let me=O.opaque,ee=O.transmissive;if(F.setupLights(),J.isArrayCamera){let oe=J.cameras;if(ee.length>0)for(let Re=0,nn=oe.length;Re<nn;Re++){let dn=oe[Re];_r(me,ee,w,dn)}un&&K.render(w);for(let Re=0,nn=oe.length;Re<nn;Re++){let dn=oe[Re];Vi(O,w,dn,dn.viewport)}}else ee.length>0&&_r(me,ee,w,J),un&&K.render(w),Vi(O,w,J)}Ft!==null&&ft===0&&(Ht.updateMultisampleRenderTarget(Ft),Ht.updateRenderTargetMipmap(Ft)),nt&&j.end(q),w.isScene===!0&&w.onAfterRender(q,w,J),se.resetDefaultState(),pt=-1,Ct=null,P.pop(),P.length>0?(F=P[P.length-1],Ht.setTextureUnits(F.state.textureUnits),ie===!0&&Rt.setGlobalState(q.clippingPlanes,F.state.camera)):F=null,x.pop(),x.length>0?O=x[x.length-1]:O=null,it!==null&&it.renderEnd()};function po(w,J,xt,nt){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)xt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)F.pushLight(w),w.castShadow&&F.pushShadow(w);else if(w.isSprite){let me=J.isArrayCamera?$t:Lt;if(!w.frustumCulled||w.intersectsFrustum(me)){nt&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Qt);let ee=Vt.update(w),oe=w.material;oe.visible&&O.push(w,ee,oe,xt,Fe.z,null,J)}}else if(w.isMesh||w.isLine||w.isPoints){let me=J.isArrayCamera?$t:Lt;if(!w.frustumCulled||w.intersectsFrustum(me)){let ee=Vt.update(w),oe=w.material;if(nt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),Fe.copy(ee.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(Qt)),Array.isArray(oe)){let Re=ee.groups;for(let nn=0,dn=Re.length;nn<dn;nn++){let we=Re[nn],an=oe[we.materialIndex];an&&an.visible&&O.push(w,ee,an,xt,Fe.z,we,J)}}else oe.visible&&O.push(w,ee,oe,xt,Fe.z,null,J)}}}let Wt=w.children;for(let me=0,ee=Wt.length;me<ee;me++)po(Wt[me],J,xt,nt)}function Vi(w,J,xt,nt){let{opaque:ut,transmissive:Wt,transparent:me}=w;F.setupLightsView(xt),ie===!0&&Rt.setGlobalState(q.clippingPlanes,xt),nt&&Mt.viewport(It.copy(nt)),ut.length>0&&xr(ut,J,xt),Wt.length>0&&xr(Wt,J,xt),me.length>0&&xr(me,J,xt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function _r(w,J,xt,nt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[nt.id]===void 0){let we=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[nt.id]=new Ti(1,1,{generateMipmaps:!0,type:we?os:Ci,minFilter:rs,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let Wt=F.state.transmissionRenderTarget[nt.id],me=nt.viewport||It;Wt.setSize(me.z*q.transmissionResolutionScale,me.w*q.transmissionResolutionScale);let ee=q.getRenderTarget(),oe=q.getActiveCubeFace(),Re=q.getActiveMipmapLevel();q.setRenderTarget(Wt),q.getClearColor(Et),he=q.getClearAlpha(),he<1&&q.setClearColor(16777215,.5),q.clear(),un&&K.render(xt);let nn=q.toneMapping;q.toneMapping=ps;let dn=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),F.setupLightsView(nt),ie===!0&&Rt.setGlobalState(q.clippingPlanes,nt),xr(w,xt,nt),Ht.updateMultisampleRenderTarget(Wt),Ht.updateRenderTargetMipmap(Wt),at.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let an=0,Xn=J.length;an<Xn;an++){let Dn=J[an],{object:Sn,geometry:ii,material:Le,group:ci}=Dn;if(Le.side===pi&&Sn.layers.test(nt.layers)){let yn=Le.side;Le.side=Ri,Le.needsUpdate=!0,Is(Sn,xt,nt,ii,Le,ci),Le.side=yn,Le.needsUpdate=!0,we=!0}}we===!0&&(Ht.updateMultisampleRenderTarget(Wt),Ht.updateRenderTargetMipmap(Wt))}q.setRenderTarget(ee,oe,Re),q.setClearColor(Et,he),dn!==void 0&&(nt.viewport=dn),q.toneMapping=nn}function xr(w,J,xt){let nt=J.isScene===!0?J.overrideMaterial:null;for(let ut=0,Wt=w.length;ut<Wt;ut++){let me=w[ut],{object:ee,geometry:oe,group:Re}=me,nn=me.material;nn.allowOverride===!0&&nt!==null&&(nn=nt),ee.layers.test(xt.layers)&&Is(ee,J,xt,oe,nn,Re)}}function Is(w,J,xt,nt,ut,Wt){it!==null&&ut.isNodeMaterial&&it.setObject(w,ut),w.onBeforeRender(q,J,xt,nt,ut,Wt),w.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ut.onBeforeRender(q,J,xt,nt,w,Wt),ut.transparent===!0&&ut.side===pi&&ut.forceSinglePass===!1?(ut.side=Ri,ut.needsUpdate=!0,q.renderBufferDirect(xt,J,nt,ut,w,Wt),ut.side=$s,ut.needsUpdate=!0,q.renderBufferDirect(xt,J,nt,ut,w,Wt),ut.side=pi):q.renderBufferDirect(xt,J,nt,ut,w,Wt),w.onAfterRender(q,J,xt,nt,ut,Wt)}function bi(w){let J=0;for(let xt of w)xt.texture!==null&&J++;return J}function _s(w,J,xt){J.isScene!==!0&&(J=pn);let nt=Ge.get(w),ut=F.state.lights,Wt=F.state.shadowsArray,me=ut.state.version,ee=Pt.getParameters(w,ut.state,Wt,J,xt,F.state.lightProbeGridArray),oe=Pt.getProgramCacheKey(ee),Re=nt.programs;nt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?J.environment:null,nt.fog=J.fog;let nn=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;nt.envMap=k.get(w.envMap||nt.environment,nn),nt.envMapRotation=nt.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,Re===void 0&&(w.addEventListener("dispose",Oe),Re=new Map,nt.programs=Re,nt.programVariants=new Map);let dn=Re.get(oe);if(dn!==void 0){if(nt.currentProgram===dn&&nt.lightsStateVersion===me)return Sa(w,ee),dn}else ee.uniforms=Pt.getUniforms(w),it!==null&&w.isNodeMaterial&&it.build(w,xt,ee),w.onBeforeCompile(ee,q),dn=Pt.acquireProgram(ee,oe),Re.set(oe,dn),nt.uniforms=ee.uniforms;let we=nt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=Rt.uniform),Sa(w,ee),nt.needsLights=Mr(w),nt.lightsStateVersion=me,nt.needsLights&&(we.ambientLightColor.value=ut.state.ambient,we.lightProbe.value=ut.state.probe,we.sunLights.value=ut.state.sun,we.sunLightShadows.value=ut.state.sunShadow,we.directionalLights.value=ut.state.directional,we.directionalLightShadows.value=ut.state.directionalShadow,we.spotLights.value=ut.state.spot,we.spotLightShadows.value=ut.state.spotShadow,we.rectAreaLights.value=ut.state.rectArea,we.ltc_1.value=ut.state.rectAreaLTC1,we.ltc_2.value=ut.state.rectAreaLTC2,we.pointLights.value=ut.state.point,we.pointLightShadows.value=ut.state.pointShadow,we.hemisphereLights.value=ut.state.hemi,we.sunShadowMatrix.value=ut.state.sunShadowMatrix,we.sunShadowCascade.value=ut.state.sunShadowCascade,we.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,we.spotLightMatrix.value=ut.state.spotLightMatrix,we.spotLightMap.value=ut.state.spotLightMap,we.pointShadowMatrix.value=ut.state.pointShadowMatrix),nt.numLightProbeGrids=bi(F.state.lightProbeGridArray),nt.currentProgram=dn,nt.uniformsList=null,dn}function vr(w,J,xt,nt,ut){let Wt=Ge.get(w),me=Wt.currentProgram.id+","+nt+","+ut,ee=Wt.programVariants.get(me);return ee===void 0?(ee=_s(w,J,xt),Wt.programVariants.set(me,ee)):(Wt.currentProgram=ee,Wt.uniformsList=null,Wt.outputColorSpace=nt,Wt.toneMapping=ut),ee}function mo(w){if(w.uniformsList===null){let J=w.currentProgram.getUniforms();w.uniformsList=lo.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function Sa(w,J){let xt=Ge.get(w);xt.outputColorSpace=J.outputColorSpace,xt.batching=J.batching,xt.batchingColor=J.batchingColor,xt.instancing=J.instancing,xt.instancingColor=J.instancingColor,xt.instancingMorph=J.instancingMorph,xt.skinning=J.skinning,xt.morphTargets=J.morphTargets,xt.morphNormals=J.morphNormals,xt.morphColors=J.morphColors,xt.morphTargetsCount=J.morphTargetsCount,xt.numClippingPlanes=J.numClippingPlanes,xt.numIntersection=J.numClipIntersection,xt.vertexAlphas=J.vertexAlphas,xt.vertexTangents=J.vertexTangents,xt.toneMapping=J.toneMapping}function yr(w,J,xt,nt,ut){J.isScene!==!0&&(J=pn),Ht.resetTextureUnits();let Wt=J.fog,me=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?J.environment:null,ee=Ft===null?q.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:xn.workingColorSpace,oe=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Re=k.get(nt.envMap||me,oe),nn=nt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,dn=!!xt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),we=!!xt.morphAttributes.position,an=!!xt.morphAttributes.normal,Xn=!!xt.morphAttributes.color,Dn=ps;nt.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(Dn=q.toneMapping);let Sn=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,ii=Sn!==void 0?Sn.length:0,Le=Ge.get(nt),ci=F.state.lights;if(ie===!0&&(be===!0||w!==Ct)){let Fn=w===Ct&&nt.id===pt;Rt.setState(nt,w,Fn)}let yn=!1,mi=!1;nt.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==ci.state.version||ut.isBatchedMesh&&Le.batching===!1||!ut.isBatchedMesh&&Le.batching===!0||ut.isBatchedMesh&&Le.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Le.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Le.instancing===!1||!ut.isInstancedMesh&&Le.instancing===!0||ut.isSkinnedMesh&&Le.skinning===!1||!ut.isSkinnedMesh&&Le.skinning===!0||ut.isInstancedMesh&&Le.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Le.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Le.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Le.instancingMorph===!1&&ut.morphTexture!==null||Le.envMap!==Re||nt.fog===!0&&Le.fog!==Wt||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Rt.numPlanes||Le.numIntersection!==Rt.numIntersection)||Le.vertexAlphas!==nn||Le.vertexTangents!==dn||Le.morphTargets!==we||Le.morphNormals!==an||Le.morphColors!==Xn||Le.morphTargetsCount!==ii||Le.numLightProbeGrids!==bi(F.state.lightProbeGridArray)?yn=!0:(Le.outputColorSpace!==ee||Le.toneMapping!==Dn)&&(mi=!0):(yn=!0,Le.__version=nt.version);let zn=Le.currentProgram;(yn===!0||mi===!0)&&(zn=mi===!0?vr(nt,J,ut,ee,Dn):_s(nt,J,ut),it&&nt.isNodeMaterial&&it.onUpdateProgram(nt,zn,Le));let cs=!1,ce=!1,xs=!1,gn=zn.getUniforms(),$n=Le.uniforms;if(Mt.useProgram(zn.program)&&(cs=!0,ce=!0,xs=!0),nt.id!==pt&&(pt=nt.id,ce=!0),cs||Ct!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),gn.setValue(et,"projectionMatrix",w.projectionMatrix),gn.setValue(et,"viewMatrix",w.matrixWorldInverse);let Tn=gn.map.cameraPosition;Tn!==void 0&&Tn.setValue(et,en.setFromMatrixPosition(w.matrixWorld)),Bt.logarithmicDepthBuffer&&gn.setValue(et,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&gn.setValue(et,"isOrthographic",w.isOrthographicCamera===!0),Ct!==w&&(Ct=w,ce=!0,xs=!0)}if(Le.needsLights&&(ci.state.sunShadowMap.length>0&&gn.setValue(et,"sunShadowMap",ci.state.sunShadowMap,Ht),ci.state.directionalShadowMap.length>0&&gn.setValue(et,"directionalShadowMap",ci.state.directionalShadowMap,Ht),ci.state.spotShadowMap.length>0&&gn.setValue(et,"spotShadowMap",ci.state.spotShadowMap,Ht),ci.state.pointShadowMap.length>0&&gn.setValue(et,"pointShadowMap",ci.state.pointShadowMap,Ht)),ut.isSkinnedMesh){gn.setOptional(et,ut,"bindMatrix"),gn.setOptional(et,ut,"bindMatrixInverse");let Fn=ut.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),gn.setValue(et,"boneTexture",Fn.boneTexture,Ht))}ut.isBatchedMesh&&(gn.setOptional(et,ut,"batchingTexture"),gn.setValue(et,"batchingTexture",ut._matricesTexture,Ht),gn.setOptional(et,ut,"batchingIdTexture"),gn.setValue(et,"batchingIdTexture",ut._indirectTexture,Ht),gn.setOptional(et,ut,"batchingColorTexture"),ut._colorsTexture!==null&&gn.setValue(et,"batchingColorTexture",ut._colorsTexture,Ht));let je=xt.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&At.update(ut,xt,zn),(ce||Le.receiveShadow!==ut.receiveShadow)&&(Le.receiveShadow=ut.receiveShadow,gn.setValue(et,"receiveShadow",ut.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&J.environment!==null&&($n.envMapIntensity.value=J.environmentIntensity),$n.dfgLUT!==void 0&&($n.dfgLUT.value=k1()),ce){if(gn.setValue(et,"toneMappingExposure",q.toneMappingExposure),Le.needsLights&&Ei($n,xs),Wt&&nt.fog===!0&&Zt.refreshFogUniforms($n,Wt),Zt.refreshMaterialUniforms($n,nt,le,Ue,F.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Fn=M,Tn=0;for(let si of F.state.lightProbeGridArray)si.texture!==null&&(Fn.textures[Tn]=si.texture,Fn.min[Tn]=si.boundingBox.min,Fn.max[Tn]=si.boundingBox.max,Fn.resolution[Tn]=si.resolution,Tn++);for(let si in Fn)Fn[si].length=Tn;$n.probesSH.value=Fn.textures,$n.probesMin.value=Fn.min,$n.probesMax.value=Fn.max,$n.probesResolution.value=Fn.resolution}lo.upload(et,mo(Le),$n,Ht)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(lo.upload(et,mo(Le),$n,Ht),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&gn.setValue(et,"center",ut.center),gn.setValue(et,"modelViewMatrix",ut.modelViewMatrix),gn.setValue(et,"normalMatrix",ut.normalMatrix),gn.setValue(et,"modelMatrix",ut.matrixWorld),nt.uniformsGroups!==void 0){let Fn=nt.uniformsGroups;for(let Tn=0,si=Fn.length;Tn<si;Tn++){let Sr=Fn[Tn];De.update(Sr,zn),De.bind(Sr,zn)}}return zn}function Ei(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.sunLights.needsUpdate=J,w.sunLightShadows.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function Mr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return vt},this.getActiveMipmapLevel=function(){return ft},this.getRenderTarget=function(){return Ft},this.setRenderTargetTextures=function(w,J,xt){let nt=Ge.get(w);nt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Ge.get(w.texture).__webglTexture=J,Ge.get(w.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:xt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){let xt=Ge.get(w);xt.__webglFramebuffer=J,xt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(w,J=0,xt=0){Ft=w,vt=J,ft=xt;let nt=null,ut=!1,Wt=!1;if(w){let ee=Ge.get(w);if(ee.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(et.FRAMEBUFFER,ee.__webglFramebuffer),It.copy(w.viewport),Se.copy(w.scissor),Be=w.scissorTest,Mt.viewport(It),Mt.scissor(Se),Mt.setScissorTest(Be),pt=-1;return}else if(ee.__webglFramebuffer===void 0)Ht.setupRenderTarget(w);else if(ee.__hasExternalTextures)Ht.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let nn=w.depthTexture;if(ee.__boundDepthTexture!==nn){if(nn!==null&&Ge.has(nn)&&(w.width!==nn.image.width||w.height!==nn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(w)}}let oe=w.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Wt=!0);let Re=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Re[J])?nt=Re[J][xt]:nt=Re[J],ut=!0):w.samples>0&&Ht.useMultisampledRTT(w)===!1?nt=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?nt=Re[xt]:nt=Re,It.copy(w.viewport),Se.copy(w.scissor),Be=w.scissorTest}else It.copy(We).multiplyScalar(le).floor(),Se.copy(Qe).multiplyScalar(le).floor(),Be=ln;if(xt!==0&&(nt=gt),Mt.bindFramebuffer(et.FRAMEBUFFER,nt)&&Mt.drawBuffers(w,nt),Mt.viewport(It),Mt.scissor(Se),Mt.setScissorTest(Be),ut){let ee=Ge.get(w.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee.__webglTexture,xt)}else if(Wt){let ee=J;for(let oe=0;oe<w.textures.length;oe++){let Re=Ge.get(w.textures[oe]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+oe,Re.__webglTexture,xt,ee)}}else if(w!==null&&xt!==0){let ee=Ge.get(w.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,ee.__webglTexture,xt)}pt=-1};function Qi(w){let J=Ge.get(w);return(J.__readFormat!==w.format||J.__readType!==w.type)&&(J.__readFormat=w.format,J.__readType=w.type,J.__formatReadable=Bt.textureFormatReadable(w.format),J.__typeReadable=Bt.textureTypeReadable(w.type)),J}this.readRenderTargetPixels=function(w,J,xt,nt,ut,Wt,me,ee=0){if(!(w&&w.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(oe=oe[me],Array.isArray(oe)&&(oe=oe[0])),oe){Mt.bindFramebuffer(et.FRAMEBUFFER,oe);try{let Re=w.textures[ee],nn=Re.format,dn=Re.type;w.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ee);let we=Qi(Re);if(we.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-nt&&xt>=0&&xt<=w.height-ut&&et.readPixels(J,xt,nt,ut,Xt.convert(nn),Xt.convert(dn),Wt)}finally{let Re=Ft!==null?Ge.get(Ft).__webglFramebuffer:null;Mt.bindFramebuffer(et.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,J,xt,nt,ut,Wt,me,ee=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(oe=oe[me],Array.isArray(oe)&&(oe=oe[0])),oe)if(J>=0&&J<=w.width-nt&&xt>=0&&xt<=w.height-ut){Mt.bindFramebuffer(et.FRAMEBUFFER,oe);let Re=w.textures[ee],nn=Re.format,dn=Re.type;w.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ee);let we=Qi(Re);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,an),et.bufferData(et.PIXEL_PACK_BUFFER,Wt.byteLength,et.STREAM_READ),et.readPixels(J,xt,nt,ut,Xt.convert(nn),Xt.convert(dn),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);let Xn=Ft!==null?Ge.get(Ft).__webglFramebuffer:null;Mt.bindFramebuffer(et.FRAMEBUFFER,Xn);let Dn=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Qd(et,Dn,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,an),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Wt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(an),et.deleteSync(Dn),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,xt=0){let nt=Math.pow(2,-xt),ut=Math.floor(w.image.width*nt),Wt=Math.floor(w.image.height*nt),me=J!==null?J.x:0,ee=J!==null?J.y:0;Ht.setTexture2D(w,0),et.copyTexSubImage2D(et.TEXTURE_2D,xt,0,0,me,ee,ut,Wt),Mt.unbindTexture()},this.copyTextureToTexture=function(w,J,xt=null,nt=null,ut=0,Wt=0){let me,ee,oe,Re,nn,dn,we,an,Xn,Dn=w.isCompressedTexture?w.mipmaps[Wt]:w.image;if(xt!==null)me=xt.max.x-xt.min.x,ee=xt.max.y-xt.min.y,oe=xt.isBox3?xt.max.z-xt.min.z:1,Re=xt.min.x,nn=xt.min.y,dn=xt.isBox3?xt.min.z:0;else{let gn=Math.pow(2,-ut);me=Math.floor(Dn.width*gn),ee=Math.floor(Dn.height*gn),w.isDataArrayTexture?oe=Dn.depth:w.isData3DTexture?oe=Math.floor(Dn.depth*gn):oe=1,Re=0,nn=0,dn=0}nt!==null?(we=nt.x,an=nt.y,Xn=nt.z):(we=0,an=0,Xn=0);let Sn=Xt.convert(J.format),ii=Xt.convert(J.type),Le;J.isData3DTexture?(Ht.setTexture3D(J,0),Le=et.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ht.setTexture2DArray(J,0),Le=et.TEXTURE_2D_ARRAY):(Ht.setTexture2D(J,0),Le=et.TEXTURE_2D),Mt.activeTexture(et.TEXTURE0),Mt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,J.flipY),Mt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Mt.pixelStorei(et.UNPACK_ALIGNMENT,J.unpackAlignment);let ci=Mt.getParameter(et.UNPACK_ROW_LENGTH),yn=Mt.getParameter(et.UNPACK_IMAGE_HEIGHT),mi=Mt.getParameter(et.UNPACK_SKIP_PIXELS),zn=Mt.getParameter(et.UNPACK_SKIP_ROWS),cs=Mt.getParameter(et.UNPACK_SKIP_IMAGES);Mt.pixelStorei(et.UNPACK_ROW_LENGTH,Dn.width),Mt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Dn.height),Mt.pixelStorei(et.UNPACK_SKIP_PIXELS,Re),Mt.pixelStorei(et.UNPACK_SKIP_ROWS,nn),Mt.pixelStorei(et.UNPACK_SKIP_IMAGES,dn);let ce=w.isDataArrayTexture||w.isData3DTexture,xs=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){let gn=Ge.get(w),$n=Ge.get(J),je=Ge.get(gn.__renderTarget),Fn=Ge.get($n.__renderTarget);Mt.bindFramebuffer(et.READ_FRAMEBUFFER,je.__webglFramebuffer),Mt.bindFramebuffer(et.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let Tn=0;Tn<oe;Tn++)ce&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,ut,dn+Tn),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ge.get(J).__webglTexture,Wt,Xn+Tn)),et.blitFramebuffer(Re,nn,Re+me,nn+ee,we,an,we+me,an+ee,et.DEPTH_BUFFER_BIT,et.NEAREST);Mt.bindFramebuffer(et.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ut!==0||w.isRenderTargetTexture||Ge.has(w)){let gn=Ge.get(w),$n=Ge.get(J);Mt.bindFramebuffer(et.READ_FRAMEBUFFER,$),Mt.bindFramebuffer(et.DRAW_FRAMEBUFFER,dt);for(let je=0;je<oe;je++)ce?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,gn.__webglTexture,ut,dn+je):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,gn.__webglTexture,ut),xs?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,$n.__webglTexture,Wt,Xn+je):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,$n.__webglTexture,Wt),ut!==0?et.blitFramebuffer(Re,nn,Re+me,nn+ee,we,an,we+me,an+ee,et.COLOR_BUFFER_BIT,et.NEAREST):xs?et.copyTexSubImage3D(Le,Wt,we,an,Xn+je,Re,nn,me,ee):et.copyTexSubImage2D(Le,Wt,we,an,Re,nn,me,ee);Mt.bindFramebuffer(et.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else xs?w.isDataTexture||w.isData3DTexture?et.texSubImage3D(Le,Wt,we,an,Xn,me,ee,oe,Sn,ii,Dn.data):J.isCompressedArrayTexture?et.compressedTexSubImage3D(Le,Wt,we,an,Xn,me,ee,oe,Sn,Dn.data):et.texSubImage3D(Le,Wt,we,an,Xn,me,ee,oe,Sn,ii,Dn):w.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Wt,we,an,me,ee,Sn,ii,Dn.data):w.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Wt,we,an,Dn.width,Dn.height,Sn,Dn.data):et.texSubImage2D(et.TEXTURE_2D,Wt,we,an,me,ee,Sn,ii,Dn);Mt.pixelStorei(et.UNPACK_ROW_LENGTH,ci),Mt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,yn),Mt.pixelStorei(et.UNPACK_SKIP_PIXELS,mi),Mt.pixelStorei(et.UNPACK_SKIP_ROWS,zn),Mt.pixelStorei(et.UNPACK_SKIP_IMAGES,cs),Wt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&et.generateMipmap(Le),Mt.unbindTexture()},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&Ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ht.setTextureCube(w,0):w.isData3DTexture?Ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ht.setTexture2DArray(w,0):Ht.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){vt=0,ft=0,Ft=null,Mt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(t),e.unpackColorSpace=xn._getUnpackColorSpace()}};var Wf={type:"change"},pu={type:"start"},qf={type:"end"},Cc=new or,Xf=new Fi,G1=Math.cos(70*bc.DEG2RAD),ni=new X,Pi=2*Math.PI,wn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fu=1e-6,Pc=class extends oa{constructor(t,e=null){super(t,e),this.state=wn.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:Ks.ROTATE,TWO:Ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Kn,this._lastTargetPosition=new X,this._quat=new Kn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zs,this._sphericalDelta=new Zs,this._scale=1,this._panOffset=new X,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new X,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=X1.bind(this),this._onPointerDown=W1.bind(this),this._onPointerUp=q1.bind(this),this._onContextMenu=Q1.bind(this),this._onMouseWheel=J1.bind(this),this._onKeyDown=K1.bind(this),this._onTouchStart=$1.bind(this),this._onTouchMove=j1.bind(this),this._onMouseDown=Y1.bind(this),this._onMouseMove=Z1.bind(this),this._interceptControlDown=tv.bind(this),this._interceptControlUp=ev.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=wn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wf),this.update(),this.state=wn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ni.copy(e).sub(this.target),ni.applyQuaternion(this._quat),this._spherical.setFromVector3(ni),this.autoRotate&&this.state===wn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pi:n>Math.PI&&(n-=Pi),s<-Math.PI?s+=Pi:s>Math.PI&&(s-=Pi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ni.setFromSpherical(this._spherical),ni.applyQuaternion(this._quatInverse),e.copy(this.target).add(ni),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ni.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ni.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Cc.origin.copy(this.object.position),Cc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cc.direction))<G1?this.object.lookAt(this.target):(Xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cc.intersectPlane(Xf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fu||this._lastTargetPosition.distanceToSquared(this.target)>fu?(this.dispatchEvent(Wf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pi/60*this.autoRotateSpeed*t:Pi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ni.setFromMatrixColumn(e,0),ni.multiplyScalar(-t),this._panOffset.add(ni)}_panUp(t,e){this.screenSpacePanning===!0?ni.setFromMatrixColumn(e,1):(ni.setFromMatrixColumn(e,0),ni.crossVectors(this.object.up,ni)),ni.multiplyScalar(t),this._panOffset.add(ni)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ni.copy(s).sub(this.target);let r=ni.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function W1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function X1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function q1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qf),this.state=wn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Y1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wn.DOLLY;break;case Js.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wn.ROTATE}break;case Js.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wn.PAN}break;default:this.state=wn.NONE}this.state!==wn.NONE&&this.dispatchEvent(pu)}function Z1(i){switch(this.state){case wn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function J1(i){this.enabled===!1||this.enableZoom===!1||this.state!==wn.NONE||(i.preventDefault(),this.dispatchEvent(pu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qf))}function K1(i){this.enabled!==!1&&this._handleKeyDown(i)}function $1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ks.ROTATE:if(this.enableRotate===!1){this.state=wn.NONE;break}this._handleTouchStartRotate(i),this.state=wn.TOUCH_ROTATE;break;case Ks.PAN:if(this.enablePan===!1){this.state=wn.NONE;break}this._handleTouchStartPan(i),this.state=wn.TOUCH_PAN;break;default:this.state=wn.NONE}break;case 2:switch(this.touches.TWO){case Ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wn.TOUCH_DOLLY_PAN;break;case Ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wn.TOUCH_DOLLY_ROTATE;break;default:this.state=wn.NONE}break;default:this.state=wn.NONE}this.state!==wn.NONE&&this.dispatchEvent(pu)}function j1(i){switch(this._trackPointer(i),this.state){case wn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wn.NONE}}function Q1(i){this.enabled!==!1&&i.preventDefault()}function tv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ev(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ji(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let M=0;M<s;M++)r[3*M+0]=n.getX(M),r[3*M+1]=n.getY(M),r[3*M+2]=n.getZ(M)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let M=0;M<l;M++){let O=9*M,F=r[O+0],x=r[O+1],P=r[O+2],j=r[O+3],q=r[O+4],Q=r[O+5],it=r[O+6],gt=r[O+7],$=r[O+8],dt=it-j,vt=gt-q,ft=$-Q,Ft=F-j,pt=x-q,Ct=P-Q,It=vt*Ct-ft*pt,Se=ft*Ft-dt*Ct,Be=dt*pt-vt*Ft,Et=1/(Math.sqrt(It*It+Se*Se+Be*Be)||1);c[3*M+0]=It*Et,c[3*M+1]=Se*Et,c[3*M+2]=Be*Et}let h=new Int32Array(s),f=new Float64Array(s*3),u=1;for(;u<s*2;)u<<=1;let d=u-1,v=new Int32Array(u),C=0;for(let M=0;M<s;M++){let O=3*M,F=Math.trunc(r[O+0]*a),x=Math.trunc(r[O+1]*a),P=Math.trunc(r[O+2]*a),j=(Math.imul(F,73856093)^Math.imul(x,19349663)^Math.imul(P,83492791))&d;for(;;){let q=v[j];if(q===0){let it=3*C;f[it+0]=F,f[it+1]=x,f[it+2]=P,v[j]=C+1,h[M]=C++;break}let Q=3*(q-1);if(f[Q+0]===F&&f[Q+1]===x&&f[Q+2]===P){h[M]=q-1;break}j=j+1&d}}let p=new Int32Array(C+1);for(let M=0;M<s;M++)p[h[M]+1]++;for(let M=0;M<C;M++)p[M+1]+=p[M];let m=new Int32Array(s),S=p.slice(0,C);for(let M=0;M<l;M++){let O=3*M;m[S[h[O+0]]++]=M,m[S[h[O+1]]++]=M,m[S[h[O+2]]++]=M}let L=new Float32Array(s*3);for(let M=0;M<l;M++){let O=3*M,F=c[O+0],x=c[O+1],P=c[O+2];for(let j=0;j<3;j++){let q=O+j,Q=h[q],it=0,gt=0,$=0;for(let vt=p[Q],ft=p[Q+1];vt<ft;vt++){let Ft=3*m[vt],pt=c[Ft+0],Ct=c[Ft+1],It=c[Ft+2];F*pt+x*Ct+P*It>o&&(it+=pt,gt+=Ct,$+=It)}let dt=1/(Math.sqrt(it*it+gt*gt+$*$)||1);L[3*q+0]=it*dt,L[3*q+1]=gt*dt,L[3*q+2]=$*dt}}return e.setAttribute("normal",new Jn(L,3,!1)),e}var gr=document.getElementById("stage"),Yf=document.getElementById("msg"),Zf={r0:["\u4E0B\u306E\u5E83\u3055",3.2,2.4,4],rw:["\u304F\u3073\u308C\u306E\u7D30\u3055",2.8,1.8,3.6],hw:["\u304F\u3073\u308C\u306E\u9AD8\u3055",.7,.3,3],rt:["\u4E0A\u306E\u5E83\u3055",3.8,2.6,5],f1:["1.5\u968E\u306E\u9AD8\u3055",2.2,1.4,3.2],f2:["2\u968E\u306E\u9AD8\u3055",4.2,2.4,5.5],h:["\u88CF\u30C6\u30E9\u30B9\u306E\u9AD8\u3055",5.2,3.2,7],sw:["\u968E\u6BB5\u306E\u5E83\u3055",.9,.4,1.2,.02],sd:["\u968E\u6BB5\u306E\u5965\u884C\u304D",.31,.17,.39,.02],rp:["\u5186\u3044\u53F0\u306E\u5E83\u3055",1.7,1,2],ht:["\u9418\u697C\u306E\u9AD8\u3055",6.6,3.5,7.5]},Ie={},nv=()=>{for(let i in Zf)Ie[i]=Zf[i][1]};nv();try{let Ct=function(g,_,y,A,T,B){let Y=_.elements,H=Math.floor(J(Y[12]*7.3,Y[13]*5.1,Y[14]*9.7)*64),U=g[0]==="w",W=dt[U?"wood":g](H).map((I,N)=>N<2?I+(N&&U?.003:0)+.0015:I-(N===3&&U?.008:.003));return U?(W[0]=J(Y[14],Y[12],3),W[2]=Math.max(y,A,T)/3.4):g==="stone"&&H%2&&(W[0]+=W[2],W[2]*=-1),B&&(W[1]+=W[3],W[3]*=-1),[W,g==="slate"?1:g==="wood"?2:g==="woodx"?3:0]},Ln=function(g,_,y,A,T,B=0,Y=0){let H=y-_>=360,U=Math.max(2,Math.ceil((y-_)/4)),W=[A,...g===Mt&&Ie.hw>A+.01&&Ie.hw<T-.01?[Ie.hw]:[],T],I=[],N=(...R)=>{for(let V of R)I.push(...V)},z=R=>[B,R,Y],D=(R,V)=>{let[Z,tt]=Bt(g(R),_+(y-_)*V/U);return[B+Z,R,Y+tt]};for(let R=0;R<U;R++){for(let V=0;V<W.length-1;V++){let[Z,tt]=[W[V],W[V+1]];N(D(Z,R),D(Z,R+1),D(tt,R+1),D(Z,R),D(tt,R+1),D(tt,R))}N(z(T),D(T,R),D(T,R+1)),N(z(A),D(A,R+1),D(A,R))}if(!H)for(let R=0;R<W.length-1;R++){let[V,Z]=[W[R],W[R+1]];N(z(V),D(V,0),D(Z,0),z(V),D(Z,0),z(Z)),N(z(V),D(Z,U),D(V,U),z(V),z(Z),D(Z,U))}let G=new mn;return G.setAttribute("position",new Ce(I,3)),G.computeVertexNormals(),ji(G,.35)},Ge=function(g,_,y,A,T,B=96){let Y=[],H=(W,I)=>{let N=W%B*360/B,[z,D]=Bt(g(N),N);return[_+z,I,y+D]};for(let W=0;W<B;W++){let I=H(W,A),N=H(W+1,A),z=H(W+1,T),D=H(W,T);Y.push(...I,...N,...z,...I,...z,...D,_,T,y,...D,...z,_,A,y,...N,...I)}let U=new mn;return U.setAttribute("position",new Ce(Y,3)),U.computeVertexNormals(),ji(U,.35)},Vt=function(g,_,y,A,T,B){let Y=new ds(1,1,1,4,1),H=Y.attributes.position,U=lt(1,1,1),W=U.attributes.position;for(let I=0;I<W.count;I++){let N=W.getY(I)>0;W.setXYZ(I,W.getX(I)*(N?y:g),N?B:T,W.getZ(I)*(N?A:_))}return Y.dispose(),U.computeVertexNormals(),U},Pt=function(g,_,y,A){let T=[-g/2,y,_/2],B=[g/2,y,_/2],Y=[0,y+A,_/2],H=[-g/2,y,-_/2],U=[g/2,y,-_/2],W=[0,y+A,-_/2],I=[T,B,Y,U,H,W,T,Y,W,T,W,H,B,U,W,B,W,Y,T,H,U,T,U,B].flat(),N=new mn;return N.setAttribute("position",new Ce(I,3)),N.computeVertexNormals(),N},Tt=function(g,_,y,A,T,B,Y,H,U=0,W=0){for(let I of Y.r)Ht(g,re(new ta(y,I[1],6,H*Math.max(3,Math.ceil((T-A)/H/4)),(T-A)*at),H,N=>[y+A,I[0]*9+g,N*3.7+1]),_===Qt?en:_,N=>{N.rotation.set(-Math.PI/2,0,(A-90)*at),N.position.set(U,B+I[0],W)});for(let I=0;I<=H;I++){let N=A+(T-A)*I/H,[z,D]=Bt(y,N);Rt(g,U+z,B,W+D,N,Y)}},Xt=function(g,_,y,A,T){let B=Math.max(3,Math.ceil((A-y)/2.5)),Y=g.length,H=[],U=(N,z)=>{let D=y+(A-y)*N/B,[G,R]=g[z%Y],V=.005*nt(D*.35+z*3,R*9,_),[Z,tt]=Bt(_+G+V,D);return[Z,T+R+V,tt]},W=N=>{let[z,D]=Bt(_,y+(A-y)*N/B);return[z,T+g.reduce((G,R)=>G+R[1],0)/Y,D]};for(let N=0;N<Y;N++){for(let z=0;z<B;z++)H.push(...U(z,N),...U(z+1,N),...U(z+1,N+1),...U(z,N),...U(z+1,N+1),...U(z,N+1));H.push(...W(0),...U(0,N),...U(0,N+1),...W(B),...U(B,N+1),...U(B,N))}let I=new mn;return I.setAttribute("position",new Ce(H,3)),I.computeVertexNormals(),ji(I,.45)},se=function(g,_,y,A,T){let B=_*(A-y)*at,Y=Math.max(2,Math.round(B/1.28)),H=(A-y)/Y,U=Math.SQRT2,W=R=>{let V=b(R.map(([Z,tt])=>[Z*U,tt]),4);return V.rotateY(Math.PI/4),V},I=(R,V)=>{let Z=new Cs(R,te,V.length);V.forEach((tt,st)=>Z.setMatrixAt(st,tt)),Z.castShadow=Z.receiveShadow=!0,Z.userData.kit=1,Z.frustumCulled=!1,et[g-1].add(Z)},N=(R,V=1)=>{let[Z,tt]=Bt(_,R);return ce([Z,T,tt],[0,R*at]).multiply(new Ne().makeScale(V,1,V))},z=[],D=[],G=.09/_/at;for(let R=0;R<=Y;R++)z.push(N(y+H*R));for(let R=0;R<Y;R++){let V=y+H*R+G,Z=y+H*(R+1)-G,tt=Math.max(2,Math.round(_*(Z-V)*at/.235));Ht(g,Xt([[-.105,-.02],[.105,-.02],[.105,.08],[.082,.11],[-.082,.11],[-.105,.08]],_,V,Z,T),te),Ht(g,Xt([[-.078,.52],[.078,.52],[.082,.55],[.112,.565],[.112,.605],[.088,.63],[-.088,.63],[-.112,.605],[-.112,.565],[-.082,.55]],_,V,Z,T),te);for(let st=0;st<tt;st++){let rt=V+(Z-V)*(st+.5)/tt;D.push(N(rt,1+.05*(J(rt,R,st)-.5)))}}I(W([[0,-.02],[.128,-.02],[.128,.1],[.104,.125],[.104,.6],[.118,.615],[.118,.638],[.142,.655],[.142,.705],[.118,.73],[0,.742]]),z),I(k([[0,.1],[.06,.1],[.06,.135],[.04,.148],[.036,.162],[.052,.19],[.069,.235],[.067,.285],[.048,.345],[.032,.395],[.03,.43],[.045,.442],[.045,.458],[.033,.468],[.058,.485],[.058,.53],[0,.53]],14),D),I(k([[0,.72],[.062,.72],[.062,.745],[.036,.758],[.036,.772],...[...Array(9)].map((R,V)=>{let Z=(-62+152*V/8)*at;return[Math.max(0,.096*Math.cos(Z)),.858+.096*Math.sin(Z)]})],18),[z[0],z[Y]])},jn=function(g,_,y){let A=Math.min(.03,Math.min(g,_,y)*.24),T=g/2,B=_/2,Y=y/2,H=[],U=(R,V,Z,tt)=>[[R*(tt===0?T:T-A),V*(tt===1?B:B-A),Z*(tt===2?Y:Y-A)]][0],W=(...R)=>{let V=new X(...R[1]).sub(new X(...R[0])).cross(new X(...R[2]).sub(new X(...R[0]))),Z=[0,1,2].map(tt=>R[0][tt]+R[1][tt]+R[2][tt]);V.x*Z[0]+V.y*Z[1]+V.z*Z[2]<0&&([R[1],R[2]]=[R[2],R[1]]),H.push(...R.flat())},I=(R,V,Z,tt)=>{W(R,V,Z),W(R,Z,tt)};for(let R of[1,-1]){I(U(R,-1,-1,0),U(R,1,-1,0),U(R,1,1,0),U(R,-1,1,0)),I(U(-1,R,-1,1),U(1,R,-1,1),U(1,R,1,1),U(-1,R,1,1)),I(U(-1,-1,R,2),U(1,-1,R,2),U(1,1,R,2),U(-1,1,R,2));for(let V of[1,-1]){I(U(R,V,-1,0),U(R,V,1,0),U(R,V,1,1),U(R,V,-1,1)),I(U(R,-1,V,0),U(R,1,V,0),U(R,1,V,2),U(R,-1,V,2)),I(U(-1,R,V,1),U(1,R,V,1),U(1,R,V,2),U(-1,R,V,2));for(let Z of[1,-1])W(U(R,V,Z,0),U(R,V,Z,1),U(R,V,Z,2))}}let N=[],z=Math.min(g,_,y)>.09?.013:.005,D=g*7+_*13+y*3;for(let R=0;R<H.length;R+=9){let V=[0,3,6].map(rt=>H.slice(R+rt,R+rt+3)),Z=new X(...V[1]).sub(new X(...V[0])).cross(new X(...V[2]).sub(new X(...V[0]))),tt=[Math.abs(Z.x),Math.abs(Z.y),Math.abs(Z.z)],st=tt.indexOf(Math.max(...tt));for(let rt of V){let bt=rt[0]/g+.5,yt=rt[1]/_+.5,Ot=rt[2]/y+.5;N.push(...st===2?[bt,yt]:st===0?[Ot,yt]:[bt,Ot])}}for(let R=0;R<H.length;R+=3){let[V,Z,tt]=H.slice(R,R+3);for(let st=0;st<3;st++)H[R+st]+=z*nt(V*3.1+D+st*5,Z*3.1+st*3,tt*3.1+D)}let G=new mn;return G.setAttribute("position",new Ce(H,3)),G.setAttribute("uv",new Ce(N,2)),G.computeVertexNormals(),G},Si=function(g,_,y,A,T,B,Y,H){if(At){E(),E();return}let U=ki(_,.12),W=ki(y,.05),I=ki(A,.12),N=[U,W,I].map(rt=>rt.toFixed(2)).join("_"),z=g+"|"+N;De.has(N)||De.set(N,jn(U,W,I)),kt.has(z)||kt.set(z,{l:g,key:N,m:[],c:[],t:[],k:[]});let D=new Ne().compose(new X(...T),uo.setFromEuler(ya.set(B[0],B[1],B[2]||0,"YXZ")),new X(_/U,y/W,A/I));H&&D.premultiply(H);let G=kt.get(z),[R,V]=Ct(vt,D,_,y,A,ft);G.t.push(...R),G.k.push(K||V),G.m.push(D);let Z=E(-.03,.03),tt=E(-.035,.035),st=D.elements;G.c.push(vt[0]==="w"?_s(Is||vr[Y]||"beam",st[12],st[13],st[14]).offsetHSL(0,Z*.6,tt*.6):new xe(Y).offsetHSL(0,Z,tt))},yr=function(g,_,y,A,T,B,Y=1){let H=_.map(st=>new X(...st)),U=new X(...T),W=H.length,I=H.map((st,rt)=>{let bt=H[Math.min(W-1,rt+1)].clone().sub(H[Math.max(0,rt-1)]).normalize(),yt=new X().crossVectors(U,bt).normalize(),Ot=new X().crossVectors(bt,yt).normalize(),Nt=(1+.05*Math.sin(rt*2.1+y*40))*(1+(Y-1)*rt/(W-1)),ne=1+(Y-1)*rt/(W-1);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ke,_e])=>st.clone().addScaledVector(yt,ke*y/2*Nt).addScaledVector(Ot,_e*A/2*ne))}),N=[],z=[],D=(st,rt,bt,yt,Ot,Nt)=>{for(let ne of[st,rt,bt,st,bt,yt])N.push(ne.x,ne.y,ne.z);z.push(0,Ot,1,Ot,1,Nt,0,Ot,1,Nt,0,Nt)};for(let st=0;st<W-1;st++)for(let rt=0;rt<4;rt++){let bt=(rt+1)%4;D(I[st][rt],I[st][bt],I[st+1][bt],I[st+1][rt],st/(W-1),(st+1)/(W-1))}D(I[0][3],I[0][2],I[0][1],I[0][0],0,.05),D(I[W-1][0],I[W-1][1],I[W-1][2],I[W-1][3],0,.05);let G=new mn,R=N.length/3,V=H.slice(1).reduce((st,rt,bt)=>st+rt.distanceTo(H[bt]),0),Z=Math.floor(J(_[0][0]*3,_[0][1],_[0][2]*5)*4),tt=new Float32Array(R*4);for(let st=0;st<R;st++)tt.set([J(_[0][0],_[0][1],_[0][2]),1-(.375+.0625*(Z+1))+.004,V/3.4,.0545],st*4);return G.setAttribute("position",new Ce(N,3)),G.setAttribute("uv",new Ce(z,2)),G.setAttribute("aT",new Jn(tt,4)),G.setAttribute("aK",new Jn(new Float32Array(R).fill(2),1)),G.computeVertexNormals(),Ht(g,G,Sa(!B||vr[B]?"#"+_s(B?B==="#7a4a2c"?"beam":vr[B]:"brace",_[0][0],_[0][1],_[0][2]).getHexString():B))},Mr=function(g,_,y,A,T,B,{cx:Y=0,cz:H=0,red:U=.17,ch:W=Ie.f1/7,hide:I,n0:N}={}){let z=typeof B=="function"?B:()=>B,D=typeof B=="function"?Ie.h:B,G=N||Math.max(1,Math.round((D-T)/W)),R=(D-T)/G;for(let V=0;V<G;V++){let Z=T+V*R,tt=_(Z+R/2),st=tt*(A-y)*at,rt=[],bt=0;for(A-y<359;bt<st-.22;){let Nt=Oe(_r);rt.push(Nt),bt+=Nt}let yt=st/bt,Ot=0;for(let Nt of rt){let ne=Nt*yt,ke=y+(Ot+ne/2)/tt/at;Ot+=ne;let _e=Math.min(R,z(ke)-Z);if(_e<.07||I&&I(ke,Z,_e))continue;let ze=Z+_e/2,qe=_(ze),An=(_(Z+_e)-_(Z))/_e,Ut=E(-.012,.028),[de,Xe]=Bt(qe-.055+Ut,ke);Si(g,ne-.022,_e-.02,.19,[Y+de,ze,H+Xe],[Math.atan(An)+E(-.014,.014),ke*at+E(-.016,.016),E(-.01,.01)],Vi(U))}}},Qi=function(g,_,y,A,T,B,Y,H,{cx:U=0,cz:W=0,red:I=.14,hide:N}={}){let z=Math.max(1,Math.round(_*(A-y)*at/H));for(let D=0;D<z;D++){let G=y+(A-y)*(D+.5)/z,[R,V]=Bt(_-Y/2,G);N&&N(U+R,W+V)||Si(g,2*_*Math.tan((A-y)*at/z/2)*.985-.016,B,Y+E(-.02,.03),[U+R*(1+E(-.004,.006)),T+B/2+E(-.006,.008),W+V],[E(-.012,.012),G*at+E(-.012,.012),E(-.01,.01)],Vi(I))}},ut=function(g){let A=[],T=W=>{for(let I=0;I<g.length-1;I++)if(W<=g[I+1][1]+1e-6){let[N,z]=[g[I],g[I+1]];return N[0]+(z[0]-N[0])*(W-N[1])/(z[1]-N[1])}return g.at(-1)[0]},B=g[0][1],Y=g.at(-1)[1],H=(W,I)=>{I%=96;let N=B+(Y-B)*W/30,z=I/96*Math.PI*2,D=Math.cos(z),G=Math.sin(z),R=W===30?.2:1,V=T(N),[Z,tt,st]=ee(V*D,N,V*G),rt=V+R*(.1*nt(D*1.4+5,N*1.1,G*1.4)+(.17+.22*st)*oe(0,.52,tt)-.12+.03*nt(V*D*4,N*4,V*G*4));return[rt*D,N,rt*G]};for(let W=0;W<96;W++){for(let I=0;I<30;I++){let N=H(I,W),z=H(I,W+1),D=H(I+1,W+1),G=H(I+1,W);A.push(...N,...D,...z,...N,...G,...D)}A.push(0,B,0,...H(0,W),...H(0,W+1),0,Y,0,...H(30,W+1),...H(30,W))}let U=new mn;return U.setAttribute("position",new Ce(A,3)),U.computeVertexNormals(),ji(U,.4)},nn=function(g){let _=Ie.h/5.2,y=A=>{if(A=(A%360+360)%360,A<Re[0][0]||A>Re.at(-1)[0])return-1;for(let T=0;T<Re.length-1;T++)if(A<=Re[T+1][0]){let[B,Y]=[Re[T],Re[T+1]];return B[1]+(Y[1]-B[1])*xt((A-B[0])/(Y[0]-B[0]))}return-1};Wt=(A,T)=>{let B=Math.sin(A*at)*3,Y=Math.cos(A*at)*3;return Math.min(y(A)*_,g(A)-.42)-T+.42*nt(B*.95+4,T*1.25,Y*.95)+.2*nt(B*2.6,T*2.4+3,Y*2.6)},me=(A,T)=>{let B=Wt(A,T);if(B<-.16)return 0;let Y=Math.sin(A*at)*3.2,H=Math.cos(A*at)*3.2,U=oe(-.05,.42,B),[W,I,N]=ee(Y,T,H);return Math.max(0,U*(-.02+(.14+.24*N)*oe(0,.34,I)+.08*nt(Y*.8+5,T*.9,H*.8)+.035*nt(Y*4,T*4,H*4)))}},dn=function(g,_,y=0,A=360){let T=A-y>=360,B=Math.round((A-y)/2.1),Y=Math.max(4,Math.round((_-g)/.13)),H=[],U=(I,N)=>{let z=g+(_-g)*N/Y,D=y+(A-y)*(T?I%B:I)/B,G=Wt(D,z),R=oe(-.1,.4,G),[V,Z]=Bt(Mt(z)-.24*(1-R)+me(D,z)+.035*R,D);return[V,z,Z]};for(let I=0;I<B;I++){for(let N=0;N<Y;N++){let z=U(I,N),D=U(I+1,N),G=U(I+1,N+1),R=U(I,N+1);N%2?H.push(...z,...D,...G,...z,...G,...R):H.push(...z,...D,...R,...D,...G,...R)}H.push(0,_,0,...U(I,Y),...U(I+1,Y),0,g,0,...U(I+1,0),...U(I,0))}if(!T)for(let[I,N]of[[0,1],[B,-1]])for(let z=0;z<Y;z++){let D=g+(_-g)*z/Y,G=g+(_-g)*(z+1)/Y,R=[0,D,0],V=[0,G,0],Z=U(I,z),tt=U(I,z+1);N>0?H.push(...R,...Z,...tt,...R,...tt,...V):H.push(...R,...tt,...Z,...R,...V,...tt)}let W=new mn;return W.setAttribute("position",new Ce(H,3)),W.computeVertexNormals(),ji(W,.4)},Xn=function(g,_,y,A,T,B,Y,H){let U=an[g]||(an[g]={v:[],u:[],c:[],t:[]}),W=new xe(H).offsetHSL(0,E(-.03,.03),E(-.035,.035)),I=Math.max(1,Math.ceil((y-_)/5)),N=.011,z=dt.stone(Math.floor(J(_,A,B)*64)).map((Z,tt)=>tt<2?Z+.0015:Z-.003),D=(A+T)/2,G=[[A+N,0,0],[T-N,0,0],[T-N,Y-.03,0],[T-N-.03,Y,.03],[A+N+.03,Y,.03],[A+N,Y-.03,0]],R=(Z,tt,st=0)=>{let[rt,bt,yt]=G[tt],Ot=(N+yt)/rt/at,Nt=_+Ot+(y-_-2*Ot)*Z/I,[ne,ke]=Bt(rt,Nt);return[ne,B-Y+bt,ke,st===2?(rt-A)/(T-A):Z/I,st?bt/Y:(rt-A)/(T-A)]},V=(...Z)=>{for(let[tt,st,rt,bt,yt]of Z)U.v.push(tt,st,rt),U.u.push(bt,yt),U.c.push(W.r,W.g,W.b),U.t.push(...z)};for(let Z=0;Z<I;Z++)for(let tt=0;tt<6;tt++){let st=(tt+1)%6,rt=tt===3?0:1;V(R(Z,tt,rt),R(Z+1,tt,rt),R(Z+1,st,rt),R(Z,tt,rt),R(Z+1,st,rt),R(Z,st,rt))}for(let Z=1;Z<5;Z++)V(R(0,0,2),R(0,Z,2),R(0,Z+1,2)),V(R(I,0,2),R(I,Z+1,2),R(I,Z,2))},Dn=function(){for(let g in an){let _=an[g],y=new mn,A=_.v.length/3;y.setAttribute("position",new Ce(_.v,3)),y.setAttribute("uv",new Ce(_.u,2)),y.setAttribute("color",new Ce(_.c,3)),y.setAttribute("aT",new Ce(_.t,4)),y.setAttribute("aK",new Ce(new Float32Array(A),1)),y.computeVertexNormals(),Ht(+g,y,we)}an={}},ii=function(g,_,y,A){Sn=[];let T=.52,B=[];for(let W=-9;W<10;W++)for(let I=-9;I<10;I++)B.push([(W+(I&1)*.5+E(-.26,.26))*T,(I*.87+E(-.24,.24))*T]);let Y=[],H=[];for(let W of B){if(Math.hypot(...W)>_+.4)continue;let I=[...Array(26)].map((Z,tt)=>Bt(_,tt*360/26));for(let Z of B){let tt=Z[0]-W[0],st=Z[1]-W[1],rt=Math.hypot(tt,st);if(!rt||rt>1.7)continue;let bt=tt/rt,yt=st/rt,Ot=(W[0]+Z[0])/2*bt+(W[1]+Z[1])/2*yt-.02,Nt=[];for(let ne=0;ne<I.length;ne++){let ke=I[ne],_e=I[(ne+1)%I.length],ze=ke[0]*bt+ke[1]*yt-Ot,qe=_e[0]*bt+_e[1]*yt-Ot;if(ze<=0&&Nt.push(ke),ze*qe<0){let An=ze/(ze-qe);Nt.push([ke[0]+(_e[0]-ke[0])*An,ke[1]+(_e[1]-ke[1])*An])}}if(I=Nt,I.length<3)break}if(I.length<3)continue;let N=[I.reduce((Z,tt)=>Z+tt[0],0)/I.length,I.reduce((Z,tt)=>Z+tt[1],0)/I.length];if(!A(...N))continue;for(let Z=0;Z<I.length;Z++){let tt=I[Z],st=I[(Z+1)%I.length],rt=Math.hypot(st[0]-tt[0],st[1]-tt[1]);if(rt<.02)continue;let bt=(st[1]-tt[1])/rt,yt=-(st[0]-tt[0])/rt,Ot=(tt[0]+st[0])/2,Nt=(tt[1]+st[1])/2,ne=(Ot-N[0])*bt+(Nt-N[1])*yt<0?-1:1,ke=Math.hypot(Ot,Nt)>_-.03?-.012:.02,_e=[tt[0]+bt*ne*ke,tt[1]+yt*ne*ke],ze=[st[0]+bt*ne*ke,st[1]+yt*ne*ke],qe=[(_e[0]+ze[0])/2,(_e[1]+ze[1])/2];Sn.some(An=>Math.hypot(An.M[0]-qe[0],An.M[1]-qe[1])<.035)||Sn.push({A:_e,B:ze,M:qe,L:rt})}let z=y+.045+E(-.012,.012),D=Z=>{G.multiplyScalar(1.32),Z(),G.multiplyScalar(1/1.32)},G=new xe(Oe(fo)).offsetHSL(0,0,E(-.03,.03)),R=(...Z)=>{for(let tt of Z)Y.push(...tt),H.push(G.r,G.g,G.b)},V=(Z,tt)=>[N[0]+(Z[0]-N[0])*tt,N[1]+(Z[1]-N[1])*tt];for(let Z=0;Z<I.length;Z++){let tt=I[Z],st=I[(Z+1)%I.length],rt=V(tt,.93),bt=V(st,.93);Math.hypot(tt[0]-st[0],tt[1]-st[1])<1e-4||(R([N[0],z,N[1]],[rt[0],z,rt[1]],[bt[0],z,bt[1]]),D(()=>{R([rt[0],z,rt[1]],[tt[0],z-.02,tt[1]],[st[0],z-.02,st[1]]),R([rt[0],z,rt[1]],[st[0],z-.02,st[1]],[bt[0],z,bt[1]])}),R([tt[0],z-.02,tt[1]],[tt[0],y-.05,tt[1]],[st[0],y-.05,st[1]]),R([tt[0],z-.02,tt[1]],[st[0],y-.05,st[1]],[st[0],z-.02,st[1]]))}}let U=new mn;U.setAttribute("position",new Ce(Y,3)),U.setAttribute("color",new Ce(H,3)),U.computeVertexNormals(),Ht(g,U,Le)},ci=function(){for(let g of kt.values()){let _=De.get(g.key),y=new mn;for(let T in _.attributes)y.setAttribute(T,_.attributes[T].clone());y.setAttribute("aT",new Ai(new Float32Array(g.t),4)),y.setAttribute("aK",new Ai(new Float32Array(g.k),1));let A=new Cs(y,rn,g.m.length);g.m.forEach((T,B)=>{A.setMatrixAt(B,T),A.setColorAt(B,g.c[B])}),A.castShadow=A.receiveShadow=!0,A.userData.kit=1,A.frustumCulled=!1,et[g.l-1].add(A)}},mi=function(g,_,y,A,T=5,B=.72){let Y=[],H=W=>{let I=W/T,N=Math.sin(Math.PI*Math.min(1,Math.pow(I,B)))*_/2*(I<1?1:0),z=g*I,D=A*I*I;return W===0||W===T?[[0,D,z]]:[[-N,D+y*.35,z],[0,D,z],[N,D+y*.35,z],[0,D-y,z]]};for(let W=0;W<T;W++){let I=H(W),N=H(W+1);for(let z=0;z<4;z++){let D=(z+1)%4;I.length===1?Y.push(...I[0],...N[z],...N[D]):N.length===1?Y.push(...I[D],...I[z],...N[0]):Y.push(...I[z],...N[z],...N[D],...I[z],...N[D],...I[D])}}let U=new mn;return U.setAttribute("position",new Ce(Y,3)),U.computeVertexNormals(),U},Dc=function(g,_,y,A,T,B,Y){let H=new fi;H.position.set(_,y,A),H.scale.setScalar(T),et[g-1].add(H),Ht(H,b(Kf,24),Jf),Ht(H,b([[0,.34],[.268,.34],[.268,.375],[.15,.4],[0,.41]],24),ba),Y(g,ce([_,y,A],[0,B*at],T).multiply(ce([0,.39,0],[0,0]))),$f(g,_,y,A,.24*T,.24*T,B)},gu=function(g,_,y,A,T,B,Y){let H=new fi;H.position.set(_,y,A),H.rotation.y=B*at,et[g-1].add(H);let U=ce([_,y,A],[0,B*at]);Ht(H,lt(T-.02,.36,.5),Lc,z=>z.position.y=.18);for(let z of[-1,1])Ht(H,lt(T+.08,.1,.07),Lc,D=>D.position.set(0,.37,z*.255)),Ht(H,lt(.07,.1,.44),Lc,D=>D.position.set(z*(T/2+.005),.37,0));Ht(H,lt(T-.1,.05,.42),ba,z=>z.position.y=.375);let W=Math.max(3,Math.round(T/.27));for(let z of[-1,1])for(let D=0;D<W;D++)je(g,"leaf",U.clone().multiply(ce([(D-(W-1)/2)*(T-.22)/(W-1),.42,z*.12],[0,z>0?0:Math.PI])).multiply(ce([0,0,0],[-16*at,0],.72)),Fn[0]);let I=.19,N=Math.floor((T-.12)/I);for(let[z,D]of[[-1,0],[0,1],[1,0]]){let G=N-D;for(let R=0;R<G;R++){let V=(R-(G-1)/2)*I,Z=z*.15,tt=.62-.35*(V/T)**2-1.2*Z*Z;je(g,"stem",U.clone().multiply(ce([V,.4,Z],[0,0],[.8,tt-.4,.8])),"#6f8a35");let st=Y[(Math.abs(2*R-(G-1))/2|0)%2^(z!==0?1:0)];Sr(g,U.clone().multiply(ce([V,tt,Z],[z*.42,0,-V*.7])),st[0],st[1])}}},xu=function(g){if(Nc[g])return Nc[g];let _=window.TREES[g],y=new Int16Array(_u(_.v)),A=new Uint16Array(_u(_.f)),T=new mn,B=new Float32Array(y.length);for(let V=0;V<y.length;V++)B[V]=y[V]*3.4/32767;T.setAttribute("position",new Jn(B,3)),T.setIndex(new Jn(A,1)),T.computeVertexNormals();let Y=T.toNonIndexed(),H=Y.attributes.position,U=Y.attributes.normal,W=new Float32Array(H.count*3),[I,N,z]=jf[g].map(V=>new xe(V)),D=new xe("#6a523d"),G=new xe("#9b7e5c"),R=new xe;for(let V=0;V<H.count;V++){let Z=H.getX(V),tt=H.getY(V),st=H.getZ(V),rt=U.getY(V),bt=nt(Z*2.3+4,tt*2.3,st*2.3)*.18;if(V<_.leaf*3){let yt=Math.max(0,Math.min(1,.5+.42*rt+bt+(tt/_.h-.6)*.35));R.copy(I).multiplyScalar(.5).lerp(N,Math.max(0,yt-.35)*(g==="willow"?.3:.45));let Ot=Qf[g];H.setXYZ(V,Z-U.getX(V)*Ot,tt-rt*Ot,st-U.getZ(V)*Ot)}else R.copy(D).lerp(G,Math.max(0,Math.min(1,.45+.3*rt+bt*1.6)));R.toArray(W,V*3)}return Y.setAttribute("color",new Jn(W,3)),Y.userData.keep=1,T.dispose(),Nc[g]=Y},yu=function(g){if(Uc[g])return Uc[g];let _=tp[g],y=xu(g),A=y.attributes.position,T=window.TREES[g].leaf,B=new X,Y=new X,H=new X,U=new Float32Array(T),W=window.TREES[g].h,I=new Zi,N=0,z=new X,D=yt=>{B.fromBufferAttribute(A,yt*3),Y.fromBufferAttribute(A,yt*3+1),H.fromBufferAttribute(A,yt*3+2),z.crossVectors(Y.clone().sub(B),H.clone().sub(B))};for(let yt=0;yt<T;yt++)D(yt),N+=z.length(),U[yt]=N,I.expandByPoint(B);let G=yt=>(yt.y-I.min.y)/(I.max.y-I.min.y),R=I.getCenter(new X),V=vu[g].map(()=>({m:[],c:[],n:[]})),[Z,tt,st]=_.pal.map(yt=>new xe(yt)),rt=[],bt=(...yt)=>new X(...yt);ue=g.length*977+31;for(let yt=0,Ot=0;Ot<_.n&&yt<_.n*30;yt++){let Nt=E()*N,ne=0,ke=T-1;for(;ne<ke;){let ht=ne+ke>>1;U[ht]<Nt?ne=ht+1:ke=ht}if(D(ne),z.normalize(),g!=="willow"&&z.y<-.55&&E()<.75||g==="cedar"&&z.y<-.1&&E()<.7||g==="willow"&&z.y<.45&&Ot>120&&E()<.35||g==="willow"&&Ot<=120&&(z.y<.35||G(B)<.72))continue;let _e=E(),ze=E();_e+ze>1&&(_e=1-_e,ze=1-ze);let qe=B.clone().multiplyScalar(1-_e-ze).addScaledVector(Y,_e).addScaledVector(H,ze),An=_.gap;if(rt.some(ht=>ht.distanceToSquared(qe)<An*An))continue;rt.push(qe.clone()),Ot++;let Ut=g==="willow"?bt(qe.x,0,qe.z).normalize():qe.clone().sub(bt(R.x,g==="cedar"?qe.y-.25:R.y-.25,R.z)).normalize(),de=bt(E(-1,1),E(-1,1),E(-1,1)),Xe=g==="cedar"?bt(Ut.x*.35,1,Ut.z*.35).addScaledVector(de,.38).normalize():z.clone().addScaledVector(Ut,.7).addScaledVector(de,g==="willow"?.3:.62).normalize(),wt=g==="willow"?bt(0,-1,0).addScaledVector(z,Math.max(0,z.y)*.95).addScaledVector(Ut,.12+.5*Math.max(0,z.y)).addScaledVector(de,.1+.12*Math.max(0,z.y)):g==="cedar"?bt(Ut.x,-.16,Ut.z).addScaledVector(de,.45):bt(Ut.x*.7+de.y,-.45+de.x*.75,Ut.z*.7+de.z);wt.addScaledVector(Xe,-wt.dot(Xe)).normalize();let ae=bt().crossVectors(wt,Xe),Kt=E(..._.s),Te=qe.y/W,ct=qe.clone().addScaledVector(z,g==="beech"?.05:.02).addScaledVector(wt,-_.h*Kt*(g==="willow"?.22:.38));if(g==="willow"&&ct.y-_.h*Kt<.42)continue;let qt=z.clone().multiplyScalar(g==="cedar"?.3:.42).addScaledVector(Ut,g==="cedar"?.45:.8).add(bt(0,g==="cedar"?.65:g==="willow"?.35:.1,0)).normalize(),fe=Math.max(0,Math.min(1,.42+.34*qt.y+.74*nt(qe.x*1.9+7,qe.y*1.9,qe.z*1.9)+(Te-.65)*.7+E(-.16,.16)*.45)),Pe=fe<.5?Z.clone().lerp(tt,fe*2):tt.clone().lerp(st,fe*2-1),Gt=nt(qe.x*1.5+13,qe.y*1.5+3,qe.z*1.5)*1.7+E(-.5,.5)*.3;Pe.lerp(new xe(Gt>0?_.warm:_.cool),Math.min(.66,Math.abs(Gt)*.78)),E()<.05&&Pe.lerp(new xe(Oe(_.odd)),.28);let ot=V[Ot%V.length];ot.m.push(new Ne().makeBasis(ae,wt,Xe).scale(bt(Kt,Kt,Kt)).setPosition(ct)),ot.c.push(Pe.multiplyScalar(1.06)),ot.n.push(qt.x,qt.y,qt.z)}return Uc[g]=V.map((yt,Ot)=>{let Nt=vu[g][Ot];return Nt.setAttribute("aN",new Ai(new Float32Array(yt.n),3)),{g:Nt,q:yt}})},np=function(g){if(Oc[g])return Oc[g];let _=(U,W,I)=>new X(U,W,I),y=ep[g],A=["sh","lo","mi","hi"].map(U=>new xe(y[U])),T={p:[],n:[],d:[],s:[],c:[],wood:[]},B=U=>{U=Math.max(0,Math.min(2.999,U*3));let W=Math.floor(U);return A[W].clone().lerp(A[W+1],U-W)},Y=(U,W,I,N,z,D,G,R)=>{T.p.push(U.x,U.y,U.z),T.n.push(W.x,W.y,W.z),T.d.push(I.x,I.y,I.z),T.s.push(N,z,D,G);let V=B(R);T.c.push(V.r,V.g,V.b)},H=_(-9,12,8).normalize();if(g==="beech"){ue=8101;let U=[[-.12,2.16,.02,.5],[.36,2.02,.22,.4],[-.62,1.92,.18,.42],[.1,1.86,.52,.4],[-.3,1.72,-.48,.42],[.42,1.76,-.36,.4],[-.98,1.56,-.1,.36],[-.62,1.5,.52,.34],[.76,1.6,-.02,.34],[.44,1.44,.56,.32],[-.16,1.42,.7,.3],[-.78,1.38,-.48,.31],[.12,1.36,-.62,.33],[.88,1.3,.3,.25],[-1.16,1.3,.26,.24],[.7,1.26,-.42,.27],[-.12,2.5,-.1,.27],[.2,2.42,.18,.24]],W=_(-.1,1.62,0);for(let[I,N,z,D]of U){let G=_(I,N,z),R=G.clone().sub(W).normalize(),V=Math.round(13+D*26),Z=E(-.07,.07);for(let tt=0;tt<V;tt++){let st=1-2*(tt+.5)/V,rt=tt*2.39996+E(-.4,.4),bt=Math.sqrt(1-st*st),yt=_(Math.cos(rt)*bt,st,Math.sin(rt)*bt);if(yt.dot(R)<-.45)continue;let Ot=G.clone().addScaledVector(yt,D*E(.52,.8)),Nt=yt.clone().multiplyScalar(.8).addScaledVector(R,.45).normalize(),ne=D*E(1.05,1.45),ke=.4+.3*Nt.dot(H)+.16*Nt.y+.2*(N-1.7)+Z+E(-.06,.06),_e=E()<.13;Y(Ot,Nt,_(E(-1,1),E(-1,1),E(-1,1)).normalize(),ne,ne,0,_e?3:Math.floor(E(0,3)),ke)}if(I===U[0][0])for(let[tt,st,rt]of[[-.1,1.24,.02],[.14,1.3,.14],[-.34,1.3,-.06],[.02,1.34,-.26],[.3,1.3,-.1]])Y(_(tt,st,rt),_(0,-.8,.3).normalize(),_(E(-1,1),E(-1,1),E(-1,1)).normalize(),.44,.44,0,Math.floor(E(0,3)),.03);for(let tt=0;tt<5;tt++)Y(G.clone().addScaledVector(_(E(-1,1),E(-1,1),E(-1,1)),D*.3).addScaledVector(R,-D*.35),R.clone().multiplyScalar(.6).add(_(0,-.6,0)).normalize(),_(E(-1,1),E(-1,1),E(-1,1)).normalize(),D*1.55,D*1.55,0,Math.floor(E(0,3)),E(-.05,.1))}}else{let U=yu(g),W=window.TREES[g].h,I=g==="cedar",N=_(),z=_(),D=_(),G=_(),R=_(),V=[];I&&(U.forEach(({q:Z})=>Z.m.forEach(tt=>{G.setFromMatrixPosition(tt),G.y>W*.86&&V.push(G.clone())})),V.forEach(Z=>R.add(Z)),R.multiplyScalar(1/Math.max(1,V.length))),ue=8200+g.length,U.forEach(({q:Z})=>Z.m.forEach((tt,st)=>{if(E()<(I?.22:.4))return;tt.extractBasis(N,z,D),G.setFromMatrixPosition(tt);let rt=z.clone().normalize();I||(rt.x*=.22,rt.z*=.22,rt.y=-1,rt.normalize());let bt=_(Z.n[st*3],Z.n[st*3+1],Z.n[st*3+2]);if(I){let yt=Math.max(0,Math.min(1,(W*.97-G.y)/(W*.46)));if(G.y>W*.9)return;let Ot=.3+.7*yt,Nt=1-yt;G.x=R.x*Nt+(G.x-R.x*Nt)*Ot,G.z=R.z*Nt+(G.z-R.z*Nt)*Ot,rt.y+=.1+.75*(1-yt)*(1-yt),rt.normalize();let ne=E(.5,.72)*(1.14-.42*G.y/W)*(.44+.56*yt),ke=.36+.3*bt.dot(H)+.16*bt.y+.24*(G.y/W-.6)+.16*nt(G.x*2+3,G.y*2.4,G.z*2)+E(-.05,.05);Y(G.clone().addScaledVector(rt,-.1),bt,rt,ne*.92,ne,.5,4+Math.floor(E(0,2)),ke)}else{let yt=Math.atan2(G.x-.08,G.z),Ot=G.y/W,Nt=Math.sin(yt*4+.6)*.55+Math.sin(yt*7+2.1)*.45+.35*nt(G.x*2,1,G.z*2);if(Nt<-.12&&Ot<.8||E()<.3)return;let ne=Math.min(E(.62,.95)*(Nt>.2?1.12:.82),G.y-(Nt>.35?.42:.72));if(ne<.3)return;let ke=.34+.16*Nt+.26*bt.dot(H)+.12*bt.y+.18*(G.y/W-.55)+.24*nt(G.x*2.2+3,G.y*1.1,G.z*2.2)+E(-.05,.05);Y(G,bt,rt,E(.42,.56),ne,.5,6+Math.floor(E(0,2)),ke)}}))}if(g==="cedar"){let U=window.TREES[g].h,W=0,I=0,N=0;yu(g).forEach(({q:z})=>z.m.forEach(D=>{let G=D.elements;G[13]>U*.86&&(W+=G[12],I+=G[14],N++)})),W/=N||1,I/=N||1;for(let[z,D,G,R,V]of[[U*.8,.1,7,.42,.35],[U*.88,.07,6,.34,.55],[U*.945,.045,5,.26,.85],[U*1,.025,4,.17,1.5]])for(let Z=0;Z<G;Z++){let tt=Z*6.283/G+z*3,st=_(Math.sin(tt)*.8,.45,Math.cos(tt)*.8).normalize(),rt=_(Math.sin(tt),V,Math.cos(tt)).normalize();Y(_(W+Math.sin(tt)*D,z,I+Math.cos(tt)*D),st,rt,R*.72,R,.5,4+Z%2,.46+.3*st.dot(H)+E(-.05,.05))}for(let[z,D,G]of[[U*.9,.48,.22],[U*1,.46,.14]])for(let R of[.5,2.6,4.7])Y(_(W,z,I),_(Math.sin(R)*.8,.5,Math.cos(R)*.8).normalize(),_(Math.sin(R)*.05,1,Math.cos(R)*.05).normalize(),G,D,.5,5,.62)}if(g!=="beech"){let U=window.TREES[g].h;for(let W=0;W<(g==="cedar"?46:30);W++){let I=(W+.5)/(g==="cedar"?46:30),N=W*2.4,z=g==="cedar"?1.05+I*(U-1.45):1.95+I*.75,D=g==="cedar"?.5*(1-I)+.02:.22*Math.sin(Math.PI*(.25+.6*I)),G=g==="cedar"?_(Math.sin(N),-.25,Math.cos(N)).normalize():_(0,-1,0);Y(_(Math.sin(N)*D,z,Math.cos(N)*D),_(Math.sin(N)*.7,-.6,Math.cos(N)*.7).normalize(),G,g==="cedar"?.62*(1-.62*I):.46,g==="cedar"?.62*(1-.55*I):.55,.3,g==="cedar"?4+W%2:6+W%2,E(-.03,.1))}}return Oc[g]=T},zc=function(g,_,y,A,T,B,Y,H,U){pt(()=>{ue=U;let W=[],I=[],N=new xe("#66503b"),z=new xe("#947757"),D=(V,Z,tt)=>new X(V,Z,tt),G=D(0,1,0);for(let V=0;V<Y;V++){let Z=(360*V/Y+E(-16,16))*at,tt=E(-.35,.35),st=B*E(.78,1.12),rt=T*E(.34,.46),bt=6,yt=_e=>{let ze=_e/bt,qe=T*.55+(st-T*.55)*ze,An=Z+tt*ze*ze;return D(_+Math.sin(An)*qe,y+T*.95*Math.pow(1-ze,2.1)-.03*ze*ze+.012*Math.sin(ze*9+V),A+Math.cos(An)*qe)},Ot=[];for(let _e=0;_e<=bt;_e++){let ze=yt(_e),qe=yt(Math.min(bt,_e+1)).sub(yt(Math.max(0,_e-1))).normalize(),An=D().crossVectors(qe,G).normalize(),Ut=D().crossVectors(An,qe),de=rt*(1-.8*_e/bt);Ot.push([...Array(6)].map((Xe,wt)=>{let ae=wt*Math.PI/3;return ze.clone().addScaledVector(An,Math.cos(ae)*de).addScaledVector(Ut,Math.sin(ae)*de*.8)}))}let Nt=(..._e)=>{for(let ze of _e){W.push(ze.x,ze.y,ze.z);let qe=N.clone().lerp(z,Math.max(0,Math.min(1,(ze.y-y)/(T*1.2)+.35)));I.push(qe.r,qe.g,qe.b)}};for(let _e=0;_e<bt;_e++)for(let ze=0;ze<6;ze++){let qe=(ze+1)%6;Nt(Ot[_e][ze],Ot[_e+1][ze],Ot[_e+1][qe]),Nt(Ot[_e][ze],Ot[_e+1][qe],Ot[_e][qe])}let ne=yt(0),ke=yt(bt);for(let _e=0;_e<6;_e++){let ze=(_e+1)%6;Nt(ne,Ot[0][_e],Ot[0][ze]),Nt(ke,Ot[bt][ze],Ot[bt][_e])}}let R=new mn;R.setAttribute("position",new Ce(W,3)),R.setAttribute("color",new Ce(I,3)),R.computeVertexNormals(),Ht(g,ji(R,.7),Su);for(let V=0;V<46;V++){let Z=E(0,360)*at,tt=T*.7+(B*1.05-T*.7)*Math.pow(E(),.8),st=_+Math.sin(Z)*tt,rt=A+Math.cos(Z)*tt,bt=E(.026,.052);nt(st*3+5,1,rt*3)<-.12||je(g,"pad"+Math.floor(E(0,2)),new Ne().compose(D(st,y+.004,rt),new Kn().setFromAxisAngle(G,E(0,6)),D(bt,bt*.55,bt*1.2)),Oe(["#77853f","#5f7638","#8f9b4c","#6a7f3c"]))}for(let V=0;V<9;V++){let Z=(V*40+E(-15,15))*at,tt=T+(B-T)*E(.15,.9),st=_+Math.sin(Z)*tt,rt=A+Math.cos(Z)*tt;for(let bt=0,yt=4+Math.floor(E(0,3)),Ot=E(0,360);bt<yt;bt++)je(g,"grass",new Ne().makeTranslation(st,y-.01,rt).multiply(ce([0,0,0],[0,(Ot+bt*360/yt+E(-16,16))*at])).multiply(ce([0,0,.01],[-E(48,80)*at,0],E(.38,.72))),Oe(["#6f9440","#88a84c","#5c8440"]))}for(let V=0;V<10;V++){let Z=E(0,360)*at,tt=T+(B*1.5-T)*E();je(g,"lf",new Ne().makeTranslation(_+Math.sin(Z)*tt,y+.022,A+Math.cos(Z)*tt).multiply(ce([0,0,0],[E(-.25,.25),E(0,6),E(-.2,.2)],E(.45,.75))),Oe(H))}})},op=function(g){let y=[],A=(R,V,Z)=>{let[tt,st]=Bt(R,V);return[tt,Z,st]},T=R=>R%288*360/288,B=R=>.075+.055*Math.max(0,nt(R*.16,3,0)*1.6)+.085*J(Math.round(R/1.25)%288,2,5),Y=[[-.16,0],[-.045,-.004],[.012,-.024],[.034,-.055]];for(let R=0;R<288;R++){let V=T(R),Z=T(R+1),tt=(st,rt)=>st<4?A(g+Qs(rt)+Y[st][0],rt,Y[st][1]):st===4?A(g+Qs(rt)+.022,rt,-B(rt)):A(g+Qs(rt)-.1,rt,-B(rt)+.02);y.push(0,0,0,...tt(0,V),...tt(0,Z));for(let st=0;st<5;st++)y.push(...tt(st,V),...tt(st+1,V),...tt(st+1,Z),...tt(st,V),...tt(st+1,Z),...tt(st,Z));y.push(0,-.05,0,...tt(5,Z),...tt(5,V))}let H=new mn;H.setAttribute("position",new Ce(y,3)),H.computeVertexNormals(),Ht(1,ji(H,.8),un);let U=20,W=[],I=(R,V)=>{let Z=T(R),tt=Ei(Z),st=tt*at,rt=.03+(go-.02)*V/U,bt=.045*Math.sin(3*st+1)+.03*Math.sin(7*st+2)+.016*Math.sin(13*st),yt=(tt>14+rt*14&&tt<57-rt*12?.115:0)-(tt>-118-rt*12&&tt<-70+rt*12?.1:0),Ot=rt+bt+yt,[Nt,ne]=Bt(4.4,Z),ke=Ot<.15?-.035:Ot<.335?-.01:Ot<.43?.03:Ot<.61?-.02:.05;return A(g+Qs(Z)-.055+ke+.03*nt(Nt*2.4,rt*7,ne*2.4)+.022*nt(Nt*6,rt*12,ne*6)+.05*V/U,Z,-rt)};for(let R=0;R<288;R++){for(let V=0;V<U;V++){let Z=I(R,V),tt=I(R+1,V),st=I(R+1,V+1),rt=I(R,V+1);W.push(...Z,...rt,...st,...Z,...st,...tt)}W.push(0,-.03,0,...I(R,0),...I(R+1,0),0,-go-.01,0,...I(R+1,U),...I(R,U))}H=new mn,H.setAttribute("position",new Ce(W,3)),H.computeVertexNormals(),Ht(1,ji(H,.55),sp);let N=g+.2,z=.44,D=.3,G=[[0,0],[N-.05,0],[N-.035,-.004],[N-.022,-.028],[N-.004,-.03],[N+.01,-.012]];for(let R=1;R<=12;R++){let V=R/12*Math.PI/2;G.push([N+.01+(z-.01)*Math.sin(V),-.012-(D-.012)*(1-Math.cos(V))])}G.push([N+z-.004,-D-.022],[N+z+.03,-D-.034],[N+z+.042,-D-.052],[N+z+.042,-_o+.035],[N+z+.028,-_o+.01],[N+z+.004,-_o],[0,-_o]),Ht(1,ji(new lr(G.slice().reverse().map(R=>new zt(...R)),144),.42),rp,R=>R.position.y=-go),x.value=g-.05,Ue.position.y=-go-_o,q.value=4.65/(N+z+.04),e()},ap=function(g){pt(()=>{ue=7719;for(let _=0;_<34;_++){let y=_*360/34+E(-5,5),A=-E(.2,.7),T=E(.035,.085)*(A<-.5?1.35:1),[B,Y]=Bt(g+Qs(y)-.055,y);je(1,"rock",new Ne().compose(new X(B,A,Y),new Kn().setFromEuler(new Oi(E(-.4,.4),y*at+E(-.4,.4),E(-.5,.5))),new X(T*1.5,T*.85,T*.95)),Oe(["#a79a83","#8c8576","#b9a888","#7b756b"]))}for(let _=0;_<46;_++){let y=E(0,360)+20*Math.sin(_),[A,T]=Bt(g+Qs(y)+E(0,.16),y),B=E(.012,.034);je(1,_%5?"crumb":"rock",new Ne().compose(new X(A,-go+B*.35,T),new Kn().setFromAxisAngle(new X(0,1,0),E(0,6)),new X(B*1.3,B*.8,B)),Oe(["#5c422d","#7a5a3c","#8c8576","#4a3424"]))}})},lp=function({Rs:g}){pt(()=>{ue=62011;let _=Math.max(Ie.r0,Mt(.45))+.03,y=Math.max(g,Math.min(Ie.rt,4.4))+.5,A=[],T=(D,G,R)=>new X(D,G,R),B=D=>D>-71&&D<11.5,Y=D=>B(D)?g+.06:_+me(D,.05),H=y-.24,U=(D,G,R,V,Z,tt=1,st=0)=>{let[rt,bt]=Bt(G,D);A.push({x:rt,z:bt,cell:R,w:V,hh:Z,tint:tt,lean:st,n:T(rt/G*.42,1,bt/G*.42).normalize()})},W=[[60,.62,.36],[29,.5,.3],[-113,.6,.34],[-138,.62,.62],[128,.62,.68]].map(([D,G,R])=>[...Bt(Math.max(Ie.r0,Mt(.45))+.02+G,D),R]),I=[...Array(14)].map((D,G)=>{let R=G/13;return[...Bt(3.45+1.2*R,17+7*Math.sin(R*2.6)+3*R),.24-.03*R]}),N=(D,G,R=0)=>W.every(V=>Math.hypot(D-V[0],G-V[1])>V[2]+R)&&I.every(V=>Math.hypot(D-V[0],G-V[1])>V[2]+R*.4);for(let D=0;D<760;D++){let G=E(-180,180),R=Y(G),V=R+(H-R)*Math.pow(E(),.85),[Z,tt]=Bt(V,G),st=.55*nt(Z*1.25+4,1,tt*1.25)+.3*nt(Z*3.1,2,tt*3.1+7),rt=1-Math.min(1,(V-R)/.55),bt=Math.min(1,(H-V)/.4);if(st+.42*rt-.2*(1-bt)<.02||!N(Z,tt,.05))continue;let yt=(.24+.26*rt+.18*Math.max(0,st))*(.58+.42*bt)*E(.8,1.25),Ot=E(),Nt=nt(Z*.9+9,3,tt*.9);U(G,V,Ot<.42?Nt>0?1:0:Ot<.74?Nt>0?0:1:Ot<.88?2:3,yt*E(1.35,1.75),yt*(Ot>.74&&Ot<.88?1.45:1),1+E(-.09,.09))}let z=[[45,.3,5,.78,2,.4],[52,.66,10,.46,2,.24],[38,.74,7,.4,1,.05],[73,.28,11,.8,2,.32],[81,.6,6,.62,2,.3],[92,.34,4,.92,2,.4],[103,.7,10,.46,2,.24],[112,.28,8,1,2,.26],[148,.32,8,1.02,2,.3],[156,.7,6,.56,2,.28],[168,.34,5,.84,2,.4],[181,.62,7,.52,2,.3],[-168,.34,4,.94,2,.46],[-155,.66,11,.62,2,.28],[-124,.26,8,.98,1,.05],[-101,.36,6,.7,2,.32],[-91,.74,10,.46,2,.24],[-82,.34,4,.88,2,.36],[-74.5,.42,5,.62,1,.05],[-63,.15,11,.52,1,.04],[-50,.17,10,.4,1,.05],[-38,.16,3,.32,2,.16],[-27,.17,7,.42,1,.05],[-14,.15,3,.32,2,.16],[-4,.17,10,.42,1,.05],[66,.95,3,.3,2,.16],[120,.92,3,.32,2,.16],[-146,1,3,.32,2,.16],[88,.92,9,.3,1,.04],[-70.5,.34,9,.36,1,.03],[139,.34,9,.42,1,.05],[-106,.86,9,.3,1,.04],[23.5,.16,9,.34,1,.03],[56,.22,9,.4,1,.03]];for(let[D,G,R,V,Z,tt]of z)for(let st=0;st<Z;st++){let rt=D+(Z>1?(st-(Z-1)/2)*tt/3.8/at*1.05:0)+E(-.4,.4),bt=Math.min(H-.05,Y(rt)+G+(Z>1?E(-.5,.5)*tt:0)),[yt,Ot]=Bt(bt,rt);if(!N(yt,Ot,R===4||R===5?.02:-.04))continue;let Nt=V*E(.84,1.12),ne={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98,3:1.5}[R]||1;if(U(rt,bt,R,Nt*ne,Nt,1+E(-.05,.05),E(-.1,.1)),R!==3)for(let ke=0;ke<3;ke++){let _e=rt+E(-1,1)*3.2,ze=Math.min(H,bt+E(.02,.2));U(_e,ze,E()<.5?0:1,E(.34,.46),E(.2,.29),1+E(-.08,.08))}}if(ye&&ap(y),ye)for(let D=-180;D<180;D+=E(1.5,2.9)){if(D>19&&D<29||nt(D*.09,1,4)<-.42)continue;let G=y+Qs(D)-E(.03,.11),R=E(.1,.19)*(1+.5*Math.max(0,nt(D*.12,7,1)));U(D,G,E()<.12?3:E()<.6?0:1,R*E(1.4,1.9),R,1+E(-.08,.08))}bu(A,1,.004)})},bu=function(g,_,y){let A=g.length,T=Mu.clone(),B=new Cs(T,Er,A),Y=new Float32Array(A*3),H=new Float32Array(A*4),U=new Ne,W=new xe;g.forEach((I,N)=>{B.setMatrixAt(N,U.makeTranslation(I.x,y,I.z)),I.n.toArray(Y,N*3),H.set([I.w,I.hh,I.lean,(I.cell+1)*(E()<.5?-1:1)],N*4);let z=nt(I.x*.8+3,5,I.z*.8)*.5;B.setColorAt(N,W.setRGB(I.tint*(1.06+.1*z),I.tint*1.06,I.tint*(1.02-.1*z)))}),T.setAttribute("aN",new Ai(Y,3)),T.setAttribute("aS",new Ai(H,4)),B.customDepthMaterial=Hc,B.castShadow=B.receiveShadow=!0,B.frustumCulled=!1,B.name="meadow",et[_-1].add(B)},cp=function({h:g}){pt(()=>{ue=5150;let _=new Ne().makeTranslation(-.47,Ie.f1,-.4).multiply(new Ne().makeRotationZ(-8*at)).multiply(new Ne().makeRotationY(-24*at)),y=[],A=(I,N,z)=>new X(I,N,z),T=.89,B=.79,Y=(I,N)=>{let z=A(I,0,N).applyMatrix4(_),D=A(I,1,N).applyMatrix4(_);return z.lerp(D,(g+.015-z.y)/(D.y-z.y))},H=(I,N)=>I<0?Y(T+N,-B-I):I<2*T?Y(T-I,-B-N):Y(-T-N,-B+(I-2*T)),U=(I,N,z,D,G,R=0)=>{let V=H(I,N),Z=Ei(Math.atan2(V.x,V.z)/at),tt=Y(0,0),st=A(V.x-tt.x,0,V.z-tt.z).normalize();Z<108&&Z>-149||Math.hypot(V.x,V.z)>Ie.rt-.62||ye&&z>3&&St.some(rt=>Math.hypot(V.x-rt[0],V.z-rt[1])<rt[2]*.3)||y.push({x:V.x,z:V.z,cell:z,w:D*G,hh:D,tint:1+E(-.05,.05),lean:R,n:A(st.x*.5,1,st.z*.5).normalize()})},W={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98};for(let[I,N,z,D]of hp)if(U(I,N,z,D*E(.95,1.06),W[z],E(-.06,.06)),z<6||z===8)for(let G=0;G<2;G++)U(I+E(-.2,.2),N+E(.05,.12),E()<.5?0:1,E(.15,.22),1.6);for(let I=0;I<84;I++){let N=E(-1,2.6),z=Math.pow(E(),1.3)*.66;U(N,z+.03,E()<.16?3:E()<.22?2:E()<.55?0:1,(.27-.2*z)*E(.8,1.25),E(1.35,1.7))}y.length&&bu(y,4,g+.012)})},dp=function(){for(let g of cs.values()){let _=new Cs(zn[g.k],up,g.m.length);g.m.forEach((y,A)=>{_.setMatrixAt(A,y),_.setColorAt(A,g.c[A])}),_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,_.name="plants",et[g.l-1].add(_)}},wr=function(g,_,y,A,T){let Y=new Ne,H=N=>new X(...N),U=(N,z,D)=>{let R=H(g.at(N,z,D)),V=H(g.at(N+.02,z,D)).sub(R).normalize(),Z=H(g.at(N,z+.02,D)).sub(R).normalize(),tt=V.clone().cross(Z).normalize();return Z.copy(tt).cross(V),Y.clone().makeBasis(V,Z,tt).setPosition(R)},W=(N,z,D,G,R)=>{if(J(D*3.7+N.k,G*5.1,2)>(N.fl||.1))return;let V=ue,Z=1+Math.floor(J(D,G,5)*3);for(let tt=0;tt<Z;tt++){let st=J(D,G,tt+9)*360,rt=tt?.13:0,bt=D+Math.sin(st*at)*rt,yt=G+Math.cos(st*at)*rt;if(!N.ok(bt,yt))continue;let Ot=(tt?.92:1.18)*(1-.25*R),Nt=J(D*2,G*3,1)<.28,ne=U(bt,yt,.135).multiply(ce([0,0,0],[Math.PI/2-E(.05,.45),0,E(-.3,.3)])).multiply(ce([0,0,0],[0,E(0,6)],Ot));for(let ke=0;ke<5;ke++)je(z,"pet",ne.clone().multiply(ce([0,0,0],[0,ke*72*at])).multiply(ce([0,0,.012],[-.22,0])),Nt?"#f0e3cf":Oe(["#dfa0a2","#d78f95","#e6b1ae"]));je(z,"crumb",ne.clone().multiply(ce([0,.016,0],[0,0],[.03,.02,.03])),"#e3b850")}if(R<.9){let tt=J(D,G,20)*360,st=D+Math.sin(tt*at)*.17,rt=G+Math.abs(Math.cos(tt*at))*.17;N.ok(st,rt)&&je(z,"crumb",U(st,rt,.12).multiply(ce([0,0,0],[0,0],[.028,.04,.028])),"#c9808a")}ue=V},I=(N,z,D,G,R)=>{let V=H(g.at(N,z,0)),Z=E()<.5?-1:1,tt=Math.round(G/.105);for(let st=0;st<tt;st++){D+=E(-.34,.34)-D*.16;let rt=N+Math.sin(D)*.105,bt=z+Math.cos(D)*.105;if(!g.ok(rt,bt))break;let yt=H(g.at(rt,bt,0)),Ot=yt.clone().sub(V),Nt=Ot.length(),ne=st/tt,ke=(R?.72:1.15)*(1-.5*ne),_e=g.l(bt);je(_e,"vine",new Ne().compose(V,new Kn().setFromUnitVectors(new X(0,1,0),Ot.normalize()),new X(ke,Nt*1.12,ke)),"#6a4a30");let ze=.62+.75*nt(rt*1.1+g.k,bt*1.1,g.k)+(R?.12:0),qe=ze>.95||st>tt-3?2:ze>.3||st%2?1:0;for(let An=0;An<qe;An++){Z=-Z;let Ut=rt+Z*E(.03,.12),de=bt+E(-.03,.07);if(!g.ok(Ut,de))continue;let Xe=E(.72,1.12)*(1-.38*ne),wt=ne>.72&&E()<.6;je(_e,"ivy",U(Ut,de,.036+E(0,.045)).multiply(ce([0,.05,0],[0,0,Z*E(.05,.75)])).multiply(ce([0,0,0],[-E(.1,.42),E(-.25,.25)],Xe)),Oe(wt?pp:fp))}qe&&bt>g.y0+.25&&W(g,_e,rt,bt,ne),R<2&&st>1&&E()<(R?.1:.2)&&I(rt,bt,D+(E()<.5?-1:1)*E(.7,1.25),(G-st*.105)*E(.35,.62)+.25,R+1),N=rt,z=bt,V=yt}};I(_,y,T??E(-.2,.2),A,0)},mp=function({f1:g,f2:_,h:y,Rs:A}){let T=ye?.085:.02,B=D=>{let G=Ei(D);return G>-148&&G<-98?_+(y-_)*(Math.floor((-98-G)/50*8)+1)/9-.22:G>97||G<-98?y-.2:g-.2},Y=Ie.rw,H={k:3,y0:0,fl:.11,l:D=>D<g?1:3,at:(D,G,R)=>{let V=D/Y/at,[Z,tt]=Bt(Mt(G)+Math.max(T,me(V,G)+(Wt(V,G)>-.1?.07:0))+R,V);return[Z,G,tt]},ok:(D,G)=>{let R=D/Y/at,V=Ei(R);return G<B(R)&&G>.03&&(V>17||V<-101)}};for(let[D,G]of[[72,3],[47,2],[116,5.2],[150,3.4],[171,6],[201,4.4],[232,5]])wr(H,D*at*Y,.05,G*(D>97?y/5.2:g/2.2));let U=D=>{let G=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70];for(let R=0;R<8;R++)if(D>=G[R+1])return Math.min(7,R+1)*g/7;return 0},W={k:11,y0:0,fl:.24,l:()=>2,at:(D,G,R)=>{let[V,Z]=Bt(A+(ye?.07:.02)+R,D/A/at);return[V,G,Z]},ok:(D,G)=>{let R=D/A/at;return R>-68.5&&R<4&&G<Math.min(U(R-1.5),U(R+1.5))-.2}};wr(W,-58*at*A,.04,2.6),wr(W,-31*at*A,.04,1.3);let[I,N]=Bt(1,97),z={k:23,y0:g,fl:.16,l:()=>3,at:(D,G,R)=>{let V=(ye?.155:.03)+R;return[I*D-N*V,G,N*D+I*V]},ok:(D,G)=>D>1.02&&D<Mt(G)-.1&&G>g&&G<y-.2};for(let[D,G]of[[1.22,3.3],[1.62,2.7],[2.3,2.4],[2.85,3]])wr(z,D,g+.06,G*(y-g)/3);pt(()=>{ue=2024;let D=Ie.ht*.57,G=new Ne().makeTranslation(-.47,g,-.4).multiply(new Ne().makeRotationZ(-8*at)).multiply(new Ne().makeRotationY(-24*at)),R=G.clone().invert(),V=yt=>.82+.07*(yt+.3)/(D+.3),Z=(yt,Ot,Nt)=>Math.max(0,1-((yt-Ot)/Nt)**2),tt=yt=>-N*yt[0]+I*yt[2],st={k:31,y0:.1,fl:.045,l:()=>4,at:(yt,Ot,Nt)=>new X(V(Ot)+.018+Nt+.085*Math.max(Z(Ot,D*.54,.17),Z(Ot,.1,.2)),Ot,-yt).applyMatrix4(G).toArray(),ok:(yt,Ot)=>{if(yt<-.6||yt>.6||Ot<.12||Ot>D-.2)return!1;let Nt=st.at(yt,Ot,0);return tt(Nt)>(ye?.21:.08)||Nt[1]>y+.1}},rt={...z,k:29,fl:.07,ok:(yt,Ot)=>{if(yt>Mt(Ot)-.1||Ot<g+.05||Ot>y-.2)return!1;let Nt=new X(...z.at(yt,Ot,0)).applyMatrix4(R);return Nt.x>V(Nt.y)+.1||Nt.z<-.9}},bt=yt=>{let Ot=.58;for(;Ot>-.58&&!st.ok(Ot,yt);)Ot-=.02;return Ot-.05};for(let[yt,Ot,Nt,ne]of[[1.26,.1,2.3,-.7],[1.55,1.45,1.6,-1.35]])wr(rt,yt,g+Ot*(y-g)/3,Nt,ne);for(let[yt,Ot,Nt]of[[.3,3,-.25],[1.45,1.9,-1.05],[2.45,1,-.9]]){let ne=yt*D/3.76;wr(st,bt(ne),ne,Ot,Nt)}})},_p=function({px:g,pz:_,ex:y,ez:A,f1:T,f2:B,h:Y,rp:H,Rs:U,SR:W,reach:I,n:N,ri:z}){let D=(wt,ae,Kt)=>new Ne().makeTranslation(wt,ae,Kt),G=(wt,ae,Kt,Te=5,ct=1)=>{gn=!0;let qt=new xe(Oe(gp));Kt*=1.15;for(let fe=0;fe<Te*4+4;fe++){let Pe=fe<4,Gt=E(0,360),ot=Kt*(Pe?fe?E(.25,.62):0:Math.sqrt(E(.12,.98))),ht=Kt*(Pe?E(.46,.62):E(.17,.3)*(1.3-.6*ot/Kt)),_t=Pe?0:Math.max(0,Kt*.12*(1-ot/Kt));je(wt,Pe?"moss"+fe%3:"crumb",ae.clone().multiply(ce([Math.sin(Gt*at)*ot*ct,_t,Math.cos(Gt*at)*ot],[Pe?0:E(0,3),Gt*at],Pe?[ht*1.2,ht*.46,ht]:ht)),qt.clone().offsetHSL(E(-.012,.012),0,E(-.035,.045)))}gn=!1},R=(wt,ae,Kt,Te,ct=1)=>{let qt=5+Math.floor(E(0,4));Tn(qt,E(0,360),fe=>je(wt,"grass",D(ae,Kt-.01,Te).multiply(ce([0,0,0],[0,(fe+E(-14,14))*at])).multiply(ce([0,0,.012],[-E(52,82)*at,0],ct*E(.65,1.1))),Oe(Eu)))},V=(wt,ae,Kt,Te,ct=1,qt)=>{let fe=D(ae,Kt,Te);if(Tn(7,E(0,360),Pe=>je(wt,"weed",fe.clone().multiply(ce([0,0,0],[0,Pe*at])).multiply(ce([0,.005,.015],[-E(16,34)*at,0],ct*E(.8,1.1))),Oe(Eu))),qt)for(let[Pe,Gt]of[[E(0,360),.26],[E(0,360),.19]].slice(0,qt)){let[ot,ht]=Bt(.05,Pe);je(wt,"stem",fe.clone().multiply(ce([ot*ct,0,ht*ct],[0,0],[.7*ct,Gt*ct,.7*ct])),"#7d9440"),je(wt,"bead",fe.clone().multiply(ce([ot*ct,(Gt+.01)*ct,ht*ct],[0,0],[.045*ct,.026*ct,.045*ct])),"#e0b23c"),je(wt,"bead",fe.clone().multiply(ce([ot*ct,(Gt+.028)*ct,ht*ct],[0,0],[.026*ct,.018*ct,.026*ct])),"#ecc75a")}},Z=Math.max(Ie.r0,Mt(.45))+.02,tt=Math.max(U,Math.min(Ie.rt,4.4))+.5,st=[[60,.62],[29,.5],[-113,.6],[-138,.62],[128,.62]].map(([wt,ae])=>Bt(Z+ae,wt)),rt=(wt,ae,Kt,Te)=>Kt.every(ct=>Math.hypot(wt-ct[0],ae-ct[1])>Te);for(let wt=0;wt<46;wt++){let ae=E(-180,180),Kt=ae>-73&&ae<13,Te=wt%3!==0,ct=Kt?U+.1:Z+.1,qt=tt-.34,fe=Te?Math.min(qt,ct+E(0,.12)):ct+(qt-ct)*E();if(qt<ct||ae>4&&ae<21)continue;let[Pe,Gt]=Bt(Te&&!Kt?fe+me(ae,.05):fe,ae);rt(Pe,Gt,st,.55)&&(wt%5===1?V(1,Pe,0,Gt,E(.85,1.15),wt%2+1):R(1,Pe,0,Gt,E(.7,1.1)*(Te?1.1:.8)))}for(let wt of[-160,-128,-97,22,38,83,104,142,168]){let[ae,Kt]=Bt(Z+.03+me(wt,.05),wt);G(1,D(ae,.01,Kt).multiply(ce([0,0,0],[0,wt*at])),E(.12,.19),6,1.5)}for(let wt of[-66,-44,-17]){let[ae,Kt]=Bt(U+.07,wt);G(2,D(ae,.01,Kt).multiply(ce([0,0,0],[0,wt*at])),.11,5,1.5)}pt(()=>{for(let[wt,ae,Kt]of[[47,.1,.13],[76,.14,.2],[83,.3,.11],[101,.16,.17],[112,.12,.24],[118,.34,.12],[151,.14,.15],[178,.12,.2],[186,.32,.11],[200,.14,.25],[209,.36,.13],[238,.16,.18],[262,.2,.15],[-88,.3,.2],[-79,.55,.12]]){let[Te,ct]=Bt(Z+me(wt,.05)+ae,wt);rt(Te,ct,st,.4+Kt)&&je(1,"rock",ce([Te,Kt*.22,ct],[E(-.2,.2),E(0,6)],[Kt*1.25,Kt*.72,Kt]),Oe(["#a99c7a","#9a8a68","#b3a684","#94704e"]))}}),pt(()=>{for(let[wt,ae,Kt]of[[-67.5,.1,.33],[-64,.36,.24],[-60.5,.06,.22],[-49,.08,.26],[-45.5,.02,.17],[-14,.06,.22],[-9.5,.02,.14]]){let[Te,ct]=Bt(U+.01,wt);je(2,"rock",ce([Te,ae,ct],[E(-.3,.3),wt*at+E(-.4,.4)],[Kt*1.2,Kt*.92,Kt*.62]),Oe(["#a99c7a","#9a8a68","#b3a684"]))}});let bt=ye?.055:0,yt=(wt,ae,Kt,Te=Mt(ae)+Math.max(bt,me(wt,ae)+.02),ct=ae<T?1:3)=>{let[qt,fe]=Bt(Te,wt);G(ct,D(qt,ae,fe).multiply(ce([0,0,0],[0,wt*at])).multiply(ce([0,0,0],[Math.PI/2,0])),Kt*.62,6,3.4)},Ot=T/7;for(let[wt,ae,Kt]of[[33,2,.09],[58,3,.1],[88,1,.11],[108,3,.1],[134,2,.13],[141,5,.1],[162,1,.12],[183,3,.12],[190,6,.1],[214,2,.14],[222,4,.11],[243,2,.13],[250,5,.12],[256,3,.14]])yt(wt,Ot*ae,Kt);for(let[wt,ae]of[[-62,.45],[-48,.3],[-24,.22]])yt(wt,T*ae,.09,U+bt,2);let Nt=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],ne=ye?.012:0;for(let[wt,ae,Kt]of[[0,1,"m"],[1,0,"t"],[2,1,"m"],[3,0,"m"],[4,1,"t"],[5,0,"t"],[6,1,"m"],[7,0,"m"]]){let Te=T*Math.min(1,(wt+1)/7)+ne,ct=ae?Nt[wt+1]+1.6:Nt[wt+1]+2.2,qt=ae?U-.08:Mt(Te)+.12,[fe,Pe]=Bt(qt,ct);Kt==="m"?G(2,D(fe,Te,Pe),.1,5):R(2,fe,Te,Pe,.58)}let ke=(wt,ae,Kt,Te,ct,qt,fe)=>{let[Pe,Gt]=Bt(Te,ct);G(wt,D(ae+Pe,qt,Kt+Gt).multiply(ce([0,0,0],[0,ct*at])),fe,7,1.5);let[ot,ht]=Bt(Te+(wt===2?.1:.155),ct+E(-1,1));G(wt,D(ae+ot,qt-.1,Kt+ht).multiply(ce([0,0,0],[0,ct*at])).multiply(ce([0,0,0],[Math.PI/2,0])),fe*.62,3,1.5)};for(let wt of[-41,-12,8,31,69])ke(2,0,0,Mt(T)+.02,wt,T+(ye?.04:0),E(.1,.14));for(let wt of[100,133,147,176,204])ke(3,0,0,Ie.rt-.06,wt,Y+(ye?.045:0),E(.1,.15));for(let wt of[-120,-82,-20,14,38])ke(3,g,_,H-.12,wt,B+(ye?.035:0),E(.1,.14));let _e=Bt(Mt(T)-.72,78),ze=T+(ye?.045:0),qe=(wt,ae)=>{let[Kt,Te]=Bt(1,97);return[Kt*wt-Te*ae,Te*wt+Kt*ae]};for(let[wt,ae,Kt]of[[1.05,.24,"t"],[1.95,.26,"b"],[2.55,.24,"t"]]){let[Te,ct]=qe(wt,ae);Math.hypot(Te-_e[0],ct-_e[1])>.42&&(Kt==="b"?V(2,Te,ze,ct,.75,1):R(2,Te,ze,ct,.75))}for(let wt of[1.4,2.75]){let[ae,Kt]=qe(wt,.2);G(2,D(ae,ze,Kt),.13,6,1.4)}for(let[wt,ae]of[[2.72,22],[2.7,44],[2.74,63],[1.75,58],[1.9,84],[2.3,33]]){let[Kt,Te]=Bt(wt*Mt(T)/3.13,ae);Math.hypot(Kt-y,Te-A)<W(0)+.12||Math.hypot(Kt-_e[0],Te-_e[1])<.5||(wt>2.6?R(2,Kt,ze,Te,.55):G(2,D(Kt,ze-.012,Te),.075,4,1.3))}pt(()=>{if(!ye)return;let[wt,ae]=Bt(1,97),Kt=new X(-9,12,8).normalize(),Te=(_t,Dt,pe)=>{if(Dt<Y&&_t*-ae+pe*wt>0==0*-ae+-1*wt>0&&Math.hypot(_t,pe)<Mt(Math.min(Dt,Y))||Math.hypot(_t+.42,pe+.4)<1&&Dt<Ie.ht||Math.hypot(_t-g,pe-_)<H&&Dt>B-.9&&Dt<B)return 1;let Me=Math.hypot(_t-y,pe-A);for(let ve=0;ve<N;ve++)if(Dt<T+z*(ve+1)&&Me<W(ve))return 1;let He=Math.hypot(_t-_e[0],pe-_e[1]);return Dt>T+.75&&Dt<Y&&He<.95?.8:0},ct=[];for(let _t of[22,48])for(let Dt=0;Dt<360;Dt+=45)ct.push(new X(Math.sin(Dt*at)*Math.cos(_t*at),Math.sin(_t*at),Math.cos(Dt*at)*Math.cos(_t*at)));let qt=(_t,Dt,pe)=>{let Me=0;for(let He=.1;He<4.6&&(Me=Math.max(Me,Te(_t+pe.x*He,T+.05+pe.y*He,Dt+pe.z*He)),Me!==1);He+=.14);return Me},fe=[],Pe=.046;for(let _t of Sn){let Dt=Math.max(1,Math.round(_t.L/Pe));for(let pe=0;pe<=Dt;pe++){let Me=pe/Dt,He=_t.A[0]+(_t.B[0]-_t.A[0])*Me,ve=_t.A[1]+(_t.B[1]-_t.A[1])*Me,Je=(bn,Hn)=>Math.pow(1-Math.min(1,Math.max(0,bn)/Hn),1.4),Ve=.45*qt(He,ve,Kt)+.55*ct.reduce((bn,Hn)=>bn+qt(He,ve,Hn),0)/ct.length,tn=Math.abs(-He*ae+ve*wt)-.2,on=Math.hypot(He-_e[0],ve-_e[1]),Pn=Math.abs(Me-.5)*2,Nn=Math.max(Je(tn,.55),Je(Math.hypot(He-y,ve-A)-W(0),.42),.85*Je(Mt(T)-.31-Math.hypot(He,ve),.36),.9*Je(on-.4,.35),.55*Je(Math.abs(on-.95),.22))+.16*Pn**3;fe.push({x:He,z:ve,dx:(_t.B[0]-_t.A[0])/_t.L,dz:(_t.B[1]-_t.A[1])/_t.L,v:.95*Ve+.8*Nn+.42*nt(He*1.2+4,2,ve*1.2+8)+.22*nt(He*3.6+1,5,ve*3.6)})}}let Gt=fe.map(_t=>_t.v).sort((_t,Dt)=>_t-Dt),ot=Gt[Math.floor(fe.length/3)],ht=Gt[Math.floor(fe.length*.96)];window.seam=[fe.length,fe.filter(_t=>_t.v>ot).length];for(let _t of fe){if(_t.v<=ot)continue;let Dt=Math.min(1,(_t.v-ot)/(ht-ot)),pe=Math.atan2(_t.dx,_t.dz),Me=new xe("#93a44c").lerp(new xe("#58753f"),Math.min(1,.15+.75*Dt+.35*nt(_t.x*1.6,1,_t.z*1.6))),He=(Je,Ve,tn,on,Pn,Nn,bn)=>je(2,Je,ce([_t.x+_t.dx*tn-_t.dz*Ve,Nn,_t.z+_t.dz*tn+_t.dx*Ve],[0,pe+E(-.35,.35)],[on,bn,Pn]),Me.clone().offsetHSL(E(-.012,.012),0,E(-.03,.035))),ve=.028+.052*Dt*Dt+.014*Dt;He("pad"+Math.floor(E(0,2)),E(-.008,.008)*(1+2*Dt),0,ve*E(.8,1.22),.046*E(.95,1.3)+.018*Dt,T+.028+.012*Dt,.024+.03*Dt);for(let Je=0,Ve=Dt>.3?(Dt-.22)*3.1:0;Je<Ve;Je++){if(E()>.72)continue;let tn=E()<.5?-1:1,on=E()*E()*(.05+.17*Dt),Pn=(1-on*3.2)*(.62+.5*Dt);He("pad"+Math.floor(E(0,2)),tn*(ve*.75+on),E(-.03,.03),E(.032,.054)*Pn,E(.038,.066)*Pn,T+.041,E(.02,.034)*Pn)}E()<.08+.16*Dt&&He("crumb",(E()<.5?-1:1)*(ve+E(.01,.05+.1*Dt)),E(-.02,.02),E(.012,.02),E(.012,.02),T+.05,.012)}});for(let[wt,ae,Kt]of[[0,30,"t"],[0,78,"m"],[1,-6,"m"],[2,52,"t"],[2,12,"m"],[3,70,"m"],[3,24,"t"]]){if(wt>=N-1)continue;let Te=Kt==="t"?W(wt+1)+.09:W(wt)-.05;if(Te>I(ae)-.05)continue;let[ct,qt]=Bt(Te,ae),fe=T+z*(wt+1)+ne;Kt==="t"?R(3,y+ct,fe,A+qt,.52):G(3,D(y+ct,fe,A+qt).multiply(ce([0,0,0],[0,ae*at])),.085,5,1.4)}let An=H/1.7,Ut=[[Bt(.92*An,-48),.34],[Bt(.9*An,-142),.6]].map(([wt,ae])=>[g+wt[0],_+wt[1],ae]).concat([[-1.69,-.58,.66],[-.4,-.4,1.25]]),de=(wt,ae)=>Ut.every(Kt=>Math.hypot(wt-Kt[0],ae-Kt[1])>Kt[2]);for(let[wt,ae,Kt]of[[1.22,-100,0],[1.25,-75,1],[1.2,-15,0],[1.25,8,0],[.55,-85,0],[1.2,62,0],[.62,25,1]]){let[Te,ct]=Bt(wt*An,ae);de(g+Te,_+ct)&&(Kt?V(3,g+Te,B+.01,_+ct,.85,2):R(3,g+Te,B+.01,_+ct,.8))}for(let[wt,ae]of[[0,"m"],[2,"t"],[4,"m"],[5,"t"],[7,"m"]]){let Kt=B+(Y-B)*(wt+1)/9+ne,Te=-98-50*(wt+1)/8+1.6,[ct,qt]=Bt(ae==="t"?1.55:Mt(Kt)-.32,Te);de(ct,qt)&&(ae==="t"?R(3,ct,Kt,qt,.5):G(3,D(ct,Kt,qt),.1,5,1.3))}let Xe=[121,155,189].map(wt=>Bt(Mt(Y)-.62,wt));for(let wt=0;wt<17;wt++){let ae=E(103,206),Kt=wt%2?Mt(Y)-E(.36,.46):E(1.75,Mt(Y)-.7),[Te,ct]=Bt(Kt,ae);!rt(Te,ct,Xe,.4)||!de(Te,ct)||(wt%5===2?V(3,Te,Y+.015,ct,.95,wt%3?1:2):R(3,Te,Y+.015,ct,E(.7,1)))}},Aa=function(g,_=0){let y=g.attributes.position,A=new Float32Array(y.count*3),T=new xe(_?"#c2b493":"#a0977a"),B=new xe("#7f8d40"),Y=new xe;if(_){let H=new xe("#8a6242"),U=new xe("#b08a60"),W=new Float32Array(y.count*3);for(let I=0;I<y.count;I++){let N=y.getX(I),z=y.getY(I),D=y.getZ(I),[G,R,V]=ee(N,z,D),Z=nt(N*.7+11,z*1.3,D*.7)+.3*nt(N*3,z*4,D*3),tt=nt(N*1.5+2,z*1.1,D*1.5+6)+.35*nt(N*5,z*5,D*5);Y.copy(T).offsetHSL(.02*(V-.5),.02,.12*(V-.45)).multiplyScalar(1.02),Y.toArray(A,I*3),W[I*3]=Math.max(0,Math.min(1,(tt+.1)*1.25)),W[I*3+1]=Math.max(0,Math.min(1,.42+Z*.95)),W[I*3+2]=oe(0,.36,R)}return g.setAttribute("aW",new Jn(W,3)),g.setAttribute("color",new Jn(A,3)),g}for(let H=0;H<y.count;H+=3){let U=(y.getX(H)+y.getX(H+1)+y.getX(H+2))/3,W=(y.getY(H)+y.getY(H+1)+y.getY(H+2))/3,I=(y.getZ(H)+y.getZ(H+1)+y.getZ(H+2))/3,N=nt(U*1.5+2,W*1.1,I*1.5+6)+.35*nt(U*5,W*5,I*5);if(Y.copy(T),_&&Y.lerp(xp,Math.max(0,Math.min(.8,(nt(U*.8+11,W*1.6,I*.8)+.4*nt(U*3,W*4,I*3)+.1)*1.7))),Y.lerp(B,Math.max(0,Math.min(_?.7:.85,(N-(_?.22:.12))*2.6))).offsetHSL(0,0,.03*nt(U*6,W*6,I*6)),_){let[z,D,G]=ee(U,W,I);Y.offsetHSL(.015*(G-.5),-.03*G,.1*(G-.45)),Y.multiplyScalar(.42+.72*oe(.02,.26,D))}for(let z=0;z<3;z++)Y.toArray(A,(H+z)*3)}return g.setAttribute("color",new Jn(A,3)),g},yp=function({px:g,pz:_,ex:y,ez:A,f1:T,f2:B,h:Y,rp:H,Rs:U,SR:W,reach:I,n:N,ri:z}){pt(()=>{ue=4711;let D=(ot,ht,_t)=>new X(ot,ht,_t),G=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],R=T/7,V=H/1.7,Z=D(-9,12,8).normalize(),tt=Bt(Mt(T)-.72,78),st=Bt(.92*V,-48),rt=Bt(.9*V,-142),bt=8,yt=ot=>ot>-148&&ot<-98?B+(Y-B)*(Math.min(7,Math.floor((-98-ot)/50*8))+1)/9:ot>97||ot<-98?Y:T,Ot=ot=>{if(ot>=11||ot<=-70)return 0;for(let ht=0;ht<8;ht++)if(ot>=G[ht+1])return Math.min(7,ht+1)*R;return 0},Nt=Math.hypot,ne=(ot,ht,_t)=>{if(ht<0)return 1;let Dt=Nt(ot,_t),pe=Ei(Math.atan2(ot,_t)/at);if(ht<Y&&Dt<Mt(ht)-.03&&ht<yt(pe)||ht<T&&Dt<U-.03&&ht<Ot(pe))return 1;let Me=Nt(ot-g,_t-_);if(ht<B&&ht>T*.4&&Me<(ht>B-.42?H-.03:.55+(H-.7)*Math.max(0,(ht-T*.4)/(B-T*.4))))return 1;let He=Nt(ot-y,_t-A);if(ht>T&&ht<B){for(let ve=0;ve<N;ve++)if(ht<T+z*(ve+1)&&He<W(ve)-.03)return 1}if(ht>T&&ht<T+3.8&&Nt(ot+.47-.14*(ht-T),_t+.4)<.92||ht>T+6.4&&ht<T+7.6&&Nt(ot-.5,_t+.4)<1.25||ht>T&&ht<B+3.1&&Nt(ot+1.69,_t+.58)<(ht>B+1.8?.75:.46))return 1;if(Ra){let ve=Nt(ot-g-st[0],(ht-B-1.5)*1.1,_t-_-st[1]);if(ve<.92*V||(ve=Nt(ot-g-rt[0],_t-_-rt[1]),ht>B+1&&ht<B+2.9&&ve<.95*V*(B+3.1-ht)/2.1)||ht>T+.8&&ht<Y&&Nt(ot-tt[0],_t-tt[1])<.95)return .8}return 0},ke=[];for(let[ot,ht]of[[20,5],[52,4]])for(let _t=0;_t<ht;_t++){let Dt=(_t+.4)*360/ht;ke.push(D(Math.sin(Dt*at)*Math.cos(ot*at),Math.sin(ot*at),Math.cos(Dt*at)*Math.cos(ot*at)))}let _e=(ot,ht)=>{let _t=0;for(let Dt=.12;Dt<4.4&&(_t=Math.max(_t,ne(ot.x+ht.x*Dt,ot.y+ht.y*Dt,ot.z+ht.z*Dt)),_t!==1);Dt+=.21);return _t},ze=(ot,ht)=>{let _t=ot.clone().addScaledVector(ht,.07),Dt=0,pe=0;for(let Me of ke)ht.dot(Me)>.1&&(Dt+=_e(_t,Me),pe++);return .5*(ht.dot(Z)<=.02?1:_e(_t,Z))+.5*(pe?Dt/pe:1)},qe=(ot,ht)=>Math.pow(1-Math.min(1,Math.max(0,ot)/ht),1.4),An=D(0,1,0),Ut={},de=(ot,ht,_t,{w0:Dt=.026,w1:pe=.05,ln:Me=.048,flat:He=1,pre:ve=0,lean:Je=0,spill:Ve=1,drape:tn=0}={})=>{let on=tn?.45:1;for(let Ye of ht)Ye.v=.62*Ye.wet+.4*on*nt(Ye.p.x*1.25+4,Ye.p.y*1.25+2,Ye.p.z*1.25+8)+.2*on*nt(Ye.p.x*3.7,Ye.p.y*3.7,Ye.p.z*3.7+5);if(ve){let Ye=ht.map(cn=>cn.v).sort((cn,mt)=>cn-mt)[Math.floor(ht.length*ve)];ht=ht.filter(cn=>cn.v>=Ye),_t/=1-ve}for(let Ye of ht)Ye.v+=1*ze(Ye.p,Ye.n);let Pn=ht.map(Ye=>Ye.v).sort((Ye,cn)=>Ye-cn),Nn=Pn[Math.floor(Pn.length*(1-_t))],bn=Pn[Math.floor(Pn.length*.985)],Hn=0;for(let Ye of ht){if(Ye.v<=Nn)continue;Hn++;let cn=Math.min(1,(Ye.v-Nn)/Math.max(.08,bn-Nn)),mt=Ye.n.clone().cross(Ye.d).normalize(),Yt=new xe("#93a44c").lerp(new xe("#58753f"),Math.max(0,Math.min(1,.12+.7*cn+.35*nt(Ye.p.x*1.6,Ye.p.y,Ye.p.z*1.6)))),jt=(On,qn,Rn,Yn,vn,ui,Ii,En=Ye.n,Li=Ye.p)=>{let Gi=Li.clone().addScaledVector(mt,qn).addScaledVector(Ye.d,Rn).addScaledVector(En,ui),Wi=E(-.35,.35),Di=Ye.d.clone().multiplyScalar(Math.cos(Wi)).addScaledVector(mt,Math.sin(Wi)),La=En.clone().cross(Di).normalize();je(Ye.l,On,new Ne().makeBasis(La.multiplyScalar(Yn),En.clone().multiplyScalar(Ii),Di.multiplyScalar(vn)).setPosition(Gi),Yt.clone().offsetHSL(E(-.012,.012),0,E(-.03,.035)))},Ze=()=>"pad"+Math.floor(E(0,2)),_n=Dt+pe*cn*cn+.012*cn;jt(Ze(),Je*_n*.45+E(-.008,.008)*(1+2*cn),0,_n*E(.8,1.22),Me*E(.95,1.3)+.016*cn,0,(.02+.03*cn)*He);for(let On=0,qn=cn>.35?(cn-.25)*2.6*Ve:0;On<qn;On++){if(E()>.7)continue;let Rn=Je||(E()<.5?-1:1),Yn=E()*E()*(.05+.16*cn),vn=(1-Yn*3.2)*(.62+.5*cn);jt(Ze(),Rn*(_n*.8+Yn),E(-.03,.03),E(.032,.054)*vn,E(.038,.066)*vn,-.002,E(.02,.034)*vn*He)}if(E()<.06+.12*cn&&jt("crumb",(Je||(E()<.5?-1:1))*(_n+E(.01,.12)),E(-.02,.02),E(.012,.02),E(.012,.02),.004,.012),tn&&cn>.4&&E()<.55){let On=D(Ye.p.x-Ye.c[0],0,Ye.p.z-Ye.c[1]).normalize(),qn=Ye.p.clone().addScaledVector(On,Ye.lip);for(let Rn=0;Rn<2;Rn++){let Yn=E(.03,.05+.1*cn);jt(Ze(),0,E(-.03,.03),E(.034,.052),E(.03,.05),.004,.024,On,qn.clone().addScaledVector(An,-Yn))}}}Ut[ot]=[ht.length,Hn]},Xe=.052,wt=(ot,ht,_t,Dt,pe,{cx:Me=0,cz:He=0,N:ve,l:Je,step:Ve=Xe}={})=>{let tn=[],on=Math.max(1,Math.round((typeof ot=="function"?ot(ht):ot)*(_t-ht)*at/Ve));for(let Pn=0;Pn<=on;Pn++){let Nn=ht+(_t-ht)*Pn/on,bn=typeof ot=="function"?ot(Nn):ot,[Hn,Ye]=Bt(bn,Nn),cn=pe(Nn,Me+Hn,He+Ye);if(cn===null)continue;let mt=Bt(1,Nn);tn.push({p:D(Me+Hn,typeof Dt=="function"?Dt(Nn):Dt,He+Ye),d:D(mt[1],0,-mt[0]),n:ve==="out"?D(mt[0],0,mt[1]):An.clone(),wet:cn,l:Je,a:Nn})}return tn},ae=(ot,ht,_t,Dt,pe,Me)=>{let He=[],ve=Bt(1,ot),Je=Math.max(1,Math.round((_t-ht)/Xe));if(_t<=ht)return He;for(let Ve=0;Ve<=Je;Ve++){let tn=ht+(_t-ht)*Ve/Je,on=pe(tn,ve[0]*tn,ve[1]*tn);on!==null&&He.push({p:D(ve[0]*tn,Dt,ve[1]*tn),d:D(ve[0],0,ve[1]),n:An.clone(),wet:on,l:Me,a:ot})}return He},Kt=ye?.017:.004,Te=Math.max(Ie.r0,Mt(.45))+.03;de("foot",wt(ot=>ot>-70&&ot<11?U+.055:Te+me(ot,.05),-180,179,.012,ot=>.75+.25*oe(0,.6,Wt(ot,.1)),{l:1,step:.07}),.5,{lean:0,w1:.075,ln:.062});let ct=[];for(let ot=0;ot<6;ot++){let ht=T*(ot+1)/7+Kt;ct.push(...ae(G[ot+1]+1.75,Mt(ht)+.07,U-.04,ht,_t=>.85+.15*qe(_t-Mt(ht),.4),2)),ct.push(...wt(Mt(ht)+.062,G[ot+1]+1.9,G[ot]-.5,ht,_t=>.8+.2*qe((_t-G[ot+1])*at*Mt(ht),.3),{l:2}))}ct.push(...wt(U-.45,-69,-53,T+Kt,()=>.35,{l:2})),de("stair",ct,.6);let qt=(ot,ht)=>Nt(ot-g,ht-_)<H-.1||ht<A-.72;ct=[];for(let ot=0;ot<N-1;ot++)ct.push(...wt(W(ot+1)+.066,-180,180,T+z*(ot+1)+Kt,(ht,_t,Dt)=>qt(_t,Dt)||W(ot+1)+.1>I(ht)?null:.7+.3*qe(Nt(_t-g,Dt-_)-H+.05,.35),{cx:y,cz:A,l:3}));de("round",ct,.42,{w1:.04}),ct=[];for(let ot=0;ot<7;ot++){let ht=B+(Y-B)*(ot+1)/9+Kt,_t=-98-50*(ot+1)/8+2.1;ct.push(...ae(_t,.95,Mt(ht)-.24,ht,(Dt,pe,Me)=>Nt(pe+1.69,Me+.58)<.6||Nt(pe+.47-.3,Me+.4)<1?null:.7+.2*qe(Nt(pe+1.69,Me+.58)-.6,.4),3))}de("back",ct,.55),ct=[];let fe=(Y-T)/Math.round((Y-T)/R),Pe=(ot,ht,_t,Dt,pe)=>wt(Me=>Mt(ot)+.03,ht,_t,ot,Me=>Wt(Me,ot)>-.06||!pe(Ei(Me))?null:.95*oe(1.5,0,ot)+.45*qe(yt(Ei(Me))-.15-ot,.35)+.55*oe(-.55,-.06,Wt(Me,ot)),{N:"out",l:Dt,step:.1});for(let ot=1;ot<7;ot++)ct.push(...Pe(ot*R,13,290,1,ht=>ht>13||ht<-72));for(let ot=0;T+ot*fe<Y-.3;ot++)ct.push(...Pe(T+ot*fe,99,261,3,ht=>T+ot*fe<yt(ht)-.22));for(let ot=1;ot<7;ot++)ct.push(...wt(U+.03,-69,10,ot*R,ht=>ot*R>Ot(ht)-.2?null:.95*oe(1.5,0,ot*R)+.4*qe(Ot(ht)-.15-ot*R,.3),{N:"out",l:2,step:.1}));de("joint",ct,.15,{w0:.02,w1:.026,ln:.08,flat:.75,pre:.45,spill:.5});let Gt=(ot,ht,_t)=>ot.map(Dt=>({...Dt,c:ht,lip:_t}));if(de("copeA",Gt(wt(Mt(T)+.03,-50,96,T+.045,()=>.3,{l:2}),[0,0],.082),.2,{w0:.03,w1:.07,drape:1}),de("copeB",Gt(wt(Ie.rt-.02,99,211,Y+.05,()=>.3,{l:3}),[0,0],.102),.3,{w0:.03,w1:.07,drape:1}),de("copeC",Gt(wt(H-.05,-178,180,B+.043,(ot,ht,_t)=>Nt(ht,_t)<Mt(B)+.05||Nt(ht-y,_t-A)<W(N-1)+.1?null:.3,{cx:g,cz:_,l:3}),[g,_],.1),.34,{w0:.03,w1:.07,drape:1}),St.length){let ot=Y+.017,ht=new xe("#8fa246"),_t=new xe("#577a3c"),Dt=(Me,He,ve,Je,Ve,tn,on)=>je(3,"pad"+Math.floor(E(0,2)),new Ne().compose(D(Me,He,ve),new Kn().setFromAxisAngle(An,on),D(Je,tn,Ve)),ht.clone().lerp(_t,Math.max(0,Math.min(1,.35+.5*nt(Me*1.7,1,ve*1.7)+E(-.15,.15))))),pe=(Me,He,ve)=>{for(let Je=0,Ve=4+Math.floor(E(0,3)),tn=E(0,360);Je<Ve;Je++)je(3,"grass",new Ne().makeTranslation(Me,ot-.01,He).multiply(ce([0,0,0],[0,(tn+Je*360/Ve+E(-16,16))*at])).multiply(ce([0,0,.01],[-E(50,80)*at,0],ve*E(.6,1.05))),Oe(["#6f9440","#88a84c","#5c8440"]))};St.forEach(([Me,He,ve,Je,Ve],tn)=>{let on=Math.cos(Ve),Pn=Math.sin(Ve),Nn=(bn,Hn)=>[Me+bn*on+Hn*Pn,He-bn*Pn+Hn*on];for(let[bn,Hn]of[[ve,(Ye,cn)=>[Ye,cn*(Je/2+.012)]],[Je,(Ye,cn)=>[cn*(ve/2+.012),Ye]]])for(let Ye of[-1,1])for(let cn=-bn/2;cn<=bn/2;cn+=.052){let[mt,Yt]=Nn(...Hn(cn+E(-.012,.012),Ye)),jt=.5+.5*nt(mt*3.4+3,2,Yt*3.4)+E(-.1,.1);if(jt<.54)continue;let Ze=.62+1.5*(jt-.54);Dt(mt,ot,Yt,E(.032,.056)*Ze,E(.038,.064)*Ze,E(.02,.034)*Ze,Ve+(bn===ve?Math.PI/2:0)+E(-.4,.4))}if(E()<.52){let[bn,Hn]=Nn((E()<.5?-1:1)*(ve/2+.03),(E()<.5?-1:1)*(Je/2+.02));pe(bn,Hn,E(.42,.66))}})}window.mossLog=Ut})},Mp=function(g){let{px:_,pz:y,f1:A,f2:T,h:B,rp:Y,Rs:H}=g;cs=new Map;let U=Y/1.7;{let[N,z]=Bt(.92*U,-48),D=Bc(3,"beech",_+N,T-.05,y+z,.9*Math.min(1.1,U),12);zc(3,_+N,T+.012,y+z,.2,.46,7,["#b3a548","#9bb04c","#c08a3c","#7d9a42"],3301)}{let[N,z]=Bt(.9*U,-142),D=_+N,G=y+z,R=.44;Ht(3,b([[0,T-.05],[R-.05,T-.05],[R-.05,T+.27],[0,T+.27]],24),Qe,V=>V.position.set(D,0,G)),Ht(3,b([[0,T+.2],[R-.14,T+.2],[R-.14,T+.3],[0,T+.31]],20),ba,V=>V.position.set(D,0,G)),ye&&(Qi(3,R,0,360,T+.01,.155,.2,.32,{cx:D,cz:G}),Qi(3,R+.02,14,374,T+.165,.155,.24,.34,{cx:D,cz:G})),Bc(3,"cedar",D,T+.24,G,.86*Math.min(1.1,U),25),zc(3,D,T+.3,G,.15,.29,6,["#58885a","#8aa65a","#6f7f45"],3302)}{let[N,z]=Bt(Mt(A)-.72,78),D=.4;ye&&Qi(2,D,0,360,A+.02,.15,.18,.3,{cx:N,cz:z}),Ht(2,b([[0,A-.03],[D-.08,A-.03],[D-.08,A+.12],[0,A+.14]],20),ba,G=>G.position.set(N,0,z)),Bc(2,"willow",N,A+.06,z,Math.max(.7,Math.min(1.25,(B-A+.12)/2.98)),-20),zc(2,N,A+.128,z,.16,.31,6,["#c0c660","#d8cc70","#95a648"],3303)}let W=(N,z,D,G,R)=>{let[V,Z]=kc(N,z);Dc(1,V,0,Z,D,G,R)},I=Math.max(Ie.r0,Mt(.45))+.02;W(60,I+.62,1.1,0,(N,z)=>{si(N,z,"leaf",8,1,22),si(N,z,"leaf",8,.85,48,22.5),Tn(3,60,D=>{let[G,R]=Bt(.13,D);Ic(N,z.clone().multiply(ce([G,0,R],[0,D*at])).multiply(ce([0,0,0],[9*at,0])),.92)}),Ic(N,z,1.08)}),W(29,I+.5,.78,0,(N,z)=>{si(N,z,"leaf",8,.8,38);let D=(G,R,V,Z)=>{let[tt,st]=Bt(G,Z),rt=z.clone().multiply(ce([tt,R,st],[0,Z*at])).multiply(ce([0,0,0],[V*at,0],1.25));je(N,"stem",z.clone().multiply(ce([tt*.4,0,st*.4],[0,Z*at])).multiply(ce([0,0,0],[V*.6*at,0],[1,R+.02,1])),"#6f8a35"),Sr(N,rt,...wu)};D(0,.27,0,0),Tn(6,0,G=>D(.14,.2,34,G))}),W(-113,I+.6,.95,0,(N,z)=>{si(N,z,"leaf",8,.85,32),si(N,z,"leaf",8,.8,56,22.5),Ic(N,z,.95)});{let[N,z]=kc(-138,I+.62);gu(1,N,0,z,1,-138,[Tu,Au])}{let[N,z]=kc(128,I+.62);gu(1,N,0,z,1.15,128,[wu,Tu])}{let[N,z]=Bt(H-.34,-57);Dc(2,N,A+.005,z,.86,0,(D,G)=>{si(D,G,"blade",6,1,56),si(D,G,"blade",6,.85,74,30),Tn(6,0,R=>{let[V,Z]=Bt(.05,R);mu(D,G.clone().multiply(ce([V,0,Z],[0,R*at])).multiply(ce([0,0,0],[15*at,0])),.85,.46)}),Tn(3,30,R=>{mu(D,G.clone().multiply(ce([0,0,0],[0,R*at])).multiply(ce([0,0,.02],[5*at,0])),.85,.62)})})}for(let N of[121,155,189]){let[z,D]=Bt(Mt(B)-.62,N);Dc(3,z,B+.012,D,.82,N,(G,R)=>{si(G,R,"leaf",8,.9,30);let V=(Z,tt,st,rt)=>{let[bt,yt]=Bt(Z,rt);je(G,"stem",R.clone().multiply(ce([bt*.4,0,yt*.4],[0,rt*at])).multiply(ce([0,0,0],[st*.6*at,0],[1,tt+.02,1])),"#6f8a35"),Sr(G,R.clone().multiply(ce([bt,tt,yt],[0,rt*at])).multiply(ce([0,0,0],[st*at,0],1.25)),...Au)};V(0,.3,0,0),Tn(6,0,Z=>V(.14,.22,34,Z))})}mp({f1:A,f2:T,h:B,Rs:H}),$n=!0,_p(g),$n=!1,yp(g),lp(g),cp(g),dp()},Ru=function(){ue=7,kt=new Map;let g=ye?"#8c8a72":null;In.color.set(g||"#c9b08c"),We.color.set(g||"#b7b58f"),Qe.color.set(g||"#a9b6ae"),ln.color.set(ye?"#f3e7c8":"#ecdfc2"),St.length=0;for(let Ut of et)Ut.traverse(de=>{de.isInstancedMesh?(de.dispose(),de.userData.kit&&de.geometry.dispose()):de.geometry&&!de.geometry.userData.keep&&de.geometry.dispose()}),Ut.clear();let{f1:_,f2:y,h:A,rp:T,ht:B}=Ie,Y=Ie.r0+.85,H=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],U=ye?.036:0;Ht(1,Ln(Mt,0,360,0,_),In);let W=Math.max(Y,Math.min(Ie.rt,4.4))+.5;le.scale.set(W,1,W),le.position.y=-.275,le.material=Be,le.visible=!ye,ye?op(W):(Ue.position.y=-.55,q.value=1);for(let Ut=0;Ut<8;Ut++)Ht(2,Ln(()=>Y,H[Ut+1],H[Ut],0,_*Math.min(1,(Ut+1)/7)+(Ut>5?-.004:0)-U),We);se(2,Mt(_)-.16,12,86,_+.03);let I=Mt(_)-.05,[N,z]=Bt(I,-83),D=5,G=(y-_)/(D+1);ye?(Ht(3,Aa(ut([[.55,_*.3],[.85,_*.8],[1,_+.2],[T-.25,y-.75],[T-.1,y-.4]]),1),Ta,Ut=>Ut.position.set(N,0,z)),Ht(3,b([[0,y-.45],[T-.06,y-.45],[T-.06,y-.03],[0,y-.03]]),Qe,Ut=>Ut.position.set(N,0,z)),Ht(3,b([[0,y-.1],[T-.26,y-.1],[T-.26,y+.01],[0,y+.01]]),un,Ut=>Ut.position.set(N,0,z))):Ht(3,b([[0,_*.45],[.35,_*.45],[.7,_],[T-.06,y-.42],[T,y-.38],[T,y],[0,y]]),Qe,Ut=>Ut.position.set(N,0,z));let R=N*(1-T/I),V=z*(1-T/I)+.1;{let Ut=T-.15,de=Gt=>{let[ot,ht]=Bt(Ut,Gt);return[N+ot,z+ht]},Xe=-83,wt=-83;for(;Xe>-250;){let[Gt,ot]=de(Xe-2),ht=Math.atan2(Gt,ot)/at;if((ht<-97||ht>90)&&Math.hypot(Gt,ot)<Mt(y)+.16)break;Xe-=2}for(;wt<90;){let[Gt,ot]=de(wt+2);if(Math.hypot(Gt-R,ot-V)<Ie.sw+.38)break;wt+=2}let ae=Math.max(5,Math.round(Ut*(wt-Xe)*at/.7)),Kt=3;Tt(3,Qt,Ut,Xe,wt-(wt-Xe)*Kt/ae,y+.02,Zt,ae-Kt,N,z);let[Te,ct]=de(Xe),qt=Math.atan2(Te,ct)/at,fe=[[Te,y+.02,ct]],Pe=(Gt,ot,ht)=>{let[_t,Dt]=Bt(ot,Gt);return fe.push([_t,ht,Dt]),[_t,Dt]};for(let Gt=0;Gt<8;Gt++){let ot=-98-50*(Gt+.5)/8;if(ot>qt-5||Gt%2&&Gt<7||Gt===6)continue;let ht=y+(A-y)*(Gt+1)/9,[_t,Dt]=Pe(ot,Mt(ht)-.13,ht);Rt(3,_t,ht,Dt,ot,Zt)}Pe(206,Ie.rt-.18,A);for(let Gt=1;Gt<fe.length;Gt++)for(let[ot,ht]of Zt.r){let _t=new X(...fe[Gt-1]),Dt=new X(...fe[Gt]);_t.y+=ot,Dt.y+=ot;let pe=Dt.clone().sub(_t),Me=pe.length();Ht(3,re((He=>{let ve=He.attributes.uv;for(let Je=0;Je<ve.count;Je++)ve.setX(Je,ve.getY(Je));return He})(new ds(ht,ht,Me,6,3)),1,()=>[Gt*2.3,ot*9,Gt*5.1+2]),en,He=>{He.position.copy(_t).add(Dt).multiplyScalar(.5),He.quaternion.setFromUnitVectors(new X(0,1,0),pe.normalize())})}window.railA=[Xe,wt]}let Z=Ut=>Ie.sw+Ie.sd*(D-1-Ut),tt=Mt(_)-.04,st=Ut=>{let de=Math.sin(Ut*at),Xe=Math.cos(Ut*at),wt=R*de+V*Xe;return-wt+Math.sqrt(Math.max(0,wt*wt+tt*tt-R*R-V*V))};for(let Ut=0;Ut<D;Ut++)Ht(3,Ge(de=>Math.min(Z(Ut),st(de)),R,V,_-.05,_+G*(Ut+1)-U),Qe);for(let Ut=0;Ut<8;Ut++)Ht(3,Ln(Mt,-98-50*(Ut+1)/8,-98-50*Ut/8,_-.05,y+(A-y)*(Ut+1)/9-U),Qe);Ht(3,Ln(Mt,97,212,_-.05,A),Qe),Tt(3,Qt,Ie.rt-.18,104,206,A,Zt,9);let[rt,bt]=[-1.69,-.58],yt=y+2.1;Ht(4,b([[0,_],[.46,_],[.42,y+1],[.46,yt],[0,yt]],10),be,Ut=>Ut.position.set(rt,0,bt)),ye||Ht(4,b([[0,yt-.06],[.7,yt-.06],[.36,yt+.55],[.15,yt+1.15],[0,yt+1.5]],10),Fe,Ut=>Ut.position.set(rt,0,bt));let Ot=new fi,Nt=new fi;Ot.position.set(-.47,_,-.4),Ot.rotation.z=-8*at,Nt.rotation.y=-24*at,Ot.add(Nt),et[3].add(Ot);let ne=B*.57;{let Ut=Vt(1.64,1.5,1.78,1.56,-.3,ne),de=Ut.attributes.uv;for(let Xe=0;Xe<de.count;Xe++)de.setX(Xe,de.getX(Xe)*.49+(Math.floor(Xe/4)===4||Math.floor(Xe/4)===1?.005:.505));Ht(Nt,Ut,ye?ie:ln)}Ht(Nt,lt(1.96,.2,1.76),Qt,Ut=>Ut.position.y=ne);let ke=2.62,_e=1.36;if(!ye){for(let Ut of[-1,1])for(let de of[-1,1])Ht(Nt,lt(.24,B-ne,.24),Qt,Xe=>Xe.position.set(Ut*.8,(B+ne)/2,de*.68));Ht(Nt,lt(1.94,.18,1.7),Qt,Ut=>Ut.position.y=B),Ht(Nt,Pt(1.78,1.5,B+.05,1.08),ln);for(let Ut of[-1,1]){let de=Math.hypot(ke/2,_e*.98);Ht(Nt,lt(de+.06,.13,2.25),Fe,Xe=>{Xe.position.set(Ut*ke/4,B-.1+_e/2+.05,0),Xe.rotation.z=-Ut*Math.atan2(_e*.98,ke/2)})}}let ze=(B-ne)*.42;Ht(Nt,k([[0,.6],[.29,.585],[.36,.3],[.5,.035],[.565,-.03],[.605,-.045],[.645,-.02],[.655,.02],[.64,.055],[.605,.085],[.575,.115],[.583,.128],[.583,.15],[.56,.165],[.515,.235],[.475,.33],[.448,.44],[.432,.54],[.44,.552],[.44,.585],[.428,.597],[.417,.67],[.424,.68],[.424,.7],[.412,.712],[.385,.8],[.335,.89],[.255,.955],[.15,.99],[0,1]],72),pn,Ut=>{Ut.scale.setScalar(ze),Ut.position.y=B-.16-ze}),Ht(Nt,new fs(.1,1),$t,Ut=>Ut.position.y=B-.2-ze*1.02),Ht(Nt,new ds(.035,.035,.3,8),Qt,Ut=>Ut.position.y=B-.12);{let Ut=de=>{let Xe=Ei(de);return Xe>-148&&Xe<-98?y+(A-y)*(Math.floor((-98-Xe)/50*8)+1)/9:Xe>97||Xe<-98?A:_};ye?(an={},nn(Ut),Ht(1,Aa(dn(0,_),1),Ta),Ht(3,Aa(dn(_,A-.2,99,211),1),Ta),Ht(3,Aa(dn(_,y,210,264),1),Ta)):(Wt=()=>-9,me=()=>0)}if(ye){Ot.updateWorldMatrix(!0,!0);let Ut=Nt.matrixWorld.clone(),de=_/7,Xe=ct=>{if(ct=Ei(ct),ct>H[0]||ct<-70)return 0;for(let qt=0;qt<8;qt++)if(ct>=H[qt+1])return Math.min(7,qt+1)*de;return 0};Mr(1,Mt,0,360,0,_,{ch:de,hide:(ct,qt,fe)=>{let Pe=Ei(ct),Gt=Math.min(Xe(Pe-3),Xe(Pe+3));return Wt(ct,qt+fe/2)>.24||qt+fe<=Gt+.01||Pe<-52&&Pe>-70}}),Qi(1,Mt(_)+.09,-52,97,_-.13,.16,.4,.62,{red:.08});for(let ct=0;ct<7;ct++)Mr(2,()=>Y,-70,H[Math.max(0,ct)]-0,ct*de,qt=>Math.min((ct+1)*de,Xe(qt)-.14),{ch:de,n0:1,hide:(qt,fe,Pe)=>Xe(qt)-.14-fe<.05});for(let ct=0;ct<8;ct++){let qt=_*Math.min(1,(ct+1)/7),fe=(H[ct]+H[ct+1])/2,Pe=(H[ct]-H[ct+1])*at,Gt=Mt(qt)-.05,ot=2,ht=(Y+.05-Gt)/ot;for(let _t=0;_t<ot;_t++){let Dt=Gt+ht*(_t+.5),pe=Pe*Dt>.95?2:1;for(let Me=0;Me<pe;Me++){let He=(H[ct]-H[ct+1])/pe,ve=qt+.005+E(-.004,.006);E(),E(),Xn(2,H[ct+1]+He*Me,H[ct+1]+He*(Me+1)+(Me===pe-1?1.5:0),Gt+ht*_t,Gt+ht*(_t+1)+(_t===ot-1?.02:0),ve,.15,Vi(.12))}}if(ct<7)for(let _t=0;_t<3;_t++){let Dt=(Y-Gt)/3,[pe,Me]=Bt(Gt+Dt*(_t+.5),H[ct]-.35);Si(2,.12,de-.17,Dt-.02,[pe,qt-.145-(de-.15)/2,Me],[0,H[ct]*at,0],Vi())}}for(let ct=0;ct<7;ct++){let qt=Mt(ct*de)-.05,fe=Y-qt,Pe=0;for(;Pe<fe-.1;){let Gt=Math.min(fe-Pe,Oe(_r)),[ot,ht]=Bt(qt+Pe+Gt/2,-70);Si(2,.16,de-.02-(ct===6?.14:0),Gt-.02,[ot+.03*Math.sin(-160*at),(ct+.5)*de-(ct===6?.07:0),ht+.03*Math.cos(-160*at)],[0,-70*at,0],Vi()),Pe+=Gt}}let wt=(A-_)/Math.round((A-_)/de),ae=ct=>{let qt=Ei(ct);return qt>-148&&qt<-98?y+(A-y)*(Math.floor((-98-qt)/50*8)+1)/9:A};Mr(3,Mt,97,262,_,ct=>ae(ct)-.13,{ch:wt,red:.09,hide:(ct,qt,fe)=>Wt(ct,qt+fe/2)>.24}),Qi(3,Ie.rt+.06,97,212,A-.13,.17,.38,.6,{red:.08});for(let ct=0;ct<8;ct++){let qt=y+(A-y)*(ct+1)/9,fe=-98-50*(ct+1)/8,Pe=-98-50*ct/8,Gt=Mt(qt)+.05,ot=5,ht=(Gt-.75)/ot;for(let _t=0;_t<ot;_t++){let Dt=qt+.005+E(-.004,.006);E(),E(),Xn(3,fe,Pe+1.5,.75+ht*_t,.75+ht*(_t+1),Dt,.15,Vi(.1))}}{let[ct,qt]=Bt(1,97),fe=Ie.rt-.05;for(let Gt=0,ot=Math.round((A-_)/de);Gt<ot;Gt++){let ht=(A-.13-_)/ot,_t=_+(Gt+.5)*ht,Dt=Mt(_t)-.02,pe=.35;for(;pe<Dt-.08;){let Me=Math.min(Dt-pe,Oe(_r));Si(3,Me-.02,ht-.02,.17,[ct*(pe+Me/2)+.035*Math.sin(7*at)*-1+-0,_t,qt*(pe+Me/2)+.045+E(-.008,.016)],[E(-.012,.012),7*at,E(-.008,.008)],Vi(.1)),pe+=Me}}let Pe=.4;for(;Pe<fe;){let Gt=Math.min(fe-Pe,.62);Si(3,Gt-.018,.17,.36,[ct*(Pe+Gt/2),A-.045,qt*(Pe+Gt/2)-.08],[0,7*at,0],Vi(.08)),Pe+=Gt}}Ht(3,Ln(ct=>Ie.rt-.3,99,212.6,A-.05,A+.015),un),pt(()=>{ue=9127;let ct=Bt(1,212),qt=[-ct[1],ct[0]],fe=Ie.rt/3.8,Pe=A+.015,Gt=(ot,ht,_t,Dt,pe,Me,He=.12,ve=.034)=>{let Je=ct[0]*ot+qt[0]*ht,Ve=ct[1]*ot+qt[1]*ht;if(Math.hypot(Je,Ve)+_t*.4>Ie.rt-.36||Math.hypot(Je+.05,Ve+.4)<1+_t*.5)return;let on=Math.atan2(-ct[1],ct[0])+pe;K=.7,Si(3,_t,He,Dt,[Je,Pe+ve-He/2+E(-.006,.008),Ve],[E(-.022,.022),on,E(-.022,.022)],Me||Oe(["#d8d3c0","#dccfae","#c4c7bc","#e2d9bf"])),K=0,St.push([Je,Ve,_t,Dt,on])};for(let ot=1.16;ot<Ie.rt-.44;){let ht=Math.min(Oe([.4,.52,.64]),Ie.rt-.4-ot);if(ht<.16)break;let _t=E(.22,.4);Gt(ot+ht/2,_t/2-.055,ht-.024,_t,E(-.025,.025),0,.14),ot+=ht}for(let[ot,ht,_t]of[[.47,.74,.05],[.74,.46,.09]])for(let Dt=1.22+ot*.55;Dt<Ie.rt-.5;){let pe=Oe([.34,.44,.54]);E()<ht&&Gt(Dt+pe/2+E(-_t,_t),ot+E(-_t,_t),pe-.05,E(.19,.25),E(-_t,_t)*2.4),Dt+=pe+E(0,.1)}for(let[ot,ht,_t,Dt,pe,Me]of[[1.02,1.72,.44,.26,.24],[1.06,2.3,.4,.24,-.18],[1.42,1.98,.42,.26,.12,"#b8694c"],[1.8,1.78,.4,.25,-.36],[2.16,2.02,.38,.25,.22],[2.58,1.84,.34,.23,-.2],[3.02,1.98,.3,.21,.3]])Gt(ht*fe,ot*fe,_t,Dt,pe,Me,.12,.026)}),Mr(3,()=>T-.03,0,360,y-.42,y-.14,{cx:N,cz:z,n0:1,red:.2}),Qi(3,T+.03,0,360,y-.14,.17,.36,.52,{cx:N,cz:z,red:.14});let Kt=(ct,qt)=>Math.hypot(ct-N,qt-z)<T-.25||qt<V-.75,Te=(ct,qt,fe,Pe,Gt,ot)=>{let ht=[],_t=null;for(let Dt=0;Dt<=240;Dt++){let pe=-180+Dt*1.5,[Me,He]=Bt(ct(pe),pe),ve=[R+Me,V+He];if(Kt(...ve)){_t=null;continue}_t||ht.push(_t=[]),_t.push(ve)}for(let Dt of ht){let pe=[0];for(let tn=1;tn<Dt.length;tn++)pe.push(pe[tn-1]+Math.hypot(Dt[tn][0]-Dt[tn-1][0],Dt[tn][1]-Dt[tn-1][1]));let Me=pe.at(-1);if(Me<.2)continue;let He=tn=>{let on=1;for(;on<pe.length-1&&pe[on]<tn;)on++;let Pn=(tn-pe[on-1])/(pe[on]-pe[on-1]||1);return[Dt[on-1][0]+(Dt[on][0]-Dt[on-1][0])*Pn,Dt[on-1][1]+(Dt[on][1]-Dt[on-1][1])*Pn]},ve=Math.max(1,Math.round(Me/.46)),Je=Me/ve,Ve=ot?Je/2:0;for(let tn=0;tn<ve+(ot?1:0);tn++){let on=Math.max(0,tn*Je-Ve),Pn=Math.min(Me,(tn+1)*Je-Ve);if(Pn-on<.08)continue;let Nn=He(on),bn=He(Pn),Hn=bn[0]-Nn[0],Ye=bn[1]-Nn[1],cn=Math.hypot(Hn,Ye),mt=Math.min(.09,cn*cn/8/Math.max(.3,Math.hypot((Nn[0]+bn[0])/2-R,(Nn[1]+bn[1])/2-V))),Yt=Ye/cn,jt=-Hn/cn,Ze=((Nn[0]+bn[0])/2-R)*Yt+((Nn[1]+bn[1])/2-V)*jt<0?-1:1,_n=Yt*Ze,On=jt*Ze;Si(3,cn-.018,fe,Pe,[(Nn[0]+bn[0])/2+_n*(Gt+mt-Pe/2),qt+fe/2+E(-.004,.005),(Nn[1]+bn[1])/2+On*(Gt+mt-Pe/2)],[E(-.008,.008),Math.atan2(_n,On)+E(-.008,.008),E(-.006,.006)],Vi(.14))}}};for(let ct=0;ct<D;ct++){let qt=Z(ct),fe=_+G*(ct+1),Pe=Gt=>Math.min(qt,st(Gt));if(Te(Pe,fe-.15,.155,Math.min(.44,qt*.9),.04,ct%2),Te(Pe,fe-G+.005,G-.165,.17,.02,!(ct%2)),ct===D-1)for(let Gt=1;qt-Gt*.42>.12;Gt++)Te(ot=>Math.min(qt,st(ot))-Gt*.42,fe-.155,.155,.44,.03,Gt%2)}Ht(2,b([[0,_-.06],[Mt(_)-.29,_-.06],[Mt(_)-.29,_+.012],[0,_+.012]],72),vp),ii(2,Mt(_)-.3,_,(ct,qt)=>{let fe=Ei(Math.atan2(ct,qt)/at);return!(fe>97||fe<-98)&&Math.hypot(ct-R,qt-V)>Z(0)-.12&&Math.hypot(ct+.47,qt+.4)>.75&&!(Ra&&Math.hypot(ct-Bt(Mt(_)-.72,78)[0],qt-Bt(Mt(_)-.72,78)[1])<.36)}),pt(()=>{let Pe=B+_e+.1,Gt=mt=>.17*(mt/1.2)**2-.05,ot=mt=>Pe-1.62*(.46*mt+.54*(1-Math.pow(Math.max(0,1-mt),1.65))),ht=mt=>Math.atan2(ot(mt-.01)-ot(Math.min(1,mt+.01)),1.46*(Math.min(1,mt+.01)-mt+.01)),_t=(mt,Yt,jt,Ze,_n,On,qn=9,Rn=[0,0,1])=>yr(Nt,[...Array(qn+1)].map((Yn,vn)=>{let ui=vn/qn,Ii=Math.sin(Math.PI*ui)*jt,En=Yt[0]-mt[0],Li=Yt[1]-mt[1],Gi=Math.hypot(En,Li)||1;return[mt[0]+En*ui-Li/Gi*Ii,mt[1]+Li*ui+En/Gi*Ii,mt[2]+(Yt[2]-mt[2])*ui]}),Ze,_n,Rn,On),Dt="#a9793f";Ft("wood",()=>{for(let mt of[-1,1])for(let Yt of[-1,1])bi("low",()=>w(4,[mt*.86,-.05,Yt*.78],[mt*.92,ne-.05,Yt*.8],.25,.25,Ut)),bi("sunpost",()=>w(4,[mt*.83,ne+.05,Yt*.7],[mt*.79,B+.02,Yt*.68],.23,.23,Ut));for(let mt of[-1,1])bi("lowbeam",()=>{w(4,[-.9,.1,mt*.82],[.9,.1,mt*.82],.2,.15,Ut),w(4,[-1.1,ne-.02,mt*.9],[1.1,ne+.02,mt*.9],.26,.2,Ut)}),bi("sunbeam",()=>w(4,[-1.04,B+.03,mt*.74],[1.04,B-.01,mt*.74],.22,.2,Ut)),At=mt<0,bi("lowbrace",()=>w(4,[-.3,ne-.74,mt*.815],[.3,ne-.74,mt*.815],.1,.08,Ut)),At=!1;for(let mt of[-1,1])bi("lowbeam",()=>w(4,[mt*.98,ne,-.84],[mt*.98,ne,.84],.24,.2,Ut)),bi("sunbeam",()=>w(4,[mt*.9,B+.01,-.72],[mt*.9,B+.01,.72],.2,.18,Ut)),bi("lowbeam",()=>{w(4,[mt*.88,.1,-.7],[mt*.88,.1,.7],.18,.13,Ut),w(4,[mt*.905,ne*.54,-.7],[mt*.905,ne*.54,.7],.14,.1,Ut)});for(let mt=0;mt<6;mt++)Si(4,1.86,.05,.265,[0,ne+.1+.006*(mt%2),-.7+.28*mt],[0,.01*(mt%3-1),0],"#8a5633",Ut)});for(let mt of[-1,1])for(let Yt of[-1,1])_t([Yt*.82,ne-1.02,mt*.82],[Yt*.16,ne-.1,mt*.82],Yt*.12,.15,.11,"#7a5030"),_t([Yt*.76,B-.74,mt*.7],[Yt*.24,B-.06,mt*.7],Yt*.13,.13,.12),yr(Nt,[[.52,0],[.4,.02],[.27,.07],[.17,.15],[.11,.22]].map(([jt,Ze])=>[Yt*.88,ne-jt,mt*(.86+Ze)]),.16,.16,[1,0,0],"#7a5030");let pe=new Vs,Me=9;pe.moveTo(-.9,B);for(let mt=Me;mt>=-Me;mt--){let Yt=Math.abs(mt)/Me*.62;pe.lineTo(-Math.sign(mt)*1.46*Yt,Math.max(B+.02,ot(Yt)-.1))}pe.lineTo(.9,B),Ht(Nt,new $o(pe,{depth:1.44,bevelEnabled:!1}),ln,mt=>mt.position.z=-.72),Ft("wood",()=>{for(let mt of[-1,1]){bi("sunpost",()=>w(4,[0,B+.05,mt*.735],[0,Pe-.22,mt*.735],.15,.09,Ut));for(let Yt of[-1,1])w(4,[Yt*.62,B+.06,mt*.735],[Yt*.08,B+.62,mt*.735],.11,.08,Ut)}});let He=[],ve=10,Je=8,Ve=(mt,Yt,jt,Ze)=>{let _n=Yt/ve,On=-1.2+2*1.2*jt/Je,qn=ht(_n);return[mt*(1.46*_n+Math.sin(qn)*Ze*(Yt?1:0)),ot(_n)+Gt(On)+Math.cos(qn)*Ze,On]},tn=(mt,...Yt)=>{let[jt,Ze,_n,On]=mt?Yt:[Yt[0],Yt[3],Yt[2],Yt[1]];He.push(...jt,...Ze,..._n,...jt,..._n,...On)};for(let mt of[-1,1]){let Yt=mt>0;for(let jt=0;jt<ve;jt++)for(let Ze=0;Ze<Je;Ze++)tn(Yt,Ve(mt,jt,Ze,.03),Ve(mt,jt,Ze+1,.03),Ve(mt,jt+1,Ze+1,.03),Ve(mt,jt+1,Ze,.03)),tn(Yt,Ve(mt,jt,Ze,-.07),Ve(mt,jt+1,Ze,-.07),Ve(mt,jt+1,Ze+1,-.07),Ve(mt,jt,Ze+1,-.07));for(let jt=0;jt<ve;jt++)tn(Yt,Ve(mt,jt,0,-.07),Ve(mt,jt,0,.03),Ve(mt,jt+1,0,.03),Ve(mt,jt+1,0,-.07)),tn(Yt,Ve(mt,jt,Je,.03),Ve(mt,jt,Je,-.07),Ve(mt,jt+1,Je,-.07),Ve(mt,jt+1,Je,.03));for(let jt=0;jt<Je;jt++)tn(Yt,Ve(mt,ve,jt,.03),Ve(mt,ve,jt+1,.03),Ve(mt,ve,jt+1,-.07),Ve(mt,ve,jt,-.07)),tn(Yt,Ve(mt,0,jt,.03),Ve(mt,0,jt,-.07),Ve(mt,0,jt+1,-.07),Ve(mt,0,jt+1,.03))}let on=new mn;on.setAttribute("position",new Ce(He,3)),on.computeVertexNormals(),Ht(Nt,on,$t);let Pn=10,Nn=9;for(let mt of[-1,1])Ft("slate",()=>{for(let Yt=0;Yt<Pn;Yt++){let jt=-1.23,Ze=0;for(;jt<1.2-.02;){let _n=Math.min(1.23-jt,2.4/Nn*E(.72,1.28)),On=1.2+.03-jt-_n<.12?1.2+.03-jt:_n,qn=jt+On/2;jt+=On;let Rn=Math.min(1,(Yt+.55+E(-.05,.09))/Pn),Yn=ht(Math.min(.97,Rn)),vn=.085+E(0,.03),ui=1-Rn,Ii=Math.max(0,Math.min(.92,(ui-.5)*1.6+E(-.35,.35)+.25*nt(qn*1.6+mt,Yt*.5,4))),En=new xe(Oe(ls));E()<.16&&En.lerp(new xe("#8fc4bd"),.5),Ii>0&&En.lerp(new xe(Oe(["#a9b545","#8a9a3a","#c0c558"])),Ii),Si(4,.268+(Yt===Pn-1?.03:0),.052,On-.014,[mt*(1.46*Rn+Math.sin(Yn)*vn),ot(Rn)+Gt(qn)+Math.cos(Yn)*vn,qn],[E(-.03,.03),E(-.035,.035),-mt*(Yn-.1)+E(-.02,.02)],"#"+En.getHexString(),Ut)}}},mt<0?1:0);for(let mt=0;mt<9;mt++)Ft("stone",()=>{let Yt=-1.2+2.4*(mt+.5)/9,jt=(Gt(Yt+.13)-Gt(Yt-.13))/.26;Si(4,.3,.13,.285,[E(-.012,.012),Pe+Gt(Yt)+.105+E(-.01,.012),Yt],[-Math.atan(jt),E(-.04,.04),E(-.05,.05)],Oe(mt>2&&mt<7?["#a9b545","#b9c052","#93a23e"]:["#2f8a80","#46a091","#2b7086"]),Ut)});for(let mt of[-1,1])yr(Nt,[[-.05,.2],[.07,.09],[.19,.01],[.31,-.04],[.42,-.05]].map(([Yt,jt])=>[0,Pe+Gt(1.2)+Yt,mt*(1.2-jt)]),.23,.23,[1,0,0],"#3f9f8f",.38);Ft("wood",()=>{for(let mt of[-1,1])for(let Yt of[-1,1]){let jt=Ze=>[Yt*1.46*Ze*1.012,ot(Ze)+Gt(1.2)-.075,mt*(1.165+.004*Yt)];yr(Nt,[...Array(11)].map((Ze,_n)=>jt(_n/10*1.015)),.22,.11,[0,0,1],"#8a5a30");for(let Ze of[.3,.6,.88]){let _n=jt(Ze);w(4,[_n[0]-Yt*.05,_n[1]-.17,mt*(1.2-.42)],[_n[0]-Yt*.05,_n[1]-.17+.01,mt*(1.2+.05)],.13,.12,Ut,Dt)}}for(let mt of[-1,1])for(let Yt=0;Yt<6;Yt++){let jt=-.92+.368*Yt;w(4,[mt*1.46*.6,ot(.6)+Gt(jt)-.16,jt],[mt*1.46*.985,ot(.985)+Gt(jt)-.13,jt],.1,.11,Ut,Dt)}});let bn=(mt,Yt,jt,Ze=1,_n="#7a4a2c")=>{let On=.018+.036*Yt,qn=(vn,ui,Ii,En,Li)=>{let Gi=vn.length>2,Wi=En<.7?.05:.08*(Ze>1?1.7:1),Di=On*En*(En<.7?1:Ze)-Wi/2;bi(Li==="#7a4a2c"?"frame":null,()=>w(4,[vn[0],vn[1],Di],[ui[0],ui[1],Di],Ii,Wi,mt,Li))},Rn=Yt/2,Yn=jt-Rn;Ht(et[3],lt(1,1,1),Lt,vn=>{vn.matrixAutoUpdate=!1,vn.matrix.copy(mt.clone().multiply(new Ne().makeTranslation(0,(Yn+Rn*.4)/2,-.01)).multiply(new Ne().makeScale(Yt,Yn+Rn*.4,.03)))}),Ht(et[3],new ds(Rn,Rn,.03,14).rotateX(Math.PI/2),Lt,vn=>{vn.matrixAutoUpdate=!1,vn.matrix.copy(mt.clone().multiply(new Ne().makeTranslation(0,Yn,-.01)))}),Ft("wood",()=>{let vn=Yt*.2;for(let En of[-1,1])qn([En*(Rn+vn*.3),-.02],[En*(Rn+vn*.3),Yn+.02],vn,1,_n);let ui=5;for(let En=0;En<ui;En++){let Li=180*En/ui-4,Gi=180*(En+1)/ui+4,Wi=Di=>[Math.cos(Di*at)*(Rn+vn*.3),Yn+Math.sin(Di*at)*(Rn+vn*.3)];qn(Wi(Li),Wi(Gi),vn*1.05,1.12,En===2?Dt:_n)}qn([-Rn-vn*1.3,-vn*.4],[Rn+vn*1.3,-vn*.4],vn*1.1,1.7,_n);let Ii=Yt*.055;for(let En=-3;En<=3;En++)for(let Li of[-1,1]){let Gi=[];for(let Wi=0;Wi<=24;Wi++){let Di=jt*Wi/24,La=Li*(Di-jt/2)*.62+En*Yt*.3,Ap=Di<Yn?Rn:Math.sqrt(Math.max(0,Rn*Rn-(Di-Yn)**2));Math.abs(La)<Ap&&Gi.push([La,Di])}Gi.length>3&&qn(Gi[0],Gi.at(-1),Ii,Li>0?.5:.42,"#9a6a40")}})};bn(Ut.clone().multiply(ce([0,ne-1.92,.766],[.0074,0])),.5,.86,2.15),At=!0,bn(Ut.clone().multiply(ce([0,ne-1.92,-.766],[.0074,Math.PI])),.5,.86,2.15),bn(Ut.clone().multiply(ce([.87,ne-1.15,0],[.0172,Math.PI/2])),.42,.62),At=!1;{let mt;for(let Yt of[-18,162]){mt=ue;let[jt,Ze]=Bt(.405,Yt);bn(ce([rt+jt,y+1.16,bt+Ze],[.0346,Yt*at]),.19,.42)}ue=ue+(ue-mt)|0}let Hn=[[.86,yt-.1],[.6,yt+.16],[.4,yt+.56],[.25,yt+1.05],[.12,yt+1.55],[0,yt+2]],Ye=mt=>{for(let Yt=0;Yt<Hn.length-1;Yt++)if(mt<=Hn[Yt+1][1]){let[jt,Ze]=[Hn[Yt],Hn[Yt+1]];return jt[0]+(Ze[0]-jt[0])*(mt-jt[1])/(Ze[1]-jt[1])}return 0},cn=[15,14,12,11,9,8,7,5];Ht(4,b([[0,yt-.1],[.8,yt-.1],...Hn.slice(1).map(([mt,Yt])=>[Math.max(0,mt-.03),Yt])],14),$t,mt=>mt.position.set(rt,0,bt)),Ft("slate",()=>cn.forEach((mt,Yt)=>{let jt=yt-.13+[0,.16,.35,.56,.78,1.02,1.26,1.48][Yt],Ze=.3,_n=Ye(jt),On=Ye(jt+Ze),qn=(On-_n)/Ze,Rn=(_n+On)/2+.045;for(let Yn=0;Yn<mt;Yn++){let vn=360*(Yn+Yt%2*.5+E(-.06,.06))/mt,[ui,Ii]=Bt(Rn+E(0,.016),vn),En=new xe(Oe(ls));E()<.16&&En.lerp(new xe("#8fc4bd"),.5),Si(4,2*(_n+.05)*Math.tan(Math.PI/mt)*E(.92,1.02),Ze*Math.hypot(1,qn)*.98,.055,[rt+ui,jt+Ze/2+E(-.025,.012),bt+Ii],[Math.atan(qn)-.07,vn*at,E(-.03,.03)],"#"+En.getHexString())}}),0),Ht(4,b([[0,yt+1.6],[.155,yt+1.6],[.17,yt+1.66],[.085,yt+1.8],[.04,yt+2.14],[.034,yt+2.18],[.062,yt+2.23],[.062,yt+2.28],[0,yt+2.33]],10),$t,mt=>mt.position.set(rt,0,bt)),Ft("wood",()=>{for(let mt=0;mt<8;mt++){let[Yt,jt]=Bt(.47,mt*45+15),[Ze,_n]=Bt(.66,mt*45+15);w(4,[rt+Yt,yt-.42,bt+jt],[rt+Ze,yt-.12,bt+_n],.09,.09,null,Dt)}}),Qi(4,.5,0,360,y,.17,.16,.3,{cx:rt,cz:bt}),Qi(4,.49,0,360,y+.17,.15,.14,.3,{cx:rt,cz:bt})})}for(let Ut=0;Ut<Q;Ut++)for(let de=0;de<Q;de++){let Xe=((de+.5)/Q-.5)*9,wt=((Ut+.5)/Q-.5)*9,ae=(()=>{let Kt=Math.hypot(Xe,wt),Te=Ei(Math.atan2(Xe,wt)/at);if(Kt<Ie.rt){if(Te>97||Te<=-148)return A;if(Te<-98)return y+(A-y)*(Math.min(7,Math.floor((-98-Te)/50*8))+1)/9}if(Math.hypot(Xe-N,wt-z)<T)return y;let ct=Math.hypot(Xe-R,wt-V);for(let qt=D-1;qt>=0;qt--)if(ct<Z(qt)&&Kt<Mt(_))return _+G*(qt+1);return Kt<Mt(_)?_:0})();it[(Ut*Q+de)*4]=Math.round(ae/8*255),it[(Ut*Q+de)*4+3]=255}gt.value.needsUpdate=!0,Dn(),ue=1760306975,M.value=Math.max(Ie.r0,Mt(.45)),O.value.set(ye?1:0,y),F.value=_,P.value.set(R,V,Z(0)+.07,Ie.sd),j.value.set(_,G,y),Ra&&Mp({px:N,pz:z,ex:R,ez:V,f1:_,f2:y,h:A,rp:T,Rs:Y,SR:Z,reach:st,n:D,ri:G}),ci(),e(),et.forEach((Ut,de)=>Ut.visible=de<Gn),_i.stale=!0;let[qe,An]=Bt(Ie.r0+.36,-12);Jt.position.set(qe,_*3/7,An),Gn<2&&Jt.position.set(...(([Ut,de])=>[Ut,_,de])(Bt(1.4,10)))},Pu=function(g,_){let y=Cu(0,g==="top"?Ie.h:(Ie.f1+Ie.ht+1.2)*.46-.42,0),A=gr.clientWidth/gr.clientHeight,T=Cu(...Sp[g]).normalize().multiplyScalar(Math.max(29.4,28.2/A)*(Ie.f1+Ie.ht+4)/11.5),B=y.clone().add(T);_?(hi.target.copy(y),gi.position.copy(B)):vs=[y,B]},bp=function(){_i.stale=!1,et.forEach(H=>H.updateWorldMatrix(!0,!0));let g=new no,_=new X(0,-1,0),y=[];n.traverse(H=>{H.name==="plants"&&y.push(H)});let A=Math.max(Ie.r0,Mt(.45))+.02,T=Ie.r0+.85,B=[[60,A+.62,3],[155,Mt(Ie.h)-.62,9],[-57,T-.34,5],[-138,A+.62,3]],Y=0;for(let H of _i.list){if(H.kind!=="f")continue;let[U,W,I]=B[Y++],[N,z]=Bt(W,U),[D,G]=Bt(1,U),R=-9;for(let[Z,tt]of[[0,0],[.05,0],[-.05,0],[0,.05],[0,-.05]]){g.set(new X(N+Z,I===9?Ie.h+2.2:I===5?Ie.f1+2:2.6,z+tt),_);let st=g.intersectObjects(y,!1)[0];st&&st.point.y>R&&(R=st.point.y,H.perch=st.point.clone().setY(R+.015))}H.on=R>-9,H.out=[D,G];let V=I===5?.62:I===9?.1:.26;H.amp=I===5?.5:.56,H.home=H.on&&H.perch.clone().add(new X(D*V,I===5?.16:.34,G*V)),H.face=new X(G*.75+D*.5,0,-D*.75+G*.5).normalize()}},Lu=function(g){_i.stale&&bp();let _=Ra&&Gn===4;if(_i.scene.visible=_,!!_)for(let y of _i.list){let A=y.g;if(A.visible=y.kind!=="f"||y.on,!A.visible)continue;let T=0;if(y.kind==="f"){let I=(g+y.sd*2.3)/(17+y.sd%5)%1;T=Vc(.5,.6,I)*(1-Vc(.93,1,I))}_i.calm&&y.kind==="f"&&(T=1),Ca(y,g,Pa),Ca(y,g+.05,Iu),ys.copy(Iu).sub(Pa);let B=Math.max(-.6,Math.min(.6,ys.y/Math.max(.004,Math.hypot(ys.x,ys.z))));ys.y=0,ys.normalize(),T>0&&(Pa.lerp(y.perch,T),ys.lerp(y.face,T).normalize()),A.position.copy(Pa),A.rotation.set(-B*.35*(1-T)-.12*T,Math.atan2(ys.x,ys.z),0,"YXZ");let Y=Vc(-.55,.15,Math.sin(g*.9+y.sd)),H=.18+(.12+.88*Y)*(.52+.62*Math.sin(g*33+y.sd*3)),U=1.16+.3*Math.sin(g*1.3+y.sd),W=Math.max(-.45,H*(1-T)+U*T);y.R.rotation.z=W,y.L.rotation.z=-W;for(let I of y.m)I.color.copy(I.userData.c).multiplyScalar(1.04-.12*Math.abs(Math.sin(W)));for(let I of y.lm)I.color.copy(I.userData.c).multiplyScalar(1.03-.27*Math.max(0,Math.sin(W)))}},wp=function(){let g=i.getDrawingBufferSize(new zt);if(Un.q||(Un.q=new li(new Gs(2,2),new Ji({uniforms:{a:{value:null},b:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D a;uniform highp sampler2D b;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(a,v).rgb,1.);gl_FragDepth=texture2D(b,v).r;}",depthFunc:kr,toneMapped:!1})),Un.q.frustumCulled=!1,Un.s=new rr,Un.s.add(Un.q),Un.c=new cr),!Un.t||Un.t.image.width!==g.x||Un.t.image.height!==g.y){Un.t?.dispose(),Un.d?.dispose(),Un.t=new Oo(g.x,g.y),Un.t.minFilter=Un.t.magFilter=Wn,Un.d=new Ti(g.x,g.y,{depthTexture:new ss(g.x,g.y,Hi),minFilter:Wn,magFilter:Wn});let A=Un.q.material.uniforms;A.a.value=Un.t,A.b.value=Un.d.depthTexture}i.render(n,gi),i.copyFramebufferToTexture(Un.t);let _=[],y=n.background;n.traverse(A=>{A.isMesh&&(_.push([A,A.material]),A.material=A.customDepthMaterial||Ep)}),n.background=null,i.setRenderTarget(Un.d),i.clear(),i.render(n,gi),i.setRenderTarget(null);for(let[A,T]of _)A.material=T;n.background=y,Un.ok=!0},Fu=function(){let g=gr.clientWidth,_=gr.clientHeight;i.setSize(g,_),gi.aspect=g/_,gi.updateProjectionMatrix(),t=!0},i=new Tc({antialias:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.autoUpdate=!1;let t=!0,e=()=>{i.shadowMap.needsUpdate=!0,t=!0};i.toneMapping=la,i.toneMappingExposure=1.06,gr.prepend(i.domElement);let n=new rr;{let g=document.createElement("canvas");g.width=g.height=256;let _=g.getContext("2d"),y=_.createRadialGradient(118,84,10,128,120,200);y.addColorStop(0,"#faf3dc"),y.addColorStop(.5,"#efe6cf"),y.addColorStop(1,"#d8ccb0"),_.fillStyle=y,_.fillRect(0,0,256,256);let A=new $r(g);A.colorSpace=di,n.background=A}n.add(new sa("#9dbdff","#aeb8d6",2.35));for(let[g,_,y,A]of[[7,9,8,1.15],[-8,9,-6,1.35],[8,8,-8,1.5],[-1,15,2,.7]]){let T=new to("#94b9fa",A);T.position.set(g,_,y),T.castShadow=!0,T.shadow.mapSize.set(1024,1024),Object.assign(T.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:1,far:34}),T.shadow.bias=-8e-4,T.shadow.normalBias=.05,T.shadow.radius=5,T.target.position.set(0,3.5,0),n.add(T,T.target)}let s=new to("#ffcf86",5);s.position.set(-9,12,8),s.castShadow=!0,s.shadow.mapSize.set(4096,4096),s.shadow.radius=1.2,Object.assign(s.shadow.camera,{left:-10,right:10,top:11,bottom:-10,near:1,far:44}),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,n.add(s);let r=g=>new Promise(_=>{let y=new Image;y.onload=()=>_(y),y.onerror=()=>_(null),y.src=g||""}),o=(g,_)=>{let y=g?new ai(g):new zs(new Uint8Array([200,200,200,255]),1,1);return y.colorSpace=di,y.wrapS=_||qi,y.generateMipmaps=!0,y.minFilter=rs,y.magFilter=oi,y.anisotropy=8,y.needsUpdate=!0,y},a=async g=>{window.progress&&progress(g),await new Promise(_=>setTimeout(_,40))},[l,c,h,f,u]=await Promise.all([r(window.PAINT&&PAINT.sheet),r(window.PAINT&&PAINT.plaster),r(window.GRASS),r(window.DAB),r(window.HERB)]),d=o(l,Gr),v=o(c),C=o(h,Wr);C.flipY=!1,C.anisotropy=8;let p=o(f);p.colorSpace=$i;let m=o(u);m.colorSpace=$i;let S=`varying vec3 vWp; uniform float uG; uniform vec2 uM;uniform vec3 uJ;uniform float uF;uniform float uB; uniform vec4 uE; uniform vec3 uEy;uniform sampler2D uGT;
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
float dab(vec2 p){vec2 i=floor(p);float b=.35;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(x,y);float r=h2(g);vec2 d=rot(p-g-vec2(h2(g+3.1),h2(g+7.7)),r*3.+.4)*vec2(1.,2.1);float m=smoothstep(.62,.50,length(d));b=mix(b,h2(g+1.7),m);}return b;}`,L=(g,{a:_=.22,b:y=.16,kind:A=0,mortar:T=0,age:B=0,rock:Y=0,leaf:H=0}={})=>(g.onBeforeCompile=U=>{U.uniforms.uG=M,U.uniforms.uM=O,U.uniforms.uJ=$,U.uniforms.uF=F,U.uniforms.uB=x,U.uniforms.uE=P,U.uniforms.uEy=j,U.uniforms.uGT=gt,A===1&&(U.uniforms.uLW={value:C}),U.vertexShader=`varying vec3 vWp;
`+(H?`varying vec3 vLf;
`:"")+(Y?`attribute vec3 aW; varying vec3 vW;
`:"")+(A>4?`varying vec3 vLo;
`:"")+U.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 wq=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   wq=instanceMatrix*wq;
  #endif
  vWp=(modelMatrix*wq).xyz;`+(A>4?`
 vLo=position;`:"")+(Y?`
 vW=aW;`:"")+(H?`
#ifdef USE_INSTANCING
 vLf=vec3(position.xy,fract(dot(instanceMatrix[3].xyz,vec3(7.3,3.1,5.7))));
#else
 vLf=vec3(0.);
#endif`:"")),g.userData.cell&&(U.vertexShader=`attribute vec4 aT; attribute float aK; varying float vK; varying vec2 vU;
`+U.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vK=aK; vU=aK>.5&&aK<2.5?uv.yx:uv; vMapUv=aT.xy+(aK>.5&&aK<2.5?uv.yx:uv)*aT.zw;`)),U.fragmentShader=S+(H?`
varying vec3 vLf;
`:"")+(A===1?`
uniform sampler2D uLW;
`:"")+(Y?`
varying vec3 vW;
`:"")+(A>4?`
varying vec3 vLo;
`:"")+(g.userData.cell?`
varying float vK; varying vec2 vU;`:"")+`
`+U.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
  ${Y?`{vec2 p=rot(q,.45);float br=bris(p),S=strk(p*vec2(5.5,2.6),br),e=dab(q*vec2(6.,4.)),k=(S-.5)*.34+(br-.5)*.55,aa=max(.02,fwidth(k)*.55);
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
  diffuseColor.rgb=c;}`)},g.customProgramCacheKey=()=>"p"+_+"_"+y+"_"+A+"_"+T+"_"+B+"_"+Y+"_"+H+(g.userData.tread?"t":"")+(g.userData.cell?1:0),g),M={value:3.2},O={value:new zt(0,4.4)},F={value:2.2},x={value:4.55},P={value:new Bn(0,0,0,0)},j={value:new X(2.2,.3,4.4)},q={value:1},Q=128,it=new Uint8Array(Q*Q*4),gt={value:(()=>{let g=new zs(it,Q,Q);return g.magFilter=g.minFilter=oi,g})()},$={value:new X(.482,.494,.48)},dt={stone:g=>{let _=g%8;return[_%4*.25,1-(Math.floor(_/4)+1)*.125,.25,.125]},slate:g=>[g%8*.125,1-.375,.125,.125],wood:g=>[0,1-(.375+.0625*(g%4+1)),1,.0625]},vt="stone",ft=0,Ft=(g,_,y=0)=>{let A=vt,T=ft;vt=g,ft=y,_(),vt=A,ft=T},pt=g=>{let _=ue;g(),ue=_},It=(()=>{let g=document.createElement("canvas");g.width=1024,g.height=512;let _=g.getContext("2d"),y=_.createLinearGradient(0,0,0,512);for(let[H,U]of[[0,"#fff6dc"],[.24,"#d8caa4"],[.4,"#8f8062"],[.45,"#2c2318"],[.58,"#17130e"],[.64,"#4a3b22"],[.8,"#74603a"],[1,"#2e2415"]])y.addColorStop(H,U);_.fillStyle=y,_.fillRect(0,0,1024,512);let A=(H,U,W,I,N,z)=>{_.save(),_.translate(H*1024,U*512),_.scale(W,I);let D=_.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,N),D.addColorStop(.55,N),D.addColorStop(1,"rgba(255,240,200,0)"),_.globalAlpha=z,_.fillStyle=D,_.fillRect(-1,-1,2,2),_.restore()};for(let H of[-1,0,1]){A(.36+H,.3,70,130,"#ffffff",1),A(.36+H,.52,34,120,"#fff1c8",.9),A(.8+H,.34,90,60,"#cfe3ee",.9),A(.1+H,.36,30,110,"#fff3d4",.7);for(let U=0;U<9;U++)A(U/9+.03+H,.47,30+U%3*14,18+U%4*9,"#1d1810",.7)}let T=new $r(g);T.mapping=oo,T.colorSpace=di;let B=new co(i),Y=B.fromEquirectangular(T).texture;return T.dispose(),Y})(),Se=new Vn({color:"#cdbca4",roughness:.92}),Be=new Vn({color:"#b9a68c",roughness:.95}),Et=new Vn({color:"#2f5d57",roughness:.9}),he=(g,_)=>{let y=new li(g,_);return y.castShadow=y.receiveShadow=!0,n.add(y),y},Ae=new ea({color:"#7aa2e0",opacity:.4});Ae.onBeforeCompile=g=>{g.uniforms.uFK=q,g.vertexShader=`varying vec2 vFl;
`+g.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vFl=(modelMatrix*vec4(position,1.)).xz;`),g.fragmentShader=`varying vec2 vFl; uniform float uFK;
`+g.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","max(opacity*(1.-getShadow(directionalShadowMap[4],directionalLightShadows[4].shadowMapSize,directionalLightShadows[4].shadowIntensity,directionalLightShadows[4].shadowBias,directionalLightShadows[4].shadowRadius,vDirectionalShadowCoord[4])),.34*pow(1.-smoothstep(4.2,6.6,length(vFl)*uFK),1.8))")};let Ue=he(new Vo(60,48),Ae);Ue.rotation.x=-Math.PI/2,Ue.position.y=-.55,Ue.castShadow=!1;let le=he(new ds(1,1,.55,96),Be);le.position.y=-.275;let Ee=(g,_)=>L(new Vn({color:g,roughness:.92,flatShading:!1}),_),In=Ee("#c9b08c",{mortar:2}),We=Ee("#b7b58f",{mortar:2}),Qe=Ee("#a9b6ae",{mortar:1}),ln=Ee("#ecdfc2"),Lt=Ee("#231f28"),$t=Ee("#6b4630",{a:.34}),ie=L(new Vn({map:v,roughness:.92}),{a:.06,age:1}),be=Ee("#ecdfc2",{age:2}),Qt=Ee("#6f4430",{a:.36,kind:3}),en=L(new Vn({vertexColors:!0,roughness:.92}),{a:.2,kind:3}),Fe=Ee("#3f7f78"),pn=L(new Vn({color:"#b9975a",roughness:.23,metalness:1,envMap:It,envMapIntensity:1.15}),{a:.3,b:.55}),un=Ee("#9aab5c",{kind:1}),Mn=L(new Vn({color:"#8f876a",roughness:.95,flatShading:!0}),{a:.3}),et=[1,2,3,4].map(()=>{let g=new fi;return n.add(g),g}),Gn=4,at=Math.PI/180,Bt=(g,_)=>[g*Math.sin(_*at),g*Math.cos(_*at)],Mt=g=>g<=Ie.hw?Ie.r0+(Ie.rw-Ie.r0)*g/Ie.hw:Ie.rw+(Ie.rt-Ie.rw)*(g-Ie.hw)/Math.max(.1,Ie.h-Ie.hw),Ht=(g,_,y,A)=>{if(At)return;let T=new li(_,y);return T.castShadow=T.receiveShadow=!0,A&&A(T),(g.isObject3D?g:et[g-1]).add(T),T},k=(g,_)=>{let y=new lr(g.map(A=>new zt(...A)),_);return ji(y,.75)},b=(g,_=48)=>ji(new lr(g.map(y=>new zt(...y)),_),.35),lt=(g,_,y)=>new ks(g,_,y),Zt={r:[[.62,.045],[.34,.045]],p:.13,h:.8},re=(g,_,y)=>{g=g.toNonIndexed();let A=g.attributes.uv,T=new Float32Array(A.count*3);for(let B=0;B<A.count;B+=3){let Y=(A.getX(B)+A.getX(B+1)+A.getX(B+2))/3,H=Math.min(_-1,Math.floor(Y*_)),U=_s("fence",...y(H));for(let W=0;W<3;W++){let I=A.getX(B+W)*_-H,N=.8+.24*Math.pow(Math.sin(Math.PI*Math.max(0,Math.min(1,I))),.6);T.set([U.r*N,U.g*N*(.97+.03*N),U.b*N],(B+W)*3)}}return g.setAttribute("color",new Jn(T,3)),g},Rt=(g,_,y,A,T,B)=>pt(()=>Ft("wood",()=>bi("fence",()=>{let Y=J(_,y,A)-.5;w(g,[0,-.02,0],[Y*.03,B.h-.02+Y*.06,0],B.p*1.14,B.p*1.1,ce([_,y,A],[0,T*at+Y*.2]))}))),Jt=new fi;for(let[g,_]of[[new ko(.42,.95,6,20),.9],[new Qo(.5,24,16),2.17]]){let y=he(g,Et);y.position.y=_,Jt.add(y)}n.add(Jt),Jt.visible=!1;let K=0,At=!1,St=[],te=L(new Vn({color:"#efe7d2",roughness:.94}),{a:.16,b:.1,kind:4}),De=new Map,rn=new Vn({map:d,roughness:.88,flatShading:!0});rn.color.setRGB(1.62,1.6,1.55),rn.userData.cell=1,L(rn,{a:.05,b:.14});let kt,ue=7,ye=!0,E=(g=0,_=1)=>{ue=ue+1831565813|0;let y=Math.imul(ue^ue>>>15,1|ue);return y=y+Math.imul(y^y>>>7,61|y)^y,g+(_-g)*(((y^y>>>14)>>>0)/4294967296)},Oe=g=>g[Math.floor(E(0,g.length))],ki=(g,_)=>Math.max(_,Math.round(g/_)*_),ya=new Oi,uo=new Kn,fo=["#b4b7a8","#cdc09c","#a9b08c","#a5aaa0","#dacfac"],Ma=["#a8553c","#b8694c","#93493a"],ls=["#1d6a63","#28857a","#36a088","#4bb39a","#256f78","#6cc4ae"],po=["#6b4027","#7a4a2c","#8a5633"],Vi=(g=.17)=>E()<g*.62?Oe(Ma):Oe(fo),_r=[.44,.6,.78],xr={low:["#6f452a","#744a2d","#6b4028","#784d30"],lowbeam:["#75482b","#6e4228","#7b4d2f"],lowbrace:["#83522f","#7a4b2c","#8a5934"],sunpost:["#a3743a","#96683a","#ac7d40","#9c6f34"],sunbeam:["#ab7a3c","#9b6c36","#b58645","#a27238"],post:["#6e4a38","#83583a","#8d5f3c","#74503f"],beam:["#9a5731","#87482d","#a86b38","#8e5834"],brace:["#a9713a","#94602f","#b5813f","#8a5a38"],honey:["#b98842","#a4713a","#c4964e","#96683c"],fence:["#9a7850","#84664a","#a98a5c","#7a5a40","#8f6a44","#94805f"],board:["#a87242","#7a4e36","#bd8c54","#93603f","#a07a55"],bench:["#b98a4e","#a06a3c","#c49a62","#ab7c4a"],leg:["#75492f","#825638"],frame:["#7d3f2a","#8c4a2e","#74402f"],lat:["#b98d55","#a67844"]},Is=null,bi=(g,_)=>{let y=Is;Is=g,_(),Is=y},_s=(g,_,y,A)=>{let T=xr[g];return new xe(T[Math.floor(J(_*11.3+1,y*7.7+2,A*9.1+3)*T.length)%T.length]).offsetHSL((J(A*5+1,_*9,y*3)-.5)*.016,(J(y*9,A*4+2,_*7)-.5)*.08,(J(_*3+5,A*8,y*6)-.5)*.05)},vr={"#a9793f":"honey","#8a5633":"board","#8a5a30":"sunbeam","#7a5030":"lowbrace","#7a4a2c":"board","#9a6a40":"lat","#8f5f3a":"bench","#a06d44":"bench","#7a4e2e":"leg"},mo={},Sa=g=>mo[g]||(mo[g]=(()=>{let _=new Vn({map:d,roughness:.88,flatShading:!0});return _.color.set(g),_.color.r*=1.62,_.color.g*=1.6,_.color.b*=1.55,_.userData.cell=1,L(_,{a:.05,b:.14})})()),Ei=g=>((g+180)%360+360)%360-180,w=(g,_,y,A,T,B,Y)=>{let H=new X(..._),U=new X(...y),W=U.clone().sub(H),I=W.length(),N=H.clone().add(U).multiplyScalar(.5),z=new Ne().compose(N,new Kn().setFromUnitVectors(new X(0,1,0),W.normalize()),new X(1,1,1));B&&z.premultiply(B);let D=Y||Oe(po),G=Math.abs(W.y);bi(Is||(Y?vr[Y]:Math.max(A,T)<.13||G>.25&&G<.93?"brace":G>.8?"post":"beam"),()=>Si(g,A,I,T,[0,0,0],[0,0,0],D,z))},J=(g,_,y)=>{let A=Math.sin(g*127.1+_*311.7+y*74.7)*43758.5453;return A-Math.floor(A)},xt=g=>g*g*(3-2*g),nt=(g,_,y)=>{let A=Math.floor(g),T=Math.floor(_),B=Math.floor(y),Y=xt(g-A),H=xt(_-T),U=xt(y-B),W=(N,z,D)=>N+(z-N)*D,I=(N,z,D)=>J(A+N,T+z,B+D);return W(W(W(I(0,0,0),I(1,0,0),Y),W(I(0,1,0),I(1,1,0),Y),H),W(W(I(0,0,1),I(1,0,1),Y),W(I(0,1,1),I(1,1,1),Y),H),U)*2-1},Wt=()=>-9,me=()=>0,ee=(g,_,y)=>{g*=1.18,_*=1.18*1.25,y*=1.18,g+=.35*nt(g*1.3,_*1.3,y*1.3+2),_+=.3*nt(g*1.2+7,_*1.4,y*1.2);let T=Math.floor(g),B=Math.floor(_),Y=Math.floor(y),H=9,U=9,W=0,I=0;for(let N=-1;N<2;N++)for(let z=-1;z<2;z++)for(let D=-1;D<2;D++){let G=T+N,R=B+z,V=Y+D,Z=G+J(G,R,V)-g,tt=R+J(R+3,V,G)-_,st=V+J(V,G+5,R)-y,rt=Math.hypot(Z,tt,st);rt<H?(U=H,H=rt,W=J(G+2,R+8,V+4),I=-tt):rt<U&&(U=rt)}return[H,U-H,W,I]},oe=(g,_,y)=>{let A=Math.max(0,Math.min(1,(y-g)/(_-g)));return A*A*(3-2*A)},Re=[[14,-1],[24,-.5],[33,.45],[45,1.25],[57,1.65],[70,1.5],[81,1.05],[92,1.35],[104,2.1],[117,3.3],[130,3.9],[143,3.2],[155,2],[168,1.45],[180,1.9],[192,3.1],[206,4.1],[219,3.9],[231,2.9],[243,2.7],[254,3.4],[268,3.6],[279,2.4],[290,1.5],[300,-1]],we=new Vn({map:d,vertexColors:!0,roughness:.88,flatShading:!0});we.color.setRGB(1.62,1.6,1.55),we.userData.cell=1,we.userData.tread=1,L(we,{a:.05,b:.14});let an={},Sn=[],Le=L(new Vn({vertexColors:!0,roughness:.9,flatShading:!0,side:pi}),{a:.26,b:.22}),yn=(g,_,y,A=6)=>new ds(_,g,y,A).translate(0,y/2,0),zn={leaf:mi(.36,.16,.018,.07),blade:mi(.44,.12,.018,.05),petal:mi(.108,.112,.016,.012,5,1.5),cup:mi(.25,.2,.03,-.1,5,.85),bead:new fs(1,1),stem:yn(.016,.013,1,5)},cs,ce=(g,_,y=1)=>new Ne().compose(new X(...g),new Kn().setFromEuler(new Oi(_[0],_[1],_[2]||0,"YXZ")),Array.isArray(y)?new X(...y):new X(y,y,y)),xs={leaf:1,blade:1,ivy:1,weed:1,grass:1},gn=!1,$n=!1,je=(g,_,y,A)=>{if(gn||g===1&&(_==="grass"||_==="weed"||_==="blade"&&$n)){E();return}let T=g+"|"+_;cs.has(T)||cs.set(T,{l:g,k:_,m:[],c:[]});let B=cs.get(T);B.m.push(y);let Y=new xe(A).offsetHSL(0,0,E(-.02,.02));if(xs[_]){let H=y.elements,U=nt(H[12]*1.4+3,H[13]*1.4,H[14]*1.4+9)*.9+(J(H[12]*9,H[13]*7,H[14]*8)-.5)*1.1;Y.offsetHSL(Math.max(-.045,Math.min(.105,U*(U>0?.1:.05))),U>0?.02:.04,U>0?-.012:.018)}B.c.push(Y)},Fn=["#6f8a35","#87a043","#5d7a35"],Tn=(g,_,y)=>{for(let A=0;A<g;A++)y(360*A/g+_,A)},si=(g,_,y,A,T,B,Y=0,H)=>Tn(A,Y,U=>je(g,y,_.clone().multiply(ce([0,0,0],[0,U*at])).multiply(ce([0,0,.05*T],[-B*at,0],T)),H||Fn[A%3])),Sr=(g,_,y,A)=>{Tn(5,0,T=>je(g,"petal",_.clone().multiply(ce([0,0,0],[0,T*at])).multiply(ce([0,0,.018],[-.1,0])),y)),je(g,"bead",_.clone().multiply(ce([0,.016,0],[0,0],[.036,.022,.036])),A)},Ic=(g,_,y)=>{let A=_.clone().multiply(ce([0,0,0],[0,0],y));je(g,"stem",A.clone().multiply(ce([0,0,0],[0,0],[1,.78,1])),"#6f8a35");for(let T=0;T<8;T++){let B=.082*(1-T/9.5),Y=.041*(1-T/14),H=.27+T*.066;Tn(T<6?7:5,T*26,U=>{let[W,I]=Bt(B,U);je(g,"bead",A.clone().multiply(ce([W,H,I],[0,U*at],[Y,Y*.95,Y*1.12])),T<2?"#8e79bd":T<6?"#9f8ccb":"#b7a8d8")})}je(g,"bead",A.clone().multiply(ce([0,.8,0],[0,0],[.022,.034,.022])),"#c2b6de")},mu=(g,_,y,A)=>{let T=_.clone().multiply(ce([0,0,0],[0,0],y));je(g,"stem",T.clone().multiply(ce([0,0,0],[0,0],[1.2,A,1.2])),"#6f8a35");for(let[B,Y]of[[0,0],[60,.012]])Tn(3,B,H=>je(g,"cup",T.clone().multiply(ce([0,A-.01,0],[0,H*at])).multiply(ce([0,0,.03+Y],[-84*at,0])),Y?"#c23f31":"#a9322b"));je(g,"bead",T.clone().multiply(ce([0,A+.03,0],[0,0],[.05,.06,.05])),"#8b2a26")},Jf=Ee("#c06a42",{kind:5}),ba=Ee("#4f3a2a"),Lc=Ee("#2f6f69",{kind:6}),Kf=[[0,0],[.195,0],[.21,.015],[.275,.315],[.31,.315],[.325,.33],[.325,.415],[.31,.43],[.275,.43],[.265,.37],[0,.37]],$f=(g,_,y,A,T,B,Y)=>pt(()=>{ue=Math.floor(J(_*3,A*5,y)*9e6);let H=E(0,360);for(let U=0;U<9;U++){let W=(U<6?H+E(-48,48):E(0,360))*at,I=1+E(.06,.62)*(U<6?1:.7),N=Math.sin(W)*T*I,z=Math.cos(W)*B*I,D=Math.cos(Y*at),G=Math.sin(Y*at),R=E(.012,.03);je(g,"crumb",new Ne().compose(new X(_+N*D+z*G,y+(g>1?.004:.012),A-N*G+z*D),new Kn().setFromAxisAngle(new X(0,1,0),E(0,6)),new X(R*1.25,R*.62,R)),Oe(["#4a3424","#5c422d","#3d2b1e"]))}}),jf={beech:["#3f5520","#758c33","#b3bd52"],cedar:["#29452f","#4c6e3e","#869b50"],willow:["#4a611f","#82962f","#bcc757"]},Nc={},_u=g=>Uint8Array.from(atob(g),_=>_.charCodeAt(0)).buffer,Qf={beech:.24,cedar:.05,willow:.1},Ea=(g,_)=>{let y=[],A=[],T=(H,...U)=>{for(let W of U)y.push(W.x,W.y,W.z),A.push(...H)},B=(H,U,W)=>new X(H,U,W);for(let[H,U,W,I,N,z,D,G,R,V]of g){let Z=new Ne().makeTranslation(H,U,W).multiply(new Ne().makeRotationZ(-I*at)).multiply(new Ne().makeRotationX(N*at)).multiply(new Ne().makeRotationY((V||0)*at)),tt=4,st=bt=>Math.sin(Math.PI*Math.pow(bt,R))*D/2,rt=(bt,yt)=>B(yt*st(bt),bt*z,-z*.22*bt*bt-(yt?0:D*.16)*Math.sin(Math.PI*bt)).applyMatrix4(Z);for(let bt=0;bt<tt;bt++){let yt=bt/tt,Ot=(bt+1)/tt;for(let Nt of[-1,1]){let ne=[.94,.97,1].map(ke=>ke*G*(Nt>0?1.07:.93)*(.86+.18*(yt+Ot)/2));bt<tt-1&&T(ne,rt(yt,0),rt(Ot,0),rt(Ot,Nt)),bt>0&&bt<tt&&T(ne,rt(yt,0),rt(Ot,Nt),rt(yt,Nt)),tt-1}}}if(_){let[H,U]=_;for(let W of[0,120,240]){let I=N=>B(Math.sin(N*at)*H,0,Math.cos(N*at)*H-.01);T([.62,.5,.4],I(W),I(W+120),B(0,U,-.02))}}let Y=new mn;return Y.setAttribute("position",new Ce(y,3)),Y.setAttribute("color",new Ce(A,3)),Y.computeVertexNormals(),Y},vu={beech:[Ea([[0,.02,-.02,-78,8,.27,.17,.8,.72],[0,.02,-.02,74,6,.26,.165,.86,.72],[0,.07,0,-34,-4,.3,.185,.96,.72],[0,.08,.01,30,-8,.29,.18,1.04,.72],[0,.05,.035,-2,14,.25,.165,1.14,.72]]),Ea([[0,.02,-.02,-62,4,.28,.175,.84,.72],[0,.02,-.02,86,10,.25,.16,.78,.72],[0,.07,0,-12,-6,.31,.19,1,.72],[0,.06,.03,46,12,.27,.175,1.12,.72]])],cedar:[Ea([[0,.02,0,-64,2,.21,.085,.8,.8],[0,.03,0,62,2,.21,.085,.86,.8],[0,.12,0,-48,0,.2,.082,.94,.8],[0,.13,0,46,0,.2,.082,1,.8],[0,.22,0,-32,0,.18,.078,1.04,.8],[0,.23,0,30,0,.18,.078,1.1,.8],[0,.28,.005,0,0,.18,.08,1.16,.8]],[.016,.34])],willow:[Ea([[0,.04,0,-46,8,.23,.075,.82,.8],[0,.1,0,42,4,.24,.078,.9,.8],[0,.2,0,-38,6,.24,.076,.98,.8],[0,.28,0,36,2,.23,.074,1.04,.8],[0,.38,0,-32,4,.22,.072,1.08,.8],[0,.45,0,26,2,.2,.068,1.12,.8],[0,.5,0,-4,0,.19,.066,1.14,.8]],[.013,.56])]},wa=L(new Vn({vertexColors:!0,roughness:.85,side:pi}),{a:.1,b:.1,leaf:1});{let g=wa.onBeforeCompile,_=wa.customProgramCacheKey;wa.customProgramCacheKey=()=>_()+"leaf",wa.onBeforeCompile=y=>{g(y),y.vertexShader=`attribute vec3 aN;
`+y.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 {vec3 fn=normalize(mat3(instanceMatrix)*normal); fn*=dot(fn,aN)<0.?-1.:1.; transformedNormal=normalMatrix*normalize(fn*.62+aN*.55);}`),y.fragmentShader=y.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}let tp={beech:{n:330,h:.36,gap:.105,s:[.86,1.18],pal:["#446b3b","#698a42","#8ea34c"],warm:"#97a246",cool:"#3f8466",odd:["#c4b04a"]},cedar:{n:440,h:.44,gap:.09,s:[.8,1.15],pal:["#33684f","#58885a","#8aa65a"],warm:"#8fa244",cool:"#2f7a80",odd:["#a3a650"]},willow:{n:500,h:.66,gap:.066,s:[.78,1.12],pal:["#5c7d40","#889b49","#adb75c"],warm:"#b9b554",cool:"#5a9c6e",odd:["#d8cc70"]}},Uc={},br=L(new Vn({roughness:.95,alphaMap:p,alphaTest:.5}),{a:0,b:.05}),Fc=new Ws({depthPacking:Mc,alphaMap:p,alphaTest:.5});br.shadowSide=pi;{let g=`attribute vec3 aN; attribute vec3 aD; attribute vec4 aS; varying vec3 vBn;
`,_=`#include <begin_vertex>
  {vec3 cr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 g=vec2(dot(aD,cr),dot(aD,cu));float gl=length(g);g=gl>.04?g/gl:vec2(0.,1.);
   vec2 o=vec2(position.x*aS.x,(position.y+aS.z)*aS.y*mix(.62,1.,gl)),k=vec2(g.y*o.x+g.x*o.y,g.y*o.y-g.x*o.x);transformed=cr*k.x+cu*k.y;}`,y=`
 vAlphaMapUv=vec2((uv.x+mod(aS.w,4.))*.25,1.-(floor(aS.w/4.)+1.-uv.y)*.5);`,A=br.onBeforeCompile,T=br.customProgramCacheKey;br.customProgramCacheKey=()=>T()+"bunch",br.onBeforeCompile=B=>{A(B),B.vertexShader=g+B.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN; vBn=aN;`).replace("#include <begin_vertex>",_).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+aN*.30+vec3(-.12,.16,.10),1.);
#endif`),B.fragmentShader=`varying vec3 vBn;
`+B.fragmentShader.replace("#include <alphamap_fragment>","vec3 dabT=texture2D(alphaMap,vAlphaMapUv).rgb; diffuseColor.a*=dabT.g;").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  {vec3 c=diffuseColor.rgb;float t=(dabT.r-.5)*2.,far=smoothstep(.030,.075,fwidth(vWp.x)+fwidth(vWp.y));t*=mix(1.,.7,far);c*=t<0.?mix(vec3(1.),vec3(.34,.50,.60),-t*1.15):mix(vec3(1.),vec3(1.62,1.50,1.02),t*1.10);
   c=mix(c,vec3(.62,.36,.16)*(.7+.6*dabT.r),dabT.b*step(.5,dabT.b)*step(.80,fract(vWp.x*1.7+vWp.y*2.3+vWp.z*1.1))*.55);diffuseColor.rgb=c;}`)},Fc.onBeforeCompile=B=>{B.vertexShader=g+B.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <begin_vertex>",_)},Fc.customProgramCacheKey=()=>"bunchdepth"}let Mu=new Gs(1,1),ep={beech:{sh:"#234f4b",lo:"#3c6a48",mi:"#6f9047",hi:"#a6b355"},cedar:{sh:"#1d474a",lo:"#2c5a4b",mi:"#487247",hi:"#738f4f"},willow:{sh:"#33594a",lo:"#557a48",mi:"#86994c",hi:"#b9bb60"}},Oc={},ip=(g,_,y)=>pt(()=>{let A=np(_),T=A.p.length/3,B=Mu.clone(),Y=new Cs(B,br,T),H=new Float32Array(T*3),U=new Float32Array(T*3),W=new Float32Array(A.s),I=new X,N=new Ne,z=new xe,D=y.scale.x;y.updateMatrix();for(let G=0;G<T;G++)I.fromArray(A.p,G*3).applyMatrix4(y.matrix),Y.setMatrixAt(G,N.makeTranslation(I.x,I.y,I.z)),I.fromArray(A.n,G*3).applyQuaternion(y.quaternion).toArray(H,G*3),I.fromArray(A.d,G*3).applyQuaternion(y.quaternion).toArray(U,G*3),W[G*4]*=D,W[G*4+1]*=D,Y.setColorAt(G,z.fromArray(A.c,G*3));return B.setAttribute("aN",new Ai(H,3)),B.setAttribute("aD",new Ai(U,3)),B.setAttribute("aS",new Ai(W,4)),Y.customDepthMaterial=Fc,Y.castShadow=Y.receiveShadow=!0,Y.frustumCulled=!1,Y.name=_,et[g-1].add(Y),y}),Su=L(new Vn({vertexColors:!0,roughness:.92}),{kind:2}),Bc=(g,_,y,A,T,B,Y)=>{let H;return Ht(g,xu(_),Su,U=>{U.position.set(y,A,T),U.scale.setScalar(B),U.rotation.y=Y*at,U.name=_,H=U,U.geometry.setDrawRange(window.TREES[_].leaf*3,1/0)}),ip(g,_,H),H},Er=L(new Vn({roughness:.95,alphaMap:m,alphaTest:.5}),{a:0,b:.05}),Hc=new Ws({depthPacking:Mc,alphaMap:m,alphaTest:.5});Er.shadowSide=pi;{let g=`attribute vec3 aN; attribute vec4 aS; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`,_=`#include <begin_vertex>
  {vec3 cr=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])),cu=normalize(mix(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),vec3(0.,1.,0.),.62));
   transformed=cr*(position.x*aS.x+aS.z*(position.y+.5)*aS.y)+cu*(position.y+.5)*aS.y;}`,y=`
 vCe=uv; {float fl=aS.w<0.?1.:0.,ce=abs(aS.w)-1.;vAlphaMapUv=vec2((mix(uv.x,1.-uv.x,fl)*.985+.0075+mod(ce,4.))*.25,.5-(floor(ce/4.)+1.-uv.y*.99-.005)/6.);}`,A=Er.onBeforeCompile,T=Er.customProgramCacheKey;Er.customProgramCacheKey=()=>T()+"herb",Er.onBeforeCompile=B=>{A(B),B.uniforms.uLw2={value:C},B.vertexShader=g+B.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN;`).replace("#include <begin_vertex>",_+`
 vHy=(position.y+.5)*aS.y; vHb=instanceMatrix[3].xz+transformed.xz*.8;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+vec3(0.,aS.y*mix(.45,.85,position.y+.5),0.)+aN*.10,1.);
#endif`),B.fragmentShader=`uniform sampler2D uLw2; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`+B.fragmentShader.replace("#include <alphamap_fragment>",`vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x); float hbA=ce_k*texture2D(alphaMap,vAlphaMapUv).g,far=smoothstep(.006,.022,fwidth(vHb.x)+fwidth(vHb.y)+fwidth(vHy)); diffuseColor.a*=hbA*mix(1.,1.35,far);
   {vec3 k=pow(texture2D(alphaMap,vAlphaMapUv+vec2(0.,.5)).rgb,vec3(2.2)); k*=diffuseColor.rgb; vec3 g=textureLod(uLw2,vHb/9.4+.5,3.).rgb; g=mix(g,vec3(g.g*.80,g.g,g.g*.42),.85*smoothstep(.92,1.04,g.r/max(g.g,.001))); float nb=n2(vec2((vHb.x+vHb.y)*38.,(vHb.x-vHb.y)*9.)),up_=smoothstep(.0,.105,vHy-.055*nb); diffuseColor.a*=step(.030*nb,vHy); diffuseColor.rgb=mix(g*1.02,k*mix(vec3(.70,.80,.80),vec3(1.),smoothstep(.04,.20,vHy)),up_);}`)},Hc.onBeforeCompile=B=>{B.fragmentShader=`varying vec2 vCe;
`+B.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
 {vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x);diffuseColor.a*=ce_k;}`),B.vertexShader=g+B.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <begin_vertex>",_+`
 {float ce_=abs(aS.w)-1.;if(ce_<1.5||abs(ce_-3.)<.5)transformed*=0.;}`)},Hc.customProgramCacheKey=()=>"herbdepth"}let sp=Ee("#7a5a3c",{kind:7}),rp=L(new Vn({color:"#4b2b22",roughness:.55}),{kind:8}),go=.78,_o=.72,Qs=g=>{let _=g*at;return-.15+.05*Math.sin(3*_+1)+.04*Math.sin(5*_+2.2)+.028*Math.sin(11*_+.5)+.016*Math.sin(23*_)},hp=[[-.8,.22,4,.46],[-.5,.22,5,.56],[-.18,.3,4,.6],[.08,.42,5,.56],[.3,.34,4,.5],[.2,.6,10,.32],[.26,.6,6,.34],[.44,.15,8,.68],[.64,.17,8,.62],[.6,.42,6,.38],[.88,.2,4,.66],[1.18,.26,4,.56],[1,.5,11,.4],[1.42,.22,11,.54],[1.34,.48,10,.32],[1.62,.36,5,.56],[1.84,.34,4,.5],[1.7,.58,11,.36],[1.99,.24,5,.46],[2.2,.16,6,.36],[2.42,.14,10,.3],[-.44,.46,6,.32]],up=L(new Vn({color:"#fff",roughness:.85}),{a:.16,b:.12,leaf:2});for(let g=0;g<2;g++)zn["pad"+g]=(()=>{let _=new fs(1,1),y=_.attributes.position,A=[];for(let B=0;B<y.count;B+=3){let Y=[0,1,2].map(H=>[y.getX(B+H),y.getY(B+H),y.getZ(B+H)]);if(!(Y[0][1]+Y[1][1]+Y[2][1]<-.6))for(let[H,U,W]of Y){let I=1+.2*nt(H*1.6+g*7,U*1.6,W*1.6+3);A.push(H*I,U*I,W*I)}}let T=new mn;return T.setAttribute("position",new Ce(A,3)),T.computeVertexNormals(),T})();zn.rock=(()=>{let g=new fs(1,1),_=g.attributes.position;for(let y=0;y<_.count;y++){let A=[_.getX(y),_.getY(y),_.getZ(y)],T=1+.22*nt(A[0]*1.7+3,A[1]*1.7,A[2]*1.7+8);_.setXYZ(y,...A.map(B=>B*T))}return g.computeVertexNormals(),g})(),zn.lf=mi(.13,.075,.008,.015,2,1),zn.pet=mi(.122,.1,.014,.016,4,1.7),zn.vine=yn(.017,.014,1,4),zn.ivy=(()=>{let g=[[0,.012],[.075,.055],[.128,.03],[.098,-.04],[.172,-.095],[.08,-.14],[0,-.275]],_=[...g,...g.slice(1,-1).reverse().map(([H,U])=>[-H,U])],y=[],A=[0,-.085,.04],T=[0,-.085,-.014],B=_.length;for(let H=0;H<B;H++){let U=[..._[H],0],W=[..._[(H+1)%B],0];y.push(...A,...W,...U,...T,...U,...W)}let Y=new mn;return Y.setAttribute("position",new Ce(y,3)),Y.computeVertexNormals(),Y})();let fp=["#566f3a","#66803f","#758f4a","#4b6235"],pp=["#93a955","#a2b562"];Object.assign(zn,(()=>{let g={};for(let y=0;y<3;y++){let A=new fs(1,1),T=A.attributes.position;for(let B=0;B<T.count;B++){let Y=T.getX(B),H=T.getY(B),U=T.getZ(B),W=1+.26*nt(Y*1.9+y*9,H*1.9,U*1.9);T.setXYZ(B,Y*W,H*W,U*W)}A.computeVertexNormals(),g["moss"+y]=A}let _=new fs(1,0);return g.crumb=_,g})(),{grass:mi(.34,.042,.012,-.1,4,.6),weed:mi(.22,.085,.012,-.05,4,1.2)});let gp=["#77853f","#87934a","#697739","#8f9850"],Eu=["#7d9440","#91a64c","#6a8138"],xp=new xe("#a57f5a"),vp=Ee("#56643a",{a:.3,b:.55}),Ta=L(new Vn({vertexColors:!0,roughness:.95}),{a:.24,b:.1,rock:1}),iv=L(new Vn({vertexColors:!0,roughness:.95,flatShading:!0}),{a:.42,b:.3}),Ra=!0,wu=["#d98b3a","#6b3d22"],Tu=["#a08fcb","#e0b64a"],Au=["#efe8d6","#e0b64a"],kc=(g,_)=>Bt(_,g),gi=new wi(28,1,.8,160),hi=new Pc(gi,i.domElement);hi.enableDamping=!0,hi.enablePan=!1,hi.minDistance=8,hi.maxDistance=60,hi.maxPolarAngle=1.56;let vs=null,Cu=(g,_,y)=>new X(g,_,y),Sp={all:[-.22,.34,1],side:[0,.03,1],back:[.35,.5,-1],top:[0,1,.02]};hi.addEventListener("start",()=>{vs=null,document.body.classList.add("touched")}),hi.maxDistance=48,gr.addEventListener("keydown",g=>{let _={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[g.key];if(!_)return;g.preventDefault(),vs=null;let y=new Zs().setFromVector3(gi.position.clone().sub(hi.target));y.theta+=_[0],y.phi=Math.min(hi.maxPolarAngle,Math.max(.05,y.phi+_[1])),gi.position.setFromSpherical(y).add(hi.target),t=!0,document.body.classList.add("touched")});let _i={stale:!0,list:[],scene:new rr,calm:matchMedia("(prefers-reduced-motion:reduce)").matches};{let g=[[0,.05],[.08,.21,.19,.31,.265,.265],[.315,.225,.31,.11,.26,.035],[.19,-.015,.09,-.02,0,-.02]],_=[[0,.03],[.1,.04,.225,.045,.25,-.045],[.268,-.15,.2,-.222,.125,-.215],[.065,-.205,.02,-.14,0,-.05]],y=(Y,H)=>{let U=new Vs;U.moveTo(...Y[0]);for(let N of Y.slice(1))U.bezierCurveTo(...N);let W=new jo(U,7),I=W.attributes.position;for(let N=0;N<I.count;N++){let z=I.getX(N),D=I.getY(N);I.setXYZ(N,z,H+.1*z*z,D)}return W},A=y(g,.006),T=y(_,0),B=[["#93a7cf","#8296c1"],["#edca55","#dfb945"],["#efe8d2","#e2d9be"]];for(let[Y,H,U,W]of[[1,"f",3,.54],[0,"f",11,.45],[0,"f",23,.46],[2,"f",37,.52]]){let I=new fi,N=new fi,z=new fi,D=()=>B[Y].map(V=>{let Z=new Kr({color:V,side:pi});return Z.userData.c=Z.color.clone(),Z}),G=D(),R=D();[A,T].forEach((V,Z)=>{N.add(new li(V,G[Z])),z.add(new li(V,R[Z]))}),z.scale.x=-1,I.add(N,z),I.scale.setScalar(W),_i.scene.add(I),_i.list.push({g:I,R:N,L:z,m:G,lm:R,kind:H,sd:U})}}let Ca=(g,_,y)=>{let A=g.sd,T=Math.sin;if(g.kind==="o"){let Y=A===5?1:-1,H=(A===5?-40:150)*at+Y*(_*.125+.35*T(_*.19+A)),U=6.05+.38*T(_*.41+A)+.12*T(_*1.7+A);return y.set(U*Math.sin(H),Ie.f1+3.1+1.55*T(_*.23+A*2)+.42*T(_*.83+A)+.1*T(_*3.3+A),U*Math.cos(H))}if(g.kind==="h"){let Y=(70+13*T(_*.31+1)+5*T(_*.9))*at,H=Ie.rt+.95+.3*T(_*.47+2);return y.set(H*Math.sin(Y),Ie.f1+1.55+.95*T(_*.37)+.28*T(_*1.1+3)+.07*T(_*3.7),H*Math.cos(Y))}let B=g.amp;return y.set(g.home.x+B*(.55*T(_*.61+A)+.17*T(_*1.63+A*3)),g.home.y+B*(.3*T(_*.79+A*2)+.09*T(_*3.1+A)),g.home.z+B*(.55*Math.cos(_*.53+A*1.7)+.17*T(_*1.41+A)))},Vc=(g,_,y)=>(y=Math.max(0,Math.min(1,(y-g)/(_-g))),y*y*(3-2*y)),Pa=new X,Iu=new X,ys=new X,Un={ok:!1,q:null},Ep=new Ws({side:pi}),Du=()=>{i.autoClear=!1,i.render(_i.scene,gi),i.autoClear=!0},Nu=g=>{Lu(g),i.render(n,gi),Du(),Un.ok=!1},Uu=g=>{Lu(g),Un.ok||wp(),i.render(Un.s,Un.c),Du()};new ResizeObserver(Fu).observe(gr),await a(.84),Fu(),Ru(),Pu("all",!0),await a(.93),window.hold||await Promise.race([i.compileAsync(n,gi).catch(()=>{}),new Promise(g=>setTimeout(g,6e3))]),await a(.97),hi.update(),i.render(n,gi),t=!0,await a(1),Yf.textContent="",document.body.classList.add("ready"),window.ready=1,window.go=Pu,window.S=Ie,window.cam=gi,window.UJ=$,window.view=(g,_)=>{vs=null,gi.position.set(...g),hi.target.set(..._),hi.maxPolarAngle=3,hi.update()},window.stat=()=>{let g=0,_=0;return n.traverse(y=>{y.isInstancedMesh?(g+=y.count,_+=y.count*y.geometry.attributes.position.count/3):y.isMesh&&(_+=(y.geometry.index?y.geometry.index.count:y.geometry.attributes.position.count)/3)}),{copies:g,kinds:De.size,tris:Math.round(_),calls:i.info.render.calls}},window.build=Ru,window.all=()=>{let g=[];return n.traverse(_=>{_.isMesh&&_!==Ue&&!_.geometry.attributes.color&&g.push(_.geometry)}),g};let Ou=()=>(vs&&(hi.target.lerp(vs[0],.12),gi.position.lerp(vs[1],.12),gi.position.distanceTo(vs[1])<.02&&(vs=null),t=!0),hi.update());window.frame=(g=0,_)=>{Ou(),(_?Uu:Nu)(g),t=!1},window.FLY=_i,window.fhit=(g,_,y,A)=>{let T=_i.list[g],B=[],Y=new no,H=new X,U=new X;n.traverse(I=>{I.isMesh&&I.name!=="meadow"&&I.name!=="plants"&&!I.customDepthMaterial&&I.visible&&I!==Ue&&I!==le&&B.push(I)}),n.updateMatrixWorld(!0);let W=[];Ca(T,_,H);for(let I=_+A;I<y;I+=A){Ca(T,I,U);let N=U.clone().sub(H),z=N.length();Y.set(H,N.normalize()),Y.far=z,Y.intersectObjects(B,!1).length&&W.push([+I.toFixed(1),...U.toArray().map(D=>+D.toFixed(2))]),H.copy(U)}return W};let Ia=-99,Tp=performance.now();(function g(_=0){if(!window.hold){let y=Ou()||t,A=(performance.now()-Tp)/1e3;y?(Nu(_i.calm?0:A),t=!1,Ia=_):(!_i.calm&&_-Ia>30||!Un.ok&&_i.calm&&_-Ia>200)&&(Uu(_i.calm?0:A),Ia=_)}window.hold||requestAnimationFrame(g)})()}catch(i){Yf.textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u7ACB\u4F53\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",console.error(i)}
