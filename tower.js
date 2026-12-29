var Js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dd=0,bh=1,fd=2;var aa=1,pd=2,io=3,$s=0,Ai=1,pi=2,hr=0,so=1,Eh=2,wh=3,Th=4,md=5;var ur=100,gd=101,_d=102,xd=103,vd=104,yd=200,Md=201,Sd=202,bd=203,Ah=204,Rh=205,Ed=206,wd=207,Td=208,Ad=209,Rd=210,Cd=211,Pd=212,Id=213,Ld=214,sl=0,kr=1,rl=2,Gr=3,ol=4,al=5,ll=6,cl=7,Ch=0,Dd=1,Nd=2,ps=0,Ph=1,Ih=2,Lh=3,Dh=4,Nh=5,Uh=6,la=7;var Fh=300,dr=301,ro=302,oo=303,Fl=304,Vr=1e3,qi=1001,Wr=1002,Wn=1003,Ud=1004;var ca=1005;var oi=1006,Ol=1007;var ss=1008;var Ci=1009,Oh=1010,Bh=1011,ao=1012,Bl=1013,Hi=1014,Ji=1015,rs=1016,zl=1017,Hl=1018,fr=1020,zh=35902,Hh=35899,kh=1021,Gh=1022,os=1023,As=1026,Ps=1027,kl=1028,Gl=1029,js=1030,Vl=1031;var Wl=1033,ha=33776,ua=33777,da=33778,fa=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,Jl=36196,Kl=37492,$l=37496,jl=37488,Ql=37489,pa=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,_c=36495,xc=36283,vc=36284,ma=36285,yc=36286;var Po=2300,hl=2301,nl=2302,uh=2303,dh=2400,fh=2401,ph=2402;var Fd=3200,Mc=3201;var Sc=0,Od=1,Ki="",di="srgb",Io="srgb-linear",Lo="linear",Rn="srgb";var il=7680;var Bd=519,zd=512,Hd=513,kd=514,Vh=515,Gd=516,Vd=517,Wh=518,Xh=519,Wd=35044;var qh="300 es",Yi=2e3,Xr=2001;function Mp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=Do("canvas");return i.style.display="block",i}var Lu={},qr=null;function Yh(...i){let t="THREE."+i.shift();qr?qr("log",t,...i):console.log(t,...i)}function qd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=qd(i);let t="THREE."+i.shift();if(qr)qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ze(...i){i=qd(i);let t="THREE."+i.shift();if(qr)qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wo(...i){let t=i.join(" ");t in Lu||(Lu[t]=!0,Ye(...i))}function Yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zd={[sl]:sl,[rl]:ll,[ol]:ol,[Gr]:al,[kr]:kr,[ll]:rl,[cl]:cl,[al]:Gr},ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,To=Math.PI/180,Yr=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_i[i&255]+_i[i>>8&255]+_i[i>>16&255]+_i[i>>24&255]+"-"+_i[t&255]+_i[t>>8&255]+"-"+_i[t>>16&15|64]+_i[t>>24&255]+"-"+_i[e&63|128]+_i[e>>8&255]+"-"+_i[e>>16&255]+_i[e>>24&255]+_i[n&255]+_i[n>>8&255]+_i[n>>16&255]+_i[n>>24&255]).toLowerCase()}function cn(i,t,e){return Math.max(t,Math.min(e,i))}function Zh(i,t){return(i%t+t)%t}function bp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ep(i,t,e){return i!==t?(e-i)/(t-i):0}function Ao(i,t,e){return(1-e)*i+e*t}function wp(i,t,e,n){return Ao(i,t,1-Math.exp(-e*n))}function Tp(i,t=1){return t-Math.abs(Zh(i,t*2)-t)}function Ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Pp(i,t){return i+Math.random()*(t-i)}function Ip(i){return i*(.5-Math.random())}function Lp(i){i!==void 0&&(Du=i);let t=Du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dp(i){return i*To}function Np(i){return i*Yr}function Up(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Fp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Op(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*h,a*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jd(i,t){if(t.constructor===Float32Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kd(i,t){if(t.constructor===Float32Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bc={DEG2RAD:To,RAD2DEG:Yr,generateUUID:pr,clamp:cn,euclideanModulo:Zh,mapLinear:bp,inverseLerp:Ep,lerp:Ao,damp:wp,pingpong:Tp,smoothstep:Ap,smootherstep:Rp,randInt:Cp,randFloat:Pp,randFloatSpread:Ip,seededRandom:Lp,degToRad:Dp,radToDeg:Np,isPowerOfTwo:Up,ceilPowerOfTwo:Fp,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:Op,normalize:Kd,denormalize:Jd},Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=cn(this.x,t.x,e.x),this.y=cn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=cn(this.x,t,e),this.y=cn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],x=r[o+2],A=r[o+3];if(f!==A||l!==u||c!==d||h!==x){let p=l*u+c*d+h*x+f*A;p<0&&(u=-u,d=-d,x=-x,A=-A,p=-p);let m=1-a;if(p<.9995){let S=Math.acos(p),P=Math.sin(S);m=Math.sin(m*S)/P,a=Math.sin(a*S)/P,l=l*m+u*a,c=c*m+d*a,h=h*m+x*a,f=f*m+A*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+x*a,f=f*m+A*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*f+l*d-c*u,t[e+1]=l*x+h*u+c*f-a*d,t[e+2]=c*x+h*d+a*u-l*f,t[e+3]=h*x-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=cn(this.x,t.x,e.x),this.y=cn(this.y,t.y,e.y),this.z=cn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=cn(this.x,t,e),this.y=cn(this.y,t,e),this.z=cn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new W,Nu=new Kn,nn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],A=s[0],p=s[3],m=s[6],S=s[1],P=s[4],M=s[7],N=s[2],D=s[5],_=s[8];return r[0]=o*A+a*S+l*N,r[3]=o*p+a*P+l*D,r[6]=o*m+a*M+l*_,r[1]=c*A+h*S+f*N,r[4]=c*p+h*P+f*D,r[7]=c*m+h*M+f*_,r[2]=u*A+d*S+x*N,r[5]=u*p+d*P+x*D,r[8]=u*m+d*M+x*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,x=e*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/x;return t[0]=f*A,t[1]=(s*c-h*n)*A,t[2]=(a*n-s*o)*A,t[3]=u*A,t[4]=(h*e-s*l)*A,t[5]=(s*r-a*e)*A,t[6]=d*A,t[7]=(n*l-c*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new nn,Uu=new nn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new nn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let i={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rn&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rn&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Io]:{primaries:t,whitePoint:n,transfer:Lo,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:n,transfer:Rn,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),i}var xn=Bp();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tr===void 0&&(Tr=Do("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ts(e[n]/255)*255):e[n]=Ts(e[n]);return{data:e,width:t.width,height:t.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zp=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wc(s[o].image)):r.push(Wc(s[o]))}else r=Wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Hp=0,Xc=new W,ai=class i extends ns{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=oi,o=ss,a=os,l=Ci,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=pr(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Fh;ai.DEFAULT_ANISOTROPY=1;var Bn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],A=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-A)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+A)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,M=(d+1)/2,N=(m+1)/2,D=(h+u)/4,_=(f+A)/4,R=(x+p)/4;return P>M&&P>N?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=D/n,r=_/n):M>N?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=D/s,r=R/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=_/r,s=R/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-x)*(p-x)+(f-A)*(f-A)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(f-A)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=cn(this.x,t.x,e.x),this.y=cn(this.y,t.y,e.y),this.z=cn(this.z,t.z,e.z),this.w=cn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=cn(this.x,t,e),this.y=cn(this.y,t,e),this.z=cn(this.z,t,e),this.w=cn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Bn(0,0,t,e),this.scissorTest=!1,this.viewport=new Bn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,x,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,x,A,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,x,A,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=x,m[11]=A,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,x=a*h,A=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+x*c,e[5]=u-A*c,e[9]=-a*l,e[2]=A-u*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,x=c*h,A=c*f;e[0]=u+A*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=A+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,x=c*h,A=c*f;e[0]=u-A*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=A-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,x=a*h,A=a*f;e[0]=l*h,e[4]=x*c-d,e[8]=u*c+A,e[1]=l*f,e[5]=A*c+u,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,x=a*l,A=a*c;e[0]=l*h,e[4]=A-u*f,e[8]=x*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+x,e[10]=u-A*f}else if(t.order==="XZY"){let u=o*l,d=o*c,x=a*l,A=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+A,e[5]=o*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*h,e[10]=A*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,Gp)}lookAt(t,e,n){let s=this.elements;return Ni.subVectors(t,e),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Ls.crossVectors(n,Ni),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Ls.crossVectors(n,Ni)),Ls.normalize(),Da.crossVectors(Ni,Ls),s[0]=Ls.x,s[4]=Da.x,s[8]=Ni.x,s[1]=Ls.y,s[5]=Da.y,s[9]=Ni.y,s[2]=Ls.z,s[6]=Da.z,s[10]=Ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],A=n[6],p=n[10],m=n[14],S=n[3],P=n[7],M=n[11],N=n[15],D=s[0],_=s[4],R=s[8],j=s[12],k=s[1],Q=s[5],it=s[9],gt=s[13],$=s[2],ut=s[6],vt=s[10],dt=s[14],Dt=s[3],ft=s[7],At=s[11],Ct=s[15];return r[0]=o*D+a*k+l*$+c*Dt,r[4]=o*_+a*Q+l*ut+c*ft,r[8]=o*R+a*it+l*vt+c*At,r[12]=o*j+a*gt+l*dt+c*Ct,r[1]=h*D+f*k+u*$+d*Dt,r[5]=h*_+f*Q+u*ut+d*ft,r[9]=h*R+f*it+u*vt+d*At,r[13]=h*j+f*gt+u*dt+d*Ct,r[2]=x*D+A*k+p*$+m*Dt,r[6]=x*_+A*Q+p*ut+m*ft,r[10]=x*R+A*it+p*vt+m*At,r[14]=x*j+A*gt+p*dt+m*Ct,r[3]=S*D+P*k+M*$+N*Dt,r[7]=S*_+P*Q+M*ut+N*ft,r[11]=S*R+P*it+M*vt+N*At,r[15]=S*j+P*gt+M*dt+N*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],A=t[7],p=t[11],m=t[15],S=l*d-c*u,P=a*d-c*f,M=a*u-l*f,N=o*d-c*h,D=o*u-l*h,_=o*f-a*h;return e*(A*S-p*P+m*M)-n*(x*S-p*N+m*D)+s*(x*P-A*N+m*_)-r*(x*M-A*D+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],A=t[13],p=t[14],m=t[15],S=e*a-n*o,P=e*l-s*o,M=e*c-r*o,N=n*l-s*a,D=n*c-r*a,_=s*c-r*l,R=h*A-f*x,j=h*p-u*x,k=h*m-d*x,Q=f*p-u*A,it=f*m-d*A,gt=u*m-d*p,$=S*gt-P*it+M*Q+N*k-D*j+_*R;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ut=1/$;return t[0]=(a*gt-l*it+c*Q)*ut,t[1]=(s*it-n*gt-r*Q)*ut,t[2]=(A*_-p*D+m*N)*ut,t[3]=(u*D-f*_-d*N)*ut,t[4]=(l*k-o*gt-c*j)*ut,t[5]=(e*gt-s*k+r*j)*ut,t[6]=(p*M-x*_-m*P)*ut,t[7]=(h*_-u*M+d*P)*ut,t[8]=(o*it-a*k+c*R)*ut,t[9]=(n*k-e*it-r*R)*ut,t[10]=(x*D-A*M+m*S)*ut,t[11]=(f*M-h*D-d*S)*ut,t[12]=(a*j-o*Q-l*R)*ut,t[13]=(e*Q-n*j+s*R)*ut,t[14]=(A*P-x*N-p*S)*ut,t[15]=(h*N-f*P+u*S)*ut,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,x=r*f,A=o*h,p=o*f,m=a*f,S=l*c,P=l*h,M=l*f,N=n.x,D=n.y,_=n.z;return s[0]=(1-(A+m))*N,s[1]=(d+M)*N,s[2]=(x-P)*N,s[3]=0,s[4]=(d-M)*D,s[5]=(1-(u+m))*D,s[6]=(p+S)*D,s[7]=0,s[8]=(x+P)*_,s[9]=(p-S)*_,s[10]=(1-(u+A))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ar.set(s[0],s[1],s[2]).length(),a=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qi.copy(this);let c=1/o,h=1/a,f=1/l;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=h,Qi.elements[5]*=h,Qi.elements[6]*=h,Qi.elements[8]*=f,Qi.elements[9]*=f,Qi.elements[10]*=f,e.setFromRotationMatrix(Qi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Yi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),x,A;if(l)x=r/(o-r),A=o*r/(o-r);else if(a===Yi)x=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===Xr)x=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),x,A;if(l)x=1/(o-r),A=o/(o-r);else if(a===Yi)x=-2/(o-r),A=-(o+r)/(o-r);else if(a===Xr)x=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ar=new W,Qi=new Fe,kp=new W(0,0,0),Gp=new W(1,1,1),Ls=new W,Da=new W,Ni=new W,Ou=new Fe,Bu=new Kn,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-cn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,zu=new W,Rr=new Kn,Ms=new Fe,Na=new W,xo=new W,Wp=new W,Xp=new Kn,Hu=new W(1,0,0),ku=new W(0,1,0),Gu=new W(0,0,1),Vu={type:"added"},qp={type:"removed"},Cr={type:"childadded",child:null},qc={type:"childremoved",child:null},vi=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Oi,n=new Kn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new nn}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(xo,Na,this.up):Ms.lookAt(Na,xo,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Ms),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vi.DEFAULT_UP=new W(0,1,0);vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let A of t.hand.values()){let p=e.getJointPose(A,n),m=this._getHandJoint(c,A);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xn.workingColorSpace){if(t=Zh(t,1),e=cn(e,0,1),n=cn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yc(o,r,t+1/3),this.g=Yc(o,r,t),this.b=Yc(o,r,t-1/3)}return xn.colorSpaceToWorking(this,s),this}setStyle(t,e=di){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let n=$d[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return xn.workingToColorSpace(xi.copy(this),t),Math.round(cn(xi.r*255,0,255))*65536+Math.round(cn(xi.g*255,0,255))*256+Math.round(cn(xi.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.workingToColorSpace(xi.copy(this),e);let n=xi.r,s=xi.g,r=xi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xn.workingColorSpace){return xn.workingToColorSpace(xi.copy(this),e),t.r=xi.r,t.g=xi.g,t.b=xi.b,t}getStyle(t=di){xn.workingToColorSpace(xi.copy(this),t);let e=xi.r,n=xi.g,s=xi.b;return t!==di?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(Ua);let n=Ao(Ds.h,Ua.h,e),s=Ao(Ds.s,Ua.s,e),r=Ao(Ds.l,Ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new Me;Me.NAMES=$d;var rr=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ts=new W,Ss=new W,Zc=new W,bs=new W,Pr=new W,Ir=new W,Wu=new W,Jc=new W,Kc=new W,$c=new W,jc=new Bn,Qc=new Bn,th=new Bn,Os=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ts.subVectors(t,e),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ts.subVectors(s,e),Ss.subVectors(n,e),Zc.subVectors(t,e);let o=ts.dot(ts),a=ts.dot(Ss),l=ts.dot(Zc),c=Ss.dot(Ss),h=Ss.dot(Zc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(o,bs.y),l.addScaledVector(a,bs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return jc.setScalar(0),Qc.setScalar(0),th.setScalar(0),jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,n),th.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(t,e,n,s){return ts.subVectors(n,e),Ss.subVectors(t,e),ts.cross(Ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ts.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),ts.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Ir.subVectors(r,n),Jc.subVectors(t,n);let l=Pr.dot(Jc),c=Ir.dot(Jc);if(l<=0&&c<=0)return e.copy(n);Kc.subVectors(t,s);let h=Pr.dot(Kc),f=Ir.dot(Kc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Pr,o);$c.subVectors(t,r);let d=Pr.dot($c),x=Ir.dot($c);if(x>=0&&d<=x)return e.copy(r);let A=d*c-l*x;if(A<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Ir,a);let p=h*x-d*f;if(p<=0&&f-h>=0&&d-x>=0)return Wu.subVectors(r,s),a=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(Wu,a);let m=1/(p+A+u);return o=A*m,a=u*m,e.copy(n).addScaledVector(Pr,o).addScaledVector(Ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},us=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(es.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(es.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=es.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,es):es.fromBufferAttribute(r,o),es.applyMatrix4(t.matrixWorld),this.expandByPoint(es);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,es),es.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),Oa.subVectors(this.max,vo),Lr.subVectors(t.a,vo),Dr.subVectors(t.b,vo),Nr.subVectors(t.c,vo),Ns.subVectors(Dr,Lr),Us.subVectors(Nr,Dr),tr.subVectors(Lr,Nr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-tr.z,tr.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,tr.z,0,-tr.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-tr.y,tr.x,0];return!eh(e,Lr,Dr,Nr,Oa)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,Lr,Dr,Nr,Oa))?!1:(Ba.crossVectors(Ns,Us),e=[Ba.x,Ba.y,Ba.z],eh(e,Lr,Dr,Nr,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,es).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(es).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new W,new W,new W,new W,new W,new W,new W,new W],es=new W,Fa=new us,Lr=new W,Dr=new W,Nr=new W,Ns=new W,Us=new W,tr=new W,vo=new W,Oa=new W,Ba=new W,er=new W;function eh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=t.dot(er),c=e.dot(er),h=n.dot(er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qn=new W,za=new Ft,Zp=0,Jn=class extends ns{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wd,this.updateRanges=[],this.gpuType=Ji,this.version=0,this._normalizationScale=t!==void 0?Kh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix3(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kd(t,this.array)}};var Uo=class extends Jn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fo=class extends Jn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends Jn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jp=new us,yo=new W,nh=new W,Bs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(nh)),this.expandByPoint(yo.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kp=0,Xi=new Fe,ih=new vi,Ur=new W,Ui=new us,Mo=new us,ri=new W,pn=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mp(t)?Fo:Uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xi.makeRotationFromQuaternion(t),this.applyMatrix4(Xi),this}rotateX(t){return Xi.makeRotationX(t),this.applyMatrix4(Xi),this}rotateY(t){return Xi.makeRotationY(t),this.applyMatrix4(Xi),this}rotateZ(t){return Xi.makeRotationZ(t),this.applyMatrix4(Xi),this}translate(t,e,n){return Xi.makeTranslation(t,e,n),this.applyMatrix4(Xi),this}scale(t,e,n){return Xi.makeScale(t,e,n),this.applyMatrix4(Xi),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(ri.addVectors(Ui.min,Mo.min),Ui.expandByPoint(ri),ri.addVectors(Ui.max,Mo.max),Ui.expandByPoint(ri)):(Ui.expandByPoint(Mo.min),Ui.expandByPoint(Mo.max))}Ui.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ri.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ri));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ri.fromBufferAttribute(a,c),l&&(Ur.fromBufferAttribute(t,c),ri.add(Ur)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let j=0;j<n.count;j++)a[j]=new W,l[j]=new W;let h=new W,f=new W,u=new W,d=new Ft,x=new Ft,A=new Ft,p=new W,m=new W;function S(j,k,Q){c[j]=c[k]=c[Q]=1,h.fromBufferAttribute(n,j),f.fromBufferAttribute(n,k),u.fromBufferAttribute(n,Q),d.fromBufferAttribute(r,j),x.fromBufferAttribute(r,k),A.fromBufferAttribute(r,Q),f.sub(h),u.sub(h),x.sub(d),A.sub(d);let it=1/(x.x*A.y-A.x*x.y);isFinite(it)&&(p.copy(f).multiplyScalar(A.y).addScaledVector(u,-x.y).multiplyScalar(it),m.copy(u).multiplyScalar(x.x).addScaledVector(f,-A.x).multiplyScalar(it),a[j].add(p),a[k].add(p),a[Q].add(p),l[j].add(m),l[k].add(m),l[Q].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let j=0,k=P.length;j<k;++j){let Q=P[j],it=Q.start,gt=Q.count;for(let $=it,ut=it+gt;$<ut;$+=3)S(t.getX($+0),t.getX($+1),t.getX($+2))}let M=new W,N=new W,D=new W,_=new W;function R(j){D.fromBufferAttribute(s,j),_.copy(D);let k=a[j];M.copy(k),M.sub(D.multiplyScalar(D.dot(k))).normalize(),N.crossVectors(_,k);let it=N.dot(l[j])<0?-1:1;o.setXYZW(j,M.x,M.y,M.z,it)}for(let j=0,k=n.count;j<k;++j)c[j]&&R(j);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Jn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),A=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let A=0,p=l.length;A<p;A++){a.isInterleavedBufferAttribute?d=l[A]*a.data.stride+a.offset:d=l[A]*h;for(let m=0;m<h;m++)u[x++]=c[d++]}return new Jn(u,h,f)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new W,$p=new W,jp=new nn,Fi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sh.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jp.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qp=0,Rs=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=so,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Rh,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ye(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ws=new W,rh=new W,Ha=new W,ka=new W,or=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,e),ws.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rh.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ha),a=ka.dot(this.direction),l=-ka.dot(Ha),c=ka.lengthSq(),h=Math.abs(1-o*o),f,u,d,x;if(h>0)if(f=o*l-a,u=o*a-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let A=1/h;f*=A,u*=A,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rh).addScaledVector(Ha,u),d}intersectSphere(t,e){if(t.radius<0)return null;ws.subVectors(t.center,this.origin);let n=ws.dot(this.direction),s=ws.dot(ws)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,x=e.x-o.x,A=e.y-o.y,p=e.z-o.z,m=n.x-o.x,S=n.y-o.y,P=n.z-o.z,M=Math.abs(l),N=Math.abs(c),D=Math.abs(h),_,R,j,k,Q,it,gt,$,ut,vt,dt,Dt;if(M>=N&&M>=D?(j=l,it=f,ut=x,Dt=m,l>=0?(_=c,R=h,k=u,Q=d,gt=A,$=p,vt=S,dt=P):(_=h,R=c,k=d,Q=u,gt=p,$=A,vt=P,dt=S)):N>=D?(j=c,it=u,ut=A,Dt=S,c>=0?(_=h,R=l,k=d,Q=f,gt=p,$=x,vt=P,dt=m):(_=l,R=h,k=f,Q=d,gt=x,$=p,vt=m,dt=P)):(j=h,it=d,ut=p,Dt=P,h>=0?(_=l,R=c,k=f,Q=u,gt=x,$=A,vt=m,dt=S):(_=c,R=l,k=u,Q=f,gt=A,$=x,vt=S,dt=m)),j===0)return null;let ft=_/j,At=R/j,Ct=1/j,ve=k-ft*it,Oe=Q-At*it,St=gt-ft*ut,ce=$-At*ut,we=vt-ft*Dt,Ne=dt-At*Dt,re=we*ce-Ne*St,Se=ve*Ne-Oe*we,Pn=St*Oe-ce*ve;if(s){if(re<0||Se<0||Pn<0)return null}else if((re<0||Se<0||Pn<0)&&(re>0||Se>0||Pn>0))return null;let Ge=re+Se+Pn;if(Ge===0)return null;let je=Ct*(re*it+Se*ut+Pn*Dt);return(Ge>0?je<0:je>0)?null:this.at(je/Ge,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kr=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xu=new Fe,nr=new or,Ga=new Bs,qu=new W,Va=new W,Wa=new W,Xa=new W,oh=new W,qa=new W,Yu=new W,Ya=new W,li=class extends vi{constructor(t=new pn,e=new Kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(oh.fromBufferAttribute(f,t),o?qa.addScaledVector(oh,h):qa.addScaledVector(oh.sub(e),h))}e.add(qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(Ga.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Ga,qu)===null||nr.origin.distanceToSquared(qu)>(t.far-t.near)**2))&&(Xu.copy(r).invert(),nr.copy(t.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,A=u.length;x<A;x++){let p=u[x],m=o[p.materialIndex],S=Math.max(p.start,d.start),P=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,N=P;M<N;M+=3){let D=a.getX(M),_=a.getX(M+1),R=a.getX(M+2);s=Za(this,m,t,n,c,h,f,D,_,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let p=x,m=A;p<m;p+=3){let S=a.getX(p),P=a.getX(p+1),M=a.getX(p+2);s=Za(this,o,t,n,c,h,f,S,P,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,A=u.length;x<A;x++){let p=u[x],m=o[p.materialIndex],S=Math.max(p.start,d.start),P=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,N=P;M<N;M+=3){let D=M,_=M+1,R=M+2;s=Za(this,m,t,n,c,h,f,D,_,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let p=x,m=A;p<m;p+=3){let S=p,P=p+1,M=p+2;s=Za(this,o,t,n,c,h,f,S,P,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function tm(i,t,e,n,s,r,o,a){let l;if(t.side===Ai?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===$s,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ya);return c<e.near||c>e.far?null:{distance:c,point:Ya.clone(),object:i}}function Za(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Va),i.getVertexPosition(l,Wa),i.getVertexPosition(c,Xa);let h=tm(i,t,e,n,Va,Wa,Xa,Yu);if(h){let f=new W;Os.getBarycoord(Yu,Va,Wa,Xa,f),s&&(h.uv=Os.getInterpolatedAttribute(s,a,l,c,f,new Ft)),r&&(h.uv1=Os.getInterpolatedAttribute(r,a,l,c,f,new Ft)),o&&(h.normal=Os.getInterpolatedAttribute(o,a,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};Os.getNormal(Va,Wa,Xa,u.normal),h.face=u,h.barycoord=f}return h}var zs=class extends ai{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Wn,h=Wn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class extends Jn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new Fe,Zu=new Fe,Ja=[],Ju=new us,em=new Fe,So=new li,bo=new Bs,Cs=class extends li{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new us),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Ju.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),bo.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Zu.multiplyMatrices(n,Fr),So.matrixWorld=Zu,So.raycast(t,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=r,l.object=this,e.push(l)}Ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zs(new Float32Array(s*this.count),s,this.count,kl,Ji));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ir=new Bs,nm=new Ft(.5,.5),Ka=new W,Hs=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],A=r[9],p=r[10],m=r[11],S=r[12],P=r[13],M=r[14],N=r[15];if(s[0].setComponents(c-o,d-h,m-x,N-S).normalize(),s[1].setComponents(c+o,d+h,m+x,N+S).normalize(),s[2].setComponents(c+a,d+f,m+A,N+P).normalize(),s[3].setComponents(c-a,d-f,m-A,N-P).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,m-p,N-M).normalize();else if(s[4].setComponents(c-l,d-u,m-p,N-M).normalize(),e===Yi)s[5].setComponents(c+l,d+u,m+p,N+M).normalize();else if(e===Xr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=nm.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ka.x=s.normal.x>0?t.max.x:t.min.x,Ka.y=s.normal.y>0?t.max.y:t.min.y,Ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=new Fe,pl=class i{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ku.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(Ku,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Oo=class extends ai{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Wn,this.minFilter=Wn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this}};var Bo=class extends ai{constructor(t=[],e=dr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$r=class extends ai{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends ai{constructor(t,e,n=Hi,s,r,o,a=Wn,l=Wn,c,h=As,f=1){if(h!==As&&h!==Ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends is{constructor(t,e=Hi,n=dr,s,r,o=Wn,a=Wn,l,c=As){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ho=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2));function x(A,p,m,S,P,M,N,D,_,R,j){let k=M/_,Q=N/R,it=M/2,gt=N/2,$=D/2,ut=_+1,vt=R+1,dt=0,Dt=0,ft=new W;for(let At=0;At<vt;At++){let Ct=At*Q-gt;for(let ve=0;ve<ut;ve++){let Oe=ve*k-it;ft[A]=Oe*S,ft[p]=Ct*P,ft[m]=$,c.push(ft.x,ft.y,ft.z),ft[A]=0,ft[p]=0,ft[m]=D>0?1:-1,h.push(ft.x,ft.y,ft.z),f.push(ve/_),f.push(1-At/R),dt+=1}}for(let At=0;At<R;At++)for(let Ct=0;Ct<_;Ct++){let ve=u+Ct+ut*At,Oe=u+Ct+ut*(At+1),St=u+(Ct+1)+ut*(At+1),ce=u+(Ct+1)+ut*At;l.push(ve,Oe,ce),l.push(Oe,St,ce),Dt+=6}a.addGroup(d,Dt,j),d+=Dt,u+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ko=class i extends pn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,x=n*2+r,A=s+1,p=new W,m=new W;for(let S=0;S<=x;S++){let P=0,M=0,N=0,D=0;if(S<=n){let j=S/n,k=j*Math.PI/2;M=-h-t*Math.cos(k),N=t*Math.sin(k),D=-t*Math.cos(k),P=j*f}else if(S<=n+r){let j=(S-n)/r;M=-h+j*e,N=t,D=0,P=f+j*u}else{let j=(S-n-r)/n,k=j*Math.PI/2;M=h+t*Math.sin(k),N=t*Math.cos(k),D=t*Math.sin(k),P=f+u+j*f}let _=Math.max(0,Math.min(1,P/d)),R=0;S===0?R=.5/s:S===x&&(R=-.5/s);for(let j=0;j<=s;j++){let k=j/s,Q=k*Math.PI*2,it=Math.sin(Q),gt=Math.cos(Q);m.x=-N*gt,m.y=M,m.z=N*it,a.push(m.x,m.y,m.z),p.set(-N*gt,D,N*it),p.normalize(),l.push(p.x,p.y,p.z),c.push(k+R,_)}if(S>0){let j=(S-1)*A;for(let k=0;k<s;k++){let Q=j+k,it=j+k+1,gt=S*A+k,$=S*A+k+1;o.push(Q,it,gt),o.push(it,$,gt)}}}this.setIndex(o),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Go=class i extends pn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new Ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(a,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ds=class i extends pn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,A=[],p=n/2,m=0;S(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(d,2));function S(){let M=new W,N=new W,D=0,_=(e-t)/n;for(let R=0;R<=r;R++){let j=[],k=R/r,Q=k*(e-t)+t;for(let it=0;it<=s;it++){let gt=it/s,$=gt*l+a,ut=Math.sin($),vt=Math.cos($);N.x=Q*ut,N.y=-k*n+p,N.z=Q*vt,f.push(N.x,N.y,N.z),M.set(ut,_,vt).normalize(),u.push(M.x,M.y,M.z),d.push(gt,1-k),j.push(x++)}A.push(j)}for(let R=0;R<s;R++)for(let j=0;j<r;j++){let k=A[j][R],Q=A[j+1][R],it=A[j+1][R+1],gt=A[j][R+1];(t>0||j!==0)&&(h.push(k,Q,gt),D+=3),(e>0||j!==r-1)&&(h.push(Q,it,gt),D+=3)}c.addGroup(m,D,0),m+=D}function P(M){let N=x,D=new Ft,_=new W,R=0,j=M===!0?t:e,k=M===!0?1:-1;for(let it=1;it<=s;it++)f.push(0,p*k,0),u.push(0,k,0),d.push(.5,.5),x++;let Q=x;for(let it=0;it<=s;it++){let $=it/s*l+a,ut=Math.cos($),vt=Math.sin($);_.x=j*vt,_.y=p*k,_.z=j*ut,f.push(_.x,_.y,_.z),u.push(0,k,0),D.x=ut*.5+.5,D.y=vt*.5*k+.5,d.push(D.x,D.y),x++}for(let it=0;it<s;it++){let gt=N+it,$=Q+it;M===!0?h.push($,$+1,gt):h.push($+1,$,gt),R+=3}c.addGroup(m,R,M===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ml=class i extends pn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let P=new W,M=new W,N=new W;for(let D=0;D<e.length;D+=3)d(e[D+0],P),d(e[D+1],M),d(e[D+2],N),l(P,M,N,S)}function l(S,P,M,N){let D=N+1,_=[];for(let R=0;R<=D;R++){_[R]=[];let j=S.clone().lerp(M,R/D),k=P.clone().lerp(M,R/D),Q=D-R;for(let it=0;it<=Q;it++)it===0&&R===D?_[R][it]=j:_[R][it]=j.clone().lerp(k,it/Q)}for(let R=0;R<D;R++)for(let j=0;j<2*(D-R)-1;j++){let k=Math.floor(j/2);j%2===0?(u(_[R][k+1]),u(_[R+1][k]),u(_[R][k])):(u(_[R][k+1]),u(_[R+1][k+1]),u(_[R+1][k]))}}function c(S){let P=new W;for(let M=0;M<r.length;M+=3)P.x=r[M+0],P.y=r[M+1],P.z=r[M+2],P.normalize().multiplyScalar(S),r[M+0]=P.x,r[M+1]=P.y,r[M+2]=P.z}function h(){let S=new W;for(let P=0;P<r.length;P+=3){S.x=r[P+0],S.y=r[P+1],S.z=r[P+2];let M=p(S)/2/Math.PI+.5,N=m(S)/Math.PI+.5;o.push(M,1-N)}x(),f()}function f(){for(let S=0;S<o.length;S+=6){let P=o[S+0],M=o[S+2],N=o[S+4],D=Math.max(P,M,N),_=Math.min(P,M,N);D>.9&&_<.1&&(P<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),N<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function d(S,P){let M=S*3;P.x=t[M+0],P.y=t[M+1],P.z=t[M+2]}function x(){let S=new W,P=new W,M=new W,N=new W,D=new Ft,_=new Ft,R=new Ft;for(let j=0,k=0;j<r.length;j+=9,k+=6){S.set(r[j+0],r[j+1],r[j+2]),P.set(r[j+3],r[j+4],r[j+5]),M.set(r[j+6],r[j+7],r[j+8]),D.set(o[k+0],o[k+1]),_.set(o[k+2],o[k+3]),R.set(o[k+4],o[k+5]),N.copy(S).add(P).add(M).divideScalar(3);let Q=p(N);A(D,k+0,S,Q),A(_,k+2,P,Q),A(R,k+4,M,Q)}}function A(S,P,M,N){N<0&&S.x===1&&(o[P]=S.x-1),M.x===0&&M.z===0&&(o[P]=N/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ft:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new Fe;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(cn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(cn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends Bi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gl=class extends jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var $u=new W,ju=new W,ah=new $h,lh=new $h,ch=new $h,_l=class extends Bi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ju.subVectors(s[0],s[1]).add(s[0]),c=ju);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($u.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$u),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);A<1e-4&&(A=1),x<1e-4&&(x=A),p<1e-4&&(p=A),ah.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,x,A,p),lh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,x,A,p),ch.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,x,A,p)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),lh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ch.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(ah.calc(l),lh.calc(l),ch.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function im(i,t){let e=1-i;return e*e*t}function sm(i,t){return 2*(1-i)*i*t}function rm(i,t){return i*i*t}function Ro(i,t,e,n){return im(i,t)+sm(i,e)+rm(i,n)}function om(i,t){let e=1-i;return e*e*e*t}function am(i,t){let e=1-i;return 3*e*e*i*t}function lm(i,t){return 3*(1-i)*i*i*t}function cm(i,t){return i*i*i*t}function Co(i,t,e,n,s){return om(i,t)+am(i,e)+lm(i,n)+cm(i,s)}var Vo=class extends Bi{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends Bi{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Bi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Bi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Bi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Bi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y),Ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Qu(a,l.x,c.x,h.x,f.x),Qu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:_l,CubicBezierCurve:Vo,CubicBezierCurve3:xl,EllipseCurve:jr,LineCurve:Wo,LineCurve3:vl,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:yl,SplineCurve:qo}),Ml=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new mh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yo=class extends Ml{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wo(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xo(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Vo(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new jr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gs=class extends Yo{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yo().fromJSON(s))}return this}};function hm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=mm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],x=i[u+1];d<a&&(a=d),x<l&&(l=x),d>h&&(h=d),x>f&&(f=x)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Zo(r,o,e,a,l,c,0),o}function jd(i,t,e,n,s){let r;if(s===Tm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=td(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=td(o/n|0,i[o],i[o+1],r);return r&&Qr(r,r.next)&&(Ko(r),r=r.next),r}function ar(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qr(e,e.next)||Zn(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ym(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dm(i,n,s,r):um(i)){t.push(l.i,i.i,c.i),Ko(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fm(ar(i),t),Zo(i,t,e,n,s,r,2)):o===2&&pm(i,t,e,n,s,r):Zo(ar(i),t,e,n,s,r,1);break}}}function um(i){let t=i.prev,e=i,n=i.next;if(Zn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=d&&Eo(s,a,r,l,o,c,x.x,x.y)&&Zn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function dm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Zn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),x=Math.min(h,f,u),A=Math.max(a,l,c),p=Math.max(h,f,u),m=gh(d,x,t,e,n),S=gh(A,p,t,e,n),P=i.prevZ,M=i.nextZ;for(;P&&P.z>=m&&M&&M.z<=S;){if(P.x>=d&&P.x<=A&&P.y>=x&&P.y<=p&&P!==s&&P!==o&&Eo(a,h,l,f,c,u,P.x,P.y)&&Zn(P.prev,P,P.next)>=0||(P=P.prevZ,M.x>=d&&M.x<=A&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&Eo(a,h,l,f,c,u,M.x,M.y)&&Zn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;P&&P.z>=m;){if(P.x>=d&&P.x<=A&&P.y>=x&&P.y<=p&&P!==s&&P!==o&&Eo(a,h,l,f,c,u,P.x,P.y)&&Zn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=A&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&Eo(a,h,l,f,c,u,M.x,M.y)&&Zn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qr(n,s)&&tf(n,e,e.next,s)&&Jo(n,s)&&Jo(s,n)&&(t.push(n.i,e.i,s.i),Ko(e),Ko(e.next),e=i=s),e=e.next}while(e!==i);return ar(e)}function pm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bm(o,a)){let l=ef(o,a);o=ar(o,o.next),l=ar(l,l.next),Zo(o,t,e,n,s,r,0),Zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=jd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sm(c))}s.sort(gm);for(let r=0;r<s.length;r++)e=_m(s[r],e);return e}function gm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _m(i,t){let e=xm(i,t);if(!e)return t;let n=ef(e,i);return ar(n,n.next),ar(e,e.next)}function xm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Qr(i,e))return e;do{if(Qr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Jo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&vm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function vm(i,t){return Zn(i.prev,i,t.prev)<0&&Zn(t.next,i,i.next)<0}function ym(i,t,e,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mm(s)}function Mm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function gh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Eo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Qd(i,t,e,n,s,r,o,a)}function bm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Em(i,t)&&(Jo(i,t)&&Jo(t,i)&&wm(i,t)&&(Zn(i.prev,i,t.prev)||Zn(i,t.prev,t))||Qr(i,t)&&Zn(i.prev,i,i.next)>0&&Zn(t.prev,t,t.next)>0)}function Zn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qr(i,t){return i.x===t.x&&i.y===t.y}function tf(i,t,e,n){let s=ja(Zn(i,t,e)),r=ja(Zn(i,t,n)),o=ja(Zn(e,n,i)),a=ja(Zn(e,n,t));return!!(s!==r&&o!==a||s===0&&$a(i,e,t)||r===0&&$a(i,n,t)||o===0&&$a(e,i,n)||a===0&&$a(e,t,n))}function $a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ja(i){return i>0?1:i<0?-1:0}function Em(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jo(i,t){return Zn(i.prev,i,i.next)<0?Zn(i,t,i.next)>=0&&Zn(i,i.prev,t)>=0:Zn(i,t,i.prev)<0||Zn(i,i.next,t)<0}function wm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ef(i,t){let e=_h(i.i,i.x,i.y),n=_h(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function td(i,t,e,n){let s=_h(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xh=class{static triangulate(t,e,n=2){return hm(t,e,n)}},hs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ed(t),nd(n,t);let o=t.length;e.forEach(ed);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,nd(n,e[l]);let a=xh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ed(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $o=class i extends pn{constructor(t=new Gs([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Re(s,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Am,P,M=!1,N,D,_,R;if(m){P=m.getSpacedPoints(h),M=!0,u=!1;let Pt=m.isCatmullRomCurve3?m.closed:!1;N=m.computeFrenetFrames(h,Pt),D=new W,_=new W,R=new W}u||(p=0,d=0,x=0,A=0);let j=a.extractPoints(c),k=j.shape,Q=j.holes;if(!hs.isClockWise(k)){k=k.reverse();for(let Pt=0,Jt=Q.length;Pt<Jt;Pt++){let te=Q[Pt];hs.isClockWise(te)&&(Q[Pt]=te.reverse())}}function gt(Pt){let te=10000000000000001e-36,ye=Pt[0];for(let $t=1;$t<=Pt.length;$t++){let tn=$t%Pt.length,Ue=Pt[tn],fn=Ue.x-ye.x,hn=Ue.y-ye.y,Mn=fn*fn+hn*hn,tt=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(ye.x),Math.abs(ye.y)),Vn=te*tt*tt;if(Mn<=Vn){Pt.splice(tn,1),$t--;continue}ye=Ue}}gt(k),Q.forEach(gt);let $=Q.length,ut=k;for(let Pt=0;Pt<$;Pt++){let Jt=Q[Pt];k=k.concat(Jt)}function vt(Pt,Jt,te){return Jt||Ze("ExtrudeGeometry: vec does not exist"),Pt.clone().addScaledVector(Jt,te)}let dt=k.length;function Dt(Pt,Jt,te){let ye,$t,tn,Ue=Pt.x-Jt.x,fn=Pt.y-Jt.y,hn=te.x-Pt.x,Mn=te.y-Pt.y,tt=Ue*Ue+fn*fn,Vn=Ue*Mn-fn*hn;if(Math.abs(Vn)>Number.EPSILON){let ot=Math.sqrt(tt),Ut=Math.sqrt(hn*hn+Mn*Mn),yt=Jt.x-fn/ot,In=Jt.y+Ue/ot,ke=te.x-Mn/Ut,Bt=te.y+hn/Ut,B=((ke-yt)*Mn-(Bt-In)*hn)/(Ue*Mn-fn*hn);ye=yt+Ue*B-Pt.x,$t=In+fn*B-Pt.y;let b=ye*ye+$t*$t;if(b<=2)return new Ft(ye,$t);tn=Math.sqrt(b/2)}else{let ot=!1;Ue>Number.EPSILON?hn>Number.EPSILON&&(ot=!0):Ue<-Number.EPSILON?hn<-Number.EPSILON&&(ot=!0):Math.sign(fn)===Math.sign(Mn)&&(ot=!0),ot?(ye=-fn,$t=Ue,tn=Math.sqrt(tt)):(ye=Ue,$t=fn,tn=Math.sqrt(tt/2))}return new Ft(ye/tn,$t/tn)}let ft=[];for(let Pt=0,Jt=ut.length,te=Jt-1,ye=Pt+1;Pt<Jt;Pt++,te++,ye++)te===Jt&&(te=0),ye===Jt&&(ye=0),ft[Pt]=Dt(ut[Pt],ut[te],ut[ye]);let At=[],Ct,ve=ft.concat();for(let Pt=0,Jt=$;Pt<Jt;Pt++){let te=Q[Pt];Ct=[];for(let ye=0,$t=te.length,tn=$t-1,Ue=ye+1;ye<$t;ye++,tn++,Ue++)tn===$t&&(tn=0),Ue===$t&&(Ue=0),Ct[ye]=Dt(te[ye],te[tn],te[Ue]);At.push(Ct),ve=ve.concat(Ct)}let Oe;if(p===0)Oe=hs.triangulateShape(ut,Q);else{let Pt=[],Jt=[];for(let te=0;te<p;te++){let ye=te/p,$t=d*Math.cos(ye*Math.PI/2),tn=x*Math.sin(ye*Math.PI/2)+A;for(let Ue=0,fn=ut.length;Ue<fn;Ue++){let hn=vt(ut[Ue],ft[Ue],tn);Se(hn.x,hn.y,-$t),ye===0&&Pt.push(hn)}for(let Ue=0,fn=$;Ue<fn;Ue++){let hn=Q[Ue];Ct=At[Ue];let Mn=[];for(let tt=0,Vn=hn.length;tt<Vn;tt++){let ot=vt(hn[tt],Ct[tt],tn);Se(ot.x,ot.y,-$t),ye===0&&Mn.push(ot)}ye===0&&Jt.push(Mn)}}Oe=hs.triangulateShape(Pt,Jt)}let St=Oe.length,ce=x+A;for(let Pt=0;Pt<dt;Pt++){let Jt=u?vt(k[Pt],ve[Pt],ce):k[Pt];M?(_.copy(N.normals[0]).multiplyScalar(Jt.x),D.copy(N.binormals[0]).multiplyScalar(Jt.y),R.copy(P[0]).add(_).add(D),Se(R.x,R.y,R.z)):Se(Jt.x,Jt.y,0)}for(let Pt=1;Pt<=h;Pt++)for(let Jt=0;Jt<dt;Jt++){let te=u?vt(k[Jt],ve[Jt],ce):k[Jt];M?(_.copy(N.normals[Pt]).multiplyScalar(te.x),D.copy(N.binormals[Pt]).multiplyScalar(te.y),R.copy(P[Pt]).add(_).add(D),Se(R.x,R.y,R.z)):Se(te.x,te.y,f/h*Pt)}for(let Pt=p-1;Pt>=0;Pt--){let Jt=Pt/p,te=d*Math.cos(Jt*Math.PI/2),ye=x*Math.sin(Jt*Math.PI/2)+A;for(let $t=0,tn=ut.length;$t<tn;$t++){let Ue=vt(ut[$t],ft[$t],ye);Se(Ue.x,Ue.y,f+te)}for(let $t=0,tn=Q.length;$t<tn;$t++){let Ue=Q[$t];Ct=At[$t];for(let fn=0,hn=Ue.length;fn<hn;fn++){let Mn=vt(Ue[fn],Ct[fn],ye);M?Se(Mn.x,Mn.y+P[h-1].y,P[h-1].x+te):Se(Mn.x,Mn.y,f+te)}}}we(),Ne();function we(){let Pt=s.length/3;if(u){let Jt=0,te=dt*Jt;for(let ye=0;ye<St;ye++){let $t=Oe[ye];Pn($t[2]+te,$t[1]+te,$t[0]+te)}Jt=h+p*2,te=dt*Jt;for(let ye=0;ye<St;ye++){let $t=Oe[ye];Pn($t[0]+te,$t[1]+te,$t[2]+te)}}else{for(let Jt=0;Jt<St;Jt++){let te=Oe[Jt];Pn(te[2],te[1],te[0])}for(let Jt=0;Jt<St;Jt++){let te=Oe[Jt];Pn(te[0]+dt*h,te[1]+dt*h,te[2]+dt*h)}}n.addGroup(Pt,s.length/3-Pt,0)}function Ne(){let Pt=s.length/3,Jt=0;re(ut,Jt),Jt+=ut.length;for(let te=0,ye=Q.length;te<ye;te++){let $t=Q[te];re($t,Jt),Jt+=$t.length}n.addGroup(Pt,s.length/3-Pt,1)}function re(Pt,Jt){let te=Pt.length;for(;--te>=0;){let ye=te,$t=te-1;$t<0&&($t=Pt.length-1);for(let tn=0,Ue=h+p*2;tn<Ue;tn++){let fn=dt*tn,hn=dt*(tn+1),Mn=Jt+ye+fn,tt=Jt+$t+fn,Vn=Jt+$t+hn,ot=Jt+ye+hn;Ge(Mn,tt,Vn,ot)}}}function Se(Pt,Jt,te){l.push(Pt),l.push(Jt),l.push(te)}function Pn(Pt,Jt,te){je(Pt),je(Jt),je(te);let ye=s.length/3,$t=S.generateTopUV(n,s,ye-3,ye-2,ye-1);an($t[0]),an($t[1]),an($t[2])}function Ge(Pt,Jt,te,ye){je(Pt),je(Jt),je(ye),je(Jt),je(te),je(ye);let $t=s.length/3,tn=S.generateSideWallUV(n,s,$t-6,$t-3,$t-2,$t-1);an(tn[0]),an(tn[1]),an(tn[3]),an(tn[1]),an(tn[2]),an(tn[3])}function je(Pt){s.push(l[Pt*3+0]),s.push(l[Pt*3+1]),s.push(l[Pt*3+2])}function an(Pt){r.push(Pt.x),r.push(Pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new mh[s.type]().fromJSON(s)),new i(n,t.options)}},Am={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ft(r,o),new Ft(a,l),new Ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],x=t[s*3+2],A=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ft(o,1-l),new Ft(c,1-f),new Ft(u,1-x),new Ft(A,1-m)]:[new Ft(a,1-l),new Ft(h,1-f),new Ft(d,1-x),new Ft(p,1-m)]}};function Rm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class i extends ml{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},lr=class i extends pn{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=cn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new W,u=new Ft,d=new W,x=new W,A=new W,p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,A.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),l.push(d.x,d.y,d.z),A.copy(x)}for(let S=0;S<=e;S++){let P=n+S*h*s,M=Math.sin(P),N=Math.cos(P);for(let D=0;D<=t.length-1;D++){f.x=t[D].x*M,f.y=t[D].y,f.z=t[D].x*N,o.push(f.x,f.y,f.z),u.x=S/e,u.y=D/(t.length-1),a.push(u.x,u.y);let _=l[3*D+0]*M,R=l[3*D+1],j=l[3*D+0]*N;c.push(_,R,j)}}for(let S=0;S<e;S++)for(let P=0;P<t.length-1;P++){let M=P+S*t.length,N=M,D=M+t.length,_=M+t.length+1,R=M+1;r.push(N,D,R),r.push(_,R,D)}this.setIndex(r),this.setAttribute("position",new Re(o,3)),this.setAttribute("uv",new Re(a,2)),this.setAttribute("normal",new Re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Vs=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],x=[],A=[],p=[];for(let m=0;m<h;m++){let S=m*u-o;for(let P=0;P<c;P++){let M=P*f-r;x.push(M,-S,0),A.push(0,0,1),p.push(P/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let P=S+c*m,M=S+c*(m+1),N=S+1+c*(m+1),D=S+1+c*m;d.push(P,M,D),d.push(M,N,D)}this.setIndex(d),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(A,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var jo=class i extends pn{constructor(t=new Gs([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,x=u.holes;hs.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=x.length;p<m;p++){let S=x[p];hs.isClockWise(S)===!0&&(x[p]=S.reverse())}let A=hs.triangulateShape(d,x);for(let p=0,m=x.length;p<m;p++){let S=x[p];d=d.concat(S)}for(let p=0,m=d.length;p<m;p++){let S=d[p];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let p=0,m=A.length;p<m;p++){let S=A[p],P=S[0]+f,M=S[1]+f,N=S[2]+f;n.push(P,M,N),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Cm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Cm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Qo=class i extends pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,u=new W,d=[],x=[],A=[],p=[];for(let m=0;m<=n;m++){let S=[],P=m/n,M=o+P*a,N=t*Math.cos(M),D=Math.sqrt(t*t-N*N),_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let j=R/e,k=s+j*r;f.x=-D*Math.cos(k),f.y=N,f.z=D*Math.sin(k),x.push(f.x,f.y,f.z),u.copy(f).normalize(),A.push(u.x,u.y,u.z),p.push(j+_,1-P),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){let P=h[m][S+1],M=h[m][S],N=h[m+1][S],D=h[m+1][S+1];(m!==0||o>0)&&d.push(P,M,D),(m!==n-1||l<Math.PI)&&d.push(M,N,D)}this.setIndex(d),this.setAttribute("position",new Re(x,3)),this.setAttribute("normal",new Re(A,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ta=class i extends pn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new W,d=new W,x=new W;for(let A=0;A<=n;A++){let p=o+A/n*a;for(let m=0;m<=s;m++){let S=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(S),d.y=(t+e*Math.cos(p))*Math.sin(S),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),x.subVectors(d,u).normalize(),h.push(x.x,x.y,x.z),f.push(m/s),f.push(A/n)}}for(let A=1;A<=n;A++)for(let p=1;p<=s;p++){let m=(s+1)*A+p-1,S=(s+1)*(A-1)+p-1,P=(s+1)*(A-1)+p,M=(s+1)*A+p;l.push(m,S,M),l.push(S,P,M)}this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ea=class extends Rs{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Me(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(id(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yi(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var nf={clone:mr,merge:yi},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zi=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sl=class extends Zi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gn=class extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ws=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=t,a=2*e-n;break;case ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:o=t,l=2*n-e;break;case ph:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),A=x*x,p=A*x,m=-u*p+2*u*A-u*x,S=(1+u)*p+(-1.5-2*u)*A+(-.5+u)*x+1,P=(-1-d)*p+(1.5+d)*A+.5*x,M=d*p-d*A;for(let N=0;N!==a;++N)r[N]=m*o[h+N]+S*o[c+N]+P*o[l+N]+M*o[f+N];return r}},wl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Tl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Al=class extends Xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),A=1-x;for(let p=0;p!==a;++p)r[p]=o[c+p]*A+o[l+p]*x;return r}let u=a*2,d=t-1;for(let x=0;x!==a;++x){let A=o[c+x],p=o[l+x],m=d*u+x*2,S=f[m],P=f[m+1],M=t*u+x*2,N=h[M],D=h[M+1],_=Nm(n,e,S,N,s);r[x]=sf(_,A,P,D,p)}return r}};function sf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Nm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=sf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Dm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qa(t.settings)&&(n.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qa(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qa(this.settings)&&(rd(this.settings.inTangents,t),rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ze("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Sp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let A=e[f+x];if(A!==e[u+x]||A!==e[d+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=hl;var qs=class extends zi{constructor(t,e,n){super(t,e,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Po;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="color";var Cl=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="number";var Pl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},na=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends zi{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Po;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends zi{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="vector";var Ll=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rf=new Ll,Dl=class{constructor(t){this.manager=t!==void 0?t:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=class extends vi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sa=class extends ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hh=new Fe,od=new W,ad=new W,Nl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;od.setFromMatrixPosition(t.matrixWorld),e.position.copy(od),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tl=new W,el=new Kn,cs=new W,cr=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,cs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(tl,el,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,cs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new W,ld=new Ft,cd=new Ft,wi=class extends cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,ld,cd),e.subVectors(cd,ld)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ra=class extends cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vh=class extends Nl{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Br=-90,zr=1,eo=class extends vi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wi(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new wi(Br,zr,t,e);r.layers=this.layers,this.add(r);let o=new wi(Br,zr,t,e);o.layers=this.layers,this.add(o);let a=new wi(Br,zr,t,e);a.layers=this.layers,this.add(a);let l=new wi(Br,zr,t,e);l.layers=this.layers,this.add(l);let c=new wi(Br,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ul=class extends wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qh="\\[\\]\\.:\\/",Um=new RegExp("["+Qh+"]","g"),tu="[^"+Qh+"]",Fm="[^"+Qh.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",tu),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),km=new RegExp("^"+Om+Bm+zm+Hm+"$"),Gm=["material","materials","bones","map"],yh=class{constructor(t,e,n){let s=n||kn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},kn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(t){let e=km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kn.Composite=yh;kn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kn.prototype.GetterByBindingType=[kn.prototype._getValue_direct,kn.prototype._getValue_array,kn.prototype._getValue_arrayElement,kn.prototype._getValue_toArray];kn.prototype.SetterByBindingTypeAndVersioning=[[kn.prototype._setValue_direct,kn.prototype._setValue_direct_setNeedsUpdate,kn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_array,kn.prototype._setValue_array_setNeedsUpdate,kn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_arrayElement,kn.prototype._setValue_arrayElement_setNeedsUpdate,kn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kn.prototype._setValue_fromArray,kn.prototype._setValue_fromArray_setNeedsUpdate,kn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iv=new Float32Array(1);var hd=new Fe,no=class{constructor(t,e,n=0,s=1/0){this.ray=new or(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ze("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(t,e=!0,n=[]){return Mh(t,this,n,e),n.sort(ud),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mh(t[s],this,n,e);return n.sort(ud),n}};function ud(i,t){return i.distance-t.distance}function Mh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Mh(r[o],t,e,!0)}}var Zs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=cn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(cn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Sh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var oa=class extends ns{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function eu(i,t,e,n){let s=Vm(n);switch(e){case kh:return i*t;case kl:return i*t/s.components*s.byteLength;case Gl:return i*t/s.components*s.byteLength;case js:return i*t*2/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case Gh:return i*t*3/s.components*s.byteLength;case os:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(i,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case Kl:case jl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $l:case pa:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vm(i){switch(i){case Ci:case Oh:return{byteLength:1,components:1};case ao:case Bh:case rs:return{byteLength:2,components:1};case zl:case Hl:return{byteLength:2,components:4};case Hi:case Bl:case Ji:return{byteLength:4,components:1};case zh:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Af(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Km(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],A=f[d];A.start<=x.start+x.count+1?x.count=Math.max(x.count,A.start+A.count-x.start):(++u,f[u]=A)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let A=f[d];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
}`,J0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform float backgroundBlurriness;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,x_=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,y_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,b_=`#define TOON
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
}`,E_=`uniform float size;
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,dn={alphahash_fragment:$m,alphahash_pars_fragment:jm,alphamap_fragment:Qm,alphamap_pars_fragment:t0,alphatest_fragment:e0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:u0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:_0,color_pars_vertex:x0,color_vertex:v0,common:y0,defaultnormal_vertex:M0,displacementmap_pars_vertex:S0,displacementmap_vertex:b0,emissivemap_fragment:E0,emissivemap_pars_fragment:w0,colorspace_fragment:T0,colorspace_pars_fragment:A0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:P0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:G0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:N0,fog_fragment:U0,fog_pars_fragment:F0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:H0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:Z0,lights_fragment_begin:J0,lights_fragment_maps:K0,lights_fragment_end:$0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:og,metalnessmap_fragment:ag,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:hg,morphnormal_vertex:ug,morphtarget_pars_vertex:dg,morphtarget_vertex:fg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:_g,normal_vertex:xg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:bg,opaque_fragment:Eg,packing:wg,premultiplied_alpha_fragment:Tg,project_vertex:Ag,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Dg,shadowmap_vertex:Ng,shadowmask_pars_fragment:Ug,skinbase_vertex:Fg,skinning_pars_vertex:Og,skinning_vertex:Bg,skinnormal_vertex:zg,specularmap_fragment:Hg,specularmap_pars_fragment:kg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Vg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:qg,uv_pars_vertex:Yg,uv_vertex:Zg,worldpos_vertex:Jg,background_vert:Kg,background_frag:$g,backgroundCube_vert:jg,backgroundCube_frag:Qg,cube_vert:t_,cube_frag:e_,depth_vert:n_,depth_frag:i_,distance_vert:s_,distance_frag:r_,equirect_vert:o_,equirect_frag:a_,linedashed_vert:l_,linedashed_frag:c_,meshbasic_vert:h_,meshbasic_frag:u_,meshlambert_vert:d_,meshlambert_frag:f_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:__,meshphong_vert:x_,meshphong_frag:v_,meshphysical_vert:y_,meshphysical_frag:M_,meshtoon_vert:S_,meshtoon_frag:b_,points_vert:E_,points_frag:w_,shadow_vert:T_,shadow_frag:A_,sprite_vert:R_,sprite_frag:C_},fe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nn}},envmap:{envMap:{value:null},envMapRotation:{value:new nn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nn},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0},uvTransform:{value:new nn}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}}},gs={basic:{uniforms:yi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:dn.meshbasic_vert,fragmentShader:dn.meshbasic_frag},lambert:{uniforms:yi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:dn.meshlambert_vert,fragmentShader:dn.meshlambert_frag},phong:{uniforms:yi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dn.meshphong_vert,fragmentShader:dn.meshphong_frag},standard:{uniforms:yi([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dn.meshphysical_vert,fragmentShader:dn.meshphysical_frag},toon:{uniforms:yi([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Me(0)}}]),vertexShader:dn.meshtoon_vert,fragmentShader:dn.meshtoon_frag},matcap:{uniforms:yi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:dn.meshmatcap_vert,fragmentShader:dn.meshmatcap_frag},points:{uniforms:yi([fe.points,fe.fog]),vertexShader:dn.points_vert,fragmentShader:dn.points_frag},dashed:{uniforms:yi([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dn.linedashed_vert,fragmentShader:dn.linedashed_frag},depth:{uniforms:yi([fe.common,fe.displacementmap]),vertexShader:dn.depth_vert,fragmentShader:dn.depth_frag},normal:{uniforms:yi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:dn.meshnormal_vert,fragmentShader:dn.meshnormal_frag},sprite:{uniforms:yi([fe.sprite,fe.fog]),vertexShader:dn.sprite_vert,fragmentShader:dn.sprite_frag},background:{uniforms:{uvTransform:{value:new nn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dn.background_vert,fragmentShader:dn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nn}},vertexShader:dn.backgroundCube_vert,fragmentShader:dn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dn.cube_vert,fragmentShader:dn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dn.equirect_vert,fragmentShader:dn.equirect_frag},distance:{uniforms:yi([fe.common,fe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dn.distance_vert,fragmentShader:dn.distance_frag},shadow:{uniforms:yi([fe.lights,fe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:dn.shadow_vert,fragmentShader:dn.shadow_frag}};gs.physical={uniforms:yi([gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nn},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nn},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nn},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nn},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nn},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nn}}]),vertexShader:dn.meshphysical_vert,fragmentShader:dn.meshphysical_frag};var Ec={r:0,b:0,g:0},P_=new Fe,Rf=new nn;Rf.set(-1,0,0,0,1,0,0,0,1);function I_(i,t,e,n,s,r){let o=new Me(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(S){let P=S.isScene===!0?S.background:null;if(P&&P.isTexture){let M=S.backgroundBlurriness>0;P=t.get(P,M)}return P}function x(S){let P=!1,M=d(S);M===null?p(o,a):M&&M.isColor&&(p(M,1),P=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?e.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(S,P){let M=d(P);M&&M.isCubeTexture?(c===void 0&&(c=new li(new ks(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:mr(gs.backgroundCube.uniforms),vertexShader:gs.backgroundCube.vertexShader,fragmentShader:gs.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,D,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rf),c.material.toneMapped=xn.getTransfer(M.colorSpace)!==Rn,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new li(new Vs(2,2),new Zi({name:"BackgroundMaterial",uniforms:mr(gs.background.uniforms),vertexShader:gs.background.vertexShader,fragmentShader:gs.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=xn.getTransfer(M.colorSpace)!==Rn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,P){S.getRGB(Ec,jh(i)),e.buffers.color.setClear(Ec.r,Ec.g,Ec.b,P,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,P=1){o.set(S),a=P,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:x,addToRenderList:A,dispose:m}}function L_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(Q,it,gt,$,ut){let vt=!1,dt=f(Q,$,gt,it);r!==dt&&(r=dt,c(r.object)),vt=d(Q,$,gt,ut),vt&&x(Q,$,gt,ut),ut!==null&&t.update(ut,i.ELEMENT_ARRAY_BUFFER),(vt||o)&&(o=!1,M(Q,it,gt,$),ut!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function l(){return i.createVertexArray()}function c(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function f(Q,it,gt,$){let ut=$.wireframe===!0,vt=n[it.id];vt===void 0&&(vt={},n[it.id]=vt);let dt=Q.isInstancedMesh===!0?Q.id:0,Dt=vt[dt];Dt===void 0&&(Dt={},vt[dt]=Dt);let ft=Dt[gt.id];ft===void 0&&(ft={},Dt[gt.id]=ft);let At=ft[ut];return At===void 0&&(At=u(l()),ft[ut]=At),At}function u(Q){let it=[],gt=[],$=[];for(let ut=0;ut<e;ut++)it[ut]=0,gt[ut]=0,$[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:it,enabledAttributes:gt,attributeDivisors:$,object:Q,attributes:{},index:null}}function d(Q,it,gt,$){let ut=r.attributes,vt=it.attributes,dt=0,Dt=gt.getAttributes();for(let ft in Dt)if(Dt[ft].location>=0){let Ct=ut[ft],ve=vt[ft];if(ve===void 0&&(ft==="instanceMatrix"&&Q.instanceMatrix&&(ve=Q.instanceMatrix),ft==="instanceColor"&&Q.instanceColor&&(ve=Q.instanceColor)),Ct===void 0||Ct.attribute!==ve||ve&&Ct.data!==ve.data)return!0;dt++}return r.attributesNum!==dt||r.index!==$}function x(Q,it,gt,$){let ut={},vt=it.attributes,dt=0,Dt=gt.getAttributes();for(let ft in Dt)if(Dt[ft].location>=0){let Ct=vt[ft];Ct===void 0&&(ft==="instanceMatrix"&&Q.instanceMatrix&&(Ct=Q.instanceMatrix),ft==="instanceColor"&&Q.instanceColor&&(Ct=Q.instanceColor));let ve={};ve.attribute=Ct,Ct&&Ct.data&&(ve.data=Ct.data),ut[ft]=ve,dt++}r.attributes=ut,r.attributesNum=dt,r.index=$}function A(){let Q=r.newAttributes;for(let it=0,gt=Q.length;it<gt;it++)Q[it]=0}function p(Q){m(Q,0)}function m(Q,it){let gt=r.newAttributes,$=r.enabledAttributes,ut=r.attributeDivisors;gt[Q]=1,$[Q]===0&&(i.enableVertexAttribArray(Q),$[Q]=1),ut[Q]!==it&&(i.vertexAttribDivisor(Q,it),ut[Q]=it)}function S(){let Q=r.newAttributes,it=r.enabledAttributes;for(let gt=0,$=it.length;gt<$;gt++)it[gt]!==Q[gt]&&(i.disableVertexAttribArray(gt),it[gt]=0)}function P(Q,it,gt,$,ut,vt,dt){dt===!0?i.vertexAttribIPointer(Q,it,gt,ut,vt):i.vertexAttribPointer(Q,it,gt,$,ut,vt)}function M(Q,it,gt,$){A();let ut=$.attributes,vt=gt.getAttributes(),dt=it.defaultAttributeValues;for(let Dt in vt){let ft=vt[Dt];if(ft.location>=0){let At=ut[Dt];if(At===void 0&&(Dt==="instanceMatrix"&&Q.instanceMatrix&&(At=Q.instanceMatrix),Dt==="instanceColor"&&Q.instanceColor&&(At=Q.instanceColor)),At!==void 0){let Ct=At.normalized,ve=At.itemSize,Oe=t.get(At);if(Oe===void 0)continue;let St=Oe.buffer,ce=Oe.type,we=Oe.bytesPerElement,Ne=ce===i.INT||ce===i.UNSIGNED_INT||At.gpuType===Bl;if(At.isInterleavedBufferAttribute){let re=At.data,Se=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Pn=At.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Ge=0;Ge<ft.locationSize;Ge++)m(ft.location+Ge,re.meshPerAttribute);Q.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ge=0;Ge<ft.locationSize;Ge++)p(ft.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,St);for(let Ge=0;Ge<ft.locationSize;Ge++)P(ft.location+Ge,ve/ft.locationSize,ce,Ct,Se*we,(Pn+ve/ft.locationSize*Ge)*we,Ne)}else{if(At.isInstancedBufferAttribute){for(let re=0;re<ft.locationSize;re++)m(ft.location+re,At.meshPerAttribute);Q.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let re=0;re<ft.locationSize;re++)p(ft.location+re);i.bindBuffer(i.ARRAY_BUFFER,St);for(let re=0;re<ft.locationSize;re++)P(ft.location+re,ve/ft.locationSize,ce,Ct,ve*we,ve/ft.locationSize*re*we,Ne)}}else if(dt!==void 0){let Ct=dt[Dt];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(ft.location,Ct);break;case 3:i.vertexAttrib3fv(ft.location,Ct);break;case 4:i.vertexAttrib4fv(ft.location,Ct);break;default:i.vertexAttrib1fv(ft.location,Ct)}}}}S()}function N(){j();for(let Q in n){let it=n[Q];for(let gt in it){let $=it[gt];for(let ut in $){let vt=$[ut];for(let dt in vt)h(vt[dt].object),delete vt[dt];delete $[ut]}}delete n[Q]}}function D(Q){if(n[Q.id]===void 0)return;let it=n[Q.id];for(let gt in it){let $=it[gt];for(let ut in $){let vt=$[ut];for(let dt in vt)h(vt[dt].object),delete vt[dt];delete $[ut]}}delete n[Q.id]}function _(Q){for(let it in n){let gt=n[it];for(let $ in gt){let ut=gt[$];if(ut[Q.id]===void 0)continue;let vt=ut[Q.id];for(let dt in vt)h(vt[dt].object),delete vt[dt];delete ut[Q.id]}}}function R(Q){for(let it in n){let gt=n[it],$=Q.isInstancedMesh===!0?Q.id:0,ut=gt[$];if(ut!==void 0){for(let vt in ut){let dt=ut[vt];for(let Dt in dt)h(dt[Dt].object),delete dt[Dt];delete ut[vt]}delete gt[$],Object.keys(gt).length===0&&delete n[it]}}}function j(){k(),o=!0,r!==s&&(r=s,c(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:j,resetDefaultState:k,dispose:N,releaseStatesOfGeometry:D,releaseStatesOfObject:R,releaseStatesOfProgram:_,initAttributes:A,enableAttribute:p,disableUnusedAttributes:S}}function D_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function N_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==os&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let R=_===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ci&&_!==Ji&&!R&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:A,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:M,maxSamples:N,samples:D}}function U_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new nn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,A=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,P=S*4,M=m.clippingState||null;l.value=M,M=h(x,u,P,d);for(let N=0;N!==P;++N)M[N]=e[N];m.clippingState=M,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,x){let A=f!==null?f.length:0,p=null;if(A!==0){if(p=l.value,x!==!0||p===null){let m=d+A*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let P=0,M=d;P!==A;++P,M+=4)o.copy(f[P]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,p}}var xa=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ai,blending:hr});r.uniforms.tEquirect.value=e;let o=new li(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=oi),new eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},of=256,F_=3,O_=20,Cf=256,Pf=16,B_=3,z_=new W,H_=new Me,co=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new li(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=z_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,A=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(t.background=l.getClearColor(H_));let p=new eo(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,t.background=A,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(of,Jh(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===ro?this._setSize(t.image.length===0?of:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=af(t,!1,!1),n=Math.log2(t)-F_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=af(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===ro?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k_(),this._integrationMaterial=G_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-B_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Cf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function af(i,t,e){return new xa(i,{minFilter:ss,generateMipmaps:t,type:rs,colorSpace:Io,depthBuffer:e})}function va(i,t,e){return new Zi({name:i,uniforms:t,vertexShader:dn.cube_vert,fragmentShader:e,side:Ai,blending:hr,depthTest:!1,depthWrite:!1})}function k_(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cf}u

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
	`)}function G_(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pf}},`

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
	`)}function V_(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O_}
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
	`)}function lf(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cf(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===oo||d===Fl)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let A=new xa(x.height);return A.fromEquirectangularTexture(i,u),t.set(u,A),u.addEventListener("dispose",c),a(A.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===oo||d===Fl,A=d===dr||d===ro;if(x||A){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new co(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return x&&S&&S.height>0||A&&S&&l(S)?(n===null&&(n=new co(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===oo?u.mapping=dr:d===Fl&&(u.mapping=ro),u}function l(u){let d=0,x=6;for(let A=0;A<x;A++)u[A]!==void 0&&d++;return d===x}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function X_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wo("WebGLRenderer: "+n+" extension not supported."),s}}}function q_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let A=r.get(x);A&&(t.remove(A),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,A){return s[A.id]!==void 0||(A.addEventListener("dispose",a),s[A.id]=new WeakRef(A),o.register(A,A.id,A),e.memory.geometries++),A}function h(x){let A=x.attributes;for(let p in A)t.update(A[p],i.ARRAY_BUFFER)}function f(x){let A=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let S=A!==null?A.array.length:p.array.length/3-1,P=p.count>=65535?Fo:Uo,M=new P(Math.ceil(S/3)*6,1),N=M.array;if(A!==null){let _=A.array;m=A.version;for(let R=0,j=0;R<S;R+=3){let k=_[R+0],Q=_[R+1],it=_[R+2];N[j++]=k,N[j++]=Q,N[j++]=Q,N[j++]=it,N[j++]=it,N[j++]=k}}else{m=p.version;for(let _=0,R=0;_<S;_+=3){let j=_+0,k=_+1,Q=_+2;N[R++]=j,N[R++]=k,N[R++]=k,N[R++]=Q,N[R++]=Q,N[R++]=j}}M.version=m;let D=r.get(x);D&&t.remove(D),r.set(x,M)}function u(x){let A=r.get(x);if(A){let p=x.index;p!==null&&A.version<p.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let A=s[x].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Y_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let A=0;for(let p=0;p<d;p++)A+=u[p];e.update(A,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Z_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J_(i,t,e){let n=new WeakMap,s=new Bn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let j=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",j)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],P=0;d===!0&&(P=1),x===!0&&(P=2),A===!0&&(P=3);let M=a.attributes.position.count*P,N=1;M>t.maxTextureSize&&(N=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*N*4*f),_=new No(D,M,N,f);_.type=Ji,_.needsUpdate=!0;let R=P*4;for(let k=0;k<f;k++){let Q=p[k],it=m[k],gt=S[k],$=M*N*4*k;for(let ut=0;ut<Q.count;ut++){let vt=ut*R;d===!0&&(s.fromBufferAttribute(Q,ut),D[$+vt+0]=s.x,D[$+vt+1]=s.y,D[$+vt+2]=s.z,D[$+vt+3]=0),x===!0&&(s.fromBufferAttribute(it,ut),D[$+vt+4]=s.x,D[$+vt+5]=s.y,D[$+vt+6]=s.z,D[$+vt+7]=0),A===!0&&(s.fromBufferAttribute(gt,ut),D[$+vt+8]=s.x,D[$+vt+9]=s.y,D[$+vt+10]=s.z,D[$+vt+11]=gt.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new Ft(M,N)},n.set(a,u),a.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let A=0;A<c.length;A++)d+=c[A];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function K_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var $_={[Ph]:"LINEAR_TONE_MAPPING",[Ih]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Dh]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[la]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function j_(i,t,e,n,s,r){let o=new Ti(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new pn;h.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Re([0,2,0,0,2,0],2));let f=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new li(h,f),d=new ra(-1,1,1,-1,0,1),x=null,A=null,p=!1,m,S=null,P=[],M=!1;this.setSize=function(N,D){o.setSize(N,D),a!==null&&a.setSize(N,D),l!==null&&l.setSize(N,D);for(let _=0;_<P.length;_++){let R=P[_];R.setSize&&R.setSize(N,D)}},this.setEffects=function(N){P=N,M=P.length>0&&P[0].isRenderPass===!0;let D=o.width,_=o.height;P.length>0&&a===null&&(a=new Ti(D,_,{type:rs,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(D,_,{type:rs,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&P.some(j=>j.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new is(D,_),r===!0&&(c.format=Ps,c.type=fr)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let j=0;j<P.length;j++){let k=P[j];k.setSize&&k.setSize(D,_),R&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(N,D){if(p||N.toneMapping===ps&&P.length===0)return!1;if(S=D,D!==null){let _=D.width,R=D.height;(o.width!==_||o.height!==R)&&this.setSize(_,R)}return M===!1&&N.setRenderTarget(o),m=N.toneMapping,N.toneMapping=ps,!0},this.hasRenderPass=function(){return M},this.end=function(N,D){N.toneMapping=m,p=!0;let _=o,R=a;for(let j=0;j<P.length;j++){let k=P[j];k.enabled!==!1&&(k.render(N,R,_,D),k.needsSwap!==!1&&(_=R,R=R===a?l:a))}if(x!==N.outputColorSpace||A!==N.toneMapping){x=N.outputColorSpace,A=N.toneMapping,f.defines={},xn.getTransfer(x)===Rn&&(f.defines.SRGB_TRANSFER="");let j=$_[A];j&&(f.defines[j]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,N.setRenderTarget(S),N.render(u,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var If=new ai,Lf=new is(1,1),Df=new zo(1),Nf=new No,Uf=new fl,Ff=new Bo,hf=[],uf=[],df=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ti(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ei(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ac(i,t){let e=uf[t];e===void 0&&(e=new Int32Array(t),uf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;i.uniform2fv(this.addr,t),ei(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;i.uniform3fv(this.addr,t),ei(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;i.uniform4fv(this.addr,t),ei(e,t)}}function ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ti(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,n))return;pf.set(n),i.uniformMatrix2fv(this.addr,!1,pf),ei(e,n)}}function sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ti(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,n))return;ff.set(n),i.uniformMatrix3fv(this.addr,!1,ff),ei(e,n)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ti(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),ei(e,n)}}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;i.uniform2iv(this.addr,t),ei(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;i.uniform3iv(this.addr,t),ei(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;i.uniform4iv(this.addr,t),ei(e,t)}}function hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;i.uniform2uiv(this.addr,t),ei(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;i.uniform3uiv(this.addr,t),ei(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;i.uniform4uiv(this.addr,t),ei(e,t)}}function Rc(i){return i.version===0&&(i.compareFunction=Xh,i.needsUpdate=!0),i}function px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Lf):r=If,e.setTexture2D(t||r,s)}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uf,s)}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(Df):r=Ff,e.setTextureCube(t||r,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nf,s)}function xx(i){switch(i){case 5126:return Q_;case 35664:return tx;case 35665:return ex;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return _x}}function vx(i,t){i.uniform1fv(this.addr,t)}function yx(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function Mx(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function Sx(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function bx(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ex(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wx(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tx(i,t){i.uniform1iv(this.addr,t)}function Ax(i,t){i.uniform2iv(this.addr,t)}function Rx(i,t){i.uniform3iv(this.addr,t)}function Cx(i,t){i.uniform4iv(this.addr,t)}function Px(i,t){i.uniform1uiv(this.addr,t)}function Ix(i,t){i.uniform2uiv(this.addr,t)}function Lx(i,t){i.uniform3uiv(this.addr,t)}function Dx(i,t){i.uniform4uiv(this.addr,t)}function Nx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ti(n,r)||(i.uniform1iv(this.addr,r),ei(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rc(Lf):o=If;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ux(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ti(n,r)||(i.uniform1iv(this.addr,r),ei(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uf,r[o])}function Fx(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ti(n,r)||(i.uniform1iv(this.addr,r),ei(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rc(Df):o=Ff;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ox(i,t,e){let n=this.cache,s=t.length,r=Ac(e,s);ti(n,r)||(i.uniform1iv(this.addr,r),ei(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nf,r[o])}function Bx(i){switch(i){case 5126:return vx;case 35664:return yx;case 35665:return Mx;case 35666:return Sx;case 35674:return bx;case 35675:return Ex;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}var su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xx(e.type)}},ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bx(e.type)}},ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nu=/(\w+)(\])?(\[|\.)?/g;function mf(i,t){i.seq.push(t),i.map[t.id]=t}function zx(i,t,e){let n=i.name,s=n.length;for(nu.lastIndex=0;;){let r=nu.exec(n),o=nu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mf(e,c===void 0?new su(a,i,t):new ru(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ou(a),mf(e,f)),e=f}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);zx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hx=37297,kx=0;function Gx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var _f=new nn;function Vx(i){xn._getMatrix(_f,xn.workingColorSpace,i);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(i)){case Lo:return[t,"LinearTransferOETF"];case Rn:return[t,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Gx(i.getShaderSource(t),a)}else return r}function Wx(i,t){let e=Vx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xx={[Ph]:"Linear",[Ih]:"Reinhard",[Lh]:"Cineon",[Dh]:"ACESFilmic",[Uh]:"AgX",[la]:"Neutral",[Nh]:"Custom"};function qx(i,t){let e=Xx[t];return e===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new W;function Yx(){xn.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Jx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _a(i){return i!==""}function vf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $x=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(i){return i.replace($x,jx)}function jx(i,t){let e=dn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return au(e)}var Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(i){return i.replace(Qx,t1)}function t1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var e1={[aa]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function n1(i){return e1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i1={[ro]:"ENVMAP_MODE_REFRACTION"};function s1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r1={[Ch]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function o1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r1[i.combine]||"ENVMAP_BLENDING_NONE"}function a1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=n1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s1(e),f=o1(e),u=Zx(e),d=Jx(r),x=s.createProgram(),A,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),p.length>0&&(p+=`
`)):(A=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),p=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?dn.tonemapping_pars_fragment:"",e.toneMapping!==ps?qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",dn.colorspace_pars_fragment,Wx("linearToOutputTexel",e.outputColorSpace),Yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),o=au(o),o=vf(o,e),o=yf(o,e),a=au(a),a=vf(a,e),a=yf(a,e),o=Mf(o),a=Mf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+A+o,P=m+p+a,M=gf(s,s.VERTEX_SHADER,S),N=gf(s,s.FRAGMENT_SHADER,P);s.attachShader(x,M),s.attachShader(x,N),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(k){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(x)||"",it=s.getShaderInfoLog(M)||"",gt=s.getShaderInfoLog(N)||"",$=Q.trim(),ut=it.trim(),vt=gt.trim(),dt=!0,Dt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(dt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,N);else{let ft=xf(s,M,"vertex"),At=xf(s,N,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+$+`
`+ft+`
`+At)}else $!==""?Ye("WebGLProgram: Program Info Log:",$):(ut===""||vt==="")&&(Dt=!1);Dt&&(k.diagnostics={runnable:dt,programLog:$,vertexShader:{log:ut,prefix:A},fragmentShader:{log:vt,prefix:p}})}s.deleteShader(M),s.deleteShader(N),_=new lo(s,x),R=Kx(s,x)}let _;this.getUniforms=function(){return _===void 0&&D(this),_};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(x,Hx)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=N,this}var l1=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cu(t),e.set(t,n)),n}},cu=class{constructor(t){this.id=l1++,this.code=t,this.usedTimes=0}};function c1(i){return i===js||i===pa||i===ma}function h1(i,t,e,n,s,r){let o=new Zr,a=new lu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,R,j,k,Q,it){let gt=k.fog,$=Q.geometry,ut=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?k.environment:null,vt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,dt=t.get(_.envMap||ut,vt),Dt=u[_.type],ft=n.precision;_.precision!==null&&(ft=n.getMaxPrecision(_.precision),ft!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",ft,"instead."));let At=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=At!==void 0?At.length:0,ve=0;$.morphAttributes.position!==void 0&&(ve=1),$.morphAttributes.normal!==void 0&&(ve=2),$.morphAttributes.color!==void 0&&(ve=3);let Oe,St,ce,we;if(Dt){let C=gs[Dt];Oe=C.vertexShader,St=C.fragmentShader}else{Oe=_.vertexShader,St=_.fragmentShader;let C=a.getVertexShaderStage(_),Be=a.getFragmentShaderStage(_);a.update(_,C,Be),ce=C.id,we=Be.id}let Ne=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Se=Q.isInstancedMesh===!0,Pn=Q.isBatchedMesh===!0,Ge=!!_.map,je=!!_.matcap,an=!!dt,Pt=an&&dt.isPMREMTexture===!0,Jt=!!_.aoMap,te=!!_.lightMap,ye=!!_.bumpMap&&_.wireframe===!1,$t=!!_.normalMap,tn=!!_.displacementMap,Ue=!!_.emissiveMap,fn=!!_.metalnessMap,hn=!!_.roughnessMap,Mn=_.anisotropy>0,tt=_.clearcoat>0,Vn=_.diffuseRoughness>0,ot=_.dispersion>0,Ut=_.retroreflectivity>0,yt=_.iridescence>0,In=_.sheen>0,ke=_.transmission>0,Bt=Mn&&!!_.anisotropyMap,B=tt&&!!_.clearcoatMap,b=tt&&!!_.clearcoatNormalMap,at=tt&&!!_.clearcoatRoughnessMap,kt=Vn&&!!_.diffuseRoughnessMap,Rt=yt&&!!_.iridescenceMap,Yt=yt&&!!_.iridescenceThicknessMap,ie=In&&!!_.sheenColorMap,bt=In&&!!_.sheenRoughnessMap,wt=!!_.specularMap,Zt=!!_.specularColorMap,K=!!_.specularIntensityMap,Et=ke&&!!_.transmissionMap,Mt=ke&&!!_.thicknessMap,jt=!!_.gradientMap,Xt=!!_.alphaMap,ee=_.alphaTest>0,Le=!!_.alphaHash,sn=!!_.extensions,zt=ps;_.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(zt=i.toneMapping);let he=Pt?dt.isCompressedCubeTexture?dt.image[0].mipmaps:dt.mipmaps:null,_e={shaderID:Dt,shaderType:_.type,shaderName:_.name,vertexShader:Oe,fragmentShader:St,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ft,batching:Pn,batchingColor:Pn&&Q._colorsTexture!==null,instancing:Se,instancingColor:Se&&Q.instanceColor!==null,instancingMorph:Se&&Q.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:je,envMap:an,envMapMode:an&&dt.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?he.length-1:null,envMapSize:Pt?he[0].width:null,aoMap:Jt,lightMap:te,bumpMap:ye,normalMap:$t,displacementMap:tn,emissiveMap:Ue,normalMapObjectSpace:$t&&_.normalMapType===Od,normalMapTangentSpace:$t&&_.normalMapType===Sc,packedNormalMap:$t&&_.normalMapType===Sc&&c1(_.normalMap.format),metalnessMap:fn,roughnessMap:hn,anisotropy:Mn,anisotropyMap:Bt,clearcoat:tt,clearcoatMap:B,clearcoatNormalMap:b,clearcoatRoughnessMap:at,diffuseRoughness:Vn,diffuseRoughnessMap:kt,dispersion:ot,retroreflection:Ut,iridescence:yt,iridescenceMap:Rt,iridescenceThicknessMap:Yt,sheen:In,sheenColorMap:ie,sheenRoughnessMap:bt,specularMap:wt,specularColorMap:Zt,specularIntensityMap:K,transmission:ke,transmissionMap:Et,thicknessMap:Mt,gradientMap:jt,opaque:_.transparent===!1&&_.blending===so&&_.alphaToCoverage===!1,alphaMap:Xt,alphaTest:ee,alphaHash:Le,combine:_.combine,mapUv:Ge&&d(_.map.channel),aoMapUv:Jt&&d(_.aoMap.channel),lightMapUv:te&&d(_.lightMap.channel),bumpMapUv:ye&&d(_.bumpMap.channel),normalMapUv:$t&&d(_.normalMap.channel),displacementMapUv:tn&&d(_.displacementMap.channel),emissiveMapUv:Ue&&d(_.emissiveMap.channel),metalnessMapUv:fn&&d(_.metalnessMap.channel),roughnessMapUv:hn&&d(_.roughnessMap.channel),anisotropyMapUv:Bt&&d(_.anisotropyMap.channel),clearcoatMapUv:B&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:kt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Rt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:bt&&d(_.sheenRoughnessMap.channel),specularMapUv:wt&&d(_.specularMap.channel),specularColorMapUv:Zt&&d(_.specularColorMap.channel),specularIntensityMapUv:K&&d(_.specularIntensityMap.channel),transmissionMapUv:Et&&d(_.transmissionMap.channel),thicknessMapUv:Mt&&d(_.thicknessMap.channel),alphaMapUv:Xt&&d(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&($t||Mn),vertexNormals:!!$.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!$.attributes.uv&&(Ge||Xt),fog:!!gt,useFog:_.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||$.attributes.normal===void 0&&$t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:ve,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:it.filter(C=>C.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&xn.getTransfer(_.map.colorSpace)===Rn,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&xn.getTransfer(_.emissiveMap.colorSpace)===Rn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pi,flipSided:_.side===Ai,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:sn&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(sn&&_.extensions.multiDraw===!0||Pn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function A(_){let R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(let j in _.defines)R.push(j),R.push(_.defines[j]);return _.isRawShaderMaterial===!1&&(p(R,_),m(R,_),R.push(i.outputColorSpace)),R.push(_.customProgramCacheKey),R.join()}function p(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapPMREM),_.push(R.envMapMaxLod),_.push(R.envMapSize),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.diffuseRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbes),_.push(R.numLightProbeGrids),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function m(_,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let R=u[_.type],j;if(R){let k=gs[R];j=nf.clone(k.uniforms)}else j=_.uniforms;return j}function P(_,R){let j=h.get(R);return j!==void 0?++j.usedTimes:(j=new a1(i,R,_,s),c.push(j),h.set(R,j)),j}function M(_){if(--_.usedTimes===0){let R=c.indexOf(_);c[R]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function N(_){a.remove(_)}function D(){a.dispose()}return{getParameters:x,getProgramCacheKey:A,getUniforms:S,acquireProgram:P,releaseProgram:M,releaseShaderCache:N,programs:c,dispose:D}}function u1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ef(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,x,A,p,m){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:d,material:x,materialVariant:o(u),groupOrder:A,renderOrder:u.renderOrder,z:p,group:m},i[t]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=x,S.materialVariant=o(u),S.groupOrder=A,S.renderOrder=u.renderOrder,S.z=p,S.group=m),t++,S}function l(u,d,x,A,p,m,S){S.reversedDepth===!0&&(p=-p);let P=a(u,d,x,A,p,m);x.transmission>0?n.push(P):x.transparent===!0?s.push(P):e.push(P)}function c(u,d,x,A,p,m){let S=a(u,d,x,A,p,m);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,d){e.length>1&&e.sort(u||d1),n.length>1&&n.sort(d||bf),s.length>1&&s.sort(d||bf)}function f(){for(let u=t,d=i.length;u<d;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function f1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ef,i.set(n,[o])):s>=r.length?(o=new Ef,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Me};break;case"SpotLight":e={position:new W,direction:new W,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function m1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g1=0;function _1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x1(i){let t=new p1,e=m1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new Fe,o=new Fe;function a(c){let h=0,f=0,u=0;for(let it=0;it<9;it++)n.probe[it].set(0,0,0);let d=0,x=0,A=0,p=0,m=0,S=0,P=0,M=0,N=0,D=0,_=0,R=0,j=0,k=0;c.sort(_1);for(let it=0,gt=c.length;it<gt;it++){let $=c[it],ut=$.color,vt=$.intensity,dt=$.distance,Dt=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===js?Dt=$.shadow.map.texture:Dt=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)h+=ut.r*vt,f+=ut.g*vt,u+=ut.b*vt;else if($.isLightProbe){for(let ft=0;ft<9;ft++)n.probe[ft].addScaledVector($.sh.coefficients[ft],vt);k++}else if($.isSunLight){let ft=t.get($);if(ft.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let At=$.shadow,Ct=e.get($);Ct.shadowIntensity=At.intensity,Ct.shadowBias=At.bias,Ct.shadowNormalBias=At.normalBias,Ct.shadowRadius=At.radius,Ct.shadowMapSize.copy(At.mapSize).multiply(At.getFrameExtents()),n.sunShadow[x]=Ct,n.sunShadowMap[x]=Dt;let ve=At.getViewportCount();for(let Oe=0;Oe<ve;Oe++)n.sunShadowMatrix[A+Oe]=At.getMatrix(Oe),n.sunShadowCascade[A+Oe]=At._cascadeData[Oe];A+=ve,x++}n.sun[d]=ft,d++}else if($.isDirectionalLight){let ft=t.get($);if(ft.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let At=$.shadow,Ct=e.get($);Ct.shadowIntensity=At.intensity,Ct.shadowBias=At.bias,Ct.shadowNormalBias=At.normalBias,Ct.shadowRadius=At.radius,Ct.shadowMapSize=At.mapSize,n.directionalShadow[p]=Ct,n.directionalShadowMap[p]=Dt,n.directionalShadowMatrix[p]=$.shadow.matrix,N++}n.directional[p]=ft,p++}else if($.isSpotLight){let ft=t.get($);ft.position.setFromMatrixPosition($.matrixWorld),ft.color.copy(ut).multiplyScalar(vt),ft.distance=dt,ft.coneCos=Math.cos($.angle),ft.penumbraCos=Math.cos($.angle*(1-$.penumbra)),ft.decay=$.decay,n.spot[S]=ft;let At=$.shadow;if($.map&&(n.spotLightMap[R]=$.map,R++,At.updateMatrices($),$.castShadow&&j++),n.spotLightMatrix[S]=At.matrix,$.castShadow){let Ct=e.get($);Ct.shadowIntensity=At.intensity,Ct.shadowBias=At.bias,Ct.shadowNormalBias=At.normalBias,Ct.shadowRadius=At.radius,Ct.shadowMapSize=At.mapSize,n.spotShadow[S]=Ct,n.spotShadowMap[S]=Dt,_++}S++}else if($.isRectAreaLight){let ft=t.get($);ft.color.copy(ut).multiplyScalar(vt),ft.halfWidth.set($.width*.5,0,0),ft.halfHeight.set(0,$.height*.5,0),n.rectArea[P]=ft,P++}else if($.isPointLight){let ft=t.get($);if(ft.color.copy($.color).multiplyScalar($.intensity),ft.distance=$.distance,ft.decay=$.decay,$.castShadow){let At=$.shadow,Ct=e.get($);Ct.shadowIntensity=At.intensity,Ct.shadowBias=At.bias,Ct.shadowNormalBias=At.normalBias,Ct.shadowRadius=At.radius,Ct.shadowMapSize=At.mapSize,Ct.shadowCameraNear=At.camera.near,Ct.shadowCameraFar=At.camera.far,n.pointShadow[m]=Ct,n.pointShadowMap[m]=Dt,n.pointShadowMatrix[m]=$.shadow.matrix,D++}n.point[m]=ft,m++}else if($.isHemisphereLight){let ft=t.get($);ft.skyColor.copy($.color).multiplyScalar(vt),ft.groundColor.copy($.groundColor).multiplyScalar(vt),n.hemi[M]=ft,M++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let Q=n.hash;(Q.sunLength!==d||Q.directionalLength!==p||Q.pointLength!==m||Q.spotLength!==S||Q.rectAreaLength!==P||Q.hemiLength!==M||Q.numSunShadows!==x||Q.numDirectionalShadows!==N||Q.numPointShadows!==D||Q.numSpotShadows!==_||Q.numSpotMaps!==R||Q.numLightProbes!==k)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=P,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+R-j,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=j,n.numLightProbes=k,Q.sunLength=d,Q.directionalLength=p,Q.pointLength=m,Q.spotLength=S,Q.rectAreaLength=P,Q.hemiLength=M,Q.numSunShadows=x,Q.numDirectionalShadows=N,Q.numPointShadows=D,Q.numSpotShadows=_,Q.numSpotMaps=R,Q.numLightProbes=k,n.version=g1++)}function l(c,h){let f=0,u=0,d=0,x=0,A=0,p=0,m=h.matrixWorldInverse;for(let S=0,P=c.length;S<P;S++){let M=c[S];if(M.isSunLight){let N=n.sun[f];N.direction.setFromMatrixPosition(M.matrixWorld),N.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let N=n.directional[u];N.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),u++}else if(M.isSpotLight){let N=n.spot[x];N.position.setFromMatrixPosition(M.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let N=n.rectArea[A];N.position.setFromMatrixPosition(M.matrixWorld),N.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),N.halfWidth.set(M.width*.5,0,0),N.halfHeight.set(0,M.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),A++}else if(M.isPointLight){let N=n.point[d];N.position.setFromMatrixPosition(M.matrixWorld),N.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let N=n.hemi[p];N.direction.setFromMatrixPosition(M.matrixWorld),N.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function wf(i){let t=new x1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function v1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wf(i),t.set(s,[a])):r>=o.length?(a=new wf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M1=`uniform sampler2D shadow_pass;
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
}`,S1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],b1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Tf=new Fe,ga=new W,iu=new W;function E1(i,t,e){let n=new Hs,s=new Ft,r=new Ft,o=new Bn,a=new Ws,l=new bl,c={},h=e.maxTextureSize,f={[$s]:Ai,[Ai]:$s,[pi]:pi},u=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:y1,fragmentShader:M1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new pn;x.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new li(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let m=this.type;this.render=function(D,_,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;this.type===pd&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let j=i.getRenderTarget(),k=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),it=i.state;it.setBlending(hr),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let gt=m!==this.type;gt&&_.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(ut=>ut.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,ut=D.length;$<ut;$++){let vt=D[$],dt=vt.shadow;if(dt===void 0){Ye("WebGLShadowMap:",vt,"has no shadow.");continue}if(dt.autoUpdate===!1&&dt.needsUpdate===!1)continue;s.copy(dt.mapSize);let Dt=dt.getFrameExtents();s.multiply(Dt),r.copy(dt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Dt.x),s.x=r.x*Dt.x,dt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Dt.y),s.y=r.y*Dt.y,dt.mapSize.y=r.y));let ft=i.state.buffers.depth.getReversed();if(dt.camera._reversedDepth=ft,dt.map===null||gt===!0){if(dt.map!==null&&(dt.map.depthTexture!==null&&(dt.map.depthTexture.dispose(),dt.map.depthTexture=null),dt.map.dispose()),this.type===io){if(vt.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}dt.map=new Ti(s.x,s.y,{format:js,type:rs,minFilter:oi,magFilter:oi,generateMipmaps:!1}),dt.map.texture.name=vt.name+".shadowMap",dt.map.depthTexture=new is(s.x,s.y,Ji),dt.map.depthTexture.name=vt.name+".shadowMapDepth",dt.map.depthTexture.format=As,dt.map.depthTexture.compareFunction=null,dt.map.depthTexture.minFilter=Wn,dt.map.depthTexture.magFilter=Wn}else vt.isPointLight?(dt.map=new xa(s.x),dt.map.depthTexture=new zo(s.x,Hi)):(dt.map=new Ti(s.x,s.y),dt.map.depthTexture=new is(s.x,s.y,Hi)),dt.map.depthTexture.name=vt.name+".shadowMap",dt.map.depthTexture.format=As,this.type===aa?(dt.map.depthTexture.compareFunction=ft?Wh:Vh,dt.map.depthTexture.minFilter=oi,dt.map.depthTexture.magFilter=oi):(dt.map.depthTexture.compareFunction=null,dt.map.depthTexture.minFilter=Wn,dt.map.depthTexture.magFilter=Wn);dt.camera.updateProjectionMatrix()}dt.map.isWebGLCubeRenderTarget!==!0&&(dt.map.width!==s.x||dt.map.height!==s.y)&&dt.map.setSize(s.x,s.y);let At=dt.map.isWebGLCubeRenderTarget?6:dt.getViewportCount();vt.isPointLight!==!0&&dt.updateMatrices(vt,R);let Ct=(dt.camera.layers.mask&4294967294)!==0?dt.camera.layers:R.layers;for(let ve=0;ve<At;ve++){let Oe=dt.getCamera(ve);if(vt.isPointLight){let St=dt.camera,ce=dt.matrix,we=vt.distance||St.far;we!==St.far&&(St.far=we,St.updateProjectionMatrix()),ga.setFromMatrixPosition(vt.matrixWorld),St.position.copy(ga),iu.copy(St.position),iu.add(S1[ve]),St.up.copy(b1[ve]),St.lookAt(iu),St.updateMatrixWorld(),ce.makeTranslation(-ga.x,-ga.y,-ga.z),Tf.multiplyMatrices(St.projectionMatrix,St.matrixWorldInverse),dt._frustum.setFromProjectionMatrix(Tf,St.coordinateSystem,St.reversedDepth)}if(dt.map.isWebGLCubeRenderTarget)i.setRenderTarget(dt.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(dt.map),i.clear());let St=dt.getViewport(ve);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),it.viewport(o)}n=dt.getFrustum(ve),M(_,R,Oe,vt,Ct,this.type)}dt.isPointLightShadow!==!0&&this.type===io&&S(dt,R),dt.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(j,k,Q)};function S(D,_){let R=t.update(A);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null?D.mapPass=new Ti(s.x,s.y,{format:js,type:rs}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),u.uniforms.shadow_pass.value=D.map.depthTexture,u.uniforms.resolution.value.set(D.map.width,D.map.height),u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(_,null,R,u,A,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(_,null,R,d,A,null)}function P(D,_,R,j){let k=null,Q=R.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(Q!==void 0)k=Q;else if(k=R.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let it=k.uuid,gt=_.uuid,$=c[it];$===void 0&&($={},c[it]=$);let ut=$[gt];ut===void 0&&(ut=k.clone(),$[gt]=ut,_.addEventListener("dispose",N)),k=ut}if(k.visible=_.visible,k.wireframe=_.wireframe,j===io?k.side=_.shadowSide!==null?_.shadowSide:_.side:k.side=_.shadowSide!==null?_.shadowSide:f[_.side],k.alphaMap=_.alphaMap,k.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,k.map=_.map,k.clipShadows=_.clipShadows,k.clippingPlanes=_.clippingPlanes,k.clipIntersection=_.clipIntersection,k.displacementMap=_.displacementMap,k.displacementScale=_.displacementScale,k.displacementBias=_.displacementBias,k.wireframeLinewidth=_.wireframeLinewidth,k.linewidth=_.linewidth,R.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let it=i.properties.get(k);it.light=R}return k}function M(D,_,R,j,k,Q){if(D.visible===!1)return;if(D.layers.test(k)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Q===io)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,D.matrixWorld);let $=t.update(D),ut=D.material;if(Array.isArray(ut)){let vt=$.groups;for(let dt=0,Dt=vt.length;dt<Dt;dt++){let ft=vt[dt],At=ut[ft.materialIndex];if(At&&At.visible){let Ct=P(D,At,j,Q);D.onBeforeShadow(i,D,_,R,$,Ct,ft),i.renderBufferDirect(R,null,$,Ct,D,ft),D.onAfterShadow(i,D,_,R,$,Ct,ft)}}}else if(ut.visible){let vt=P(D,ut,j,Q);D.onBeforeShadow(i,D,_,R,$,vt,null),i.renderBufferDirect(R,null,$,vt,D,null),D.onAfterShadow(i,D,_,R,$,vt,null)}}let gt=D.children;for(let $=0,ut=gt.length;$<ut;$++)M(gt[$],_,R,j,k,Q)}function N(D){D.target.removeEventListener("dispose",N);for(let R in c){let j=c[R],k=D.target.uuid;k in j&&(j[k].dispose(),delete j[k])}}}function w1(i,t){function e(){let K=!1,Et=new Bn,Mt=null,jt=new Bn(0,0,0,0);return{setMask:function(Xt){Mt!==Xt&&!K&&(i.colorMask(Xt,Xt,Xt,Xt),Mt=Xt)},setLocked:function(Xt){K=Xt},setClear:function(Xt,ee,Le,sn,zt){zt===!0&&(Xt*=sn,ee*=sn,Le*=sn),Et.set(Xt,ee,Le,sn),jt.equals(Et)===!1&&(i.clearColor(Xt,ee,Le,sn),jt.copy(Et))},reset:function(){K=!1,Mt=null,jt.set(-1,0,0,0)}}}function n(){let K=!1,Et=!1,Mt=null,jt=null,Xt=null;return{setReversed:function(ee){if(Et!==ee){let Le=t.get("EXT_clip_control");ee?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Et=ee;let sn=Xt;Xt=null,this.setClear(sn)}},getReversed:function(){return Et},setTest:function(ee){ee?re(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ee){Mt!==ee&&!K&&(i.depthMask(ee),Mt=ee)},setFunc:function(ee){if(Et&&(ee=Zd[ee]),jt!==ee){switch(ee){case sl:i.depthFunc(i.NEVER);break;case kr:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}jt=ee}},setLocked:function(ee){K=ee},setClear:function(ee){Xt!==ee&&(Xt=ee,Et&&(ee=1-ee),i.clearDepth(ee))},reset:function(){K=!1,Mt=null,jt=null,Xt=null,Et=!1}}}function s(){let K=!1,Et=null,Mt=null,jt=null,Xt=null,ee=null,Le=null,sn=null,zt=null;return{setTest:function(he){K||(he?re(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(he){Et!==he&&!K&&(i.stencilMask(he),Et=he)},setFunc:function(he,_e,C){(Mt!==he||jt!==_e||Xt!==C)&&(i.stencilFunc(he,_e,C),Mt=he,jt=_e,Xt=C)},setOp:function(he,_e,C){(ee!==he||Le!==_e||sn!==C)&&(i.stencilOp(he,_e,C),ee=he,Le=_e,sn=C)},setLocked:function(he){K=he},setClear:function(he){zt!==he&&(i.clearStencil(he),zt=he)},reset:function(){K=!1,Et=null,Mt=null,jt=null,Xt=null,ee=null,Le=null,sn=null,zt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,x=[],A=null,p=!1,m=null,S=null,P=null,M=null,N=null,D=null,_=null,R=new Me(0,0,0),j=0,k=!1,Q=null,it=null,gt=null,$=null,ut=null,vt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),dt=!1,Dt=0,ft=i.getParameter(i.VERSION);ft.indexOf("WebGL")!==-1?(Dt=parseFloat(/^WebGL (\d)/.exec(ft)[1]),dt=Dt>=1):ft.indexOf("OpenGL ES")!==-1&&(Dt=parseFloat(/^OpenGL ES (\d)/.exec(ft)[1]),dt=Dt>=2);let At=null,Ct={},ve=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),St=new Bn().fromArray(ve),ce=new Bn().fromArray(Oe);function we(K,Et,Mt,jt){let Xt=new Uint8Array(4),ee=i.createTexture();i.bindTexture(K,ee),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Mt;Le++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,jt,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(Et+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return ee}let Ne={};Ne[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(Gr),ye(!1),$t(bh),re(i.CULL_FACE),Jt(hr);function re(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function Se(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function Pn(K,Et){return u[K]!==Et?(i.bindFramebuffer(K,Et),u[K]=Et,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function Ge(K,Et){let Mt=x,jt=!1;if(K){Mt=d.get(Et),Mt===void 0&&(Mt=[],d.set(Et,Mt));let Xt=K.textures;if(Mt.length!==Xt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Le=Xt.length;ee<Le;ee++)Mt[ee]=i.COLOR_ATTACHMENT0+ee;Mt.length=Xt.length,jt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,jt=!0);jt&&i.drawBuffers(Mt)}function je(K){return A!==K?(i.useProgram(K),A=K,!0):!1}let an={[ur]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[_d]:i.FUNC_REVERSE_SUBTRACT};an[xd]=i.MIN,an[vd]=i.MAX;let Pt={[yd]:i.ZERO,[Md]:i.ONE,[Sd]:i.SRC_COLOR,[Ah]:i.SRC_ALPHA,[Rd]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[Ed]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function Jt(K,Et,Mt,jt,Xt,ee,Le,sn,zt,he){if(K===hr){p===!0&&(Se(i.BLEND),p=!1);return}if(p===!1&&(re(i.BLEND),p=!0),K!==md){if(K!==m||he!==k){if((S!==ur||N!==ur)&&(i.blendEquation(i.FUNC_ADD),S=ur,N=ur),he)switch(K){case so:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",K);break}else switch(K){case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",K);break}P=null,M=null,D=null,_=null,R.set(0,0,0),j=0,m=K,k=he}return}Xt=Xt||Et,ee=ee||Mt,Le=Le||jt,(Et!==S||Xt!==N)&&(i.blendEquationSeparate(an[Et],an[Xt]),S=Et,N=Xt),(Mt!==P||jt!==M||ee!==D||Le!==_)&&(i.blendFuncSeparate(Pt[Mt],Pt[jt],Pt[ee],Pt[Le]),P=Mt,M=jt,D=ee,_=Le),(sn.equals(R)===!1||zt!==j)&&(i.blendColor(sn.r,sn.g,sn.b,zt),R.copy(sn),j=zt),m=K,k=!1}function te(K,Et){K.side===pi?Se(i.CULL_FACE):re(i.CULL_FACE);let Mt=K.side===Ai;Et&&(Mt=!Mt),ye(Mt),K.blending===so&&K.transparent===!1?Jt(hr):Jt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let jt=K.stencilWrite;a.setTest(jt),jt&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Ue(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(K){Q!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),Q=K)}function $t(K){K!==dd?(re(i.CULL_FACE),K!==it&&(K===bh?i.cullFace(i.BACK):K===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),it=K}function tn(K){K!==gt&&(dt&&i.lineWidth(K),gt=K)}function Ue(K,Et,Mt){K?(re(i.POLYGON_OFFSET_FILL),($!==Et||ut!==Mt)&&($=Et,ut=Mt,o.getReversed()&&(Et=-Et,Mt=-Mt),i.polygonOffset(Et,Mt))):Se(i.POLYGON_OFFSET_FILL)}function fn(K){K?re(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function hn(K){K===void 0&&(K=i.TEXTURE0+vt-1),At!==K&&(i.activeTexture(K),At=K)}function Mn(K,Et,Mt){Mt===void 0&&(At===null?Mt=i.TEXTURE0+vt-1:Mt=At);let jt=Ct[Mt];jt===void 0&&(jt={type:void 0,texture:void 0},Ct[Mt]=jt),(jt.type!==K||jt.texture!==Et)&&(At!==Mt&&(i.activeTexture(Mt),At=Mt),i.bindTexture(K,Et||Ne[K]),jt.type=K,jt.texture=Et)}function tt(){let K=Ct[At];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Vn(){try{i.compressedTexImage2D(...arguments)}catch(K){Ze("WebGLState:",K)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(K){Ze("WebGLState:",K)}}function Ut(){try{i.texSubImage2D(...arguments)}catch(K){Ze("WebGLState:",K)}}function yt(){try{i.texSubImage3D(...arguments)}catch(K){Ze("WebGLState:",K)}}function In(){try{i.compressedTexSubImage2D(...arguments)}catch(K){Ze("WebGLState:",K)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(K){Ze("WebGLState:",K)}}function Bt(){try{i.texStorage2D(...arguments)}catch(K){Ze("WebGLState:",K)}}function B(){try{i.texStorage3D(...arguments)}catch(K){Ze("WebGLState:",K)}}function b(){try{i.texImage2D(...arguments)}catch(K){Ze("WebGLState:",K)}}function at(){try{i.texImage3D(...arguments)}catch(K){Ze("WebGLState:",K)}}function kt(K){return f[K]!==void 0?f[K]:i.getParameter(K)}function Rt(K,Et){f[K]!==Et&&(i.pixelStorei(K,Et),f[K]=Et)}function Yt(K){St.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),St.copy(K))}function ie(K){ce.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),ce.copy(K))}function bt(K,Et){let Mt=c.get(Et);Mt===void 0&&(Mt=new WeakMap,c.set(Et,Mt));let jt=Mt.get(K);jt===void 0&&(jt=i.getUniformBlockIndex(Et,K.name),i.uniformBlockBinding(Et,jt,jt),Mt.set(K,jt))}function wt(K,Et,Mt){let Xt=c.get(Et).get(K);l[Xt]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Xt,Mt),l[Xt]=Mt)}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},At=null,Ct={},u={},l={},d=new WeakMap,x=[],A=null,p=!1,m=null,S=null,P=null,M=null,N=null,D=null,_=null,R=new Me(0,0,0),j=0,k=!1,Q=null,it=null,gt=null,$=null,ut=null,St.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Se,bindFramebuffer:Pn,drawBuffers:Ge,useProgram:je,setBlending:Jt,setMaterial:te,setFlipSided:ye,setCullFace:$t,setLineWidth:tn,setPolygonOffset:Ue,setScissorTest:fn,activeTexture:hn,bindTexture:Mn,unbindTexture:tt,compressedTexImage2D:Vn,compressedTexImage3D:ot,texImage2D:b,texImage3D:at,pixelStorei:Rt,getParameter:kt,updateUBOMapping:bt,uniformBlockBinding:wt,texStorage2D:Bt,texStorage3D:B,texSubImage2D:Ut,texSubImage3D:yt,compressedTexSubImage2D:In,compressedTexSubImage3D:ke,scissor:Yt,viewport:ie,reset:Zt}}function T1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,A=new FinalizationRegistry(B=>x.delete(B)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,b){return p?new OffscreenCanvas(B,b):Do("canvas")}function S(B,b,at){let kt=1,Rt=Bt(B);if((Rt.width>at||Rt.height>at)&&(kt=at/Math.max(Rt.width,Rt.height)),kt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Yt=Math.floor(kt*Rt.width),ie=Math.floor(kt*Rt.height);u===void 0&&(u=m(Yt,ie));let bt=b?m(Yt,ie):u;return bt.width=Yt,bt.height=ie,bt.getContext("2d").drawImage(B,0,0,Yt,ie),Ye("WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+Yt+"x"+ie+")."),bt}else return"data"in B&&Ye("WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),B;return B}function P(B){return B.generateMipmaps}function M(B){i.generateMipmap(B)}function N(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(B,b,at,kt,Rt,Yt=!1){if(B!==null){if(i[B]!==void 0)return i[B];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ie;kt&&(ie=t.get("EXT_texture_norm16"),ie||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let bt=b;if(b===i.RED&&(at===i.FLOAT&&(bt=i.R32F),at===i.HALF_FLOAT&&(bt=i.R16F),at===i.UNSIGNED_BYTE&&(bt=i.R8),at===i.UNSIGNED_SHORT&&ie&&(bt=ie.R16_EXT),at===i.SHORT&&ie&&(bt=ie.R16_SNORM_EXT)),b===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(bt=i.R8UI),at===i.UNSIGNED_SHORT&&(bt=i.R16UI),at===i.UNSIGNED_INT&&(bt=i.R32UI),at===i.BYTE&&(bt=i.R8I),at===i.SHORT&&(bt=i.R16I),at===i.INT&&(bt=i.R32I)),b===i.RG&&(at===i.FLOAT&&(bt=i.RG32F),at===i.HALF_FLOAT&&(bt=i.RG16F),at===i.UNSIGNED_BYTE&&(bt=i.RG8),at===i.UNSIGNED_SHORT&&ie&&(bt=ie.RG16_EXT),at===i.SHORT&&ie&&(bt=ie.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(bt=i.RG8UI),at===i.UNSIGNED_SHORT&&(bt=i.RG16UI),at===i.UNSIGNED_INT&&(bt=i.RG32UI),at===i.BYTE&&(bt=i.RG8I),at===i.SHORT&&(bt=i.RG16I),at===i.INT&&(bt=i.RG32I)),b===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),at===i.UNSIGNED_INT&&(bt=i.RGB32UI),at===i.BYTE&&(bt=i.RGB8I),at===i.SHORT&&(bt=i.RGB16I),at===i.INT&&(bt=i.RGB32I)),b===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),at===i.UNSIGNED_INT&&(bt=i.RGBA32UI),at===i.BYTE&&(bt=i.RGBA8I),at===i.SHORT&&(bt=i.RGBA16I),at===i.INT&&(bt=i.RGBA32I)),b===i.RGB&&(at===i.UNSIGNED_SHORT&&ie&&(bt=ie.RGB16_EXT),at===i.SHORT&&ie&&(bt=ie.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(bt=i.R11F_G11F_B10F)),b===i.RGBA){let wt=Yt?Lo:xn.getTransfer(Rt);at===i.FLOAT&&(bt=i.RGBA32F),at===i.HALF_FLOAT&&(bt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(bt=wt===Rn?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&ie&&(bt=ie.RGBA16_EXT),at===i.SHORT&&ie&&(bt=ie.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function _(B,b){let at;return B?b===null||b===Hi||b===fr?at=i.DEPTH24_STENCIL8:b===Ji?at=i.DEPTH32F_STENCIL8:b===ao&&(at=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===fr?at=i.DEPTH_COMPONENT24:b===Ji?at=i.DEPTH_COMPONENT32F:b===ao&&(at=i.DEPTH_COMPONENT16),at}function R(B,b){return P(B)===!0||B.isFramebufferTexture&&B.minFilter!==Wn&&B.minFilter!==oi?Math.log2(Math.max(b.width,b.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?b.mipmaps.length:1}function j(B){let b=new WeakRef(B);n.get(B).__ref=b,x.add(b),A.register(B,b,b)}function k(B){let b=n.get(B).__ref;b!==void 0&&(x.delete(b),A.unregister(b))}function Q(B){gt(B.target)}function it(B){$(B.target)}function gt(B){B.removeEventListener("dispose",Q),k(B),vt(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&f.delete(B)}function $(B){B.removeEventListener("dispose",it),k(B),Dt(B)}function ut(){for(let B of x){let b=B.deref();b!==void 0&&(b.isRenderTarget===!0?$(b):gt(b))}x.clear(),f.clear()}function vt(B){let b=n.get(B);if(b.__webglInit===void 0)return;let at=B.source,kt=d.get(at);if(kt){let Rt=kt[b.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&dt(B),Object.keys(kt).length===0&&d.delete(at)}n.remove(B)}function dt(B){let b=n.get(B);i.deleteTexture(b.__webglTexture);let at=B.source,kt=d.get(at);delete kt[b.__cacheKey],o.memory.textures--}function Dt(B){let b=n.get(B);b.__depthDisposeCallback&&b.__depthDisposeCallback();let at=B.depthTexture;if(at&&at.renderTarget===B&&gt(at),B.isWebGLCubeRenderTarget)for(let Rt=0;Rt<6;Rt++){if(Array.isArray(b.__webglFramebuffer[Rt]))for(let Yt=0;Yt<b.__webglFramebuffer[Rt].length;Yt++)i.deleteFramebuffer(b.__webglFramebuffer[Rt][Yt]);else i.deleteFramebuffer(b.__webglFramebuffer[Rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let Rt=0;Rt<b.__webglFramebuffer.length;Rt++)i.deleteFramebuffer(b.__webglFramebuffer[Rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Rt=0;Rt<b.__webglColorRenderbuffer.length;Rt++)b.__webglColorRenderbuffer[Rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let kt=B.textures;for(let Rt=0,Yt=kt.length;Rt<Yt;Rt++){let ie=n.get(kt[Rt]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(kt[Rt])}n.remove(B)}let ft=0;function At(){ft=0}function Ct(){return ft}function ve(B){ft=B}function Oe(){let B=ft;return B>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),ft+=1,B}function St(B){let b=[];return b.push(B.wrapS),b.push(B.wrapT),b.push(B.wrapR||0),b.push(B.magFilter),b.push(B.minFilter),b.push(B.anisotropy),b.push(B.internalFormat),b.push(B.format),b.push(B.type),b.push(B.generateMipmaps),b.push(B.mipmapsAutoUpdate),b.push(B.premultiplyAlpha),b.push(B.flipY),b.push(B.unpackAlignment),b.push(B.colorSpace),b.join()}function ce(B,b){let at=n.get(B);if(B.isVideoTexture&&In(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&at.__version!==B.version){let kt=B.image;if(kt===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(kt.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{te(at,B,b);return}}else B.isExternalTexture&&(at.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+b)}function we(B,b){let at=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&at.__version!==B.version){te(at,B,b);return}else B.isExternalTexture&&(at.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+b)}function Ne(B,b){let at=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&at.__version!==B.version){te(at,B,b);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+b)}function re(B,b){let at=n.get(B);if(B.version>0&&at.__version!==B.version){ye(at,B,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+b)}let Se={[Vr]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},Pn={[Wn]:i.NEAREST,[Ud]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Ol]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Ge={[zd]:i.NEVER,[Xh]:i.ALWAYS,[Hd]:i.LESS,[Vh]:i.LEQUAL,[kd]:i.EQUAL,[Wh]:i.GEQUAL,[Gd]:i.GREATER,[Vd]:i.NOTEQUAL};function je(B,b){if(b.type===Ji&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===oi||b.magFilter===Ol||b.magFilter===ca||b.magFilter===ss||b.minFilter===oi||b.minFilter===Ol||b.minFilter===ca||b.minFilter===ss)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Se[b.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Se[b.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Se[b.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Pn[b.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Pn[b.minFilter]),b.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Ge[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wn||b.minFilter!==ca&&b.minFilter!==ss||b.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function an(B,b){let at=!1;B.__webglInit===void 0&&(B.__webglInit=!0,b.addEventListener("dispose",Q),j(b));let kt=b.source,Rt=d.get(kt);Rt===void 0&&(Rt={},d.set(kt,Rt));let Yt=St(b);if(Yt!==B.__cacheKey){Rt[Yt]===void 0&&(Rt[Yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),Rt[Yt].usedTimes++;let ie=Rt[B.__cacheKey];ie!==void 0&&(Rt[B.__cacheKey].usedTimes--,ie.usedTimes===0&&dt(b)),B.__cacheKey=Yt,B.__webglTexture=Rt[Yt].texture}return at}function Pt(B,b,at){return Math.floor(Math.floor(B/at)/b)}function Jt(B,b,at,kt){let Yt=B.updateRanges;if(Yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,at,kt,b.data);else{Yt.sort((K,Et)=>K.start-Et.start);let ie=0;for(let K=1;K<Yt.length;K++){let Et=Yt[ie],Mt=Yt[K],jt=Et.start+Et.count,Xt=Pt(Mt.start,b.width,4),ee=Pt(Et.start,b.width,4);Mt.start<=jt+1&&Xt===ee&&Pt(Mt.start+Mt.count-1,b.width,4)===Xt?Et.count=Math.max(Et.count,Mt.start+Mt.count-Et.start):(++ie,Yt[ie]=Mt)}Yt.length=ie+1;let bt=e.getParameter(i.UNPACK_ROW_LENGTH),wt=e.getParameter(i.UNPACK_SKIP_PIXELS),Zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let K=0,Et=Yt.length;K<Et;K++){let Mt=Yt[K],jt=Math.floor(Mt.start/4),Xt=Math.ceil(Mt.count/4),ee=jt%b.width,Le=Math.floor(jt/b.width),sn=Xt,zt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(i.UNPACK_SKIP_ROWS,Le),e.texSubImage2D(i.TEXTURE_2D,0,ee,Le,sn,zt,at,kt,b.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,bt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt)}}function te(B,b,at){let kt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(kt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(kt=i.TEXTURE_3D);let Rt=an(B,b),Yt=b.source;e.bindTexture(kt,B.__webglTexture,i.TEXTURE0+at);let ie=n.get(Yt);if(Yt.version!==ie.__version||Rt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let zt=xn.getPrimaries(xn.workingColorSpace),he=b.colorSpace===Ki?null:xn.getPrimaries(b.colorSpace),_e=b.colorSpace===Ki||zt===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let wt=S(b.image,!1,s.maxTextureSize);wt=ke(b,wt);let Zt=r.convert(b.format,b.colorSpace),K=r.convert(b.type),Et=D(b.internalFormat,Zt,K,b.normalized,b.colorSpace,b.isVideoTexture);je(kt,b);let Mt,jt=b.mipmaps,Xt=b.isVideoTexture!==!0,ee=ie.__version===void 0||Rt===!0,Le=Yt.dataReady,sn=R(b,wt);if(b.isDepthTexture)Et=_(b.format===Ps,b.type),ee&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Et,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,Et,wt.width,wt.height,0,Zt,K,null));else if(b.isDataTexture)if(jt.length>0){Xt&&ee&&e.texStorage2D(i.TEXTURE_2D,sn,Et,jt[0].width,jt[0].height);for(let zt=0,he=jt.length;zt<he;zt++)Mt=jt[zt],Xt?Le&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Mt.width,Mt.height,Zt,K,Mt.data):e.texImage2D(i.TEXTURE_2D,zt,Et,Mt.width,Mt.height,0,Zt,K,Mt.data);b.generateMipmaps=!1}else Xt?(ee&&e.texStorage2D(i.TEXTURE_2D,sn,Et,wt.width,wt.height),Le&&Jt(b,wt,Zt,K)):e.texImage2D(i.TEXTURE_2D,0,Et,wt.width,wt.height,0,Zt,K,wt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Xt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,sn,Et,jt[0].width,jt[0].height,wt.depth);for(let zt=0,he=jt.length;zt<he;zt++)if(Mt=jt[zt],b.format!==os)if(Zt!==null)if(Xt){if(Le)if(b.layerUpdates.size>0){let _e=eu(Mt.width,Mt.height,b.format,b.type);for(let C of b.layerUpdates){let Be=Mt.data.subarray(C*_e/Mt.data.BYTES_PER_ELEMENT,(C+1)*_e/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,C,Mt.width,Mt.height,1,Zt,Be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Mt.width,Mt.height,wt.depth,Zt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,zt,Et,Mt.width,Mt.height,wt.depth,0,Mt.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?Le&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Mt.width,Mt.height,wt.depth,Zt,K,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,zt,Et,Mt.width,Mt.height,wt.depth,0,Zt,K,Mt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Xt&&ee&&e.texStorage2D(i.TEXTURE_2D,sn,Et,jt[0].width,jt[0].height);for(let zt=0,he=jt.length;zt<he;zt++)Mt=jt[zt],b.format!==os?Zt!==null?Xt?Le&&e.compressedTexSubImage2D(i.TEXTURE_2D,zt,0,0,Mt.width,Mt.height,Zt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,zt,Et,Mt.width,Mt.height,0,Mt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?Le&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Mt.width,Mt.height,Zt,K,Mt.data):e.texImage2D(i.TEXTURE_2D,zt,Et,Mt.width,Mt.height,0,Zt,K,Mt.data)}else if(b.isDataArrayTexture)if(Xt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,sn,Et,wt.width,wt.height,wt.depth),Le)if(b.layerUpdates.size>0){let zt=eu(wt.width,wt.height,b.format,b.type);for(let he of b.layerUpdates){let _e=wt.data.subarray(he*zt/wt.data.BYTES_PER_ELEMENT,(he+1)*zt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,wt.width,wt.height,1,Zt,K,_e)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Zt,K,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,wt.width,wt.height,wt.depth,0,Zt,K,wt.data);else if(b.isData3DTexture)Xt?(ee&&e.texStorage3D(i.TEXTURE_3D,sn,Et,wt.width,wt.height,wt.depth),Le&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Zt,K,wt.data)):e.texImage3D(i.TEXTURE_3D,0,Et,wt.width,wt.height,wt.depth,0,Zt,K,wt.data);else if(b.isFramebufferTexture){if(ee)if(Xt)e.texStorage2D(i.TEXTURE_2D,sn,Et,wt.width,wt.height);else{let zt=wt.width,he=wt.height;for(let _e=0;_e<sn;_e++)e.texImage2D(i.TEXTURE_2D,_e,Et,zt,he,0,Zt,K,null),zt>>=1,he>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let zt=i.canvas;if(zt.hasAttribute("layoutsubtree")||zt.setAttribute("layoutsubtree","true"),wt.parentNode!==zt){zt.appendChild(wt),f.add(b),zt.onpaint=he=>{let _e=he.changedElements;for(let C of f)_e.includes(C.image)&&(C.needsUpdate=!0)},zt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,wt);else{let _e=i.RGBA,C=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,_e,C,Be,wt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(jt.length>0){if(Xt&&ee){let zt=Bt(jt[0]);e.texStorage2D(i.TEXTURE_2D,sn,Et,zt.width,zt.height)}for(let zt=0,he=jt.length;zt<he;zt++)Mt=jt[zt],Xt?Le&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Zt,K,Mt):e.texImage2D(i.TEXTURE_2D,zt,Et,Zt,K,Mt);b.generateMipmaps=!1}else if(Xt){if(ee){let zt=Bt(wt);e.texStorage2D(i.TEXTURE_2D,sn,Et,zt.width,zt.height)}Le&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Zt,K,wt)}else e.texImage2D(i.TEXTURE_2D,0,Et,Zt,K,wt);P(b)&&b.mipmapsAutoUpdate===!0&&M(kt),ie.__version=Yt.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version}function ye(B,b,at){if(b.image.length!==6)return;let kt=an(B,b),Rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+at);let Yt=n.get(Rt);if(Rt.version!==Yt.__version||kt===!0){e.activeTexture(i.TEXTURE0+at);let ie=xn.getPrimaries(xn.workingColorSpace),bt=b.colorSpace===Ki?null:xn.getPrimaries(b.colorSpace),wt=b.colorSpace===Ki||ie===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Zt=b.isCompressedTexture||b.image[0].isCompressedTexture,K=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let C=0;C<6;C++)!Zt&&!K?Et[C]=S(b.image[C],!0,s.maxCubemapSize):Et[C]=K?b.image[C].image:b.image[C],Et[C]=ke(b,Et[C]);let Mt=Et[0],jt=r.convert(b.format,b.colorSpace),Xt=r.convert(b.type),ee=D(b.internalFormat,jt,Xt,b.normalized,b.colorSpace),Le=b.isVideoTexture!==!0,sn=Yt.__version===void 0||kt===!0,zt=Rt.dataReady,he=R(b,Mt);je(i.TEXTURE_CUBE_MAP,b);let _e;if(b.isDepthTexture){if(ee=_(b.format===Ps,b.type),sn)if(Le)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ee,Mt.width,Mt.height);else for(let C=0;C<6;C++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,ee,Mt.width,Mt.height,0,jt,Xt,null)}else if(Zt){Le&&sn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,ee,Mt.width,Mt.height);for(let C=0;C<6;C++){_e=Et[C].mipmaps;for(let Be=0;Be<_e.length;Be++){let jn=_e[Be];b.format!==os?jt!==null?Le?zt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Be,0,0,jn.width,jn.height,jt,jn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Be,ee,jn.width,jn.height,0,jn.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Be,0,0,jn.width,jn.height,jt,Xt,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Be,ee,jn.width,jn.height,0,jt,Xt,jn.data)}}}else{if(_e=b.mipmaps,Le&&sn){_e.length>0&&he++;let C=Bt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,ee,C.width,C.height)}for(let C=0;C<6;C++)if(K){Le?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,Et[C].width,Et[C].height,jt,Xt,Et[C].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,ee,Et[C].width,Et[C].height,0,jt,Xt,Et[C].data);for(let Be=0;Be<_e.length;Be++){let ki=_e[Be].image[C].image;Le?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Be+1,0,0,ki.width,ki.height,jt,Xt,ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Be+1,ee,ki.width,ki.height,0,jt,Xt,ki.data)}}else{Le?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,0,0,jt,Xt,Et[C]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0,ee,jt,Xt,Et[C]);for(let Be=0;Be<_e.length;Be++){let jn=_e[Be];Le?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Be+1,0,0,jt,Xt,jn.image[C]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+C,Be+1,ee,jt,Xt,jn.image[C])}}}P(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Yt.__version=Rt.version,b.onUpdate&&b.onUpdate(b)}B.__version=b.version}function $t(B,b,at,kt,Rt,Yt){let ie=r.convert(at.format,at.colorSpace),bt=r.convert(at.type),wt=D(at.internalFormat,ie,bt,at.normalized,at.colorSpace),Zt=n.get(b),K=n.get(at);if(K.__renderTarget=b,!Zt.__hasExternalTextures){let Et=Math.max(1,b.width>>Yt),Mt=Math.max(1,b.height>>Yt);Rt===i.TEXTURE_3D||Rt===i.TEXTURE_2D_ARRAY?e.texImage3D(Rt,Yt,wt,Et,Mt,b.depth,0,ie,bt,null):e.texImage2D(Rt,Yt,wt,Et,Mt,0,ie,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Rt,K.__webglTexture,0,Ut(b)):(Rt===i.TEXTURE_2D||Rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,kt,Rt,K.__webglTexture,Yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(B,b,at){if(i.bindRenderbuffer(i.RENDERBUFFER,B),b.depthBuffer){let kt=b.depthTexture,Rt=kt&&kt.isDepthTexture?kt.type:null,Yt=_(b.stencilBuffer,Rt),ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(b),Yt,b.width,b.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(b),Yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Yt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,B)}else{let kt=b.textures;for(let Rt=0;Rt<kt.length;Rt++){let Yt=kt[Rt],ie=r.convert(Yt.format,Yt.colorSpace),bt=r.convert(Yt.type),wt=D(Yt.internalFormat,ie,bt,Yt.normalized,Yt.colorSpace);yt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(b),wt,b.width,b.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(b),wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(B,b,at){let kt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Rt=n.get(b.depthTexture);Rt.__renderTarget=b;let Yt=kt?b.depthTexture.image[0]:b.depthTexture.image;(!Rt.__webglTexture||Yt.width!==b.width||Yt.height!==b.height)&&(Yt.width=b.width,Yt.height=b.height,b.depthTexture.needsUpdate=!0),kt?re(b.depthTexture,0):ce(b.depthTexture,0);let ie=Rt.__webglTexture,bt=Ut(b),wt=kt?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Zt=b.depthTexture.format===Ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===As)yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Zt,wt,ie,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Zt,wt,ie,0);else if(b.depthTexture.format===Ps)yt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Zt,wt,ie,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Zt,wt,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(B){let b=n.get(B),at=B.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==B.depthTexture){let kt=B.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),kt){let Rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,kt.removeEventListener("dispose",Rt)};kt.addEventListener("dispose",Rt),b.__depthDisposeCallback=Rt}b.__boundDepthTexture=kt}if(B.depthTexture&&!b.__autoAllocateDepthBuffer)if(at)for(let kt=0;kt<6;kt++)Ue(b.__webglFramebuffer[kt],B,kt);else B.texture.mipmaps.length>0?Ue(b.__webglFramebuffer[0],B,0):Ue(b.__webglFramebuffer,B,0);else if(at){b.__webglDepthbuffer=[];for(let kt=0;kt<6;kt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[kt]),b.__webglDepthbuffer[kt]===void 0)b.__webglDepthbuffer[kt]=i.createRenderbuffer(),tn(b.__webglDepthbuffer[kt],B,!1);else{let Rt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=b.__webglDepthbuffer[kt];i.bindRenderbuffer(i.RENDERBUFFER,Yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Yt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),tn(b.__webglDepthbuffer,B,!1);else{let Rt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(B,b,at){let kt=n.get(B);b!==void 0&&$t(kt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&fn(B)}function Mn(B){let b=B.texture,at=n.get(B),kt=n.get(b);B.addEventListener("dispose",it),j(B);let Rt=B.textures,Yt=B.isWebGLCubeRenderTarget===!0,ie=Rt.length>1;if(ie||(kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture()),kt.__version=b.version,o.memory.textures++),Yt){at.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(b.mipmaps.length>0){at.__webglFramebuffer[bt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)at.__webglFramebuffer[bt][wt]=i.createFramebuffer()}else at.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){at.__webglFramebuffer=[];for(let bt=0;bt<b.mipmaps.length;bt++)at.__webglFramebuffer[bt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(ie)for(let bt=0,wt=Rt.length;bt<wt;bt++){let Zt=n.get(Rt[bt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&yt(B)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let bt=0;bt<Rt.length;bt++){let wt=Rt[bt];at.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[bt]);let Zt=r.convert(wt.format,wt.colorSpace),K=r.convert(wt.type),Et=D(wt.internalFormat,Zt,K,wt.normalized,wt.colorSpace,B.isXRRenderTarget===!0),Mt=Ut(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Et,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,at.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),tn(at.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Yt){e.bindTexture(i.TEXTURE_CUBE_MAP,kt.__webglTexture),je(i.TEXTURE_CUBE_MAP,b);for(let bt=0;bt<6;bt++)if(b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)$t(at.__webglFramebuffer[bt][wt],B,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,wt);else $t(at.__webglFramebuffer[bt],B,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);P(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ie){for(let bt=0,wt=Rt.length;bt<wt;bt++){let Zt=Rt[bt],K=n.get(Zt),Et=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Et=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,K.__webglTexture),je(Et,Zt),$t(at.__webglFramebuffer,B,Zt,i.COLOR_ATTACHMENT0+bt,Et,0),P(Zt)&&M(Et)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(bt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,kt.__webglTexture),je(bt,b),b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)$t(at.__webglFramebuffer[wt],B,b,i.COLOR_ATTACHMENT0,bt,wt);else $t(at.__webglFramebuffer,B,b,i.COLOR_ATTACHMENT0,bt,0);P(b)?M(bt):b.mipmaps.length>0&&i.texParameteri(bt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&fn(B)}function tt(B){let b=B.textures;for(let at=0,kt=b.length;at<kt;at++){let Rt=b[at];if(P(Rt)&&Rt.mipmapsAutoUpdate===!0){let Yt=N(B),ie=n.get(Rt).__webglTexture;e.bindTexture(Yt,ie),M(Yt),e.unbindTexture()}}}let Vn=[];function ot(B){if(B.samples>0){if(yt(B)===!1){let b=B.textures,at=B.width,kt=B.height,Rt=i.COLOR_BUFFER_BIT,Yt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(B),bt=b.length>1;if(bt)for(let Zt=0;Zt<b.length;Zt++)e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Zt=0;Zt<b.length;Zt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Rt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Rt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Zt]);let K=n.get(b[Zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,at,kt,0,0,at,kt,Rt,i.NEAREST),l===!0&&(Vn.length=0,Vn.push(i.COLOR_ATTACHMENT0+Zt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Vn.push(Yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Zt=0;Zt<b.length;Zt++){e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Zt]);let K=n.get(b[Zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Zt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let b=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ut(B){return Math.min(s.maxSamples,B.samples)}function yt(B){let b=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function In(B){let b=o.render.frame;h.get(B)!==b&&(h.set(B,b),B.update())}function ke(B,b){let at=B.colorSpace,kt=B.format,Rt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||at!==Io&&at!==Ki&&(xn.getTransfer(at)===Rn?(kt!==os||Rt!==Ci)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",at)),b}function Bt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=At,this.getTextureUnits=Ct,this.setTextureUnits=ve,this.setTexture2D=ce,this.setTexture2DArray=we,this.setTexture3D=Ne,this.setTextureCube=re,this.rebindTextures=hn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=yt,this.dispose=ut}function A1(i,t){function e(n,s=Ki){let r,o=xn.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===rs)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===os)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===js)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(o===Rn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===pa||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===Kl)return o===Rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===Rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return o===Rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===vc||n===ma||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Zi({vertexShader:R1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new li(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends ns{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,A=typeof XRWebGLBinding<"u",p=new hu,m={},S=e.getContextAttributes(),P=null,M=null,N=[],D=[],_=new Ft,R=null,j=null,k=new wi;k.viewport=new Bn;let Q=new wi;Q.viewport=new Bn;let it=[k,Q],gt=new Ul,$=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(St){let ce=N[St];return ce===void 0&&(ce=new Jr,N[St]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(St){let ce=N[St];return ce===void 0&&(ce=new Jr,N[St]=ce),ce.getGripSpace()},this.getHand=function(St){let ce=N[St];return ce===void 0&&(ce=new Jr,N[St]=ce),ce.getHandSpace()};function vt(St){let ce=D.indexOf(St.inputSource);if(ce===-1)return;let we=N[ce];we!==void 0&&(we.update(St.inputSource,St.frame,c||o),we.dispatchEvent({type:St.type,data:St.inputSource}))}function dt(){s.removeEventListener("select",vt),s.removeEventListener("selectstart",vt),s.removeEventListener("selectend",vt),s.removeEventListener("squeeze",vt),s.removeEventListener("squeezestart",vt),s.removeEventListener("squeezeend",vt),s.removeEventListener("end",dt),s.removeEventListener("inputsourceschange",Dt);for(let St=0;St<N.length;St++){let ce=D[St];ce!==null&&(D[St]=null,N[St].disconnect(ce))}$=null,ut=null,p.reset();for(let St in m)delete m[St];if(t.setRenderTarget(P),d=null,u=null,f=null,s=null,M=null,Oe.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(_.width,_.height,!1),j!==null){let St=j.camera;St.fov=j.fov,St.zoom=j.zoom,St.updateProjectionMatrix(),j=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(St){r=St,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(St){a=St,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(St){c=St},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&A&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(St){if(s=St,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",vt),s.addEventListener("selectstart",vt),s.addEventListener("selectend",vt),s.addEventListener("squeeze",vt),s.addEventListener("squeezestart",vt),s.addEventListener("squeezeend",vt),s.addEventListener("end",dt),s.addEventListener("inputsourceschange",Dt),S.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(_),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,re=null;S.depth&&(re=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,we=S.stencil?Ps:As,Ne=S.stencil?fr:Hi);let Se={colorFormat:e.RGBA8,depthFormat:re,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Se),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ti(u.textureWidth,u.textureHeight,{format:os,type:Ci,depthTexture:new is(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let we={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,we),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ti(d.framebufferWidth,d.framebufferHeight,{format:os,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Dt(St){for(let ce=0;ce<St.removed.length;ce++){let we=St.removed[ce],Ne=D.indexOf(we);Ne>=0&&(D[Ne]=null,N[Ne].disconnect(we))}for(let ce=0;ce<St.added.length;ce++){let we=St.added[ce],Ne=D.indexOf(we);if(Ne===-1){for(let Se=0;Se<N.length;Se++)if(Se>=D.length){D.push(we),Ne=Se;break}else if(D[Se]===null){D[Se]=we,Ne=Se;break}if(Ne===-1)break}let re=N[Ne];re&&re.connect(we)}}function ft(St,ce){ce===null?St.matrixWorld.copy(St.matrix):St.matrixWorld.multiplyMatrices(ce.matrixWorld,St.matrix),St.matrixWorldInverse.copy(St.matrixWorld).invert()}this.updateCamera=function(St){if(s===null)return;let ce=St.near,we=St.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(we=p.depthFar)),gt.near=Q.near=k.near=ce,gt.far=Q.far=k.far=we,($!==gt.near||ut!==gt.far)&&(s.updateRenderState({depthNear:gt.near,depthFar:gt.far}),$=gt.near,ut=gt.far),gt.layers.mask=St.layers.mask|6,k.layers.mask=gt.layers.mask&-5,Q.layers.mask=gt.layers.mask&-3;let Ne=St.parent,re=gt.cameras;ft(gt,Ne);for(let Se=0;Se<re.length;Se++)ft(re[Se],Ne);gt.projectionMatrix.copy(k.projectionMatrix),gt.projectionMatrixInverse.copy(k.projectionMatrixInverse),j===null&&St.isPerspectiveCamera&&(j={camera:St,fov:St.fov,zoom:St.zoom}),At(St,gt,Ne)};function At(St,ce,we){we===null?St.matrix.copy(ce.matrixWorld):(St.matrix.copy(we.matrixWorld),St.matrix.invert(),St.matrix.multiply(ce.matrixWorld)),St.matrix.decompose(St.position,St.quaternion,St.scale),St.updateMatrixWorld(!0),St.projectionMatrix.copy(ce.projectionMatrix),St.projectionMatrixInverse.copy(ce.projectionMatrixInverse),St.isPerspectiveCamera&&(St.fov=Yr*2*Math.atan(1/St.projectionMatrix.elements[5]),St.zoom=1)}this.getCamera=function(){return gt},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(St){l=St,u!==null&&(u.fixedFoveation=St),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=St)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(gt)},this.getCameraTexture=function(St){return m[St]};let Ct=null;function ve(St,ce){if(h=ce.getViewerPose(c||o),x=ce,h!==null){let we=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ne=!1;we.length!==gt.cameras.length&&(gt.cameras.length=0,Ne=!0);for(let Ge=0;Ge<we.length;Ge++){let je=we[Ge],an=null;if(d!==null)an=d.getViewport(je);else{let Jt=f.getViewSubImage(u,je);an=Jt.viewport,Ge===0&&(t.setRenderTargetTextures(M,Jt.colorTexture,Jt.depthStencilTexture),t.setRenderTarget(M))}let Pt=it[Ge];Pt===void 0&&(Pt=new wi,Pt.layers.enable(Ge),Pt.viewport=new Bn,it[Ge]=Pt),Pt.matrix.fromArray(je.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(je.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(an.x,an.y,an.width,an.height),Ge===0&&(gt.matrix.copy(Pt.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale)),Ne===!0&&gt.cameras.push(Pt)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){f=n.getBinding();let Ge=f.getDepthInformation(we[0]);Ge&&Ge.isValid&&Ge.texture&&p.init(Ge,s.renderState)}if(re&&re.includes("camera-access")&&A){t.state.unbindTexture(),f=n.getBinding();for(let Ge=0;Ge<we.length;Ge++){let je=we[Ge].camera;if(je){let an=m[je];an||(an=new Ho,m[je]=an);let Pt=f.getCameraImage(je);an.sourceTexture=Pt}}}}for(let we=0;we<N.length;we++){let Ne=D[we],re=N[we];Ne!==null&&re!==void 0&&re.update(Ne,ce,c||o)}Ct&&Ct(St,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),x=null}let Oe=new Af;Oe.setAnimationLoop(ve),this.setAnimationLoop=function(St){Ct=St},this.dispose=function(){}}},P1=new Fe,Of=new nn;Of.set(-1,0,0,0,1,0,0,0,1);function I1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,jh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,P,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),A(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,P):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ai&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ai&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=t.get(m),P=S.envMap,M=S.envMapRotation;P&&(p.envMap.value=P,p.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Of),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,P){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=P*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ai&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function A(p,m){let S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L1(i,t,e,n){let s={},r={};function o(S,P){let M=P.program;n.uniformBlockBinding(S,M,s[S.id])}function a(S,P){let M=s[S.id];M===void 0&&(x(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let N=P.program;n.updateUBOMapping(S,N);let D=t.render.frame;r[S.id]!==D&&(c(S),r[S.id]=D)}function l(S){let P=i.createBuffer(),M=S.__size,N=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,M,N),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(S){let P=s[S.id],M=S.uniforms,N=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let D=0,_=M.length;D<_;D++){let R=M[D];if(Array.isArray(R))for(let j=0,k=R.length;j<k;j++)h(R[j],D,j,N);else h(R,D,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,P,M,N){if(u(S,P,M,N)===!0){let D=S.__offset,_=S.value;if(Array.isArray(_)){let R=0;for(let j=0;j<_.length;j++){let k=_[j],Q=A(k,!0);f(k,S.__data,R),R+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,S.__data)}}function f(S,P,M){typeof S=="number"||typeof S=="boolean"?P[M]=S:S.isMatrix3?(P[M]=S.elements[0],P[M+1]=S.elements[1],P[M+2]=S.elements[2],P[M+3]=0,P[M+4]=S.elements[3],P[M+5]=S.elements[4],P[M+6]=S.elements[5],P[M+7]=0,P[M+8]=S.elements[6],P[M+9]=S.elements[7],P[M+10]=S.elements[8],P[M+11]=0):ArrayBuffer.isView(S)?P.set(S.subarray(0,P.length-M),M):S.toArray(P,M)}function u(S,P,M,N){let D=S.value,_=P+"_"+M;if(Array.isArray(D)){N[_]===void 0&&(N[_]=[]);let R=N[_],j=!1;for(let k=0;k<D.length;k++)d(D[k],R,k)===!0&&(j=!0);return j}return d(D,N,_)}function d(S,P,M){if(P[M]===void 0)return typeof S=="number"||typeof S=="boolean"?P[M]=S:ArrayBuffer.isView(S)?P[M]=S.slice():P[M]=S.clone(),!0;{let N=P[M];if(typeof S=="number"||typeof S=="boolean"){if(N!==S)return P[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(N.equals(S)===!1)return N.copy(S),!0}}return!1}function x(S){let P=S.uniforms,M=0,N=16;for(let _=0,R=P.length;_<R;_++){let j=Array.isArray(P[_])?P[_]:[P[_]];for(let k=0,Q=j.length;k<Q;k++){let it=j[k],gt=Array.isArray(it.value)?it.value:[it.value],$=Array.isArray(P[_])||Array.isArray(it.value),ut=M;for(let dt=0,Dt=gt.length;dt<Dt;dt++){let ft=gt[dt],At=A(ft,$),Ct=M%N,ve=Ct%At.boundary,Oe=Ct+ve;M+=ve,Oe!==0&&N-Oe<At.storage&&(M+=N-Oe),dt===0&&(ut=M),M+=At.storage}let vt=it.type==="int"?Int32Array:it.type==="uint"?Uint32Array:Float32Array;it.__data=new vt((M-ut)/Float32Array.BYTES_PER_ELEMENT),it.__offset=ut}}let D=M%N;return D>0&&(M+=N-D),S.__size=M,S.__cache={},this}function A(S,P){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",S),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let P=S.target;P.removeEventListener("dispose",p),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var D1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ms=null;function N1(){return ms===null&&(ms=new zs(D1,16,16,js,rs),ms.name="DFG_LUT",ms.minFilter=oi,ms.magFilter=oi,ms.wrapS=qi,ms.wrapT=qi,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}var Tc=class{constructor(t={}){let{canvas:e=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ci}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let A=d,p=new Set([Wl,Vl,Gl]),m=new Set([Ci,Hi,ao,fr,zl,Hl]),S=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},N=null,D=null,_=[],R=[],j=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,Q=!1,it=null,gt=null,$=null,ut=null;this._outputColorSpace=di;let vt=0,dt=0,Dt=null,ft=-1,At=null,Ct=new Bn,ve=new Bn,Oe=null,St=new Me(0),ce=0,we=e.width,Ne=e.height,re=1,Se=null,Pn=null,Ge=new Bn(0,0,we,Ne),je=new Bn(0,0,we,Ne),an=!1,Pt=new Hs,Jt=new pl,te=!1,ye=!1,$t=new Fe,tn=new W,Ue=new Bn,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function Mn(){return Dt===null?re:1}let tt=n;function Vn(E,J){return e.getContext(E,J)}let ot,Ut,yt,In,ke,Bt,B,b,at,kt,Rt,Yt,ie,bt,wt,Zt,K,Et,Mt,jt,Xt,ee,Le;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",_e,!1),e.addEventListener("webglcontextcreationerror",C,!1),tt===null){let J="webgl2";if(tt=Vn(J,E),tt===null)throw Vn(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}sn()}catch(E){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",_e,!1),e.removeEventListener("webglcontextcreationerror",C,!1),Ze("WebGLRenderer: "+E.message),E}function sn(){ot=new X_(tt),ot.init(),Xt=new A1(tt,ot),Ut=new N_(tt,ot,t,Xt),yt=new w1(tt,ot),Ut.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),gt=tt.createFramebuffer(),$=tt.createFramebuffer(),ut=tt.createFramebuffer(),In=new Z_(tt),ke=new u1,Bt=new T1(tt,ot,yt,ke,Ut,Xt,In),B=new W_(k),b=new Km(tt),ee=new L_(tt,b),at=new q_(tt,b,In,ee),kt=new K_(tt,at,b,ee,In),Et=new J_(tt,Ut,Bt),wt=new U_(ke),Rt=new h1(k,B,ot,Ut,ee,wt),Yt=new I1(k,ke),ie=new f1,bt=new v1(ot),K=new I_(k,B,yt,kt,x,l),Zt=new E1(k,kt,Ut),Le=new L1(tt,In,Ut,yt),Mt=new D_(tt,ot,In),jt=new Y_(tt,ot,In),In.programs=Rt.programs,k.capabilities=Ut,k.extensions=ot,k.properties=ke,k.renderLists=ie,k.shadowMap=Zt,k.state=yt,k.info=In}A!==Ci&&(j=new j_(A,e.width,e.height,a,s,r));let zt=new uu(k,tt);this.xr=zt,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(E){E!==void 0&&(re=E,this.setSize(we,Ne,!1))},this.getSize=function(E){return E.set(we,Ne)},this.setSize=function(E,J,xt=!0){if(zt.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Ne=J,e.width=Math.floor(E*re),e.height=Math.floor(J*re),xt===!0&&(e.style.width=E+"px",e.style.height=J+"px"),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,E,J)},this.getDrawingBufferSize=function(E){return E.set(we*re,Ne*re).floor()},this.setDrawingBufferSize=function(E,J,xt){we=E,Ne=J,re=xt,e.width=Math.floor(E*xt),e.height=Math.floor(J*xt),this.setViewport(0,0,E,J)},this.setEffects=function(E){if(A===Ci){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let J=0;J<E.length;J++)if(E[J].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Ct)},this.getViewport=function(E){return E.copy(Ge)},this.setViewport=function(E,J,xt,et){E.isVector4?Ge.set(E.x,E.y,E.z,E.w):Ge.set(E,J,xt,et),yt.viewport(Ct.copy(Ge).multiplyScalar(Mn()).round())},this.getScissor=function(E){return E.copy(je)},this.setScissor=function(E,J,xt,et){E.isVector4?je.set(E.x,E.y,E.z,E.w):je.set(E,J,xt,et),yt.scissor(ve.copy(je).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return an},this.setScissorTest=function(E){yt.setScissorTest(an=E)},this.setOpaqueSort=function(E){Se=E},this.setTransparentSort=function(E){Pn=E},this.getClearColor=function(E){return E.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(E=!0,J=!0,xt=!0){let et=0;if(E){let ht=!1;if(Dt!==null){let Vt=Dt.texture.format;ht=p.has(Vt)}if(ht){let Vt=Dt.texture.type,de=m.has(Vt),Qt=K.getClearColor(),se=K.getClearAlpha(),Te=Qt.r,en=Qt.g,un=Qt.b;de?(S[0]=Te,S[1]=en,S[2]=un,S[3]=se,tt.clearBufferuiv(tt.COLOR,0,S)):(P[0]=Te,P[1]=en,P[2]=un,P[3]=se,tt.clearBufferiv(tt.COLOR,0,P))}else et|=tt.COLOR_BUFFER_BIT}J&&(et|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(et|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&tt.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),it=E},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",_e,!1),e.removeEventListener("webglcontextcreationerror",C,!1),K.dispose(),ie.dispose(),bt.dispose(),Bt.dispose(),ke.dispose(),B.dispose(),kt.dispose(),at.dispose(),ee.dispose(),Le.dispose(),Rt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",fo),zt.removeEventListener("sessionend",Ma),as.stop()};function he(E){E.preventDefault(),Yh("WebGLRenderer: Context Lost."),Q=!0}function _e(){Yh("WebGLRenderer: Context Restored."),Q=!1;let E=In.autoReset,J=Zt.enabled,xt=Zt.autoUpdate,et=Zt.needsUpdate,ht=Zt.type;sn(),In.autoReset=E,Zt.enabled=J,Zt.autoUpdate=xt,Zt.needsUpdate=et,Zt.type=ht}function C(E){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Be(E){let J=E.target;J.removeEventListener("dispose",Be),jn(J)}function jn(E){ki(E),ke.remove(E)}function ki(E){let J=ke.get(E).programs;J!==void 0&&(J.forEach(function(xt){Rt.releaseProgram(xt)}),E.isShaderMaterial&&Rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,J,xt,et,ht,Vt){J===null&&(J=fn);let de=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Qt=yr(E,J,xt,et,ht);yt.setMaterial(et,de);let se=xt.index,Te=1;if(et.wireframe===!0){if(se=at.getWireframeAttribute(xt),se===void 0)return;Te=2}let en=xt.drawRange,un=xt.attributes.position,be=en.start*Te,on=(en.start+en.count)*Te;Vt!==null&&(be=Math.max(be,Vt.start*Te),on=Math.min(on,(Vt.start+Vt.count)*Te)),se!==null?(be=Math.max(be,0),on=Math.min(on,se.count)):un!=null&&(be=Math.max(be,0),on=Math.min(on,un.count));let Xn=on-be;if(Xn<0||Xn===1/0)return;ee.setup(ht,et,Qt,xt,se);let Ln,Sn=Mt;if(se!==null&&(Ln=b.get(se),Sn=jt,Sn.setIndex(Ln)),ht.isMesh)et.wireframe===!0?(yt.setLineWidth(et.wireframeLinewidth*Mn()),Sn.setMode(tt.LINES)):Sn.setMode(tt.TRIANGLES);else if(ht.isLine){let ii=et.linewidth;ii===void 0&&(ii=1),yt.setLineWidth(ii*Mn()),ht.isLineSegments?Sn.setMode(tt.LINES):ht.isLineLoop?Sn.setMode(tt.LINE_LOOP):Sn.setMode(tt.LINE_STRIP)}else ht.isPoints?Sn.setMode(tt.POINTS):ht.isSprite&&Sn.setMode(tt.TRIANGLES);if(ht.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Sn.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let ii=ht._multiDrawStarts,Ie=ht._multiDrawCounts,ci=ht._multiDrawCount,yn=se?b.get(se).bytesPerElement:1,mi=ke.get(et).currentProgram.getUniforms();for(let zn=0;zn<ci;zn++)mi.setValue(tt,"_gl_DrawID",zn),Sn.render(ii[zn]/yn,Ie[zn])}else if(ht.isInstancedMesh)Sn.renderInstances(be,Xn,ht.count);else if(xt.isInstancedBufferGeometry){let ii=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,Ie=Math.min(xt.instanceCount,ii);Sn.renderInstances(be,Xn,Ie)}else Sn.render(be,Xn)};function ya(E,J,xt,et){it!==null&&E.isNodeMaterial&&it.setObject(et,E),te===!0&&wt.setState(E,xt,!1),E.transparent===!0&&E.side===pi&&E.forceSinglePass===!1?(E.side=Ai,E.needsUpdate=!0,_s(E,J,et),E.side=$s,E.needsUpdate=!0,_s(E,J,et),E.side=pi):_s(E,J,et)}this.compile=function(E,J,xt=null){xt===null&&(xt=E),it!==null&&it.renderStart(E,J,xt),D=bt.get(xt),D.init(J),R.push(D),xt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(J.layers)&&(D.pushLight(ht),ht.castShadow&&D.pushShadow(ht))}),E!==xt&&E.traverseVisible(function(ht){ht.isLight&&ht.layers.test(J.layers)&&(D.pushLight(ht),ht.castShadow&&D.pushShadow(ht))}),D.setupLights(),it!==null&&it.updateLights(D.state.lightsArray),ye=this.localClippingEnabled,te=wt.init(this.clippingPlanes,ye),te===!0&&wt.setGlobalState(this.clippingPlanes,J),it!==null&&Zt.render(D.state.shadowsArray,xt,J);let et=new Set;return E.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Vt=ht.material;if(Vt)if(Array.isArray(Vt))for(let de=0;de<Vt.length;de++){let Qt=Vt[de];ya(Qt,xt,J,ht),et.add(Qt)}else ya(Vt,xt,J,ht),et.add(Vt)}),D=R.pop(),it!==null&&it.renderEnd(),et},this.compileAsync=function(E,J,xt=null){let et=this.compile(E,J,xt);return new Promise(ht=>{function Vt(){if(et.forEach(function(de){let se=ke.get(de).currentProgram;(se===void 0||se.isReady())&&et.delete(de)}),et.size===0){ht(E);return}setTimeout(Vt,10)}ot.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let uo=null;function Mi(E){uo&&uo(E)}function fo(){as.stop()}function Ma(){as.start()}let as=new Af;as.setAnimationLoop(Mi),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(E){uo=E,zt.setAnimationLoop(E),E===null?as.stop():as.start()},zt.addEventListener("sessionstart",fo),zt.addEventListener("sessionend",Ma),this.render=function(E,J){if(J!==void 0&&J.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;it!==null&&it.renderStart(E,J);let xt=zt.enabled===!0&&zt.isPresenting===!0,et=j!==null&&(Dt===null||xt)&&j.begin(k,Dt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(J),J=zt.getCamera()),E.isScene===!0&&E.onBeforeRender(k,E,J,Dt),D=bt.get(E,R.length),D.init(J),D.state.textureUnits=Bt.getTextureUnits(),R.push(D),$t.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Jt.setFromArrayCamera(J):Pt.setFromProjectionMatrix($t,Yi,J.reversedDepth),ye=this.localClippingEnabled,te=wt.init(this.clippingPlanes,ye),N=ie.get(E,_.length),N.init(),_.push(N),this.info.render.frame++,zt.enabled===!0&&zt.isPresenting===!0){let de=k.xr.getDepthSensingMesh();de!==null&&po(de,J,-1/0,k.sortObjects)}po(E,J,0,k.sortObjects),N.finish(),it!==null&&it.updateLights(D.state.lightsArray),k.sortObjects===!0&&N.sort(Se,Pn),hn=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,hn&&K.addToRenderList(N,E),this.info.autoReset===!0&&this.info.reset(),te===!0&&wt.beginShadows();let ht=D.state.shadowsArray;if(Zt.render(ht,E,J),te===!0&&wt.endShadows(),(et&&j.hasRenderPass())===!1){let de=N.opaque,Qt=N.transmissive;if(D.setupLights(),J.isArrayCamera){let se=J.cameras;if(Qt.length>0)for(let Te=0,en=se.length;Te<en;Te++){let un=se[Te];_r(de,Qt,E,un)}hn&&K.render(E);for(let Te=0,en=se.length;Te<en;Te++){let un=se[Te];Gi(N,E,un,un.viewport)}}else Qt.length>0&&_r(de,Qt,E,J),hn&&K.render(E),Gi(N,E,J)}Dt!==null&&dt===0&&(Bt.updateMultisampleRenderTarget(Dt),Bt.updateRenderTargetMipmap(Dt)),et&&j.end(k),E.isScene===!0&&E.onAfterRender(k,E,J),ee.resetDefaultState(),ft=-1,At=null,R.pop(),R.length>0?(D=R[R.length-1],Bt.setTextureUnits(D.state.textureUnits),te===!0&&wt.setGlobalState(k.clippingPlanes,D.state.camera)):D=null,_.pop(),_.length>0?N=_[_.length-1]:N=null,it!==null&&it.renderEnd()};function po(E,J,xt,et){if(E.visible===!1)return;if(E.layers.test(J.layers)){if(E.isGroup)xt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(J);else if(E.isLight)D.pushLight(E),E.castShadow&&D.pushShadow(E);else if(E.isSprite){let de=J.isArrayCamera?Jt:Pt;if(!E.frustumCulled||E.intersectsFrustum(de)){et&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4($t);let Qt=kt.update(E),se=E.material;se.visible&&N.push(E,Qt,se,xt,Ue.z,null,J)}}else if(E.isMesh||E.isLine||E.isPoints){let de=J.isArrayCamera?Jt:Pt;if(!E.frustumCulled||E.intersectsFrustum(de)){let Qt=kt.update(E),se=E.material;if(et&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),Ue.copy(Qt.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4($t)),Array.isArray(se)){let Te=Qt.groups;for(let en=0,un=Te.length;en<un;en++){let be=Te[en],on=se[be.materialIndex];on&&on.visible&&N.push(E,Qt,on,xt,Ue.z,be,J)}}else se.visible&&N.push(E,Qt,se,xt,Ue.z,null,J)}}}let Vt=E.children;for(let de=0,Qt=Vt.length;de<Qt;de++)po(Vt[de],J,xt,et)}function Gi(E,J,xt,et){let{opaque:ht,transmissive:Vt,transparent:de}=E;D.setupLightsView(xt),te===!0&&wt.setGlobalState(k.clippingPlanes,xt),et&&yt.viewport(Ct.copy(et)),ht.length>0&&xr(ht,J,xt),Vt.length>0&&xr(Vt,J,xt),de.length>0&&xr(de,J,xt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function _r(E,J,xt,et){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[et.id]===void 0){let be=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[et.id]=new Ti(1,1,{generateMipmaps:!0,type:be?rs:Ci,minFilter:ss,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let Vt=D.state.transmissionRenderTarget[et.id],de=et.viewport||Ct;Vt.setSize(de.z*k.transmissionResolutionScale,de.w*k.transmissionResolutionScale);let Qt=k.getRenderTarget(),se=k.getActiveCubeFace(),Te=k.getActiveMipmapLevel();k.setRenderTarget(Vt),k.getClearColor(St),ce=k.getClearAlpha(),ce<1&&k.setClearColor(16777215,.5),k.clear(),hn&&K.render(xt);let en=k.toneMapping;k.toneMapping=ps;let un=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),D.setupLightsView(et),te===!0&&wt.setGlobalState(k.clippingPlanes,et),xr(E,xt,et),Bt.updateMultisampleRenderTarget(Vt),Bt.updateRenderTargetMipmap(Vt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let on=0,Xn=J.length;on<Xn;on++){let Ln=J[on],{object:Sn,geometry:ii,material:Ie,group:ci}=Ln;if(Ie.side===pi&&Sn.layers.test(et.layers)){let yn=Ie.side;Ie.side=Ai,Ie.needsUpdate=!0,Is(Sn,xt,et,ii,Ie,ci),Ie.side=yn,Ie.needsUpdate=!0,be=!0}}be===!0&&(Bt.updateMultisampleRenderTarget(Vt),Bt.updateRenderTargetMipmap(Vt))}k.setRenderTarget(Qt,se,Te),k.setClearColor(St,ce),un!==void 0&&(et.viewport=un),k.toneMapping=en}function xr(E,J,xt){let et=J.isScene===!0?J.overrideMaterial:null;for(let ht=0,Vt=E.length;ht<Vt;ht++){let de=E[ht],{object:Qt,geometry:se,group:Te}=de,en=de.material;en.allowOverride===!0&&et!==null&&(en=et),Qt.layers.test(xt.layers)&&Is(Qt,J,xt,se,en,Te)}}function Is(E,J,xt,et,ht,Vt){it!==null&&ht.isNodeMaterial&&it.setObject(E,ht),E.onBeforeRender(k,J,xt,et,ht,Vt),E.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ht.onBeforeRender(k,J,xt,et,E,Vt),ht.transparent===!0&&ht.side===pi&&ht.forceSinglePass===!1?(ht.side=Ai,ht.needsUpdate=!0,k.renderBufferDirect(xt,J,et,ht,E,Vt),ht.side=$s,ht.needsUpdate=!0,k.renderBufferDirect(xt,J,et,ht,E,Vt),ht.side=pi):k.renderBufferDirect(xt,J,et,ht,E,Vt),E.onAfterRender(k,J,xt,et,ht,Vt)}function Si(E){let J=0;for(let xt of E)xt.texture!==null&&J++;return J}function _s(E,J,xt){J.isScene!==!0&&(J=fn);let et=ke.get(E),ht=D.state.lights,Vt=D.state.shadowsArray,de=ht.state.version,Qt=Rt.getParameters(E,ht.state,Vt,J,xt,D.state.lightProbeGridArray),se=Rt.getProgramCacheKey(Qt),Te=et.programs;et.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?J.environment:null,et.fog=J.fog;let en=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;et.envMap=B.get(E.envMap||et.environment,en),et.envMapRotation=et.environment!==null&&E.envMap===null?J.environmentRotation:E.envMapRotation,Te===void 0&&(E.addEventListener("dispose",Be),Te=new Map,et.programs=Te,et.programVariants=new Map);let un=Te.get(se);if(un!==void 0){if(et.currentProgram===un&&et.lightsStateVersion===de)return Sa(E,Qt),un}else Qt.uniforms=Rt.getUniforms(E),it!==null&&E.isNodeMaterial&&it.build(E,xt,Qt),E.onBeforeCompile(Qt,k),un=Rt.acquireProgram(Qt,se),Te.set(se,un),et.uniforms=Qt.uniforms;let be=et.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(be.clippingPlanes=wt.uniform),Sa(E,Qt),et.needsLights=Mr(E),et.lightsStateVersion=de,et.needsLights&&(be.ambientLightColor.value=ht.state.ambient,be.lightProbe.value=ht.state.probe,be.sunLights.value=ht.state.sun,be.sunLightShadows.value=ht.state.sunShadow,be.directionalLights.value=ht.state.directional,be.directionalLightShadows.value=ht.state.directionalShadow,be.spotLights.value=ht.state.spot,be.spotLightShadows.value=ht.state.spotShadow,be.rectAreaLights.value=ht.state.rectArea,be.ltc_1.value=ht.state.rectAreaLTC1,be.ltc_2.value=ht.state.rectAreaLTC2,be.pointLights.value=ht.state.point,be.pointLightShadows.value=ht.state.pointShadow,be.hemisphereLights.value=ht.state.hemi,be.sunShadowMatrix.value=ht.state.sunShadowMatrix,be.sunShadowCascade.value=ht.state.sunShadowCascade,be.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,be.spotLightMatrix.value=ht.state.spotLightMatrix,be.spotLightMap.value=ht.state.spotLightMap,be.pointShadowMatrix.value=ht.state.pointShadowMatrix),et.numLightProbeGrids=Si(D.state.lightProbeGridArray),et.currentProgram=un,et.uniformsList=null,un}function vr(E,J,xt,et,ht){let Vt=ke.get(E),de=Vt.currentProgram.id+","+et+","+ht,Qt=Vt.programVariants.get(de);return Qt===void 0?(Qt=_s(E,J,xt),Vt.programVariants.set(de,Qt)):(Vt.currentProgram=Qt,Vt.uniformsList=null,Vt.outputColorSpace=et,Vt.toneMapping=ht),Qt}function mo(E){if(E.uniformsList===null){let J=E.currentProgram.getUniforms();E.uniformsList=lo.seqWithValue(J.seq,E.uniforms)}return E.uniformsList}function Sa(E,J){let xt=ke.get(E);xt.outputColorSpace=J.outputColorSpace,xt.batching=J.batching,xt.batchingColor=J.batchingColor,xt.instancing=J.instancing,xt.instancingColor=J.instancingColor,xt.instancingMorph=J.instancingMorph,xt.skinning=J.skinning,xt.morphTargets=J.morphTargets,xt.morphNormals=J.morphNormals,xt.morphColors=J.morphColors,xt.morphTargetsCount=J.morphTargetsCount,xt.numClippingPlanes=J.numClippingPlanes,xt.numIntersection=J.numClipIntersection,xt.vertexAlphas=J.vertexAlphas,xt.vertexTangents=J.vertexTangents,xt.toneMapping=J.toneMapping}function yr(E,J,xt,et,ht){J.isScene!==!0&&(J=fn),Bt.resetTextureUnits();let Vt=J.fog,de=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?J.environment:null,Qt=Dt===null?k.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:xn.workingColorSpace,se=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Te=B.get(et.envMap||de,se),en=et.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,un=!!xt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),be=!!xt.morphAttributes.position,on=!!xt.morphAttributes.normal,Xn=!!xt.morphAttributes.color,Ln=ps;et.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Ln=k.toneMapping);let Sn=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,ii=Sn!==void 0?Sn.length:0,Ie=ke.get(et),ci=D.state.lights;if(te===!0&&(ye===!0||E!==At)){let Fn=E===At&&et.id===ft;wt.setState(et,E,Fn)}let yn=!1,mi=!1;et.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==ci.state.version||ht.isBatchedMesh&&Ie.batching===!1||!ht.isBatchedMesh&&Ie.batching===!0||ht.isBatchedMesh&&Ie.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&Ie.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&Ie.instancing===!1||!ht.isInstancedMesh&&Ie.instancing===!0||ht.isSkinnedMesh&&Ie.skinning===!1||!ht.isSkinnedMesh&&Ie.skinning===!0||ht.isInstancedMesh&&Ie.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Ie.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Ie.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Ie.instancingMorph===!1&&ht.morphTexture!==null||Ie.envMap!==Te||et.fog===!0&&Ie.fog!==Vt||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==wt.numPlanes||Ie.numIntersection!==wt.numIntersection)||Ie.vertexAlphas!==en||Ie.vertexTangents!==un||Ie.morphTargets!==be||Ie.morphNormals!==on||Ie.morphColors!==Xn||Ie.morphTargetsCount!==ii||Ie.numLightProbeGrids!==Si(D.state.lightProbeGridArray)?yn=!0:(Ie.outputColorSpace!==Qt||Ie.toneMapping!==Ln)&&(mi=!0):(yn=!0,Ie.__version=et.version);let zn=Ie.currentProgram;(yn===!0||mi===!0)&&(zn=mi===!0?vr(et,J,ht,Qt,Ln):_s(et,J,ht),it&&et.isNodeMaterial&&it.onUpdateProgram(et,zn,Ie));let ls=!1,ae=!1,xs=!1,mn=zn.getUniforms(),$n=Ie.uniforms;if(yt.useProgram(zn.program)&&(ls=!0,ae=!0,xs=!0),et.id!==ft&&(ft=et.id,ae=!0),ls||At!==E){yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),mn.setValue(tt,"projectionMatrix",E.projectionMatrix),mn.setValue(tt,"viewMatrix",E.matrixWorldInverse);let Tn=mn.map.cameraPosition;Tn!==void 0&&Tn.setValue(tt,tn.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&mn.setValue(tt,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&mn.setValue(tt,"isOrthographic",E.isOrthographicCamera===!0),At!==E&&(At=E,ae=!0,xs=!0)}if(Ie.needsLights&&(ci.state.sunShadowMap.length>0&&mn.setValue(tt,"sunShadowMap",ci.state.sunShadowMap,Bt),ci.state.directionalShadowMap.length>0&&mn.setValue(tt,"directionalShadowMap",ci.state.directionalShadowMap,Bt),ci.state.spotShadowMap.length>0&&mn.setValue(tt,"spotShadowMap",ci.state.spotShadowMap,Bt),ci.state.pointShadowMap.length>0&&mn.setValue(tt,"pointShadowMap",ci.state.pointShadowMap,Bt)),ht.isSkinnedMesh){mn.setOptional(tt,ht,"bindMatrix"),mn.setOptional(tt,ht,"bindMatrixInverse");let Fn=ht.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),mn.setValue(tt,"boneTexture",Fn.boneTexture,Bt))}ht.isBatchedMesh&&(mn.setOptional(tt,ht,"batchingTexture"),mn.setValue(tt,"batchingTexture",ht._matricesTexture,Bt),mn.setOptional(tt,ht,"batchingIdTexture"),mn.setValue(tt,"batchingIdTexture",ht._indirectTexture,Bt),mn.setOptional(tt,ht,"batchingColorTexture"),ht._colorsTexture!==null&&mn.setValue(tt,"batchingColorTexture",ht._colorsTexture,Bt));let Je=xt.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&Et.update(ht,xt,zn),(ae||Ie.receiveShadow!==ht.receiveShadow)&&(Ie.receiveShadow=ht.receiveShadow,mn.setValue(tt,"receiveShadow",ht.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&J.environment!==null&&($n.envMapIntensity.value=J.environmentIntensity),$n.dfgLUT!==void 0&&($n.dfgLUT.value=N1()),ae){if(mn.setValue(tt,"toneMappingExposure",k.toneMappingExposure),Ie.needsLights&&bi($n,xs),Vt&&et.fog===!0&&Yt.refreshFogUniforms($n,Vt),Yt.refreshMaterialUniforms($n,et,re,Ne,D.state.transmissionRenderTarget[E.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Fn=M,Tn=0;for(let si of D.state.lightProbeGridArray)si.texture!==null&&(Fn.textures[Tn]=si.texture,Fn.min[Tn]=si.boundingBox.min,Fn.max[Tn]=si.boundingBox.max,Fn.resolution[Tn]=si.resolution,Tn++);for(let si in Fn)Fn[si].length=Tn;$n.probesSH.value=Fn.textures,$n.probesMin.value=Fn.min,$n.probesMax.value=Fn.max,$n.probesResolution.value=Fn.resolution}lo.upload(tt,mo(Ie),$n,Bt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(lo.upload(tt,mo(Ie),$n,Bt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&mn.setValue(tt,"center",ht.center),mn.setValue(tt,"modelViewMatrix",ht.modelViewMatrix),mn.setValue(tt,"normalMatrix",ht.normalMatrix),mn.setValue(tt,"modelMatrix",ht.matrixWorld),et.uniformsGroups!==void 0){let Fn=et.uniformsGroups;for(let Tn=0,si=Fn.length;Tn<si;Tn++){let Sr=Fn[Tn];Le.update(Sr,zn),Le.bind(Sr,zn)}}return zn}function bi(E,J){E.ambientLightColor.needsUpdate=J,E.lightProbe.needsUpdate=J,E.sunLights.needsUpdate=J,E.sunLightShadows.needsUpdate=J,E.directionalLights.needsUpdate=J,E.directionalLightShadows.needsUpdate=J,E.pointLights.needsUpdate=J,E.pointLightShadows.needsUpdate=J,E.spotLights.needsUpdate=J,E.spotLightShadows.needsUpdate=J,E.rectAreaLights.needsUpdate=J,E.hemisphereLights.needsUpdate=J}function Mr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return vt},this.getActiveMipmapLevel=function(){return dt},this.getRenderTarget=function(){return Dt},this.setRenderTargetTextures=function(E,J,xt){let et=ke.get(E);et.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ke.get(E.texture).__webglTexture=J,ke.get(E.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:xt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,J){let xt=ke.get(E);xt.__webglFramebuffer=J,xt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(E,J=0,xt=0){Dt=E,vt=J,dt=xt;let et=null,ht=!1,Vt=!1;if(E){let Qt=ke.get(E);if(Qt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(tt.FRAMEBUFFER,Qt.__webglFramebuffer),Ct.copy(E.viewport),ve.copy(E.scissor),Oe=E.scissorTest,yt.viewport(Ct),yt.scissor(ve),yt.setScissorTest(Oe),ft=-1;return}else if(Qt.__webglFramebuffer===void 0)Bt.setupRenderTarget(E);else if(Qt.__hasExternalTextures)Bt.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let en=E.depthTexture;if(Qt.__boundDepthTexture!==en){if(en!==null&&ke.has(en)&&(E.width!==en.image.width||E.height!==en.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(E)}}let se=E.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Vt=!0);let Te=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Te[J])?et=Te[J][xt]:et=Te[J],ht=!0):E.samples>0&&Bt.useMultisampledRTT(E)===!1?et=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Te)?et=Te[xt]:et=Te,Ct.copy(E.viewport),ve.copy(E.scissor),Oe=E.scissorTest}else Ct.copy(Ge).multiplyScalar(re).floor(),ve.copy(je).multiplyScalar(re).floor(),Oe=an;if(xt!==0&&(et=gt),yt.bindFramebuffer(tt.FRAMEBUFFER,et)&&yt.drawBuffers(E,et),yt.viewport(Ct),yt.scissor(ve),yt.setScissorTest(Oe),ht){let Qt=ke.get(E.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+J,Qt.__webglTexture,xt)}else if(Vt){let Qt=J;for(let se=0;se<E.textures.length;se++){let Te=ke.get(E.textures[se]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+se,Te.__webglTexture,xt,Qt)}}else if(E!==null&&xt!==0){let Qt=ke.get(E.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Qt.__webglTexture,xt)}ft=-1};function ji(E){let J=ke.get(E);return(J.__readFormat!==E.format||J.__readType!==E.type)&&(J.__readFormat=E.format,J.__readType=E.type,J.__formatReadable=Ut.textureFormatReadable(E.format),J.__typeReadable=Ut.textureTypeReadable(E.type)),J}this.readRenderTargetPixels=function(E,J,xt,et,ht,Vt,de,Qt=0){if(!(E&&E.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(se=se[de],Array.isArray(se)&&(se=se[0])),se){yt.bindFramebuffer(tt.FRAMEBUFFER,se);try{let Te=E.textures[Qt],en=Te.format,un=Te.type;E.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Qt);let be=ji(Te);if(be.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=E.width-et&&xt>=0&&xt<=E.height-ht&&tt.readPixels(J,xt,et,ht,Xt.convert(en),Xt.convert(un),Vt)}finally{let Te=Dt!==null?ke.get(Dt).__webglFramebuffer:null;yt.bindFramebuffer(tt.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,J,xt,et,ht,Vt,de,Qt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(se=se[de],Array.isArray(se)&&(se=se[0])),se)if(J>=0&&J<=E.width-et&&xt>=0&&xt<=E.height-ht){yt.bindFramebuffer(tt.FRAMEBUFFER,se);let Te=E.textures[Qt],en=Te.format,un=Te.type;E.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Qt);let be=ji(Te);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,on),tt.bufferData(tt.PIXEL_PACK_BUFFER,Vt.byteLength,tt.STREAM_READ),tt.readPixels(J,xt,et,ht,Xt.convert(en),Xt.convert(un),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null);let Xn=Dt!==null?ke.get(Dt).__webglFramebuffer:null;yt.bindFramebuffer(tt.FRAMEBUFFER,Xn);let Ln=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await Yd(tt,Ln,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,on),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,Vt),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(on),tt.deleteSync(Ln),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,J=null,xt=0){let et=Math.pow(2,-xt),ht=Math.floor(E.image.width*et),Vt=Math.floor(E.image.height*et),de=J!==null?J.x:0,Qt=J!==null?J.y:0;Bt.setTexture2D(E,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,xt,0,0,de,Qt,ht,Vt),yt.unbindTexture()},this.copyTextureToTexture=function(E,J,xt=null,et=null,ht=0,Vt=0){let de,Qt,se,Te,en,un,be,on,Xn,Ln=E.isCompressedTexture?E.mipmaps[Vt]:E.image;if(xt!==null)de=xt.max.x-xt.min.x,Qt=xt.max.y-xt.min.y,se=xt.isBox3?xt.max.z-xt.min.z:1,Te=xt.min.x,en=xt.min.y,un=xt.isBox3?xt.min.z:0;else{let mn=Math.pow(2,-ht);de=Math.floor(Ln.width*mn),Qt=Math.floor(Ln.height*mn),E.isDataArrayTexture?se=Ln.depth:E.isData3DTexture?se=Math.floor(Ln.depth*mn):se=1,Te=0,en=0,un=0}et!==null?(be=et.x,on=et.y,Xn=et.z):(be=0,on=0,Xn=0);let Sn=Xt.convert(J.format),ii=Xt.convert(J.type),Ie;J.isData3DTexture?(Bt.setTexture3D(J,0),Ie=tt.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Bt.setTexture2DArray(J,0),Ie=tt.TEXTURE_2D_ARRAY):(Bt.setTexture2D(J,0),Ie=tt.TEXTURE_2D),yt.activeTexture(tt.TEXTURE0),yt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,J.flipY),yt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),yt.pixelStorei(tt.UNPACK_ALIGNMENT,J.unpackAlignment);let ci=yt.getParameter(tt.UNPACK_ROW_LENGTH),yn=yt.getParameter(tt.UNPACK_IMAGE_HEIGHT),mi=yt.getParameter(tt.UNPACK_SKIP_PIXELS),zn=yt.getParameter(tt.UNPACK_SKIP_ROWS),ls=yt.getParameter(tt.UNPACK_SKIP_IMAGES);yt.pixelStorei(tt.UNPACK_ROW_LENGTH,Ln.width),yt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ln.height),yt.pixelStorei(tt.UNPACK_SKIP_PIXELS,Te),yt.pixelStorei(tt.UNPACK_SKIP_ROWS,en),yt.pixelStorei(tt.UNPACK_SKIP_IMAGES,un);let ae=E.isDataArrayTexture||E.isData3DTexture,xs=J.isDataArrayTexture||J.isData3DTexture;if(E.isDepthTexture){let mn=ke.get(E),$n=ke.get(J),Je=ke.get(mn.__renderTarget),Fn=ke.get($n.__renderTarget);yt.bindFramebuffer(tt.READ_FRAMEBUFFER,Je.__webglFramebuffer),yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let Tn=0;Tn<se;Tn++)ae&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,ht,un+Tn),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ke.get(J).__webglTexture,Vt,Xn+Tn)),tt.blitFramebuffer(Te,en,Te+de,en+Qt,be,on,be+de,on+Qt,tt.DEPTH_BUFFER_BIT,tt.NEAREST);yt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(ht!==0||E.isRenderTargetTexture||ke.has(E)){let mn=ke.get(E),$n=ke.get(J);yt.bindFramebuffer(tt.READ_FRAMEBUFFER,$),yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,ut);for(let Je=0;Je<se;Je++)ae?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,mn.__webglTexture,ht,un+Je):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,mn.__webglTexture,ht),xs?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,$n.__webglTexture,Vt,Xn+Je):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,$n.__webglTexture,Vt),ht!==0?tt.blitFramebuffer(Te,en,Te+de,en+Qt,be,on,be+de,on+Qt,tt.COLOR_BUFFER_BIT,tt.NEAREST):xs?tt.copyTexSubImage3D(Ie,Vt,be,on,Xn+Je,Te,en,de,Qt):tt.copyTexSubImage2D(Ie,Vt,be,on,Te,en,de,Qt);yt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),yt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else xs?E.isDataTexture||E.isData3DTexture?tt.texSubImage3D(Ie,Vt,be,on,Xn,de,Qt,se,Sn,ii,Ln.data):J.isCompressedArrayTexture?tt.compressedTexSubImage3D(Ie,Vt,be,on,Xn,de,Qt,se,Sn,Ln.data):tt.texSubImage3D(Ie,Vt,be,on,Xn,de,Qt,se,Sn,ii,Ln):E.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,Vt,be,on,de,Qt,Sn,ii,Ln.data):E.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,Vt,be,on,Ln.width,Ln.height,Sn,Ln.data):tt.texSubImage2D(tt.TEXTURE_2D,Vt,be,on,de,Qt,Sn,ii,Ln);yt.pixelStorei(tt.UNPACK_ROW_LENGTH,ci),yt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,yn),yt.pixelStorei(tt.UNPACK_SKIP_PIXELS,mi),yt.pixelStorei(tt.UNPACK_SKIP_ROWS,zn),yt.pixelStorei(tt.UNPACK_SKIP_IMAGES,ls),Vt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&tt.generateMipmap(Ie),yt.unbindTexture()},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&Bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Bt.setTextureCube(E,0):E.isData3DTexture?Bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Bt.setTexture2DArray(E,0):Bt.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){vt=0,dt=0,Dt=null,yt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(t),e.unpackColorSpace=xn._getUnpackColorSpace()}};var Bf={type:"change"},fu={type:"start"},Hf={type:"end"},Cc=new or,zf=new Fi,F1=Math.cos(70*bc.DEG2RAD),ni=new W,Pi=2*Math.PI,wn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},du=1e-6,Pc=class extends oa{constructor(t,e=null){super(t,e),this.state=wn.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:Ks.ROTATE,TWO:Ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Kn,this._lastTargetPosition=new W,this._quat=new Kn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zs,this._sphericalDelta=new Zs,this._scale=1,this._panOffset=new W,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new W,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=B1.bind(this),this._onPointerDown=O1.bind(this),this._onPointerUp=z1.bind(this),this._onContextMenu=q1.bind(this),this._onMouseWheel=G1.bind(this),this._onKeyDown=V1.bind(this),this._onTouchStart=W1.bind(this),this._onTouchMove=X1.bind(this),this._onMouseDown=H1.bind(this),this._onMouseMove=k1.bind(this),this._interceptControlDown=Y1.bind(this),this._interceptControlUp=Z1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=wn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bf),this.update(),this.state=wn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ni.copy(e).sub(this.target),ni.applyQuaternion(this._quat),this._spherical.setFromVector3(ni),this.autoRotate&&this.state===wn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pi:n>Math.PI&&(n-=Pi),s<-Math.PI?s+=Pi:s>Math.PI&&(s-=Pi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ni.setFromSpherical(this._spherical),ni.applyQuaternion(this._quatInverse),e.copy(this.target).add(ni),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ni.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new W(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ni.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Cc.origin.copy(this.object.position),Cc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cc.direction))<F1?this.object.lookAt(this.target):(zf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cc.intersectPlane(zf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>du||8*(1-this._lastQuaternion.dot(this.object.quaternion))>du||this._lastTargetPosition.distanceToSquared(this.target)>du?(this.dispatchEvent(Bf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pi/60*this.autoRotateSpeed*t:Pi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ni.setFromMatrixColumn(e,0),ni.multiplyScalar(-t),this._panOffset.add(ni)}_panUp(t,e){this.screenSpacePanning===!0?ni.setFromMatrixColumn(e,1):(ni.setFromMatrixColumn(e,0),ni.crossVectors(this.object.up,ni)),ni.multiplyScalar(t),this._panOffset.add(ni)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ni.copy(s).sub(this.target);let r=ni.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function O1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function B1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function z1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hf),this.state=wn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function H1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wn.DOLLY;break;case Js.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wn.ROTATE}break;case Js.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wn.PAN}break;default:this.state=wn.NONE}this.state!==wn.NONE&&this.dispatchEvent(fu)}function k1(i){switch(this.state){case wn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function G1(i){this.enabled===!1||this.enableZoom===!1||this.state!==wn.NONE||(i.preventDefault(),this.dispatchEvent(fu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hf))}function V1(i){this.enabled!==!1&&this._handleKeyDown(i)}function W1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ks.ROTATE:if(this.enableRotate===!1){this.state=wn.NONE;break}this._handleTouchStartRotate(i),this.state=wn.TOUCH_ROTATE;break;case Ks.PAN:if(this.enablePan===!1){this.state=wn.NONE;break}this._handleTouchStartPan(i),this.state=wn.TOUCH_PAN;break;default:this.state=wn.NONE}break;case 2:switch(this.touches.TWO){case Ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wn.TOUCH_DOLLY_PAN;break;case Ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wn.TOUCH_DOLLY_ROTATE;break;default:this.state=wn.NONE}break;default:this.state=wn.NONE}this.state!==wn.NONE&&this.dispatchEvent(fu)}function X1(i){switch(this._trackPointer(i),this.state){case wn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wn.NONE}}function q1(i){this.enabled!==!1&&i.preventDefault()}function Y1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Z1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $i(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let M=0;M<s;M++)r[3*M+0]=n.getX(M),r[3*M+1]=n.getY(M),r[3*M+2]=n.getZ(M)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let M=0;M<l;M++){let N=9*M,D=r[N+0],_=r[N+1],R=r[N+2],j=r[N+3],k=r[N+4],Q=r[N+5],it=r[N+6],gt=r[N+7],$=r[N+8],ut=it-j,vt=gt-k,dt=$-Q,Dt=D-j,ft=_-k,At=R-Q,Ct=vt*At-dt*ft,ve=dt*Dt-ut*At,Oe=ut*ft-vt*Dt,St=1/(Math.sqrt(Ct*Ct+ve*ve+Oe*Oe)||1);c[3*M+0]=Ct*St,c[3*M+1]=ve*St,c[3*M+2]=Oe*St}let h=new Int32Array(s),f=new Float64Array(s*3),u=1;for(;u<s*2;)u<<=1;let d=u-1,x=new Int32Array(u),A=0;for(let M=0;M<s;M++){let N=3*M,D=Math.trunc(r[N+0]*a),_=Math.trunc(r[N+1]*a),R=Math.trunc(r[N+2]*a),j=(Math.imul(D,73856093)^Math.imul(_,19349663)^Math.imul(R,83492791))&d;for(;;){let k=x[j];if(k===0){let it=3*A;f[it+0]=D,f[it+1]=_,f[it+2]=R,x[j]=A+1,h[M]=A++;break}let Q=3*(k-1);if(f[Q+0]===D&&f[Q+1]===_&&f[Q+2]===R){h[M]=k-1;break}j=j+1&d}}let p=new Int32Array(A+1);for(let M=0;M<s;M++)p[h[M]+1]++;for(let M=0;M<A;M++)p[M+1]+=p[M];let m=new Int32Array(s),S=p.slice(0,A);for(let M=0;M<l;M++){let N=3*M;m[S[h[N+0]]++]=M,m[S[h[N+1]]++]=M,m[S[h[N+2]]++]=M}let P=new Float32Array(s*3);for(let M=0;M<l;M++){let N=3*M,D=c[N+0],_=c[N+1],R=c[N+2];for(let j=0;j<3;j++){let k=N+j,Q=h[k],it=0,gt=0,$=0;for(let vt=p[Q],dt=p[Q+1];vt<dt;vt++){let Dt=3*m[vt],ft=c[Dt+0],At=c[Dt+1],Ct=c[Dt+2];D*ft+_*At+R*Ct>o&&(it+=ft,gt+=At,$+=Ct)}let ut=1/(Math.sqrt(it*it+gt*gt+$*$)||1);P[3*k+0]=it*ut,P[3*k+1]=gt*ut,P[3*k+2]=$*ut}}return e.setAttribute("normal",new Jn(P,3,!1)),e}var gr=document.getElementById("stage"),kf=document.getElementById("msg"),Gf={r0:["\u4E0B\u306E\u5E83\u3055",3.2,2.4,4],rw:["\u304F\u3073\u308C\u306E\u7D30\u3055",2.8,1.8,3.6],hw:["\u304F\u3073\u308C\u306E\u9AD8\u3055",.7,.3,3],rt:["\u4E0A\u306E\u5E83\u3055",3.8,2.6,5],f1:["1.5\u968E\u306E\u9AD8\u3055",2.2,1.4,3.2],f2:["2\u968E\u306E\u9AD8\u3055",4.2,2.4,5.5],h:["\u88CF\u30C6\u30E9\u30B9\u306E\u9AD8\u3055",5.2,3.2,7],sw:["\u968E\u6BB5\u306E\u5E83\u3055",.9,.4,1.2,.02],sd:["\u968E\u6BB5\u306E\u5965\u884C\u304D",.31,.17,.39,.02],rp:["\u5186\u3044\u53F0\u306E\u5E83\u3055",1.7,1,2],ht:["\u9418\u697C\u306E\u9AD8\u3055",6.6,3.5,7.5]},Pe={},J1=()=>{for(let i in Gf)Pe[i]=Gf[i][1]};J1();try{let At=function(v,g,y,w,T,O){let X=g.elements,z=Math.floor(J(X[12]*7.3,X[13]*5.1,X[14]*9.7)*64),H=v[0]==="w",q=ut[H?"wood":v](z).map((L,F)=>F<2?L+(F&&H?.003:0)+.0015:L-(F===3&&H?.008:.003));return H?(q[0]=J(X[14],X[12],3),q[2]=Math.max(y,w,T)/3.4):v==="stone"&&z%2&&(q[0]+=q[2],q[2]*=-1),O&&(q[1]+=q[3],q[3]*=-1),[q,v==="slate"?1:v==="wood"?2:v==="woodx"?3:0]},In=function(v,g,y,w,T,O=0,X=0){let z=y-g>=360,H=Math.max(2,Math.ceil((y-g)/4)),q=[w,...v===yt&&Pe.hw>w+.01&&Pe.hw<T-.01?[Pe.hw]:[],T],L=[],F=(...I)=>{for(let G of I)L.push(...G)},V=I=>[O,I,X],U=(I,G)=>{let[Z,nt]=Ut(v(I),g+(y-g)*G/H);return[O+Z,I,X+nt]};for(let I=0;I<H;I++){for(let G=0;G<q.length-1;G++){let[Z,nt]=[q[G],q[G+1]];F(U(Z,I),U(Z,I+1),U(nt,I+1),U(Z,I),U(nt,I+1),U(nt,I))}F(V(T),U(T,I),U(T,I+1)),F(V(w),U(w,I+1),U(w,I))}if(!z)for(let I=0;I<q.length-1;I++){let[G,Z]=[q[I],q[I+1]];F(V(G),U(G,0),U(Z,0),V(G),U(Z,0),V(Z)),F(V(G),U(Z,H),U(G,H),V(G),V(Z),U(Z,H))}let Y=new pn;return Y.setAttribute("position",new Re(L,3)),Y.computeVertexNormals(),$i(Y,.35)},ke=function(v,g,y,w,T,O=96){let X=[],z=(q,L)=>{let F=q%O*360/O,[V,U]=Ut(v(F),F);return[g+V,L,y+U]};for(let q=0;q<O;q++){let L=z(q,w),F=z(q+1,w),V=z(q+1,T),U=z(q,T);X.push(...L,...F,...V,...L,...V,...U,g,T,y,...U,...V,g,w,y,...F,...L)}let H=new pn;return H.setAttribute("position",new Re(X,3)),H.computeVertexNormals(),$i(H,.35)},kt=function(v,g,y,w,T,O){let X=new ds(1,1,1,4,1),z=X.attributes.position,H=at(1,1,1),q=H.attributes.position;for(let L=0;L<q.count;L++){let F=q.getY(L)>0;q.setXYZ(L,q.getX(L)*(F?y:v),F?O:T,q.getZ(L)*(F?w:g))}return X.dispose(),H.computeVertexNormals(),H},Rt=function(v,g,y,w){let T=[-v/2,y,g/2],O=[v/2,y,g/2],X=[0,y+w,g/2],z=[-v/2,y,-g/2],H=[v/2,y,-g/2],q=[0,y+w,-g/2],L=[T,O,X,H,z,q,T,X,q,T,q,z,O,H,q,O,q,X,T,z,H,T,H,O].flat(),F=new pn;return F.setAttribute("position",new Re(L,3)),F.computeVertexNormals(),F},bt=function(v,g,y,w,T,O,X,z,H=0,q=0){for(let L of X.r)Bt(v,ie(new ta(y,L[1],6,z*Math.max(3,Math.ceil((T-w)/z/4)),(T-w)*ot),z,F=>[y+w,L[0]*9+v,F*3.7+1]),g===$t?tn:g,F=>{F.rotation.set(-Math.PI/2,0,(w-90)*ot),F.position.set(H,O+L[0],q)});for(let L=0;L<=z;L++){let F=w+(T-w)*L/z,[V,U]=Ut(y,F);wt(v,H+V,O,q+U,F,X)}},Xt=function(v,g,y,w,T){let O=Math.max(3,Math.ceil((w-y)/2.5)),X=v.length,z=[],H=(F,V)=>{let U=y+(w-y)*F/O,[Y,I]=v[V%X],G=.005*et(U*.35+V*3,I*9,g),[Z,nt]=Ut(g+Y+G,U);return[Z,T+I+G,nt]},q=F=>{let[V,U]=Ut(g,y+(w-y)*F/O);return[V,T+v.reduce((Y,I)=>Y+I[1],0)/X,U]};for(let F=0;F<X;F++){for(let V=0;V<O;V++)z.push(...H(V,F),...H(V+1,F),...H(V+1,F+1),...H(V,F),...H(V+1,F+1),...H(V,F+1));z.push(...q(0),...H(0,F),...H(0,F+1),...q(O),...H(O,F+1),...H(O,F))}let L=new pn;return L.setAttribute("position",new Re(z,3)),L.computeVertexNormals(),$i(L,.45)},ee=function(v,g,y,w,T){let O=g*(w-y)*ot,X=Math.max(2,Math.round(O/1.28)),z=(w-y)/X,H=Math.SQRT2,q=I=>{let G=b(I.map(([Z,nt])=>[Z*H,nt]),4);return G.rotateY(Math.PI/4),G},L=(I,G)=>{let Z=new Cs(I,jt,G.length);G.forEach((nt,rt)=>Z.setMatrixAt(rt,nt)),Z.castShadow=Z.receiveShadow=!0,Z.userData.kit=1,Z.frustumCulled=!1,tt[v-1].add(Z)},F=(I,G=1)=>{let[Z,nt]=Ut(g,I);return ae([Z,T,nt],[0,I*ot]).multiply(new Fe().makeScale(G,1,G))},V=[],U=[],Y=.09/g/ot;for(let I=0;I<=X;I++)V.push(F(y+z*I));for(let I=0;I<X;I++){let G=y+z*I+Y,Z=y+z*(I+1)-Y,nt=Math.max(2,Math.round(g*(Z-G)*ot/.235));Bt(v,Xt([[-.105,-.02],[.105,-.02],[.105,.08],[.082,.11],[-.082,.11],[-.105,.08]],g,G,Z,T),jt),Bt(v,Xt([[-.078,.52],[.078,.52],[.082,.55],[.112,.565],[.112,.605],[.088,.63],[-.088,.63],[-.112,.605],[-.112,.565],[-.082,.55]],g,G,Z,T),jt);for(let rt=0;rt<nt;rt++){let ct=G+(Z-G)*(rt+.5)/nt;U.push(F(ct,1+.05*(J(ct,I,rt)-.5)))}}L(q([[0,-.02],[.128,-.02],[.128,.1],[.104,.125],[.104,.6],[.118,.615],[.118,.638],[.142,.655],[.142,.705],[.118,.73],[0,.742]]),V),L(B([[0,.1],[.06,.1],[.06,.135],[.04,.148],[.036,.162],[.052,.19],[.069,.235],[.067,.285],[.048,.345],[.032,.395],[.03,.43],[.045,.442],[.045,.458],[.033,.468],[.058,.485],[.058,.53],[0,.53]],14),U),L(B([[0,.72],[.062,.72],[.062,.745],[.036,.758],[.036,.772],...[...Array(9)].map((I,G)=>{let Z=(-62+152*G/8)*ot;return[Math.max(0,.096*Math.cos(Z)),.858+.096*Math.sin(Z)]})],18),[V[0],V[X]])},jn=function(v,g,y){let w=Math.min(.03,Math.min(v,g,y)*.24),T=v/2,O=g/2,X=y/2,z=[],H=(I,G,Z,nt)=>[[I*(nt===0?T:T-w),G*(nt===1?O:O-w),Z*(nt===2?X:X-w)]][0],q=(...I)=>{let G=new W(...I[1]).sub(new W(...I[0])).cross(new W(...I[2]).sub(new W(...I[0]))),Z=[0,1,2].map(nt=>I[0][nt]+I[1][nt]+I[2][nt]);G.x*Z[0]+G.y*Z[1]+G.z*Z[2]<0&&([I[1],I[2]]=[I[2],I[1]]),z.push(...I.flat())},L=(I,G,Z,nt)=>{q(I,G,Z),q(I,Z,nt)};for(let I of[1,-1]){L(H(I,-1,-1,0),H(I,1,-1,0),H(I,1,1,0),H(I,-1,1,0)),L(H(-1,I,-1,1),H(1,I,-1,1),H(1,I,1,1),H(-1,I,1,1)),L(H(-1,-1,I,2),H(1,-1,I,2),H(1,1,I,2),H(-1,1,I,2));for(let G of[1,-1]){L(H(I,G,-1,0),H(I,G,1,0),H(I,G,1,1),H(I,G,-1,1)),L(H(I,-1,G,0),H(I,1,G,0),H(I,1,G,2),H(I,-1,G,2)),L(H(-1,I,G,1),H(1,I,G,1),H(1,I,G,2),H(-1,I,G,2));for(let Z of[1,-1])q(H(I,G,Z,0),H(I,G,Z,1),H(I,G,Z,2))}}let F=[],V=Math.min(v,g,y)>.09?.013:.005,U=v*7+g*13+y*3;for(let I=0;I<z.length;I+=9){let G=[0,3,6].map(ct=>z.slice(I+ct,I+ct+3)),Z=new W(...G[1]).sub(new W(...G[0])).cross(new W(...G[2]).sub(new W(...G[0]))),nt=[Math.abs(Z.x),Math.abs(Z.y),Math.abs(Z.z)],rt=nt.indexOf(Math.max(...nt));for(let ct of G){let It=ct[0]/v+.5,Nt=ct[1]/g+.5,Ht=ct[2]/y+.5;F.push(...rt===2?[It,Nt]:rt===0?[Ht,Nt]:[It,Ht])}}for(let I=0;I<z.length;I+=3){let[G,Z,nt]=z.slice(I,I+3);for(let rt=0;rt<3;rt++)z[I+rt]+=V*et(G*3.1+U+rt*5,Z*3.1+rt*3,nt*3.1+U)}let Y=new pn;return Y.setAttribute("position",new Re(z,3)),Y.setAttribute("uv",new Re(F,2)),Y.computeVertexNormals(),Y},Mi=function(v,g,y,w,T,O,X,z){if(Et){C(),C();return}let H=ki(g,.12),q=ki(y,.05),L=ki(w,.12),F=[H,q,L].map(ct=>ct.toFixed(2)).join("_"),V=v+"|"+F;Le.has(F)||Le.set(F,jn(H,q,L)),zt.has(V)||zt.set(V,{l:v,key:F,m:[],c:[],t:[],k:[]});let U=new Fe().compose(new W(...T),uo.setFromEuler(ya.set(O[0],O[1],O[2]||0,"YXZ")),new W(g/H,y/q,w/L));z&&U.premultiply(z);let Y=zt.get(V),[I,G]=At(vt,U,g,y,w,dt);Y.t.push(...I),Y.k.push(K||G),Y.m.push(U);let Z=C(-.03,.03),nt=C(-.035,.035),rt=U.elements;Y.c.push(vt[0]==="w"?_s(Is||vr[X]||"beam",rt[12],rt[13],rt[14]).offsetHSL(0,Z*.6,nt*.6):new Me(X).offsetHSL(0,Z,nt))},yr=function(v,g,y,w,T,O,X=1){let z=g.map(rt=>new W(...rt)),H=new W(...T),q=z.length,L=z.map((rt,ct)=>{let It=z[Math.min(q-1,ct+1)].clone().sub(z[Math.max(0,ct-1)]).normalize(),Nt=new W().crossVectors(H,It).normalize(),Ht=new W().crossVectors(It,Nt).normalize(),Gt=(1+.05*Math.sin(ct*2.1+y*40))*(1+(X-1)*ct/(q-1)),pe=1+(X-1)*ct/(q-1);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Ke,Ce])=>rt.clone().addScaledVector(Nt,Ke*y/2*Gt).addScaledVector(Ht,Ce*w/2*pe))}),F=[],V=[],U=(rt,ct,It,Nt,Ht,Gt)=>{for(let pe of[rt,ct,It,rt,It,Nt])F.push(pe.x,pe.y,pe.z);V.push(0,Ht,1,Ht,1,Gt,0,Ht,1,Gt,0,Gt)};for(let rt=0;rt<q-1;rt++)for(let ct=0;ct<4;ct++){let It=(ct+1)%4;U(L[rt][ct],L[rt][It],L[rt+1][It],L[rt+1][ct],rt/(q-1),(rt+1)/(q-1))}U(L[0][3],L[0][2],L[0][1],L[0][0],0,.05),U(L[q-1][0],L[q-1][1],L[q-1][2],L[q-1][3],0,.05);let Y=new pn,I=F.length/3,G=z.slice(1).reduce((rt,ct,It)=>rt+ct.distanceTo(z[It]),0),Z=Math.floor(J(g[0][0]*3,g[0][1],g[0][2]*5)*4),nt=new Float32Array(I*4);for(let rt=0;rt<I;rt++)nt.set([J(g[0][0],g[0][1],g[0][2]),1-(.375+.0625*(Z+1))+.004,G/3.4,.0545],rt*4);return Y.setAttribute("position",new Re(F,3)),Y.setAttribute("uv",new Re(V,2)),Y.setAttribute("aT",new Jn(nt,4)),Y.setAttribute("aK",new Jn(new Float32Array(I).fill(2),1)),Y.computeVertexNormals(),Bt(v,Y,Sa(!O||vr[O]?"#"+_s(O?O==="#7a4a2c"?"beam":vr[O]:"brace",g[0][0],g[0][1],g[0][2]).getHexString():O))},Mr=function(v,g,y,w,T,O,{cx:X=0,cz:z=0,red:H=.17,ch:q=Pe.f1/7,hide:L,n0:F}={}){let V=typeof O=="function"?O:()=>O,U=typeof O=="function"?Pe.h:O,Y=F||Math.max(1,Math.round((U-T)/q)),I=(U-T)/Y;for(let G=0;G<Y;G++){let Z=T+G*I,nt=g(Z+I/2),rt=nt*(w-y)*ot,ct=[],It=0;for(w-y<359;It<rt-.22;){let Gt=Be(_r);ct.push(Gt),It+=Gt}let Nt=rt/It,Ht=0;for(let Gt of ct){let pe=Gt*Nt,Ke=y+(Ht+pe/2)/nt/ot;Ht+=pe;let Ce=Math.min(I,V(Ke)-Z);if(Ce<.07||L&&L(Ke,Z,Ce))continue;let Ve=Z+Ce/2,gn=g(Ve),Un=(g(Z+Ce)-g(Z))/Ce,Ot=C(-.012,.028),[Ee,$e]=Ut(gn-.055+Ot,Ke);Mi(v,pe-.022,Ce-.02,.19,[X+Ee,Ve,z+$e],[Math.atan(Un)+C(-.014,.014),Ke*ot+C(-.016,.016),C(-.01,.01)],Gi(H))}}},ji=function(v,g,y,w,T,O,X,z,{cx:H=0,cz:q=0,red:L=.14,hide:F}={}){let V=Math.max(1,Math.round(g*(w-y)*ot/z));for(let U=0;U<V;U++){let Y=y+(w-y)*(U+.5)/V,[I,G]=Ut(g-X/2,Y);F&&F(H+I,q+G)||Mi(v,2*g*Math.tan((w-y)*ot/V/2)*.985-.016,O,X+C(-.02,.03),[H+I*(1+C(-.004,.006)),T+O/2+C(-.006,.008),q+G],[C(-.012,.012),Y*ot+C(-.012,.012),C(-.01,.01)],Gi(L))}},ht=function(v){let w=[],T=q=>{for(let L=0;L<v.length-1;L++)if(q<=v[L+1][1]+1e-6){let[F,V]=[v[L],v[L+1]];return F[0]+(V[0]-F[0])*(q-F[1])/(V[1]-F[1])}return v.at(-1)[0]},O=v[0][1],X=v.at(-1)[1],z=(q,L)=>{L%=96;let F=O+(X-O)*q/30,V=L/96*Math.PI*2,U=Math.cos(V),Y=Math.sin(V),I=q===30?.2:1,G=T(F),[Z,nt,rt]=Qt(G*U,F,G*Y),ct=G+I*(.1*et(U*1.4+5,F*1.1,Y*1.4)+(.17+.22*rt)*se(0,.52,nt)-.12+.03*et(G*U*4,F*4,G*Y*4));return[ct*U,F,ct*Y]};for(let q=0;q<96;q++){for(let L=0;L<30;L++){let F=z(L,q),V=z(L,q+1),U=z(L+1,q+1),Y=z(L+1,q);w.push(...F,...U,...V,...F,...Y,...U)}w.push(0,O,0,...z(0,q),...z(0,q+1),0,X,0,...z(30,q+1),...z(30,q))}let H=new pn;return H.setAttribute("position",new Re(w,3)),H.computeVertexNormals(),$i(H,.4)},en=function(v){let g=Pe.h/5.2,y=w=>{if(w=(w%360+360)%360,w<Te[0][0]||w>Te.at(-1)[0])return-1;for(let T=0;T<Te.length-1;T++)if(w<=Te[T+1][0]){let[O,X]=[Te[T],Te[T+1]];return O[1]+(X[1]-O[1])*xt((w-O[0])/(X[0]-O[0]))}return-1};Vt=(w,T)=>{let O=Math.sin(w*ot)*3,X=Math.cos(w*ot)*3;return Math.min(y(w)*g,v(w)-.42)-T+.42*et(O*.95+4,T*1.25,X*.95)+.2*et(O*2.6,T*2.4+3,X*2.6)},de=(w,T)=>{let O=Vt(w,T);if(O<-.16)return 0;let X=Math.sin(w*ot)*3.2,z=Math.cos(w*ot)*3.2,H=se(-.05,.42,O),[q,L,F]=Qt(X,T,z);return Math.max(0,H*(-.02+(.14+.24*F)*se(0,.34,L)+.08*et(X*.8+5,T*.9,z*.8)+.035*et(X*4,T*4,z*4)))}},un=function(v,g,y=0,w=360){let T=w-y>=360,O=Math.round((w-y)/2.1),X=Math.max(4,Math.round((g-v)/.13)),z=[],H=(L,F)=>{let V=v+(g-v)*F/X,U=y+(w-y)*(T?L%O:L)/O,Y=Vt(U,V),I=se(-.1,.4,Y),[G,Z]=Ut(yt(V)-.24*(1-I)+de(U,V)+.035*I,U);return[G,V,Z]};for(let L=0;L<O;L++){for(let F=0;F<X;F++){let V=H(L,F),U=H(L+1,F),Y=H(L+1,F+1),I=H(L,F+1);F%2?z.push(...V,...U,...Y,...V,...Y,...I):z.push(...V,...U,...I,...U,...Y,...I)}z.push(0,g,0,...H(L,X),...H(L+1,X),0,v,0,...H(L+1,0),...H(L,0))}if(!T)for(let[L,F]of[[0,1],[O,-1]])for(let V=0;V<X;V++){let U=v+(g-v)*V/X,Y=v+(g-v)*(V+1)/X,I=[0,U,0],G=[0,Y,0],Z=H(L,V),nt=H(L,V+1);F>0?z.push(...I,...Z,...nt,...I,...nt,...G):z.push(...I,...nt,...Z,...I,...G,...nt)}let q=new pn;return q.setAttribute("position",new Re(z,3)),q.computeVertexNormals(),$i(q,.4)},Xn=function(v,g,y,w,T,O,X,z){let H=on[v]||(on[v]={v:[],u:[],c:[],t:[]}),q=new Me(z).offsetHSL(0,C(-.03,.03),C(-.035,.035)),L=Math.max(1,Math.ceil((y-g)/5)),F=.011,V=ut.stone(Math.floor(J(g,w,O)*64)).map((Z,nt)=>nt<2?Z+.0015:Z-.003),U=(w+T)/2,Y=[[w+F,0,0],[T-F,0,0],[T-F,X-.03,0],[T-F-.03,X,.03],[w+F+.03,X,.03],[w+F,X-.03,0]],I=(Z,nt,rt=0)=>{let[ct,It,Nt]=Y[nt],Ht=(F+Nt)/ct/ot,Gt=g+Ht+(y-g-2*Ht)*Z/L,[pe,Ke]=Ut(ct,Gt);return[pe,O-X+It,Ke,rt===2?(ct-w)/(T-w):Z/L,rt?It/X:(ct-w)/(T-w)]},G=(...Z)=>{for(let[nt,rt,ct,It,Nt]of Z)H.v.push(nt,rt,ct),H.u.push(It,Nt),H.c.push(q.r,q.g,q.b),H.t.push(...V)};for(let Z=0;Z<L;Z++)for(let nt=0;nt<6;nt++){let rt=(nt+1)%6,ct=nt===3?0:1;G(I(Z,nt,ct),I(Z+1,nt,ct),I(Z+1,rt,ct),I(Z,nt,ct),I(Z+1,rt,ct),I(Z,rt,ct))}for(let Z=1;Z<5;Z++)G(I(0,0,2),I(0,Z,2),I(0,Z+1,2)),G(I(L,0,2),I(L,Z+1,2),I(L,Z,2))},Ln=function(){for(let v in on){let g=on[v],y=new pn,w=g.v.length/3;y.setAttribute("position",new Re(g.v,3)),y.setAttribute("uv",new Re(g.u,2)),y.setAttribute("color",new Re(g.c,3)),y.setAttribute("aT",new Re(g.t,4)),y.setAttribute("aK",new Re(new Float32Array(w),1)),y.computeVertexNormals(),Bt(+v,y,be)}on={}},ii=function(v,g,y,w){Sn=[];let T=.52,O=[];for(let q=-9;q<10;q++)for(let L=-9;L<10;L++)O.push([(q+(L&1)*.5+C(-.26,.26))*T,(L*.87+C(-.24,.24))*T]);let X=[],z=[];for(let q of O){if(Math.hypot(...q)>g+.4)continue;let L=[...Array(26)].map((Z,nt)=>Ut(g,nt*360/26));for(let Z of O){let nt=Z[0]-q[0],rt=Z[1]-q[1],ct=Math.hypot(nt,rt);if(!ct||ct>1.7)continue;let It=nt/ct,Nt=rt/ct,Ht=(q[0]+Z[0])/2*It+(q[1]+Z[1])/2*Nt-.02,Gt=[];for(let pe=0;pe<L.length;pe++){let Ke=L[pe],Ce=L[(pe+1)%L.length],Ve=Ke[0]*It+Ke[1]*Nt-Ht,gn=Ce[0]*It+Ce[1]*Nt-Ht;if(Ve<=0&&Gt.push(Ke),Ve*gn<0){let Un=Ve/(Ve-gn);Gt.push([Ke[0]+(Ce[0]-Ke[0])*Un,Ke[1]+(Ce[1]-Ke[1])*Un])}}if(L=Gt,L.length<3)break}if(L.length<3)continue;let F=[L.reduce((Z,nt)=>Z+nt[0],0)/L.length,L.reduce((Z,nt)=>Z+nt[1],0)/L.length];if(!w(...F))continue;for(let Z=0;Z<L.length;Z++){let nt=L[Z],rt=L[(Z+1)%L.length],ct=Math.hypot(rt[0]-nt[0],rt[1]-nt[1]);if(ct<.02)continue;let It=(rt[1]-nt[1])/ct,Nt=-(rt[0]-nt[0])/ct,Ht=(nt[0]+rt[0])/2,Gt=(nt[1]+rt[1])/2,pe=(Ht-F[0])*It+(Gt-F[1])*Nt<0?-1:1,Ke=Math.hypot(Ht,Gt)>g-.03?-.012:.02,Ce=[nt[0]+It*pe*Ke,nt[1]+Nt*pe*Ke],Ve=[rt[0]+It*pe*Ke,rt[1]+Nt*pe*Ke],gn=[(Ce[0]+Ve[0])/2,(Ce[1]+Ve[1])/2];Sn.some(Un=>Math.hypot(Un.M[0]-gn[0],Un.M[1]-gn[1])<.035)||Sn.push({A:Ce,B:Ve,M:gn,L:ct})}let V=y+.045+C(-.012,.012),U=Z=>{Y.multiplyScalar(1.32),Z(),Y.multiplyScalar(1/1.32)},Y=new Me(Be(fo)).offsetHSL(0,0,C(-.03,.03)),I=(...Z)=>{for(let nt of Z)X.push(...nt),z.push(Y.r,Y.g,Y.b)},G=(Z,nt)=>[F[0]+(Z[0]-F[0])*nt,F[1]+(Z[1]-F[1])*nt];for(let Z=0;Z<L.length;Z++){let nt=L[Z],rt=L[(Z+1)%L.length],ct=G(nt,.93),It=G(rt,.93);Math.hypot(nt[0]-rt[0],nt[1]-rt[1])<1e-4||(I([F[0],V,F[1]],[ct[0],V,ct[1]],[It[0],V,It[1]]),U(()=>{I([ct[0],V,ct[1]],[nt[0],V-.02,nt[1]],[rt[0],V-.02,rt[1]]),I([ct[0],V,ct[1]],[rt[0],V-.02,rt[1]],[It[0],V,It[1]])}),I([nt[0],V-.02,nt[1]],[nt[0],y-.05,nt[1]],[rt[0],y-.05,rt[1]]),I([nt[0],V-.02,nt[1]],[rt[0],y-.05,rt[1]],[rt[0],V-.02,rt[1]]))}}let H=new pn;H.setAttribute("position",new Re(X,3)),H.setAttribute("color",new Re(z,3)),H.computeVertexNormals(),Bt(v,H,Ie)},ci=function(){for(let v of zt.values()){let g=Le.get(v.key),y=new pn;for(let T in g.attributes)y.setAttribute(T,g.attributes[T].clone());y.setAttribute("aT",new Ri(new Float32Array(v.t),4)),y.setAttribute("aK",new Ri(new Float32Array(v.k),1));let w=new Cs(y,sn,v.m.length);v.m.forEach((T,O)=>{w.setMatrixAt(O,T),w.setColorAt(O,v.c[O])}),w.castShadow=w.receiveShadow=!0,w.userData.kit=1,w.frustumCulled=!1,tt[v.l-1].add(w)}},mi=function(v,g,y,w,T=5,O=.72){let X=[],z=q=>{let L=q/T,F=Math.sin(Math.PI*Math.min(1,Math.pow(L,O)))*g/2*(L<1?1:0),V=v*L,U=w*L*L;return q===0||q===T?[[0,U,V]]:[[-F,U+y*.35,V],[0,U,V],[F,U+y*.35,V],[0,U-y,V]]};for(let q=0;q<T;q++){let L=z(q),F=z(q+1);for(let V=0;V<4;V++){let U=(V+1)%4;L.length===1?X.push(...L[0],...F[V],...F[U]):F.length===1?X.push(...L[U],...L[V],...F[0]):X.push(...L[V],...F[V],...F[U],...L[V],...F[U],...L[U])}}let H=new pn;return H.setAttribute("position",new Re(X,3)),H.computeVertexNormals(),H},Dc=function(v,g,y,w,T,O,X){let z=new fi;z.position.set(g,y,w),z.scale.setScalar(T),tt[v-1].add(z),Bt(z,b(Wf,24),Vf),Bt(z,b([[0,.34],[.268,.34],[.268,.375],[.15,.4],[0,.41]],24),ba),X(v,ae([g,y,w],[0,O*ot],T).multiply(ae([0,.39,0],[0,0]))),Xf(v,g,y,w,.24*T,.24*T,O)},mu=function(v,g,y,w,T,O,X){let z=new fi;z.position.set(g,y,w),z.rotation.y=O*ot,tt[v-1].add(z);let H=ae([g,y,w],[0,O*ot]);Bt(z,at(T-.02,.36,.5),Lc,V=>V.position.y=.18);for(let V of[-1,1])Bt(z,at(T+.08,.1,.07),Lc,U=>U.position.set(0,.37,V*.255)),Bt(z,at(.07,.1,.44),Lc,U=>U.position.set(V*(T/2+.005),.37,0));Bt(z,at(T-.1,.05,.42),ba,V=>V.position.y=.375);let q=Math.max(3,Math.round(T/.27));for(let V of[-1,1])for(let U=0;U<q;U++)Je(v,"leaf",H.clone().multiply(ae([(U-(q-1)/2)*(T-.22)/(q-1),.42,V*.12],[0,V>0?0:Math.PI])).multiply(ae([0,0,0],[-16*ot,0],.72)),Fn[0]);let L=.19,F=Math.floor((T-.12)/L);for(let[V,U]of[[-1,0],[0,1],[1,0]]){let Y=F-U;for(let I=0;I<Y;I++){let G=(I-(Y-1)/2)*L,Z=V*.15,nt=.62-.35*(G/T)**2-1.2*Z*Z;Je(v,"stem",H.clone().multiply(ae([G,.4,Z],[0,0],[.8,nt-.4,.8])),"#6f8a35");let rt=X[(Math.abs(2*I-(Y-1))/2|0)%2^(V!==0?1:0)];Sr(v,H.clone().multiply(ae([G,nt,Z],[V*.42,0,-G*.7])),rt[0],rt[1])}}},Yf=function(v){if(Nc[v])return Nc[v];let g=window.TREES[v],y=g.v,w=g.f,T=new pn,O=new Float32Array(y.length);for(let G=0;G<y.length;G++)O[G]=y[G]*3.4/32767;T.setAttribute("position",new Jn(O,3)),T.setIndex(new Jn(w,1)),T.computeVertexNormals();let X=T.toNonIndexed(),z=X.attributes.position,H=X.attributes.normal,q=new Float32Array(z.count*3),[L,F,V]=qf[v].map(G=>new Me(G)),U=new Me("#6a523d"),Y=new Me("#9b7e5c"),I=new Me;for(let G=0;G<z.count;G++){let Z=z.getX(G),nt=z.getY(G),rt=z.getZ(G),ct=H.getY(G),It=et(Z*2.3+4,nt*2.3,rt*2.3)*.18;if(G<g.leaf*3){let Nt=Math.max(0,Math.min(1,.5+.42*ct+It+(nt/g.h-.6)*.35));I.copy(L).multiplyScalar(.5).lerp(F,Math.max(0,Nt-.35)*(v==="willow"?.3:.45));let Ht=Zf[v];z.setXYZ(G,Z-H.getX(G)*Ht,nt-ct*Ht,rt-H.getZ(G)*Ht)}else I.copy(U).lerp(Y,Math.max(0,Math.min(1,.45+.3*ct+It*1.6)));I.toArray(q,G*3)}return X.setAttribute("color",new Jn(q,3)),X.userData.keep=1,T.dispose(),Nc[v]=X},Oc=function(v,g,y,w,T,O,X,z,H){ft(()=>{he=H;let q=[],L=[],F=new Me("#66503b"),V=new Me("#947757"),U=(G,Z,nt)=>new W(G,Z,nt),Y=U(0,1,0);for(let G=0;G<X;G++){let Z=(360*G/X+C(-16,16))*ot,nt=C(-.35,.35),rt=O*C(.78,1.12),ct=T*C(.34,.46),It=6,Nt=Ce=>{let Ve=Ce/It,gn=T*.55+(rt-T*.55)*Ve,Un=Z+nt*Ve*Ve;return U(g+Math.sin(Un)*gn,y+T*.95*Math.pow(1-Ve,2.1)-.03*Ve*Ve+.012*Math.sin(Ve*9+G),w+Math.cos(Un)*gn)},Ht=[];for(let Ce=0;Ce<=It;Ce++){let Ve=Nt(Ce),gn=Nt(Math.min(It,Ce+1)).sub(Nt(Math.max(0,Ce-1))).normalize(),Un=U().crossVectors(gn,Y).normalize(),Ot=U().crossVectors(Un,gn),Ee=ct*(1-.8*Ce/It);Ht.push([...Array(6)].map(($e,Tt)=>{let le=Tt*Math.PI/3;return Ve.clone().addScaledVector(Un,Math.cos(le)*Ee).addScaledVector(Ot,Math.sin(le)*Ee*.8)}))}let Gt=(...Ce)=>{for(let Ve of Ce){q.push(Ve.x,Ve.y,Ve.z);let gn=F.clone().lerp(V,Math.max(0,Math.min(1,(Ve.y-y)/(T*1.2)+.35)));L.push(gn.r,gn.g,gn.b)}};for(let Ce=0;Ce<It;Ce++)for(let Ve=0;Ve<6;Ve++){let gn=(Ve+1)%6;Gt(Ht[Ce][Ve],Ht[Ce+1][Ve],Ht[Ce+1][gn]),Gt(Ht[Ce][Ve],Ht[Ce+1][gn],Ht[Ce][gn])}let pe=Nt(0),Ke=Nt(It);for(let Ce=0;Ce<6;Ce++){let Ve=(Ce+1)%6;Gt(pe,Ht[0][Ce],Ht[0][Ve]),Gt(Ke,Ht[It][Ve],Ht[It][Ce])}}let I=new pn;I.setAttribute("position",new Re(q,3)),I.setAttribute("color",new Re(L,3)),I.computeVertexNormals(),Bt(v,$i(I,.7),_u);for(let G=0;G<46;G++){let Z=C(0,360)*ot,nt=T*.7+(O*1.05-T*.7)*Math.pow(C(),.8),rt=g+Math.sin(Z)*nt,ct=w+Math.cos(Z)*nt,It=C(.026,.052);et(rt*3+5,1,ct*3)<-.12||Je(v,"pad"+Math.floor(C(0,2)),new Fe().compose(U(rt,y+.004,ct),new Kn().setFromAxisAngle(Y,C(0,6)),U(It,It*.55,It*1.2)),Be(["#77853f","#5f7638","#8f9b4c","#6a7f3c"]))}for(let G=0;G<9;G++){let Z=(G*40+C(-15,15))*ot,nt=T+(O-T)*C(.15,.9),rt=g+Math.sin(Z)*nt,ct=w+Math.cos(Z)*nt;for(let It=0,Nt=4+Math.floor(C(0,3)),Ht=C(0,360);It<Nt;It++)Je(v,"grass",new Fe().makeTranslation(rt,y-.01,ct).multiply(ae([0,0,0],[0,(Ht+It*360/Nt+C(-16,16))*ot])).multiply(ae([0,0,.01],[-C(48,80)*ot,0],C(.38,.72))),Be(["#6f9440","#88a84c","#5c8440"]))}for(let G=0;G<10;G++){let Z=C(0,360)*ot,nt=T+(O*1.5-T)*C();Je(v,"lf",new Fe().makeTranslation(g+Math.sin(Z)*nt,y+.022,w+Math.cos(Z)*nt).multiply(ae([0,0,0],[C(-.25,.25),C(0,6),C(-.2,.2)],C(.45,.75))),Be(z))}})},Qf=function(v){let y=[],w=(I,G,Z)=>{let[nt,rt]=Ut(I,G);return[nt,Z,rt]},T=I=>I%288*360/288,O=I=>.075+.055*Math.max(0,et(I*.16,3,0)*1.6)+.085*J(Math.round(I/1.25)%288,2,5),X=[[-.16,0],[-.045,-.004],[.012,-.024],[.034,-.055]];for(let I=0;I<288;I++){let G=T(I),Z=T(I+1),nt=(rt,ct)=>rt<4?w(v+Qs(ct)+X[rt][0],ct,X[rt][1]):rt===4?w(v+Qs(ct)+.022,ct,-O(ct)):w(v+Qs(ct)-.1,ct,-O(ct)+.02);y.push(0,0,0,...nt(0,G),...nt(0,Z));for(let rt=0;rt<5;rt++)y.push(...nt(rt,G),...nt(rt+1,G),...nt(rt+1,Z),...nt(rt,G),...nt(rt+1,Z),...nt(rt,Z));y.push(0,-.05,0,...nt(5,Z),...nt(5,G))}let z=new pn;z.setAttribute("position",new Re(y,3)),z.computeVertexNormals(),Bt(1,$i(z,.8),hn);let H=20,q=[],L=(I,G)=>{let Z=T(I),nt=bi(Z),rt=nt*ot,ct=.03+(go-.02)*G/H,It=.045*Math.sin(3*rt+1)+.03*Math.sin(7*rt+2)+.016*Math.sin(13*rt),Nt=(nt>14+ct*14&&nt<57-ct*12?.115:0)-(nt>-118-ct*12&&nt<-70+ct*12?.1:0),Ht=ct+It+Nt,[Gt,pe]=Ut(4.4,Z),Ke=Ht<.15?-.035:Ht<.335?-.01:Ht<.43?.03:Ht<.61?-.02:.05;return w(v+Qs(Z)-.055+Ke+.03*et(Gt*2.4,ct*7,pe*2.4)+.022*et(Gt*6,ct*12,pe*6)+.05*G/H,Z,-ct)};for(let I=0;I<288;I++){for(let G=0;G<H;G++){let Z=L(I,G),nt=L(I+1,G),rt=L(I+1,G+1),ct=L(I,G+1);q.push(...Z,...ct,...rt,...Z,...rt,...nt)}q.push(0,-.03,0,...L(I,0),...L(I+1,0),0,-go-.01,0,...L(I+1,H),...L(I,H))}z=new pn,z.setAttribute("position",new Re(q,3)),z.computeVertexNormals(),Bt(1,$i(z,.55),$f);let F=v+.2,V=.44,U=.3,Y=[[0,0],[F-.05,0],[F-.035,-.004],[F-.022,-.028],[F-.004,-.03],[F+.01,-.012]];for(let I=1;I<=12;I++){let G=I/12*Math.PI/2;Y.push([F+.01+(V-.01)*Math.sin(G),-.012-(U-.012)*(1-Math.cos(G))])}Y.push([F+V-.004,-U-.022],[F+V+.03,-U-.034],[F+V+.042,-U-.052],[F+V+.042,-_o+.035],[F+V+.028,-_o+.01],[F+V+.004,-_o],[0,-_o]),Bt(1,$i(new lr(Y.slice().reverse().map(I=>new Ft(...I)),144),.42),jf,I=>I.position.y=-go),_.value=v-.05,Ne.position.y=-go-_o,k.value=4.65/(F+V+.04),e()},tp=function(v){ft(()=>{he=7719;for(let g=0;g<34;g++){let y=g*360/34+C(-5,5),w=-C(.2,.7),T=C(.035,.085)*(w<-.5?1.35:1),[O,X]=Ut(v+Qs(y)-.055,y);Je(1,"rock",new Fe().compose(new W(O,w,X),new Kn().setFromEuler(new Oi(C(-.4,.4),y*ot+C(-.4,.4),C(-.5,.5))),new W(T*1.5,T*.85,T*.95)),Be(["#a79a83","#8c8576","#b9a888","#7b756b"]))}for(let g=0;g<46;g++){let y=C(0,360)+20*Math.sin(g),[w,T]=Ut(v+Qs(y)+C(0,.16),y),O=C(.012,.034);Je(1,g%5?"crumb":"rock",new Fe().compose(new W(w,-go+O*.35,T),new Kn().setFromAxisAngle(new W(0,1,0),C(0,6)),new W(O*1.3,O*.8,O)),Be(["#5c422d","#7a5a3c","#8c8576","#4a3424"]))}})},ep=function({Rs:v}){ft(()=>{he=62011;let g=Math.max(Pe.r0,yt(.45))+.03,y=Math.max(v,Math.min(Pe.rt,4.4))+.5,w=[],T=(U,Y,I)=>new W(U,Y,I),O=U=>U>-71&&U<11.5,X=U=>O(U)?v+.06:g+de(U,.05),z=y-.24,H=(U,Y,I,G,Z,nt=1,rt=0)=>{let[ct,It]=Ut(Y,U);w.push({x:ct,z:It,cell:I,w:G,hh:Z,tint:nt,lean:rt,n:T(ct/Y*.42,1,It/Y*.42).normalize()})},q=[[60,.62,.36],[29,.5,.3],[-113,.6,.34],[-138,.62,.62],[128,.62,.68]].map(([U,Y,I])=>[...Ut(Math.max(Pe.r0,yt(.45))+.02+Y,U),I]),L=[...Array(14)].map((U,Y)=>{let I=Y/13;return[...Ut(3.45+1.2*I,17+7*Math.sin(I*2.6)+3*I),.24-.03*I]}),F=(U,Y,I=0)=>q.every(G=>Math.hypot(U-G[0],Y-G[1])>G[2]+I)&&L.every(G=>Math.hypot(U-G[0],Y-G[1])>G[2]+I*.4);for(let U=0;U<760;U++){let Y=C(-180,180),I=X(Y),G=I+(z-I)*Math.pow(C(),.85),[Z,nt]=Ut(G,Y),rt=.55*et(Z*1.25+4,1,nt*1.25)+.3*et(Z*3.1,2,nt*3.1+7),ct=1-Math.min(1,(G-I)/.55),It=Math.min(1,(z-G)/.4);if(rt+.42*ct-.2*(1-It)<.02||!F(Z,nt,.05))continue;let Nt=(.24+.26*ct+.18*Math.max(0,rt))*(.58+.42*It)*C(.8,1.25),Ht=C(),Gt=et(Z*.9+9,3,nt*.9);H(Y,G,Ht<.42?Gt>0?1:0:Ht<.74?Gt>0?0:1:Ht<.88?2:3,Nt*C(1.35,1.75),Nt*(Ht>.74&&Ht<.88?1.45:1),1+C(-.09,.09))}let V=[[45,.3,5,.78,2,.4],[52,.66,10,.46,2,.24],[38,.74,7,.4,1,.05],[73,.28,11,.8,2,.32],[81,.6,6,.62,2,.3],[92,.34,4,.92,2,.4],[103,.7,10,.46,2,.24],[112,.28,8,1,2,.26],[148,.32,8,1.02,2,.3],[156,.7,6,.56,2,.28],[168,.34,5,.84,2,.4],[181,.62,7,.52,2,.3],[-168,.34,4,.94,2,.46],[-155,.66,11,.62,2,.28],[-124,.26,8,.98,1,.05],[-101,.36,6,.7,2,.32],[-91,.74,10,.46,2,.24],[-82,.34,4,.88,2,.36],[-74.5,.42,5,.62,1,.05],[-63,.15,11,.52,1,.04],[-50,.17,10,.4,1,.05],[-38,.16,3,.32,2,.16],[-27,.17,7,.42,1,.05],[-14,.15,3,.32,2,.16],[-4,.17,10,.42,1,.05],[66,.95,3,.3,2,.16],[120,.92,3,.32,2,.16],[-146,1,3,.32,2,.16],[88,.92,9,.3,1,.04],[-70.5,.34,9,.36,1,.03],[139,.34,9,.42,1,.05],[-106,.86,9,.3,1,.04],[23.5,.16,9,.34,1,.03],[56,.22,9,.4,1,.03]];for(let[U,Y,I,G,Z,nt]of V)for(let rt=0;rt<Z;rt++){let ct=U+(Z>1?(rt-(Z-1)/2)*nt/3.8/ot*1.05:0)+C(-.4,.4),It=Math.min(z-.05,X(ct)+Y+(Z>1?C(-.5,.5)*nt:0)),[Nt,Ht]=Ut(It,ct);if(!F(Nt,Ht,I===4||I===5?.02:-.04))continue;let Gt=G*C(.84,1.12),pe={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98,3:1.5}[I]||1;if(H(ct,It,I,Gt*pe,Gt,1+C(-.05,.05),C(-.1,.1)),I!==3)for(let Ke=0;Ke<3;Ke++){let Ce=ct+C(-1,1)*3.2,Ve=Math.min(z,It+C(.02,.2));H(Ce,Ve,C()<.5?0:1,C(.34,.46),C(.2,.29),1+C(-.08,.08))}}if(_e&&tp(y),_e)for(let U=-180;U<180;U+=C(1.5,2.9)){if(U>19&&U<29||et(U*.09,1,4)<-.42)continue;let Y=y+Qs(U)-C(.03,.11),I=C(.1,.19)*(1+.5*Math.max(0,et(U*.12,7,1)));H(U,Y,C()<.12?3:C()<.6?0:1,I*C(1.4,1.9),I,1+C(-.08,.08))}xu(w,1,.004)})},xu=function(v,g,y){let w=v.length,T=gu.clone(),O=new Cs(T,Er,w),X=new Float32Array(w*3),z=new Float32Array(w*4),H=new Fe,q=new Me;v.forEach((L,F)=>{O.setMatrixAt(F,H.makeTranslation(L.x,y,L.z)),L.n.toArray(X,F*3),z.set([L.w,L.hh,L.lean,(L.cell+1)*(C()<.5?-1:1)],F*4);let V=et(L.x*.8+3,5,L.z*.8)*.5;O.setColorAt(F,q.setRGB(L.tint*(1.06+.1*V),L.tint*1.06,L.tint*(1.02-.1*V)))}),T.setAttribute("aN",new Ri(X,3)),T.setAttribute("aS",new Ri(z,4)),O.customDepthMaterial=Bc,O.castShadow=O.receiveShadow=!0,O.frustumCulled=!1,O.name="meadow",tt[g-1].add(O)},np=function({h:v}){ft(()=>{he=5150;let g=new Fe().makeTranslation(-.47,Pe.f1,-.4).multiply(new Fe().makeRotationZ(-8*ot)).multiply(new Fe().makeRotationY(-24*ot)),y=[],w=(L,F,V)=>new W(L,F,V),T=.89,O=.79,X=(L,F)=>{let V=w(L,0,F).applyMatrix4(g),U=w(L,1,F).applyMatrix4(g);return V.lerp(U,(v+.015-V.y)/(U.y-V.y))},z=(L,F)=>L<0?X(T+F,-O-L):L<2*T?X(T-L,-O-F):X(-T-F,-O+(L-2*T)),H=(L,F,V,U,Y,I=0)=>{let G=z(L,F),Z=bi(Math.atan2(G.x,G.z)/ot),nt=X(0,0),rt=w(G.x-nt.x,0,G.z-nt.z).normalize();Z<108&&Z>-149||Math.hypot(G.x,G.z)>Pe.rt-.62||_e&&V>3&&Mt.some(ct=>Math.hypot(G.x-ct[0],G.z-ct[1])<ct[2]*.3)||y.push({x:G.x,z:G.z,cell:V,w:U*Y,hh:U,tint:1+C(-.05,.05),lean:I,n:w(rt.x*.5,1,rt.z*.5).normalize()})},q={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98};for(let[L,F,V,U]of ip)if(H(L,F,V,U*C(.95,1.06),q[V],C(-.06,.06)),V<6||V===8)for(let Y=0;Y<2;Y++)H(L+C(-.2,.2),F+C(.05,.12),C()<.5?0:1,C(.15,.22),1.6);for(let L=0;L<84;L++){let F=C(-1,2.6),V=Math.pow(C(),1.3)*.66;H(F,V+.03,C()<.16?3:C()<.22?2:C()<.55?0:1,(.27-.2*V)*C(.8,1.25),C(1.35,1.7))}y.length&&xu(y,4,v+.012)})},rp=function(){for(let v of ls.values()){let g=new Cs(zn[v.k],sp,v.m.length);v.m.forEach((y,w)=>{g.setMatrixAt(w,y),g.setColorAt(w,v.c[w])}),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,g.name="plants",tt[v.l-1].add(g)}},wr=function(v,g,y,w,T){let X=new Fe,z=F=>new W(...F),H=(F,V,U)=>{let I=z(v.at(F,V,U)),G=z(v.at(F+.02,V,U)).sub(I).normalize(),Z=z(v.at(F,V+.02,U)).sub(I).normalize(),nt=G.clone().cross(Z).normalize();return Z.copy(nt).cross(G),X.clone().makeBasis(G,Z,nt).setPosition(I)},q=(F,V,U,Y,I)=>{if(J(U*3.7+F.k,Y*5.1,2)>(F.fl||.1))return;let G=he,Z=1+Math.floor(J(U,Y,5)*3);for(let nt=0;nt<Z;nt++){let rt=J(U,Y,nt+9)*360,ct=nt?.13:0,It=U+Math.sin(rt*ot)*ct,Nt=Y+Math.cos(rt*ot)*ct;if(!F.ok(It,Nt))continue;let Ht=(nt?.92:1.18)*(1-.25*I),Gt=J(U*2,Y*3,1)<.28,pe=H(It,Nt,.135).multiply(ae([0,0,0],[Math.PI/2-C(.05,.45),0,C(-.3,.3)])).multiply(ae([0,0,0],[0,C(0,6)],Ht));for(let Ke=0;Ke<5;Ke++)Je(V,"pet",pe.clone().multiply(ae([0,0,0],[0,Ke*72*ot])).multiply(ae([0,0,.012],[-.22,0])),Gt?"#f0e3cf":Be(["#dfa0a2","#d78f95","#e6b1ae"]));Je(V,"crumb",pe.clone().multiply(ae([0,.016,0],[0,0],[.03,.02,.03])),"#e3b850")}if(I<.9){let nt=J(U,Y,20)*360,rt=U+Math.sin(nt*ot)*.17,ct=Y+Math.abs(Math.cos(nt*ot))*.17;F.ok(rt,ct)&&Je(V,"crumb",H(rt,ct,.12).multiply(ae([0,0,0],[0,0],[.028,.04,.028])),"#c9808a")}he=G},L=(F,V,U,Y,I)=>{let G=z(v.at(F,V,0)),Z=C()<.5?-1:1,nt=Math.round(Y/.105);for(let rt=0;rt<nt;rt++){U+=C(-.34,.34)-U*.16;let ct=F+Math.sin(U)*.105,It=V+Math.cos(U)*.105;if(!v.ok(ct,It))break;let Nt=z(v.at(ct,It,0)),Ht=Nt.clone().sub(G),Gt=Ht.length(),pe=rt/nt,Ke=(I?.72:1.15)*(1-.5*pe),Ce=v.l(It);Je(Ce,"vine",new Fe().compose(G,new Kn().setFromUnitVectors(new W(0,1,0),Ht.normalize()),new W(Ke,Gt*1.12,Ke)),"#6a4a30");let Ve=.62+.75*et(ct*1.1+v.k,It*1.1,v.k)+(I?.12:0),gn=Ve>.95||rt>nt-3?2:Ve>.3||rt%2?1:0;for(let Un=0;Un<gn;Un++){Z=-Z;let Ot=ct+Z*C(.03,.12),Ee=It+C(-.03,.07);if(!v.ok(Ot,Ee))continue;let $e=C(.72,1.12)*(1-.38*pe),Tt=pe>.72&&C()<.6;Je(Ce,"ivy",H(Ot,Ee,.036+C(0,.045)).multiply(ae([0,.05,0],[0,0,Z*C(.05,.75)])).multiply(ae([0,0,0],[-C(.1,.42),C(-.25,.25)],$e)),Be(Tt?ap:op))}gn&&It>v.y0+.25&&q(v,Ce,ct,It,pe),I<2&&rt>1&&C()<(I?.1:.2)&&L(ct,It,U+(C()<.5?-1:1)*C(.7,1.25),(Y-rt*.105)*C(.35,.62)+.25,I+1),F=ct,V=It,G=Nt}};L(g,y,T??C(-.2,.2),w,0)},lp=function({f1:v,f2:g,h:y,Rs:w}){let T=_e?.085:.02,O=U=>{let Y=bi(U);return Y>-148&&Y<-98?g+(y-g)*(Math.floor((-98-Y)/50*8)+1)/9-.22:Y>97||Y<-98?y-.2:v-.2},X=Pe.rw,z={k:3,y0:0,fl:.11,l:U=>U<v?1:3,at:(U,Y,I)=>{let G=U/X/ot,[Z,nt]=Ut(yt(Y)+Math.max(T,de(G,Y)+(Vt(G,Y)>-.1?.07:0))+I,G);return[Z,Y,nt]},ok:(U,Y)=>{let I=U/X/ot,G=bi(I);return Y<O(I)&&Y>.03&&(G>17||G<-101)}};for(let[U,Y]of[[72,3],[47,2],[116,5.2],[150,3.4],[171,6],[201,4.4],[232,5]])wr(z,U*ot*X,.05,Y*(U>97?y/5.2:v/2.2));let H=U=>{let Y=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70];for(let I=0;I<8;I++)if(U>=Y[I+1])return Math.min(7,I+1)*v/7;return 0},q={k:11,y0:0,fl:.24,l:()=>2,at:(U,Y,I)=>{let[G,Z]=Ut(w+(_e?.07:.02)+I,U/w/ot);return[G,Y,Z]},ok:(U,Y)=>{let I=U/w/ot;return I>-68.5&&I<4&&Y<Math.min(H(I-1.5),H(I+1.5))-.2}};wr(q,-58*ot*w,.04,2.6),wr(q,-31*ot*w,.04,1.3);let[L,F]=Ut(1,97),V={k:23,y0:v,fl:.16,l:()=>3,at:(U,Y,I)=>{let G=(_e?.155:.03)+I;return[L*U-F*G,Y,F*U+L*G]},ok:(U,Y)=>U>1.02&&U<yt(Y)-.1&&Y>v&&Y<y-.2};for(let[U,Y]of[[1.22,3.3],[1.62,2.7],[2.3,2.4],[2.85,3]])wr(V,U,v+.06,Y*(y-v)/3);ft(()=>{he=2024;let U=Pe.ht*.57,Y=new Fe().makeTranslation(-.47,v,-.4).multiply(new Fe().makeRotationZ(-8*ot)).multiply(new Fe().makeRotationY(-24*ot)),I=Y.clone().invert(),G=Nt=>.82+.07*(Nt+.3)/(U+.3),Z=(Nt,Ht,Gt)=>Math.max(0,1-((Nt-Ht)/Gt)**2),nt=Nt=>-F*Nt[0]+L*Nt[2],rt={k:31,y0:.1,fl:.045,l:()=>4,at:(Nt,Ht,Gt)=>new W(G(Ht)+.018+Gt+.085*Math.max(Z(Ht,U*.54,.17),Z(Ht,.1,.2)),Ht,-Nt).applyMatrix4(Y).toArray(),ok:(Nt,Ht)=>{if(Nt<-.6||Nt>.6||Ht<.12||Ht>U-.2)return!1;let Gt=rt.at(Nt,Ht,0);return nt(Gt)>(_e?.21:.08)||Gt[1]>y+.1}},ct={...V,k:29,fl:.07,ok:(Nt,Ht)=>{if(Nt>yt(Ht)-.1||Ht<v+.05||Ht>y-.2)return!1;let Gt=new W(...V.at(Nt,Ht,0)).applyMatrix4(I);return Gt.x>G(Gt.y)+.1||Gt.z<-.9}},It=Nt=>{let Ht=.58;for(;Ht>-.58&&!rt.ok(Ht,Nt);)Ht-=.02;return Ht-.05};for(let[Nt,Ht,Gt,pe]of[[1.26,.1,2.3,-.7],[1.55,1.45,1.6,-1.35]])wr(ct,Nt,v+Ht*(y-v)/3,Gt,pe);for(let[Nt,Ht,Gt]of[[.3,3,-.25],[1.45,1.9,-1.05],[2.45,1,-.9]]){let pe=Nt*U/3.76;wr(rt,It(pe),pe,Ht,Gt)}})},hp=function({px:v,pz:g,ex:y,ez:w,f1:T,f2:O,h:X,rp:z,Rs:H,SR:q,reach:L,n:F,ri:V}){let U=(Tt,le,oe)=>new Fe().makeTranslation(Tt,le,oe),Y=(Tt,le,oe,Ae=5,lt=1)=>{mn=!0;let ne=new Me(Be(cp));oe*=1.15;for(let me=0;me<Ae*4+4;me++){let De=me<4,Wt=C(0,360),st=oe*(De?me?C(.25,.62):0:Math.sqrt(C(.12,.98))),pt=oe*(De?C(.46,.62):C(.17,.3)*(1.3-.6*st/oe)),_t=De?0:Math.max(0,oe*.12*(1-st/oe));Je(Tt,De?"moss"+me%3:"crumb",le.clone().multiply(ae([Math.sin(Wt*ot)*st*lt,_t,Math.cos(Wt*ot)*st],[De?0:C(0,3),Wt*ot],De?[pt*1.2,pt*.46,pt]:pt)),ne.clone().offsetHSL(C(-.012,.012),0,C(-.035,.045)))}mn=!1},I=(Tt,le,oe,Ae,lt=1)=>{let ne=5+Math.floor(C(0,4));Tn(ne,C(0,360),me=>Je(Tt,"grass",U(le,oe-.01,Ae).multiply(ae([0,0,0],[0,(me+C(-14,14))*ot])).multiply(ae([0,0,.012],[-C(52,82)*ot,0],lt*C(.65,1.1))),Be(vu)))},G=(Tt,le,oe,Ae,lt=1,ne)=>{let me=U(le,oe,Ae);if(Tn(7,C(0,360),De=>Je(Tt,"weed",me.clone().multiply(ae([0,0,0],[0,De*ot])).multiply(ae([0,.005,.015],[-C(16,34)*ot,0],lt*C(.8,1.1))),Be(vu))),ne)for(let[De,Wt]of[[C(0,360),.26],[C(0,360),.19]].slice(0,ne)){let[st,pt]=Ut(.05,De);Je(Tt,"stem",me.clone().multiply(ae([st*lt,0,pt*lt],[0,0],[.7*lt,Wt*lt,.7*lt])),"#7d9440"),Je(Tt,"bead",me.clone().multiply(ae([st*lt,(Wt+.01)*lt,pt*lt],[0,0],[.045*lt,.026*lt,.045*lt])),"#e0b23c"),Je(Tt,"bead",me.clone().multiply(ae([st*lt,(Wt+.028)*lt,pt*lt],[0,0],[.026*lt,.018*lt,.026*lt])),"#ecc75a")}},Z=Math.max(Pe.r0,yt(.45))+.02,nt=Math.max(H,Math.min(Pe.rt,4.4))+.5,rt=[[60,.62],[29,.5],[-113,.6],[-138,.62],[128,.62]].map(([Tt,le])=>Ut(Z+le,Tt)),ct=(Tt,le,oe,Ae)=>oe.every(lt=>Math.hypot(Tt-lt[0],le-lt[1])>Ae);for(let Tt=0;Tt<46;Tt++){let le=C(-180,180),oe=le>-73&&le<13,Ae=Tt%3!==0,lt=oe?H+.1:Z+.1,ne=nt-.34,me=Ae?Math.min(ne,lt+C(0,.12)):lt+(ne-lt)*C();if(ne<lt||le>4&&le<21)continue;let[De,Wt]=Ut(Ae&&!oe?me+de(le,.05):me,le);ct(De,Wt,rt,.55)&&(Tt%5===1?G(1,De,0,Wt,C(.85,1.15),Tt%2+1):I(1,De,0,Wt,C(.7,1.1)*(Ae?1.1:.8)))}for(let Tt of[-160,-128,-97,22,38,83,104,142,168]){let[le,oe]=Ut(Z+.03+de(Tt,.05),Tt);Y(1,U(le,.01,oe).multiply(ae([0,0,0],[0,Tt*ot])),C(.12,.19),6,1.5)}for(let Tt of[-66,-44,-17]){let[le,oe]=Ut(H+.07,Tt);Y(2,U(le,.01,oe).multiply(ae([0,0,0],[0,Tt*ot])),.11,5,1.5)}ft(()=>{for(let[Tt,le,oe]of[[47,.1,.13],[76,.14,.2],[83,.3,.11],[101,.16,.17],[112,.12,.24],[118,.34,.12],[151,.14,.15],[178,.12,.2],[186,.32,.11],[200,.14,.25],[209,.36,.13],[238,.16,.18],[262,.2,.15],[-88,.3,.2],[-79,.55,.12]]){let[Ae,lt]=Ut(Z+de(Tt,.05)+le,Tt);ct(Ae,lt,rt,.4+oe)&&Je(1,"rock",ae([Ae,oe*.22,lt],[C(-.2,.2),C(0,6)],[oe*1.25,oe*.72,oe]),Be(["#a99c7a","#9a8a68","#b3a684","#94704e"]))}}),ft(()=>{for(let[Tt,le,oe]of[[-67.5,.1,.33],[-64,.36,.24],[-60.5,.06,.22],[-49,.08,.26],[-45.5,.02,.17],[-14,.06,.22],[-9.5,.02,.14]]){let[Ae,lt]=Ut(H+.01,Tt);Je(2,"rock",ae([Ae,le,lt],[C(-.3,.3),Tt*ot+C(-.4,.4)],[oe*1.2,oe*.92,oe*.62]),Be(["#a99c7a","#9a8a68","#b3a684"]))}});let It=_e?.055:0,Nt=(Tt,le,oe,Ae=yt(le)+Math.max(It,de(Tt,le)+.02),lt=le<T?1:3)=>{let[ne,me]=Ut(Ae,Tt);Y(lt,U(ne,le,me).multiply(ae([0,0,0],[0,Tt*ot])).multiply(ae([0,0,0],[Math.PI/2,0])),oe*.62,6,3.4)},Ht=T/7;for(let[Tt,le,oe]of[[33,2,.09],[58,3,.1],[88,1,.11],[108,3,.1],[134,2,.13],[141,5,.1],[162,1,.12],[183,3,.12],[190,6,.1],[214,2,.14],[222,4,.11],[243,2,.13],[250,5,.12],[256,3,.14]])Nt(Tt,Ht*le,oe);for(let[Tt,le]of[[-62,.45],[-48,.3],[-24,.22]])Nt(Tt,T*le,.09,H+It,2);let Gt=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],pe=_e?.012:0;for(let[Tt,le,oe]of[[0,1,"m"],[1,0,"t"],[2,1,"m"],[3,0,"m"],[4,1,"t"],[5,0,"t"],[6,1,"m"],[7,0,"m"]]){let Ae=T*Math.min(1,(Tt+1)/7)+pe,lt=le?Gt[Tt+1]+1.6:Gt[Tt+1]+2.2,ne=le?H-.08:yt(Ae)+.12,[me,De]=Ut(ne,lt);oe==="m"?Y(2,U(me,Ae,De),.1,5):I(2,me,Ae,De,.58)}let Ke=(Tt,le,oe,Ae,lt,ne,me)=>{let[De,Wt]=Ut(Ae,lt);Y(Tt,U(le+De,ne,oe+Wt).multiply(ae([0,0,0],[0,lt*ot])),me,7,1.5);let[st,pt]=Ut(Ae+(Tt===2?.1:.155),lt+C(-1,1));Y(Tt,U(le+st,ne-.1,oe+pt).multiply(ae([0,0,0],[0,lt*ot])).multiply(ae([0,0,0],[Math.PI/2,0])),me*.62,3,1.5)};for(let Tt of[-41,-12,8,31,69])Ke(2,0,0,yt(T)+.02,Tt,T+(_e?.04:0),C(.1,.14));for(let Tt of[100,133,147,176,204])Ke(3,0,0,Pe.rt-.06,Tt,X+(_e?.045:0),C(.1,.15));for(let Tt of[-120,-82,-20,14,38])Ke(3,v,g,z-.12,Tt,O+(_e?.035:0),C(.1,.14));let Ce=Ut(yt(T)-.72,78),Ve=T+(_e?.045:0),gn=(Tt,le)=>{let[oe,Ae]=Ut(1,97);return[oe*Tt-Ae*le,Ae*Tt+oe*le]};for(let[Tt,le,oe]of[[1.05,.24,"t"],[1.95,.26,"b"],[2.55,.24,"t"]]){let[Ae,lt]=gn(Tt,le);Math.hypot(Ae-Ce[0],lt-Ce[1])>.42&&(oe==="b"?G(2,Ae,Ve,lt,.75,1):I(2,Ae,Ve,lt,.75))}for(let Tt of[1.4,2.75]){let[le,oe]=gn(Tt,.2);Y(2,U(le,Ve,oe),.13,6,1.4)}for(let[Tt,le]of[[2.72,22],[2.7,44],[2.74,63],[1.75,58],[1.9,84],[2.3,33]]){let[oe,Ae]=Ut(Tt*yt(T)/3.13,le);Math.hypot(oe-y,Ae-w)<q(0)+.12||Math.hypot(oe-Ce[0],Ae-Ce[1])<.5||(Tt>2.6?I(2,oe,Ve,Ae,.55):Y(2,U(oe,Ve-.012,Ae),.075,4,1.3))}ft(()=>{if(!_e)return;let[Tt,le]=Ut(1,97),oe=new W(-9,12,8).normalize(),Ae=(_t,Lt,ue)=>{if(Lt<X&&_t*-le+ue*Tt>0==0*-le+-1*Tt>0&&Math.hypot(_t,ue)<yt(Math.min(Lt,X))||Math.hypot(_t+.42,ue+.4)<1&&Lt<Pe.ht||Math.hypot(_t-v,ue-g)<z&&Lt>O-.9&&Lt<O)return 1;let xe=Math.hypot(_t-y,ue-w);for(let ge=0;ge<F;ge++)if(Lt<T+V*(ge+1)&&xe<q(ge))return 1;let ze=Math.hypot(_t-Ce[0],ue-Ce[1]);return Lt>T+.75&&Lt<X&&ze<.95?.8:0},lt=[];for(let _t of[22,48])for(let Lt=0;Lt<360;Lt+=45)lt.push(new W(Math.sin(Lt*ot)*Math.cos(_t*ot),Math.sin(_t*ot),Math.cos(Lt*ot)*Math.cos(_t*ot)));let ne=(_t,Lt,ue)=>{let xe=0;for(let ze=.1;ze<4.6&&(xe=Math.max(xe,Ae(_t+ue.x*ze,T+.05+ue.y*ze,Lt+ue.z*ze)),xe!==1);ze+=.14);return xe},me=[],De=.046;for(let _t of Sn){let Lt=Math.max(1,Math.round(_t.L/De));for(let ue=0;ue<=Lt;ue++){let xe=ue/Lt,ze=_t.A[0]+(_t.B[0]-_t.A[0])*xe,ge=_t.A[1]+(_t.B[1]-_t.A[1])*xe,qe=(bn,Hn)=>Math.pow(1-Math.min(1,Math.max(0,bn)/Hn),1.4),He=.45*ne(ze,ge,oe)+.55*lt.reduce((bn,Hn)=>bn+ne(ze,ge,Hn),0)/lt.length,Qe=Math.abs(-ze*le+ge*Tt)-.2,rn=Math.hypot(ze-Ce[0],ge-Ce[1]),Cn=Math.abs(xe-.5)*2,Dn=Math.max(qe(Qe,.55),qe(Math.hypot(ze-y,ge-w)-q(0),.42),.85*qe(yt(T)-.31-Math.hypot(ze,ge),.36),.9*qe(rn-.4,.35),.55*qe(Math.abs(rn-.95),.22))+.16*Cn**3;me.push({x:ze,z:ge,dx:(_t.B[0]-_t.A[0])/_t.L,dz:(_t.B[1]-_t.A[1])/_t.L,v:.95*He+.8*Dn+.42*et(ze*1.2+4,2,ge*1.2+8)+.22*et(ze*3.6+1,5,ge*3.6)})}}let Wt=me.map(_t=>_t.v).sort((_t,Lt)=>_t-Lt),st=Wt[Math.floor(me.length/3)],pt=Wt[Math.floor(me.length*.96)];window.seam=[me.length,me.filter(_t=>_t.v>st).length];for(let _t of me){if(_t.v<=st)continue;let Lt=Math.min(1,(_t.v-st)/(pt-st)),ue=Math.atan2(_t.dx,_t.dz),xe=new Me("#93a44c").lerp(new Me("#58753f"),Math.min(1,.15+.75*Lt+.35*et(_t.x*1.6,1,_t.z*1.6))),ze=(qe,He,Qe,rn,Cn,Dn,bn)=>Je(2,qe,ae([_t.x+_t.dx*Qe-_t.dz*He,Dn,_t.z+_t.dz*Qe+_t.dx*He],[0,ue+C(-.35,.35)],[rn,bn,Cn]),xe.clone().offsetHSL(C(-.012,.012),0,C(-.03,.035))),ge=.028+.052*Lt*Lt+.014*Lt;ze("pad"+Math.floor(C(0,2)),C(-.008,.008)*(1+2*Lt),0,ge*C(.8,1.22),.046*C(.95,1.3)+.018*Lt,T+.028+.012*Lt,.024+.03*Lt);for(let qe=0,He=Lt>.3?(Lt-.22)*3.1:0;qe<He;qe++){if(C()>.72)continue;let Qe=C()<.5?-1:1,rn=C()*C()*(.05+.17*Lt),Cn=(1-rn*3.2)*(.62+.5*Lt);ze("pad"+Math.floor(C(0,2)),Qe*(ge*.75+rn),C(-.03,.03),C(.032,.054)*Cn,C(.038,.066)*Cn,T+.041,C(.02,.034)*Cn)}C()<.08+.16*Lt&&ze("crumb",(C()<.5?-1:1)*(ge+C(.01,.05+.1*Lt)),C(-.02,.02),C(.012,.02),C(.012,.02),T+.05,.012)}});for(let[Tt,le,oe]of[[0,30,"t"],[0,78,"m"],[1,-6,"m"],[2,52,"t"],[2,12,"m"],[3,70,"m"],[3,24,"t"]]){if(Tt>=F-1)continue;let Ae=oe==="t"?q(Tt+1)+.09:q(Tt)-.05;if(Ae>L(le)-.05)continue;let[lt,ne]=Ut(Ae,le),me=T+V*(Tt+1)+pe;oe==="t"?I(3,y+lt,me,w+ne,.52):Y(3,U(y+lt,me,w+ne).multiply(ae([0,0,0],[0,le*ot])),.085,5,1.4)}let Un=z/1.7,Ot=[[Ut(.92*Un,-48),.34],[Ut(.9*Un,-142),.6]].map(([Tt,le])=>[v+Tt[0],g+Tt[1],le]).concat([[-1.69,-.58,.66],[-.4,-.4,1.25]]),Ee=(Tt,le)=>Ot.every(oe=>Math.hypot(Tt-oe[0],le-oe[1])>oe[2]);for(let[Tt,le,oe]of[[1.22,-100,0],[1.25,-75,1],[1.2,-15,0],[1.25,8,0],[.55,-85,0],[1.2,62,0],[.62,25,1]]){let[Ae,lt]=Ut(Tt*Un,le);Ee(v+Ae,g+lt)&&(oe?G(3,v+Ae,O+.01,g+lt,.85,2):I(3,v+Ae,O+.01,g+lt,.8))}for(let[Tt,le]of[[0,"m"],[2,"t"],[4,"m"],[5,"t"],[7,"m"]]){let oe=O+(X-O)*(Tt+1)/9+pe,Ae=-98-50*(Tt+1)/8+1.6,[lt,ne]=Ut(le==="t"?1.55:yt(oe)-.32,Ae);Ee(lt,ne)&&(le==="t"?I(3,lt,oe,ne,.5):Y(3,U(lt,oe,ne),.1,5,1.3))}let $e=[121,155,189].map(Tt=>Ut(yt(X)-.62,Tt));for(let Tt=0;Tt<17;Tt++){let le=C(103,206),oe=Tt%2?yt(X)-C(.36,.46):C(1.75,yt(X)-.7),[Ae,lt]=Ut(oe,le);!ct(Ae,lt,$e,.4)||!Ee(Ae,lt)||(Tt%5===2?G(3,Ae,X+.015,lt,.95,Tt%3?1:2):I(3,Ae,X+.015,lt,C(.7,1)))}},Aa=function(v,g=0){let y=v.attributes.position,w=new Float32Array(y.count*3),T=new Me(g?"#c2b493":"#a0977a"),O=new Me("#7f8d40"),X=new Me;if(g){let z=new Me("#8a6242"),H=new Me("#b08a60"),q=new Float32Array(y.count*3);for(let L=0;L<y.count;L++){let F=y.getX(L),V=y.getY(L),U=y.getZ(L),[Y,I,G]=Qt(F,V,U),Z=et(F*.7+11,V*1.3,U*.7)+.3*et(F*3,V*4,U*3),nt=et(F*1.5+2,V*1.1,U*1.5+6)+.35*et(F*5,V*5,U*5);X.copy(T).offsetHSL(.02*(G-.5),.02,.12*(G-.45)).multiplyScalar(1.02),X.toArray(w,L*3),q[L*3]=Math.max(0,Math.min(1,(nt+.1)*1.25)),q[L*3+1]=Math.max(0,Math.min(1,.42+Z*.95)),q[L*3+2]=se(0,.36,I)}return v.setAttribute("aW",new Jn(q,3)),v.setAttribute("color",new Jn(w,3)),v}for(let z=0;z<y.count;z+=3){let H=(y.getX(z)+y.getX(z+1)+y.getX(z+2))/3,q=(y.getY(z)+y.getY(z+1)+y.getY(z+2))/3,L=(y.getZ(z)+y.getZ(z+1)+y.getZ(z+2))/3,F=et(H*1.5+2,q*1.1,L*1.5+6)+.35*et(H*5,q*5,L*5);if(X.copy(T),g&&X.lerp(up,Math.max(0,Math.min(.8,(et(H*.8+11,q*1.6,L*.8)+.4*et(H*3,q*4,L*3)+.1)*1.7))),X.lerp(O,Math.max(0,Math.min(g?.7:.85,(F-(g?.22:.12))*2.6))).offsetHSL(0,0,.03*et(H*6,q*6,L*6)),g){let[V,U,Y]=Qt(H,q,L);X.offsetHSL(.015*(Y-.5),-.03*Y,.1*(Y-.45)),X.multiplyScalar(.42+.72*se(.02,.26,U))}for(let V=0;V<3;V++)X.toArray(w,(z+V)*3)}return v.setAttribute("color",new Jn(w,3)),v},fp=function({px:v,pz:g,ex:y,ez:w,f1:T,f2:O,h:X,rp:z,Rs:H,SR:q,reach:L,n:F,ri:V}){ft(()=>{he=4711;let U=(st,pt,_t)=>new W(st,pt,_t),Y=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],I=T/7,G=z/1.7,Z=U(-9,12,8).normalize(),nt=Ut(yt(T)-.72,78),rt=Ut(.92*G,-48),ct=Ut(.9*G,-142),It=8,Nt=st=>st>-148&&st<-98?O+(X-O)*(Math.min(7,Math.floor((-98-st)/50*8))+1)/9:st>97||st<-98?X:T,Ht=st=>{if(st>=11||st<=-70)return 0;for(let pt=0;pt<8;pt++)if(st>=Y[pt+1])return Math.min(7,pt+1)*I;return 0},Gt=Math.hypot,pe=(st,pt,_t)=>{if(pt<0)return 1;let Lt=Gt(st,_t),ue=bi(Math.atan2(st,_t)/ot);if(pt<X&&Lt<yt(pt)-.03&&pt<Nt(ue)||pt<T&&Lt<H-.03&&pt<Ht(ue))return 1;let xe=Gt(st-v,_t-g);if(pt<O&&pt>T*.4&&xe<(pt>O-.42?z-.03:.55+(z-.7)*Math.max(0,(pt-T*.4)/(O-T*.4))))return 1;let ze=Gt(st-y,_t-w);if(pt>T&&pt<O){for(let ge=0;ge<F;ge++)if(pt<T+V*(ge+1)&&ze<q(ge)-.03)return 1}if(pt>T&&pt<T+3.8&&Gt(st+.47-.14*(pt-T),_t+.4)<.92||pt>T+6.4&&pt<T+7.6&&Gt(st-.5,_t+.4)<1.25||pt>T&&pt<O+3.1&&Gt(st+1.69,_t+.58)<(pt>O+1.8?.75:.46))return 1;if(Ra){let ge=Gt(st-v-rt[0],(pt-O-1.5)*1.1,_t-g-rt[1]);if(ge<.92*G||(ge=Gt(st-v-ct[0],_t-g-ct[1]),pt>O+1&&pt<O+2.9&&ge<.95*G*(O+3.1-pt)/2.1)||pt>T+.8&&pt<X&&Gt(st-nt[0],_t-nt[1])<.95)return .8}return 0},Ke=[];for(let[st,pt]of[[20,5],[52,4]])for(let _t=0;_t<pt;_t++){let Lt=(_t+.4)*360/pt;Ke.push(U(Math.sin(Lt*ot)*Math.cos(st*ot),Math.sin(st*ot),Math.cos(Lt*ot)*Math.cos(st*ot)))}let Ce=(st,pt)=>{let _t=0;for(let Lt=.12;Lt<4.4&&(_t=Math.max(_t,pe(st.x+pt.x*Lt,st.y+pt.y*Lt,st.z+pt.z*Lt)),_t!==1);Lt+=.21);return _t},Ve=(st,pt)=>{let _t=st.clone().addScaledVector(pt,.07),Lt=0,ue=0;for(let xe of Ke)pt.dot(xe)>.1&&(Lt+=Ce(_t,xe),ue++);return .5*(pt.dot(Z)<=.02?1:Ce(_t,Z))+.5*(ue?Lt/ue:1)},gn=(st,pt)=>Math.pow(1-Math.min(1,Math.max(0,st)/pt),1.4),Un=U(0,1,0),Ot={},Ee=(st,pt,_t,{w0:Lt=.026,w1:ue=.05,ln:xe=.048,flat:ze=1,pre:ge=0,lean:qe=0,spill:He=1,drape:Qe=0}={})=>{let rn=Qe?.45:1;for(let We of pt)We.v=.62*We.wet+.4*rn*et(We.p.x*1.25+4,We.p.y*1.25+2,We.p.z*1.25+8)+.2*rn*et(We.p.x*3.7,We.p.y*3.7,We.p.z*3.7+5);if(ge){let We=pt.map(ln=>ln.v).sort((ln,mt)=>ln-mt)[Math.floor(pt.length*ge)];pt=pt.filter(ln=>ln.v>=We),_t/=1-ge}for(let We of pt)We.v+=1*Ve(We.p,We.n);let Cn=pt.map(We=>We.v).sort((We,ln)=>We-ln),Dn=Cn[Math.floor(Cn.length*(1-_t))],bn=Cn[Math.floor(Cn.length*.985)],Hn=0;for(let We of pt){if(We.v<=Dn)continue;Hn++;let ln=Math.min(1,(We.v-Dn)/Math.max(.08,bn-Dn)),mt=We.n.clone().cross(We.d).normalize(),qt=new Me("#93a44c").lerp(new Me("#58753f"),Math.max(0,Math.min(1,.12+.7*ln+.35*et(We.p.x*1.6,We.p.y,We.p.z*1.6)))),Kt=(On,qn,An,Yn,vn,ui,Ii,En=We.n,Li=We.p)=>{let Vi=Li.clone().addScaledVector(mt,qn).addScaledVector(We.d,An).addScaledVector(En,ui),Wi=C(-.35,.35),Di=We.d.clone().multiplyScalar(Math.cos(Wi)).addScaledVector(mt,Math.sin(Wi)),La=En.clone().cross(Di).normalize();Je(We.l,On,new Fe().makeBasis(La.multiplyScalar(Yn),En.clone().multiplyScalar(Ii),Di.multiplyScalar(vn)).setPosition(Vi),qt.clone().offsetHSL(C(-.012,.012),0,C(-.03,.035)))},Xe=()=>"pad"+Math.floor(C(0,2)),_n=Lt+ue*ln*ln+.012*ln;Kt(Xe(),qe*_n*.45+C(-.008,.008)*(1+2*ln),0,_n*C(.8,1.22),xe*C(.95,1.3)+.016*ln,0,(.02+.03*ln)*ze);for(let On=0,qn=ln>.35?(ln-.25)*2.6*He:0;On<qn;On++){if(C()>.7)continue;let An=qe||(C()<.5?-1:1),Yn=C()*C()*(.05+.16*ln),vn=(1-Yn*3.2)*(.62+.5*ln);Kt(Xe(),An*(_n*.8+Yn),C(-.03,.03),C(.032,.054)*vn,C(.038,.066)*vn,-.002,C(.02,.034)*vn*ze)}if(C()<.06+.12*ln&&Kt("crumb",(qe||(C()<.5?-1:1))*(_n+C(.01,.12)),C(-.02,.02),C(.012,.02),C(.012,.02),.004,.012),Qe&&ln>.4&&C()<.55){let On=U(We.p.x-We.c[0],0,We.p.z-We.c[1]).normalize(),qn=We.p.clone().addScaledVector(On,We.lip);for(let An=0;An<2;An++){let Yn=C(.03,.05+.1*ln);Kt(Xe(),0,C(-.03,.03),C(.034,.052),C(.03,.05),.004,.024,On,qn.clone().addScaledVector(Un,-Yn))}}}Ot[st]=[pt.length,Hn]},$e=.052,Tt=(st,pt,_t,Lt,ue,{cx:xe=0,cz:ze=0,N:ge,l:qe,step:He=$e}={})=>{let Qe=[],rn=Math.max(1,Math.round((typeof st=="function"?st(pt):st)*(_t-pt)*ot/He));for(let Cn=0;Cn<=rn;Cn++){let Dn=pt+(_t-pt)*Cn/rn,bn=typeof st=="function"?st(Dn):st,[Hn,We]=Ut(bn,Dn),ln=ue(Dn,xe+Hn,ze+We);if(ln===null)continue;let mt=Ut(1,Dn);Qe.push({p:U(xe+Hn,typeof Lt=="function"?Lt(Dn):Lt,ze+We),d:U(mt[1],0,-mt[0]),n:ge==="out"?U(mt[0],0,mt[1]):Un.clone(),wet:ln,l:qe,a:Dn})}return Qe},le=(st,pt,_t,Lt,ue,xe)=>{let ze=[],ge=Ut(1,st),qe=Math.max(1,Math.round((_t-pt)/$e));if(_t<=pt)return ze;for(let He=0;He<=qe;He++){let Qe=pt+(_t-pt)*He/qe,rn=ue(Qe,ge[0]*Qe,ge[1]*Qe);rn!==null&&ze.push({p:U(ge[0]*Qe,Lt,ge[1]*Qe),d:U(ge[0],0,ge[1]),n:Un.clone(),wet:rn,l:xe,a:st})}return ze},oe=_e?.017:.004,Ae=Math.max(Pe.r0,yt(.45))+.03;Ee("foot",Tt(st=>st>-70&&st<11?H+.055:Ae+de(st,.05),-180,179,.012,st=>.75+.25*se(0,.6,Vt(st,.1)),{l:1,step:.07}),.5,{lean:0,w1:.075,ln:.062});let lt=[];for(let st=0;st<6;st++){let pt=T*(st+1)/7+oe;lt.push(...le(Y[st+1]+1.75,yt(pt)+.07,H-.04,pt,_t=>.85+.15*gn(_t-yt(pt),.4),2)),lt.push(...Tt(yt(pt)+.062,Y[st+1]+1.9,Y[st]-.5,pt,_t=>.8+.2*gn((_t-Y[st+1])*ot*yt(pt),.3),{l:2}))}lt.push(...Tt(H-.45,-69,-53,T+oe,()=>.35,{l:2})),Ee("stair",lt,.6);let ne=(st,pt)=>Gt(st-v,pt-g)<z-.1||pt<w-.72;lt=[];for(let st=0;st<F-1;st++)lt.push(...Tt(q(st+1)+.066,-180,180,T+V*(st+1)+oe,(pt,_t,Lt)=>ne(_t,Lt)||q(st+1)+.1>L(pt)?null:.7+.3*gn(Gt(_t-v,Lt-g)-z+.05,.35),{cx:y,cz:w,l:3}));Ee("round",lt,.42,{w1:.04}),lt=[];for(let st=0;st<7;st++){let pt=O+(X-O)*(st+1)/9+oe,_t=-98-50*(st+1)/8+2.1;lt.push(...le(_t,.95,yt(pt)-.24,pt,(Lt,ue,xe)=>Gt(ue+1.69,xe+.58)<.6||Gt(ue+.47-.3,xe+.4)<1?null:.7+.2*gn(Gt(ue+1.69,xe+.58)-.6,.4),3))}Ee("back",lt,.55),lt=[];let me=(X-T)/Math.round((X-T)/I),De=(st,pt,_t,Lt,ue)=>Tt(xe=>yt(st)+.03,pt,_t,st,xe=>Vt(xe,st)>-.06||!ue(bi(xe))?null:.95*se(1.5,0,st)+.45*gn(Nt(bi(xe))-.15-st,.35)+.55*se(-.55,-.06,Vt(xe,st)),{N:"out",l:Lt,step:.1});for(let st=1;st<7;st++)lt.push(...De(st*I,13,290,1,pt=>pt>13||pt<-72));for(let st=0;T+st*me<X-.3;st++)lt.push(...De(T+st*me,99,261,3,pt=>T+st*me<Nt(pt)-.22));for(let st=1;st<7;st++)lt.push(...Tt(H+.03,-69,10,st*I,pt=>st*I>Ht(pt)-.2?null:.95*se(1.5,0,st*I)+.4*gn(Ht(pt)-.15-st*I,.3),{N:"out",l:2,step:.1}));Ee("joint",lt,.15,{w0:.02,w1:.026,ln:.08,flat:.75,pre:.45,spill:.5});let Wt=(st,pt,_t)=>st.map(Lt=>({...Lt,c:pt,lip:_t}));if(Ee("copeA",Wt(Tt(yt(T)+.03,-50,96,T+.045,()=>.3,{l:2}),[0,0],.082),.2,{w0:.03,w1:.07,drape:1}),Ee("copeB",Wt(Tt(Pe.rt-.02,99,211,X+.05,()=>.3,{l:3}),[0,0],.102),.3,{w0:.03,w1:.07,drape:1}),Ee("copeC",Wt(Tt(z-.05,-178,180,O+.043,(st,pt,_t)=>Gt(pt,_t)<yt(O)+.05||Gt(pt-y,_t-w)<q(F-1)+.1?null:.3,{cx:v,cz:g,l:3}),[v,g],.1),.34,{w0:.03,w1:.07,drape:1}),Mt.length){let st=X+.017,pt=new Me("#8fa246"),_t=new Me("#577a3c"),Lt=(xe,ze,ge,qe,He,Qe,rn)=>Je(3,"pad"+Math.floor(C(0,2)),new Fe().compose(U(xe,ze,ge),new Kn().setFromAxisAngle(Un,rn),U(qe,Qe,He)),pt.clone().lerp(_t,Math.max(0,Math.min(1,.35+.5*et(xe*1.7,1,ge*1.7)+C(-.15,.15))))),ue=(xe,ze,ge)=>{for(let qe=0,He=4+Math.floor(C(0,3)),Qe=C(0,360);qe<He;qe++)Je(3,"grass",new Fe().makeTranslation(xe,st-.01,ze).multiply(ae([0,0,0],[0,(Qe+qe*360/He+C(-16,16))*ot])).multiply(ae([0,0,.01],[-C(50,80)*ot,0],ge*C(.6,1.05))),Be(["#6f9440","#88a84c","#5c8440"]))};Mt.forEach(([xe,ze,ge,qe,He],Qe)=>{let rn=Math.cos(He),Cn=Math.sin(He),Dn=(bn,Hn)=>[xe+bn*rn+Hn*Cn,ze-bn*Cn+Hn*rn];for(let[bn,Hn]of[[ge,(We,ln)=>[We,ln*(qe/2+.012)]],[qe,(We,ln)=>[ln*(ge/2+.012),We]]])for(let We of[-1,1])for(let ln=-bn/2;ln<=bn/2;ln+=.052){let[mt,qt]=Dn(...Hn(ln+C(-.012,.012),We)),Kt=.5+.5*et(mt*3.4+3,2,qt*3.4)+C(-.1,.1);if(Kt<.54)continue;let Xe=.62+1.5*(Kt-.54);Lt(mt,st,qt,C(.032,.056)*Xe,C(.038,.064)*Xe,C(.02,.034)*Xe,He+(bn===ge?Math.PI/2:0)+C(-.4,.4))}if(C()<.52){let[bn,Hn]=Dn((C()<.5?-1:1)*(ge/2+.03),(C()<.5?-1:1)*(qe/2+.02));ue(bn,Hn,C(.42,.66))}})}window.mossLog=Ot})},pp=function(v){let{px:g,pz:y,f1:w,f2:T,h:O,rp:X,Rs:z}=v;ls=new Map;let H=X/1.7;{let[F,V]=Ut(.92*H,-48),U=Fc(3,"beech",g+F,T-.05,y+V,.9*Math.min(1.1,H),12);Oc(3,g+F,T+.012,y+V,.2,.46,7,["#b3a548","#9bb04c","#c08a3c","#7d9a42"],3301)}{let[F,V]=Ut(.9*H,-142),U=g+F,Y=y+V,I=.44;Bt(3,b([[0,T-.05],[I-.05,T-.05],[I-.05,T+.27],[0,T+.27]],24),je,G=>G.position.set(U,0,Y)),Bt(3,b([[0,T+.2],[I-.14,T+.2],[I-.14,T+.3],[0,T+.31]],20),ba,G=>G.position.set(U,0,Y)),_e&&(ji(3,I,0,360,T+.01,.155,.2,.32,{cx:U,cz:Y}),ji(3,I+.02,14,374,T+.165,.155,.24,.34,{cx:U,cz:Y})),Fc(3,"cedar",U,T+.24,Y,.86*Math.min(1.1,H),25),Oc(3,U,T+.3,Y,.15,.29,6,["#58885a","#8aa65a","#6f7f45"],3302)}{let[F,V]=Ut(yt(w)-.72,78),U=.4;_e&&ji(2,U,0,360,w+.02,.15,.18,.3,{cx:F,cz:V}),Bt(2,b([[0,w-.03],[U-.08,w-.03],[U-.08,w+.12],[0,w+.14]],20),ba,Y=>Y.position.set(F,0,V)),Fc(2,"willow",F,w+.06,V,Math.max(.7,Math.min(1.25,(O-w+.12)/2.98)),-20),Oc(2,F,w+.128,V,.16,.31,6,["#c0c660","#d8cc70","#95a648"],3303)}let q=(F,V,U,Y,I)=>{let[G,Z]=zc(F,V);Dc(1,G,0,Z,U,Y,I)},L=Math.max(Pe.r0,yt(.45))+.02;q(60,L+.62,1.1,0,(F,V)=>{si(F,V,"leaf",8,1,22),si(F,V,"leaf",8,.85,48,22.5),Tn(3,60,U=>{let[Y,I]=Ut(.13,U);Ic(F,V.clone().multiply(ae([Y,0,I],[0,U*ot])).multiply(ae([0,0,0],[9*ot,0])),.92)}),Ic(F,V,1.08)}),q(29,L+.5,.78,0,(F,V)=>{si(F,V,"leaf",8,.8,38);let U=(Y,I,G,Z)=>{let[nt,rt]=Ut(Y,Z),ct=V.clone().multiply(ae([nt,I,rt],[0,Z*ot])).multiply(ae([0,0,0],[G*ot,0],1.25));Je(F,"stem",V.clone().multiply(ae([nt*.4,0,rt*.4],[0,Z*ot])).multiply(ae([0,0,0],[G*.6*ot,0],[1,I+.02,1])),"#6f8a35"),Sr(F,ct,...yu)};U(0,.27,0,0),Tn(6,0,Y=>U(.14,.2,34,Y))}),q(-113,L+.6,.95,0,(F,V)=>{si(F,V,"leaf",8,.85,32),si(F,V,"leaf",8,.8,56,22.5),Ic(F,V,.95)});{let[F,V]=zc(-138,L+.62);mu(1,F,0,V,1,-138,[Mu,Su])}{let[F,V]=zc(128,L+.62);mu(1,F,0,V,1.15,128,[yu,Mu])}{let[F,V]=Ut(z-.34,-57);Dc(2,F,w+.005,V,.86,0,(U,Y)=>{si(U,Y,"blade",6,1,56),si(U,Y,"blade",6,.85,74,30),Tn(6,0,I=>{let[G,Z]=Ut(.05,I);pu(U,Y.clone().multiply(ae([G,0,Z],[0,I*ot])).multiply(ae([0,0,0],[15*ot,0])),.85,.46)}),Tn(3,30,I=>{pu(U,Y.clone().multiply(ae([0,0,0],[0,I*ot])).multiply(ae([0,0,.02],[5*ot,0])),.85,.62)})})}for(let F of[121,155,189]){let[V,U]=Ut(yt(O)-.62,F);Dc(3,V,O+.012,U,.82,F,(Y,I)=>{si(Y,I,"leaf",8,.9,30);let G=(Z,nt,rt,ct)=>{let[It,Nt]=Ut(Z,ct);Je(Y,"stem",I.clone().multiply(ae([It*.4,0,Nt*.4],[0,ct*ot])).multiply(ae([0,0,0],[rt*.6*ot,0],[1,nt+.02,1])),"#6f8a35"),Sr(Y,I.clone().multiply(ae([It,nt,Nt],[0,ct*ot])).multiply(ae([0,0,0],[rt*ot,0],1.25)),...Su)};G(0,.3,0,0),Tn(6,0,Z=>G(.14,.22,34,Z))})}lp({f1:w,f2:T,h:O,Rs:z}),$n=!0,hp(v),$n=!1,fp(v),ep(v),np(v),rp()},bu=function(){he=7,zt=new Map;let v=_e?"#8c8a72":null;Pn.color.set(v||"#c9b08c"),Ge.color.set(v||"#b7b58f"),je.color.set(v||"#a9b6ae"),an.color.set(_e?"#f3e7c8":"#ecdfc2"),Mt.length=0;for(let Ot of tt)Ot.traverse(Ee=>{Ee.isInstancedMesh?(Ee.dispose(),Ee.userData.kit&&Ee.geometry.dispose()):Ee.geometry&&!Ee.geometry.userData.keep&&Ee.geometry.dispose()}),Ot.clear();let{f1:g,f2:y,h:w,rp:T,ht:O}=Pe,X=Pe.r0+.85,z=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],H=_e?.036:0;Bt(1,In(yt,0,360,0,g),Pn);let q=Math.max(X,Math.min(Pe.rt,4.4))+.5;re.scale.set(q,1,q),re.position.y=-.275,re.material=Oe,re.visible=!_e,_e?Qf(q):(Ne.position.y=-.55,k.value=1);for(let Ot=0;Ot<8;Ot++)Bt(2,In(()=>X,z[Ot+1],z[Ot],0,g*Math.min(1,(Ot+1)/7)+(Ot>5?-.004:0)-H),Ge);ee(2,yt(g)-.16,12,86,g+.03);let L=yt(g)-.05,[F,V]=Ut(L,-83),U=5,Y=(y-g)/(U+1);_e?(Bt(3,Aa(ht([[.55,g*.3],[.85,g*.8],[1,g+.2],[T-.25,y-.75],[T-.1,y-.4]]),1),Ta,Ot=>Ot.position.set(F,0,V)),Bt(3,b([[0,y-.45],[T-.06,y-.45],[T-.06,y-.03],[0,y-.03]]),je,Ot=>Ot.position.set(F,0,V)),Bt(3,b([[0,y-.1],[T-.26,y-.1],[T-.26,y+.01],[0,y+.01]]),hn,Ot=>Ot.position.set(F,0,V))):Bt(3,b([[0,g*.45],[.35,g*.45],[.7,g],[T-.06,y-.42],[T,y-.38],[T,y],[0,y]]),je,Ot=>Ot.position.set(F,0,V));let I=F*(1-T/L),G=V*(1-T/L)+.1;{let Ot=T-.15,Ee=Wt=>{let[st,pt]=Ut(Ot,Wt);return[F+st,V+pt]},$e=-83,Tt=-83;for(;$e>-250;){let[Wt,st]=Ee($e-2),pt=Math.atan2(Wt,st)/ot;if((pt<-97||pt>90)&&Math.hypot(Wt,st)<yt(y)+.16)break;$e-=2}for(;Tt<90;){let[Wt,st]=Ee(Tt+2);if(Math.hypot(Wt-I,st-G)<Pe.sw+.38)break;Tt+=2}let le=Math.max(5,Math.round(Ot*(Tt-$e)*ot/.7)),oe=3;bt(3,$t,Ot,$e,Tt-(Tt-$e)*oe/le,y+.02,Yt,le-oe,F,V);let[Ae,lt]=Ee($e),ne=Math.atan2(Ae,lt)/ot,me=[[Ae,y+.02,lt]],De=(Wt,st,pt)=>{let[_t,Lt]=Ut(st,Wt);return me.push([_t,pt,Lt]),[_t,Lt]};for(let Wt=0;Wt<8;Wt++){let st=-98-50*(Wt+.5)/8;if(st>ne-5||Wt%2&&Wt<7||Wt===6)continue;let pt=y+(w-y)*(Wt+1)/9,[_t,Lt]=De(st,yt(pt)-.13,pt);wt(3,_t,pt,Lt,st,Yt)}De(206,Pe.rt-.18,w);for(let Wt=1;Wt<me.length;Wt++)for(let[st,pt]of Yt.r){let _t=new W(...me[Wt-1]),Lt=new W(...me[Wt]);_t.y+=st,Lt.y+=st;let ue=Lt.clone().sub(_t),xe=ue.length();Bt(3,ie((ze=>{let ge=ze.attributes.uv;for(let qe=0;qe<ge.count;qe++)ge.setX(qe,ge.getY(qe));return ze})(new ds(pt,pt,xe,6,3)),1,()=>[Wt*2.3,st*9,Wt*5.1+2]),tn,ze=>{ze.position.copy(_t).add(Lt).multiplyScalar(.5),ze.quaternion.setFromUnitVectors(new W(0,1,0),ue.normalize())})}window.railA=[$e,Tt]}let Z=Ot=>Pe.sw+Pe.sd*(U-1-Ot),nt=yt(g)-.04,rt=Ot=>{let Ee=Math.sin(Ot*ot),$e=Math.cos(Ot*ot),Tt=I*Ee+G*$e;return-Tt+Math.sqrt(Math.max(0,Tt*Tt+nt*nt-I*I-G*G))};for(let Ot=0;Ot<U;Ot++)Bt(3,ke(Ee=>Math.min(Z(Ot),rt(Ee)),I,G,g-.05,g+Y*(Ot+1)-H),je);for(let Ot=0;Ot<8;Ot++)Bt(3,In(yt,-98-50*(Ot+1)/8,-98-50*Ot/8,g-.05,y+(w-y)*(Ot+1)/9-H),je);Bt(3,In(yt,97,212,g-.05,w),je),bt(3,$t,Pe.rt-.18,104,206,w,Yt,9);let[ct,It]=[-1.69,-.58],Nt=y+2.1;Bt(4,b([[0,g],[.46,g],[.42,y+1],[.46,Nt],[0,Nt]],10),ye,Ot=>Ot.position.set(ct,0,It)),_e||Bt(4,b([[0,Nt-.06],[.7,Nt-.06],[.36,Nt+.55],[.15,Nt+1.15],[0,Nt+1.5]],10),Ue,Ot=>Ot.position.set(ct,0,It));let Ht=new fi,Gt=new fi;Ht.position.set(-.47,g,-.4),Ht.rotation.z=-8*ot,Gt.rotation.y=-24*ot,Ht.add(Gt),tt[3].add(Ht);let pe=O*.57;{let Ot=kt(1.64,1.5,1.78,1.56,-.3,pe),Ee=Ot.attributes.uv;for(let $e=0;$e<Ee.count;$e++)Ee.setX($e,Ee.getX($e)*.49+(Math.floor($e/4)===4||Math.floor($e/4)===1?.005:.505));Bt(Gt,Ot,_e?te:an)}Bt(Gt,at(1.96,.2,1.76),$t,Ot=>Ot.position.y=pe);let Ke=2.62,Ce=1.36;if(!_e){for(let Ot of[-1,1])for(let Ee of[-1,1])Bt(Gt,at(.24,O-pe,.24),$t,$e=>$e.position.set(Ot*.8,(O+pe)/2,Ee*.68));Bt(Gt,at(1.94,.18,1.7),$t,Ot=>Ot.position.y=O),Bt(Gt,Rt(1.78,1.5,O+.05,1.08),an);for(let Ot of[-1,1]){let Ee=Math.hypot(Ke/2,Ce*.98);Bt(Gt,at(Ee+.06,.13,2.25),Ue,$e=>{$e.position.set(Ot*Ke/4,O-.1+Ce/2+.05,0),$e.rotation.z=-Ot*Math.atan2(Ce*.98,Ke/2)})}}let Ve=(O-pe)*.42;Bt(Gt,B([[0,.6],[.29,.585],[.36,.3],[.5,.035],[.565,-.03],[.605,-.045],[.645,-.02],[.655,.02],[.64,.055],[.605,.085],[.575,.115],[.583,.128],[.583,.15],[.56,.165],[.515,.235],[.475,.33],[.448,.44],[.432,.54],[.44,.552],[.44,.585],[.428,.597],[.417,.67],[.424,.68],[.424,.7],[.412,.712],[.385,.8],[.335,.89],[.255,.955],[.15,.99],[0,1]],72),fn,Ot=>{Ot.scale.setScalar(Ve),Ot.position.y=O-.16-Ve}),Bt(Gt,new fs(.1,1),Jt,Ot=>Ot.position.y=O-.2-Ve*1.02),Bt(Gt,new ds(.035,.035,.3,8),$t,Ot=>Ot.position.y=O-.12);{let Ot=Ee=>{let $e=bi(Ee);return $e>-148&&$e<-98?y+(w-y)*(Math.floor((-98-$e)/50*8)+1)/9:$e>97||$e<-98?w:g};_e?(on={},en(Ot),Bt(1,Aa(un(0,g),1),Ta),Bt(3,Aa(un(g,w-.2,99,211),1),Ta),Bt(3,Aa(un(g,y,210,264),1),Ta)):(Vt=()=>-9,de=()=>0)}if(_e){Ht.updateWorldMatrix(!0,!0);let Ot=Gt.matrixWorld.clone(),Ee=g/7,$e=lt=>{if(lt=bi(lt),lt>z[0]||lt<-70)return 0;for(let ne=0;ne<8;ne++)if(lt>=z[ne+1])return Math.min(7,ne+1)*Ee;return 0};Mr(1,yt,0,360,0,g,{ch:Ee,hide:(lt,ne,me)=>{let De=bi(lt),Wt=Math.min($e(De-3),$e(De+3));return Vt(lt,ne+me/2)>.24||ne+me<=Wt+.01||De<-52&&De>-70}}),ji(1,yt(g)+.09,-52,97,g-.13,.16,.4,.62,{red:.08});for(let lt=0;lt<7;lt++)Mr(2,()=>X,-70,z[Math.max(0,lt)]-0,lt*Ee,ne=>Math.min((lt+1)*Ee,$e(ne)-.14),{ch:Ee,n0:1,hide:(ne,me,De)=>$e(ne)-.14-me<.05});for(let lt=0;lt<8;lt++){let ne=g*Math.min(1,(lt+1)/7),me=(z[lt]+z[lt+1])/2,De=(z[lt]-z[lt+1])*ot,Wt=yt(ne)-.05,st=2,pt=(X+.05-Wt)/st;for(let _t=0;_t<st;_t++){let Lt=Wt+pt*(_t+.5),ue=De*Lt>.95?2:1;for(let xe=0;xe<ue;xe++){let ze=(z[lt]-z[lt+1])/ue,ge=ne+.005+C(-.004,.006);C(),C(),Xn(2,z[lt+1]+ze*xe,z[lt+1]+ze*(xe+1)+(xe===ue-1?1.5:0),Wt+pt*_t,Wt+pt*(_t+1)+(_t===st-1?.02:0),ge,.15,Gi(.12))}}if(lt<7)for(let _t=0;_t<3;_t++){let Lt=(X-Wt)/3,[ue,xe]=Ut(Wt+Lt*(_t+.5),z[lt]-.35);Mi(2,.12,Ee-.17,Lt-.02,[ue,ne-.145-(Ee-.15)/2,xe],[0,z[lt]*ot,0],Gi())}}for(let lt=0;lt<7;lt++){let ne=yt(lt*Ee)-.05,me=X-ne,De=0;for(;De<me-.1;){let Wt=Math.min(me-De,Be(_r)),[st,pt]=Ut(ne+De+Wt/2,-70);Mi(2,.16,Ee-.02-(lt===6?.14:0),Wt-.02,[st+.03*Math.sin(-160*ot),(lt+.5)*Ee-(lt===6?.07:0),pt+.03*Math.cos(-160*ot)],[0,-70*ot,0],Gi()),De+=Wt}}let Tt=(w-g)/Math.round((w-g)/Ee),le=lt=>{let ne=bi(lt);return ne>-148&&ne<-98?y+(w-y)*(Math.floor((-98-ne)/50*8)+1)/9:w};Mr(3,yt,97,262,g,lt=>le(lt)-.13,{ch:Tt,red:.09,hide:(lt,ne,me)=>Vt(lt,ne+me/2)>.24}),ji(3,Pe.rt+.06,97,212,w-.13,.17,.38,.6,{red:.08});for(let lt=0;lt<8;lt++){let ne=y+(w-y)*(lt+1)/9,me=-98-50*(lt+1)/8,De=-98-50*lt/8,Wt=yt(ne)+.05,st=5,pt=(Wt-.75)/st;for(let _t=0;_t<st;_t++){let Lt=ne+.005+C(-.004,.006);C(),C(),Xn(3,me,De+1.5,.75+pt*_t,.75+pt*(_t+1),Lt,.15,Gi(.1))}}{let[lt,ne]=Ut(1,97),me=Pe.rt-.05;for(let Wt=0,st=Math.round((w-g)/Ee);Wt<st;Wt++){let pt=(w-.13-g)/st,_t=g+(Wt+.5)*pt,Lt=yt(_t)-.02,ue=.35;for(;ue<Lt-.08;){let xe=Math.min(Lt-ue,Be(_r));Mi(3,xe-.02,pt-.02,.17,[lt*(ue+xe/2)+.035*Math.sin(7*ot)*-1+-0,_t,ne*(ue+xe/2)+.045+C(-.008,.016)],[C(-.012,.012),7*ot,C(-.008,.008)],Gi(.1)),ue+=xe}}let De=.4;for(;De<me;){let Wt=Math.min(me-De,.62);Mi(3,Wt-.018,.17,.36,[lt*(De+Wt/2),w-.045,ne*(De+Wt/2)-.08],[0,7*ot,0],Gi(.08)),De+=Wt}}Bt(3,In(lt=>Pe.rt-.3,99,212.6,w-.05,w+.015),hn),ft(()=>{he=9127;let lt=Ut(1,212),ne=[-lt[1],lt[0]],me=Pe.rt/3.8,De=w+.015,Wt=(st,pt,_t,Lt,ue,xe,ze=.12,ge=.034)=>{let qe=lt[0]*st+ne[0]*pt,He=lt[1]*st+ne[1]*pt;if(Math.hypot(qe,He)+_t*.4>Pe.rt-.36||Math.hypot(qe+.05,He+.4)<1+_t*.5)return;let rn=Math.atan2(-lt[1],lt[0])+ue;K=.7,Mi(3,_t,ze,Lt,[qe,De+ge-ze/2+C(-.006,.008),He],[C(-.022,.022),rn,C(-.022,.022)],xe||Be(["#d8d3c0","#dccfae","#c4c7bc","#e2d9bf"])),K=0,Mt.push([qe,He,_t,Lt,rn])};for(let st=1.16;st<Pe.rt-.44;){let pt=Math.min(Be([.4,.52,.64]),Pe.rt-.4-st);if(pt<.16)break;let _t=C(.22,.4);Wt(st+pt/2,_t/2-.055,pt-.024,_t,C(-.025,.025),0,.14),st+=pt}for(let[st,pt,_t]of[[.47,.74,.05],[.74,.46,.09]])for(let Lt=1.22+st*.55;Lt<Pe.rt-.5;){let ue=Be([.34,.44,.54]);C()<pt&&Wt(Lt+ue/2+C(-_t,_t),st+C(-_t,_t),ue-.05,C(.19,.25),C(-_t,_t)*2.4),Lt+=ue+C(0,.1)}for(let[st,pt,_t,Lt,ue,xe]of[[1.02,1.72,.44,.26,.24],[1.06,2.3,.4,.24,-.18],[1.42,1.98,.42,.26,.12,"#b8694c"],[1.8,1.78,.4,.25,-.36],[2.16,2.02,.38,.25,.22],[2.58,1.84,.34,.23,-.2],[3.02,1.98,.3,.21,.3]])Wt(pt*me,st*me,_t,Lt,ue,xe,.12,.026)}),Mr(3,()=>T-.03,0,360,y-.42,y-.14,{cx:F,cz:V,n0:1,red:.2}),ji(3,T+.03,0,360,y-.14,.17,.36,.52,{cx:F,cz:V,red:.14});let oe=(lt,ne)=>Math.hypot(lt-F,ne-V)<T-.25||ne<G-.75,Ae=(lt,ne,me,De,Wt,st)=>{let pt=[],_t=null;for(let Lt=0;Lt<=240;Lt++){let ue=-180+Lt*1.5,[xe,ze]=Ut(lt(ue),ue),ge=[I+xe,G+ze];if(oe(...ge)){_t=null;continue}_t||pt.push(_t=[]),_t.push(ge)}for(let Lt of pt){let ue=[0];for(let Qe=1;Qe<Lt.length;Qe++)ue.push(ue[Qe-1]+Math.hypot(Lt[Qe][0]-Lt[Qe-1][0],Lt[Qe][1]-Lt[Qe-1][1]));let xe=ue.at(-1);if(xe<.2)continue;let ze=Qe=>{let rn=1;for(;rn<ue.length-1&&ue[rn]<Qe;)rn++;let Cn=(Qe-ue[rn-1])/(ue[rn]-ue[rn-1]||1);return[Lt[rn-1][0]+(Lt[rn][0]-Lt[rn-1][0])*Cn,Lt[rn-1][1]+(Lt[rn][1]-Lt[rn-1][1])*Cn]},ge=Math.max(1,Math.round(xe/.46)),qe=xe/ge,He=st?qe/2:0;for(let Qe=0;Qe<ge+(st?1:0);Qe++){let rn=Math.max(0,Qe*qe-He),Cn=Math.min(xe,(Qe+1)*qe-He);if(Cn-rn<.08)continue;let Dn=ze(rn),bn=ze(Cn),Hn=bn[0]-Dn[0],We=bn[1]-Dn[1],ln=Math.hypot(Hn,We),mt=Math.min(.09,ln*ln/8/Math.max(.3,Math.hypot((Dn[0]+bn[0])/2-I,(Dn[1]+bn[1])/2-G))),qt=We/ln,Kt=-Hn/ln,Xe=((Dn[0]+bn[0])/2-I)*qt+((Dn[1]+bn[1])/2-G)*Kt<0?-1:1,_n=qt*Xe,On=Kt*Xe;Mi(3,ln-.018,me,De,[(Dn[0]+bn[0])/2+_n*(Wt+mt-De/2),ne+me/2+C(-.004,.005),(Dn[1]+bn[1])/2+On*(Wt+mt-De/2)],[C(-.008,.008),Math.atan2(_n,On)+C(-.008,.008),C(-.006,.006)],Gi(.14))}}};for(let lt=0;lt<U;lt++){let ne=Z(lt),me=g+Y*(lt+1),De=Wt=>Math.min(ne,rt(Wt));if(Ae(De,me-.15,.155,Math.min(.44,ne*.9),.04,lt%2),Ae(De,me-Y+.005,Y-.165,.17,.02,!(lt%2)),lt===U-1)for(let Wt=1;ne-Wt*.42>.12;Wt++)Ae(st=>Math.min(ne,rt(st))-Wt*.42,me-.155,.155,.44,.03,Wt%2)}Bt(2,b([[0,g-.06],[yt(g)-.29,g-.06],[yt(g)-.29,g+.012],[0,g+.012]],72),dp),ii(2,yt(g)-.3,g,(lt,ne)=>{let me=bi(Math.atan2(lt,ne)/ot);return!(me>97||me<-98)&&Math.hypot(lt-I,ne-G)>Z(0)-.12&&Math.hypot(lt+.47,ne+.4)>.75&&!(Ra&&Math.hypot(lt-Ut(yt(g)-.72,78)[0],ne-Ut(yt(g)-.72,78)[1])<.36)}),ft(()=>{let De=O+Ce+.1,Wt=mt=>.17*(mt/1.2)**2-.05,st=mt=>De-1.62*(.46*mt+.54*(1-Math.pow(Math.max(0,1-mt),1.65))),pt=mt=>Math.atan2(st(mt-.01)-st(Math.min(1,mt+.01)),1.46*(Math.min(1,mt+.01)-mt+.01)),_t=(mt,qt,Kt,Xe,_n,On,qn=9,An=[0,0,1])=>yr(Gt,[...Array(qn+1)].map((Yn,vn)=>{let ui=vn/qn,Ii=Math.sin(Math.PI*ui)*Kt,En=qt[0]-mt[0],Li=qt[1]-mt[1],Vi=Math.hypot(En,Li)||1;return[mt[0]+En*ui-Li/Vi*Ii,mt[1]+Li*ui+En/Vi*Ii,mt[2]+(qt[2]-mt[2])*ui]}),Xe,_n,An,On),Lt="#a9793f";Dt("wood",()=>{for(let mt of[-1,1])for(let qt of[-1,1])Si("low",()=>E(4,[mt*.86,-.05,qt*.78],[mt*.92,pe-.05,qt*.8],.25,.25,Ot)),Si("sunpost",()=>E(4,[mt*.83,pe+.05,qt*.7],[mt*.79,O+.02,qt*.68],.23,.23,Ot));for(let mt of[-1,1])Si("lowbeam",()=>{E(4,[-.9,.1,mt*.82],[.9,.1,mt*.82],.2,.15,Ot),E(4,[-1.1,pe-.02,mt*.9],[1.1,pe+.02,mt*.9],.26,.2,Ot)}),Si("sunbeam",()=>E(4,[-1.04,O+.03,mt*.74],[1.04,O-.01,mt*.74],.22,.2,Ot)),Et=mt<0,Si("lowbrace",()=>E(4,[-.3,pe-.74,mt*.815],[.3,pe-.74,mt*.815],.1,.08,Ot)),Et=!1;for(let mt of[-1,1])Si("lowbeam",()=>E(4,[mt*.98,pe,-.84],[mt*.98,pe,.84],.24,.2,Ot)),Si("sunbeam",()=>E(4,[mt*.9,O+.01,-.72],[mt*.9,O+.01,.72],.2,.18,Ot)),Si("lowbeam",()=>{E(4,[mt*.88,.1,-.7],[mt*.88,.1,.7],.18,.13,Ot),E(4,[mt*.905,pe*.54,-.7],[mt*.905,pe*.54,.7],.14,.1,Ot)});for(let mt=0;mt<6;mt++)Mi(4,1.86,.05,.265,[0,pe+.1+.006*(mt%2),-.7+.28*mt],[0,.01*(mt%3-1),0],"#8a5633",Ot)});for(let mt of[-1,1])for(let qt of[-1,1])_t([qt*.82,pe-1.02,mt*.82],[qt*.16,pe-.1,mt*.82],qt*.12,.15,.11,"#7a5030"),_t([qt*.76,O-.74,mt*.7],[qt*.24,O-.06,mt*.7],qt*.13,.13,.12),yr(Gt,[[.52,0],[.4,.02],[.27,.07],[.17,.15],[.11,.22]].map(([Kt,Xe])=>[qt*.88,pe-Kt,mt*(.86+Xe)]),.16,.16,[1,0,0],"#7a5030");let ue=new Gs,xe=9;ue.moveTo(-.9,O);for(let mt=xe;mt>=-xe;mt--){let qt=Math.abs(mt)/xe*.62;ue.lineTo(-Math.sign(mt)*1.46*qt,Math.max(O+.02,st(qt)-.1))}ue.lineTo(.9,O),Bt(Gt,new $o(ue,{depth:1.44,bevelEnabled:!1}),an,mt=>mt.position.z=-.72),Dt("wood",()=>{for(let mt of[-1,1]){Si("sunpost",()=>E(4,[0,O+.05,mt*.735],[0,De-.22,mt*.735],.15,.09,Ot));for(let qt of[-1,1])E(4,[qt*.62,O+.06,mt*.735],[qt*.08,O+.62,mt*.735],.11,.08,Ot)}});let ze=[],ge=10,qe=8,He=(mt,qt,Kt,Xe)=>{let _n=qt/ge,On=-1.2+2*1.2*Kt/qe,qn=pt(_n);return[mt*(1.46*_n+Math.sin(qn)*Xe*(qt?1:0)),st(_n)+Wt(On)+Math.cos(qn)*Xe,On]},Qe=(mt,...qt)=>{let[Kt,Xe,_n,On]=mt?qt:[qt[0],qt[3],qt[2],qt[1]];ze.push(...Kt,...Xe,..._n,...Kt,..._n,...On)};for(let mt of[-1,1]){let qt=mt>0;for(let Kt=0;Kt<ge;Kt++)for(let Xe=0;Xe<qe;Xe++)Qe(qt,He(mt,Kt,Xe,.03),He(mt,Kt,Xe+1,.03),He(mt,Kt+1,Xe+1,.03),He(mt,Kt+1,Xe,.03)),Qe(qt,He(mt,Kt,Xe,-.07),He(mt,Kt+1,Xe,-.07),He(mt,Kt+1,Xe+1,-.07),He(mt,Kt,Xe+1,-.07));for(let Kt=0;Kt<ge;Kt++)Qe(qt,He(mt,Kt,0,-.07),He(mt,Kt,0,.03),He(mt,Kt+1,0,.03),He(mt,Kt+1,0,-.07)),Qe(qt,He(mt,Kt,qe,.03),He(mt,Kt,qe,-.07),He(mt,Kt+1,qe,-.07),He(mt,Kt+1,qe,.03));for(let Kt=0;Kt<qe;Kt++)Qe(qt,He(mt,ge,Kt,.03),He(mt,ge,Kt+1,.03),He(mt,ge,Kt+1,-.07),He(mt,ge,Kt,-.07)),Qe(qt,He(mt,0,Kt,.03),He(mt,0,Kt,-.07),He(mt,0,Kt+1,-.07),He(mt,0,Kt+1,.03))}let rn=new pn;rn.setAttribute("position",new Re(ze,3)),rn.computeVertexNormals(),Bt(Gt,rn,Jt);let Cn=10,Dn=9;for(let mt of[-1,1])Dt("slate",()=>{for(let qt=0;qt<Cn;qt++){let Kt=-1.23,Xe=0;for(;Kt<1.2-.02;){let _n=Math.min(1.23-Kt,2.4/Dn*C(.72,1.28)),On=1.2+.03-Kt-_n<.12?1.2+.03-Kt:_n,qn=Kt+On/2;Kt+=On;let An=Math.min(1,(qt+.55+C(-.05,.09))/Cn),Yn=pt(Math.min(.97,An)),vn=.085+C(0,.03),ui=1-An,Ii=Math.max(0,Math.min(.92,(ui-.5)*1.6+C(-.35,.35)+.25*et(qn*1.6+mt,qt*.5,4))),En=new Me(Be(as));C()<.16&&En.lerp(new Me("#8fc4bd"),.5),Ii>0&&En.lerp(new Me(Be(["#a9b545","#8a9a3a","#c0c558"])),Ii),Mi(4,.268+(qt===Cn-1?.03:0),.052,On-.014,[mt*(1.46*An+Math.sin(Yn)*vn),st(An)+Wt(qn)+Math.cos(Yn)*vn,qn],[C(-.03,.03),C(-.035,.035),-mt*(Yn-.1)+C(-.02,.02)],"#"+En.getHexString(),Ot)}}},mt<0?1:0);for(let mt=0;mt<9;mt++)Dt("stone",()=>{let qt=-1.2+2.4*(mt+.5)/9,Kt=(Wt(qt+.13)-Wt(qt-.13))/.26;Mi(4,.3,.13,.285,[C(-.012,.012),De+Wt(qt)+.105+C(-.01,.012),qt],[-Math.atan(Kt),C(-.04,.04),C(-.05,.05)],Be(mt>2&&mt<7?["#a9b545","#b9c052","#93a23e"]:["#2f8a80","#46a091","#2b7086"]),Ot)});for(let mt of[-1,1])yr(Gt,[[-.05,.2],[.07,.09],[.19,.01],[.31,-.04],[.42,-.05]].map(([qt,Kt])=>[0,De+Wt(1.2)+qt,mt*(1.2-Kt)]),.23,.23,[1,0,0],"#3f9f8f",.38);Dt("wood",()=>{for(let mt of[-1,1])for(let qt of[-1,1]){let Kt=Xe=>[qt*1.46*Xe*1.012,st(Xe)+Wt(1.2)-.075,mt*(1.165+.004*qt)];yr(Gt,[...Array(11)].map((Xe,_n)=>Kt(_n/10*1.015)),.22,.11,[0,0,1],"#8a5a30");for(let Xe of[.3,.6,.88]){let _n=Kt(Xe);E(4,[_n[0]-qt*.05,_n[1]-.17,mt*(1.2-.42)],[_n[0]-qt*.05,_n[1]-.17+.01,mt*(1.2+.05)],.13,.12,Ot,Lt)}}for(let mt of[-1,1])for(let qt=0;qt<6;qt++){let Kt=-.92+.368*qt;E(4,[mt*1.46*.6,st(.6)+Wt(Kt)-.16,Kt],[mt*1.46*.985,st(.985)+Wt(Kt)-.13,Kt],.1,.11,Ot,Lt)}});let bn=(mt,qt,Kt,Xe=1,_n="#7a4a2c")=>{let On=.018+.036*qt,qn=(vn,ui,Ii,En,Li)=>{let Vi=vn.length>2,Wi=En<.7?.05:.08*(Xe>1?1.7:1),Di=On*En*(En<.7?1:Xe)-Wi/2;Si(Li==="#7a4a2c"?"frame":null,()=>E(4,[vn[0],vn[1],Di],[ui[0],ui[1],Di],Ii,Wi,mt,Li))},An=qt/2,Yn=Kt-An;Bt(tt[3],at(1,1,1),Pt,vn=>{vn.matrixAutoUpdate=!1,vn.matrix.copy(mt.clone().multiply(new Fe().makeTranslation(0,(Yn+An*.4)/2,-.01)).multiply(new Fe().makeScale(qt,Yn+An*.4,.03)))}),Bt(tt[3],new ds(An,An,.03,14).rotateX(Math.PI/2),Pt,vn=>{vn.matrixAutoUpdate=!1,vn.matrix.copy(mt.clone().multiply(new Fe().makeTranslation(0,Yn,-.01)))}),Dt("wood",()=>{let vn=qt*.2;for(let En of[-1,1])qn([En*(An+vn*.3),-.02],[En*(An+vn*.3),Yn+.02],vn,1,_n);let ui=5;for(let En=0;En<ui;En++){let Li=180*En/ui-4,Vi=180*(En+1)/ui+4,Wi=Di=>[Math.cos(Di*ot)*(An+vn*.3),Yn+Math.sin(Di*ot)*(An+vn*.3)];qn(Wi(Li),Wi(Vi),vn*1.05,1.12,En===2?Lt:_n)}qn([-An-vn*1.3,-vn*.4],[An+vn*1.3,-vn*.4],vn*1.1,1.7,_n);let Ii=qt*.055;for(let En=-3;En<=3;En++)for(let Li of[-1,1]){let Vi=[];for(let Wi=0;Wi<=24;Wi++){let Di=Kt*Wi/24,La=Li*(Di-Kt/2)*.62+En*qt*.3,yp=Di<Yn?An:Math.sqrt(Math.max(0,An*An-(Di-Yn)**2));Math.abs(La)<yp&&Vi.push([La,Di])}Vi.length>3&&qn(Vi[0],Vi.at(-1),Ii,Li>0?.5:.42,"#9a6a40")}})};bn(Ot.clone().multiply(ae([0,pe-1.92,.766],[.0074,0])),.5,.86,2.15),Et=!0,bn(Ot.clone().multiply(ae([0,pe-1.92,-.766],[.0074,Math.PI])),.5,.86,2.15),bn(Ot.clone().multiply(ae([.87,pe-1.15,0],[.0172,Math.PI/2])),.42,.62),Et=!1;{let mt;for(let qt of[-18,162]){mt=he;let[Kt,Xe]=Ut(.405,qt);bn(ae([ct+Kt,y+1.16,It+Xe],[.0346,qt*ot]),.19,.42)}he=he+(he-mt)|0}let Hn=[[.86,Nt-.1],[.6,Nt+.16],[.4,Nt+.56],[.25,Nt+1.05],[.12,Nt+1.55],[0,Nt+2]],We=mt=>{for(let qt=0;qt<Hn.length-1;qt++)if(mt<=Hn[qt+1][1]){let[Kt,Xe]=[Hn[qt],Hn[qt+1]];return Kt[0]+(Xe[0]-Kt[0])*(mt-Kt[1])/(Xe[1]-Kt[1])}return 0},ln=[15,14,12,11,9,8,7,5];Bt(4,b([[0,Nt-.1],[.8,Nt-.1],...Hn.slice(1).map(([mt,qt])=>[Math.max(0,mt-.03),qt])],14),Jt,mt=>mt.position.set(ct,0,It)),Dt("slate",()=>ln.forEach((mt,qt)=>{let Kt=Nt-.13+[0,.16,.35,.56,.78,1.02,1.26,1.48][qt],Xe=.3,_n=We(Kt),On=We(Kt+Xe),qn=(On-_n)/Xe,An=(_n+On)/2+.045;for(let Yn=0;Yn<mt;Yn++){let vn=360*(Yn+qt%2*.5+C(-.06,.06))/mt,[ui,Ii]=Ut(An+C(0,.016),vn),En=new Me(Be(as));C()<.16&&En.lerp(new Me("#8fc4bd"),.5),Mi(4,2*(_n+.05)*Math.tan(Math.PI/mt)*C(.92,1.02),Xe*Math.hypot(1,qn)*.98,.055,[ct+ui,Kt+Xe/2+C(-.025,.012),It+Ii],[Math.atan(qn)-.07,vn*ot,C(-.03,.03)],"#"+En.getHexString())}}),0),Bt(4,b([[0,Nt+1.6],[.155,Nt+1.6],[.17,Nt+1.66],[.085,Nt+1.8],[.04,Nt+2.14],[.034,Nt+2.18],[.062,Nt+2.23],[.062,Nt+2.28],[0,Nt+2.33]],10),Jt,mt=>mt.position.set(ct,0,It)),Dt("wood",()=>{for(let mt=0;mt<8;mt++){let[qt,Kt]=Ut(.47,mt*45+15),[Xe,_n]=Ut(.66,mt*45+15);E(4,[ct+qt,Nt-.42,It+Kt],[ct+Xe,Nt-.12,It+_n],.09,.09,null,Lt)}}),ji(4,.5,0,360,y,.17,.16,.3,{cx:ct,cz:It}),ji(4,.49,0,360,y+.17,.15,.14,.3,{cx:ct,cz:It})})}for(let Ot=0;Ot<Q;Ot++)for(let Ee=0;Ee<Q;Ee++){let $e=((Ee+.5)/Q-.5)*9,Tt=((Ot+.5)/Q-.5)*9,le=(()=>{let oe=Math.hypot($e,Tt),Ae=bi(Math.atan2($e,Tt)/ot);if(oe<Pe.rt){if(Ae>97||Ae<=-148)return w;if(Ae<-98)return y+(w-y)*(Math.min(7,Math.floor((-98-Ae)/50*8))+1)/9}if(Math.hypot($e-F,Tt-V)<T)return y;let lt=Math.hypot($e-I,Tt-G);for(let ne=U-1;ne>=0;ne--)if(lt<Z(ne)&&oe<yt(g))return g+Y*(ne+1);return oe<yt(g)?g:0})();it[(Ot*Q+Ee)*4]=Math.round(le/8*255),it[(Ot*Q+Ee)*4+3]=255}gt.value.needsUpdate=!0,Ln(),he=1760306975,M.value=Math.max(Pe.r0,yt(.45)),N.value.set(_e?1:0,y),D.value=g,R.value.set(I,G,Z(0)+.07,Pe.sd),j.value.set(g,Y,y),Ra&&pp({px:F,pz:V,ex:I,ez:G,f1:g,f2:y,h:w,rp:T,Rs:X,SR:Z,reach:rt,n:U,ri:Y}),ci(),e(),tt.forEach((Ot,Ee)=>Ot.visible=Ee<Vn),gi.stale=!0;let[gn,Un]=Ut(Pe.r0+.36,-12);Zt.position.set(gn,g*3/7,Un),Vn<2&&Zt.position.set(...(([Ot,Ee])=>[Ot,g,Ee])(Ut(1.4,10)))},wu=function(v,g){let y=Eu(0,v==="top"?Pe.h:(Pe.f1+Pe.ht+1.2)*.46-.42,0),w=gr.clientWidth/gr.clientHeight,T=Eu(...mp[v]).normalize().multiplyScalar(Math.max(29.4,28.2/w)*(Pe.f1+Pe.ht+4)/11.5),O=y.clone().add(T);g?(hi.target.copy(y),Ei.position.copy(O)):vs=[y,O]},gp=function(){gi.stale=!1,tt.forEach(z=>z.updateWorldMatrix(!0,!0));let v=new no,g=new W(0,-1,0),y=[];n.traverse(z=>{z.name==="plants"&&y.push(z)});let w=Math.max(Pe.r0,yt(.45))+.02,T=Pe.r0+.85,O=[[60,w+.62,3],[155,yt(Pe.h)-.62,9],[-57,T-.34,5],[-138,w+.62,3]],X=0;for(let z of gi.list){if(z.kind!=="f")continue;let[H,q,L]=O[X++],[F,V]=Ut(q,H),[U,Y]=Ut(1,H),I=-9;for(let[Z,nt]of[[0,0],[.05,0],[-.05,0],[0,.05],[0,-.05]]){v.set(new W(F+Z,L===9?Pe.h+2.2:L===5?Pe.f1+2:2.6,V+nt),g);let rt=v.intersectObjects(y,!1)[0];rt&&rt.point.y>I&&(I=rt.point.y,z.perch=rt.point.clone().setY(I+.015))}z.on=I>-9,z.out=[U,Y];let G=L===5?.62:L===9?.1:.26;z.amp=L===5?.5:.56,z.home=z.on&&z.perch.clone().add(new W(U*G,L===5?.16:.34,Y*G)),z.face=new W(Y*.75+U*.5,0,-U*.75+Y*.5).normalize()}},Au=function(v){gi.stale&&gp();let g=Ra&&Vn===4;if(gi.scene.visible=g,!!g)for(let y of gi.list){let w=y.g;if(w.visible=y.kind!=="f"||y.on,!w.visible)continue;let T=0;if(y.kind==="f"){let L=(v+y.sd*2.3)/(17+y.sd%5)%1;T=Hc(.5,.6,L)*(1-Hc(.93,1,L))}gi.calm&&y.kind==="f"&&(T=1),Ca(y,v,Pa),Ca(y,v+.05,Tu),ys.copy(Tu).sub(Pa);let O=Math.max(-.6,Math.min(.6,ys.y/Math.max(.004,Math.hypot(ys.x,ys.z))));ys.y=0,ys.normalize(),T>0&&(Pa.lerp(y.perch,T),ys.lerp(y.face,T).normalize()),w.position.copy(Pa),w.rotation.set(-O*.35*(1-T)-.12*T,Math.atan2(ys.x,ys.z),0,"YXZ");let X=Hc(-.55,.15,Math.sin(v*.9+y.sd)),z=.18+(.12+.88*X)*(.52+.62*Math.sin(v*33+y.sd*3)),H=1.16+.3*Math.sin(v*1.3+y.sd),q=Math.max(-.45,z*(1-T)+H*T);y.R.rotation.z=q,y.L.rotation.z=-q;for(let L of y.m)L.color.copy(L.userData.c).multiplyScalar(1.04-.12*Math.abs(Math.sin(q)));for(let L of y.lm)L.color.copy(L.userData.c).multiplyScalar(1.03-.27*Math.max(0,Math.sin(q)))}},xp=function(){let v=i.getDrawingBufferSize(new Ft);if(Nn.q||(Nn.q=new li(new Vs(2,2),new Zi({uniforms:{a:{value:null},b:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D a;uniform highp sampler2D b;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(a,v).rgb,1.);gl_FragDepth=texture2D(b,v).r;}",depthFunc:kr,toneMapped:!1})),Nn.q.frustumCulled=!1,Nn.s=new rr,Nn.s.add(Nn.q),Nn.c=new cr),!Nn.t||Nn.t.image.width!==v.x||Nn.t.image.height!==v.y){Nn.t?.dispose(),Nn.d?.dispose(),Nn.t=new Oo(v.x,v.y),Nn.t.minFilter=Nn.t.magFilter=Wn,Nn.d=new Ti(v.x,v.y,{depthTexture:new is(v.x,v.y,Hi),minFilter:Wn,magFilter:Wn});let w=Nn.q.material.uniforms;w.a.value=Nn.t,w.b.value=Nn.d.depthTexture}i.render(n,Ei),i.copyFramebufferToTexture(Nn.t);let g=[],y=n.background;n.traverse(w=>{w.isMesh&&(g.push([w,w.material]),w.material=w.customDepthMaterial||_p)}),n.background=null,i.setRenderTarget(Nn.d),i.clear(),i.render(n,Ei),i.setRenderTarget(null);for(let[w,T]of g)w.material=T;n.background=y,Nn.ok=!0},Pu=function(){let v=gr.clientWidth,g=gr.clientHeight;i.setSize(v,g),Ei.aspect=v/g,Ei.updateProjectionMatrix(),t=!0},i=new Tc({antialias:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.autoUpdate=!1;let t=!0,e=()=>{i.shadowMap.needsUpdate=!0,t=!0};i.toneMapping=la,i.toneMappingExposure=1.06,gr.prepend(i.domElement);let n=new rr;{let v=document.createElement("canvas");v.width=v.height=256;let g=v.getContext("2d"),y=g.createRadialGradient(118,84,10,128,120,200);y.addColorStop(0,"#faf3dc"),y.addColorStop(.5,"#efe6cf"),y.addColorStop(1,"#d8ccb0"),g.fillStyle=y,g.fillRect(0,0,256,256);let w=new $r(v);w.colorSpace=di,n.background=w}n.add(new sa("#9dbdff","#aeb8d6",2.35));for(let[v,g,y,w]of[[7,9,8,1.15],[-8,9,-6,1.35],[8,8,-8,1.5],[-1,15,2,.7]]){let T=new to("#94b9fa",w);T.position.set(v,g,y),T.castShadow=!0,T.shadow.mapSize.set(1024,1024),Object.assign(T.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:1,far:34}),T.shadow.bias=-8e-4,T.shadow.normalBias=.05,T.shadow.radius=5,T.target.position.set(0,3.5,0),n.add(T,T.target)}let s=new to("#ffcf86",5);s.position.set(-9,12,8),s.castShadow=!0,s.shadow.mapSize.set(4096,4096),s.shadow.radius=1.2,Object.assign(s.shadow.camera,{left:-10,right:10,top:11,bottom:-10,near:1,far:44}),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,n.add(s);let r=v=>new Promise(g=>{let y=new Image;y.onload=()=>y.decode?y.decode().then(()=>g(y),()=>g(y)):g(y),y.onerror=()=>g(null),y.src=v||""}),o=(v,g)=>{let y=v?new ai(v):new zs(new Uint8Array([200,200,200,255]),1,1);return y.colorSpace=di,y.wrapS=g||qi,y.generateMipmaps=!0,y.minFilter=ss,y.magFilter=oi,y.anisotropy=8,y.needsUpdate=!0,y},a=async v=>{window.progress&&progress(v),await new Promise(g=>setTimeout(g,16))},[l,c,h,f,u]=await Promise.all([r(window.PAINT&&PAINT.sheet),r(window.PAINT&&PAINT.plaster),r(window.GRASS),r(window.DAB),r(window.HERB)]),d=o(l,Vr),x=o(c),A=o(h,Wr);A.flipY=!1,A.anisotropy=8;let p=o(f);p.colorSpace=Ki;let m=o(u);m.colorSpace=Ki;let S=`varying vec3 vWp; uniform float uG; uniform vec2 uM;uniform vec3 uJ;uniform float uF;uniform float uB; uniform vec4 uE; uniform vec3 uEy;uniform sampler2D uGT;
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
float dab(vec2 p){vec2 i=floor(p);float b=.35;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(x,y);float r=h2(g);vec2 d=rot(p-g-vec2(h2(g+3.1),h2(g+7.7)),r*3.+.4)*vec2(1.,2.1);float m=smoothstep(.62,.50,length(d));b=mix(b,h2(g+1.7),m);}return b;}`,P=(v,{a:g=.22,b:y=.16,kind:w=0,mortar:T=0,age:O=0,rock:X=0,leaf:z=0}={})=>(v.onBeforeCompile=H=>{H.uniforms.uG=M,H.uniforms.uM=N,H.uniforms.uJ=$,H.uniforms.uF=D,H.uniforms.uB=_,H.uniforms.uE=R,H.uniforms.uEy=j,H.uniforms.uGT=gt,w===1&&(H.uniforms.uLW={value:A}),H.vertexShader=`varying vec3 vWp;
`+(z?`varying vec3 vLf;
`:"")+(X?`attribute vec3 aW; varying vec3 vW;
`:"")+(w>4?`varying vec3 vLo;
`:"")+H.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 wq=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   wq=instanceMatrix*wq;
  #endif
  vWp=(modelMatrix*wq).xyz;`+(w>4?`
 vLo=position;`:"")+(X?`
 vW=aW;`:"")+(z?`
#ifdef USE_INSTANCING
 vLf=vec3(position.xy,fract(dot(instanceMatrix[3].xyz,vec3(7.3,3.1,5.7))));
#else
 vLf=vec3(0.);
#endif`:"")),v.userData.cell&&(H.vertexShader=`attribute vec4 aT; attribute float aK; varying float vK; varying vec2 vU;
`+H.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vK=aK; vU=aK>.5&&aK<2.5?uv.yx:uv; vMapUv=aT.xy+(aK>.5&&aK<2.5?uv.yx:uv)*aT.zw;`)),H.fragmentShader=S+(z?`
varying vec3 vLf;
`:"")+(w===1?`
uniform sampler2D uLW;
`:"")+(X?`
varying vec3 vW;
`:"")+(w>4?`
varying vec3 vLo;
`:"")+(v.userData.cell?`
varying float vK; varying vec2 vU;`:"")+`
`+H.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {vec3 wn=inverseTransformDirection(normal,viewMatrix),w=abs(wn);vec2 q=w.y>max(w.x,w.z)?vWp.xz:(w.x>w.z?vWp.zy:vWp.xy);vec3 c=diffuseColor.rgb;
  float lo=n2(q*.9+5.);
  ${v.userData.cell?"float ky=floor((vWp.y-uEy.x-.012)/uEy.y),mk=1.-step(length(vWp.xz-uE.xy),uE.z-uE.w*max(ky,0.))*step(uEy.x+.05,vWp.y)*step(vWp.y,uEy.z+.03);":""}
  ${T?`if(uM.x>.5){c=${T===2?"mix(uJ,vec3(.755,.757,.745),step(.6,wn.y))":"vec3(.755,.757,.745)"}+.04*(n2(q*2.2+8.)-.5);c*=c;}`:""}
  ${w===1?"c=texture2D(uLW,vWp.xz/9.4+.5).rgb;c*=mix(.72,1.,smoothstep(.2,.8,wn.y));if(vWp.y<.2){float r=length(vWp.xz);c*=mix(vec3(.50,.55,.66),vec3(1.),smoothstep(uG-.1,uG+.55,r));}":w===2?`float leaf=step(c.r,c.g);float bw=q.x*15.+2.6*n2(q*vec2(2.2,1.3)+4.)+q.y*1.1;float b1=n2(vec2(bw,q.y*1.5)),b2=n2(vec2(bw*2.3+7.,q.y*2.6));float d=mix(b1*.72+b2*.28,dab(q*vec2(6.2,6.2)),leaf);if(leaf<.5){vec2 p=vec2((w.x>w.z?vWp.z:vWp.x)+.10*sin(vWp.y*3.1),vWp.y);float e=dab(p*vec2(9.,4.)),h_=vWp.y-gnd(vWp,wn)-.02; c*=.90+.20*e; c=mix(c,c*vec3(.44,.43,.48),dry(p,vec2(11.,1.7),.46,2.1)*.85); c=mix(c,c*vec3(1.62,1.46,1.18),dry(p,vec2(13.,2.),.34,7.3)*.80);
   float ug=clamp(1.-h_/(.30+.60*n3(vWp*3.+8.)),0.,1.); c=mix(c,vec3(.10,.070,.043),dry(p,vec2(10.,3.),.85*ug*ug,3.7)*.85); c=mix(c,mix(vec3(.14,.19,.05),vec3(.31,.38,.11),step(.5,e)),dry(p,vec2(9.,3.2),.80*ug*smoothstep(.36,.60,n3(vWp*2.6+31.)),9.4)*.92);}else c*=.58+.86*d;c=mix(c,c*vec3(1.20,1.06,.70),leaf*smoothstep(.62,.9,d));`:w===7?`float an=atan(vWp.x,vWp.z),s=an*4.4,y=-vWp.y,wv=.045*sin(3.*an+1.)+.030*sin(7.*an+2.)+.016*sin(13.*an);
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
  c=mix(c,vec3(.035,.022,.016),(1.-smoothstep(.006,.030,fl+(e-.5)*.012))*.92); c*=1.-.50*(1.-smoothstep(.02,.15,y)); c*=1.-.45*smoothstep(.66,.80,y);`:w===8?`vec3 P=vLo;float rd=length(P.xz),tp=step(rd,uB+.24)*step(.5,wn.y),v=P.y*1.3-rd;vec3 Q=mix(vec3(P.x*.55,v,P.z*.55),vec3(P.x*.9,P.z,3.),tp);float gr=n3(vec3(Q.x,Q.y*17.,Q.z)),g2=n3(vec3(Q.x*2.4+4.,Q.y*52.,Q.z*2.4)),bw=n3(vec3(Q.x*.5+7.,Q.y*4.5,Q.z*.5)),d=dab(vec2((Q.x+Q.z)*2.2,Q.y*13.));
  c*=.72+.40*gr+.22*bw; c*=mix(.62,1.,smoothstep(.30,.42,g2)); c=mix(c,c*vec3(1.34,1.22,1.10),smoothstep(.60,.68,gr)*.60); c=mix(c,c*vec3(1.10,.90,.84),smoothstep(.45,.62,bw)*.7); c*=.92+.16*d;
  float sh=smoothstep(.35,.62,wn.y)*(1.-smoothstep(.80,.97,wn.y)); c=mix(c,c*vec3(1.55,1.46,1.40)+vec3(.012,.010,.011),sh*dry(vec2(v*1.6,P.x+P.z),vec2(9.,1.1),.62,3.1)*.60);   // the shoulder catches the light in broad strokes
  c*=1.-.62*(1.-smoothstep(uB-.02,uB+.22,rd))*step(.9,wn.y); c*=mix(vec3(.62,.58,.62),vec3(1.),smoothstep(-.74,-.56,P.y));`:w===5||w===6?`vec3 P=vWp*${w===5?"1.":".92"};float y=${w===5?"vLo.y":"vWp.y"},d=dab(q*vec2(9.,6.)),e=dab(rot(q,.8)*17.+5.),up=max(wn.y,0.),hi=.32;
  float al=${w===5?"atan(vLo.z,vLo.x)*.27":"(w.x>w.z?P.z:P.x)"};vec2 pp=vec2(y,al); c*=.90+.26*d+.10*(e-.5); float hu=step(.5,d);c*=mix(${w===5?"vec3(1.10,.86,.74),vec3(.98,1.12,1.16)":"vec3(.86,1.06,.92),vec3(1.06,1.00,1.10)"},hu*.85+.08);
  // chalky bloom where water dries on the wall of the pot
  float ch=n3(P*vec3(4.,3.,4.)+13.); c=mix(c,${w===5?"vec3(.70,.55,.42)":"vec3(.36,.50,.45)"}*(.88+.24*d),dry(pp,vec2(15.,5.),(smoothstep(.38,.62,ch)*.52)*(1.-step(hi,y)),3.3)*.85);
  // chips along the rim and the corners
  float cp_=n3(P*19.+7.)*.65+n3(P*43.)*.35+.10*smoothstep(hi+.05,hi+.10,y),cw=max(.012,fwidth(cp_)*.8); c=mix(c,${w===5?"vec3(.74,.36,.19)":"vec3(.33,.21,.12)"}*(.8+.4*e),smoothstep(.79-cw,.79+cw,cp_)*.85);
  c*=1.-.28*smoothstep(hi-.075,hi-.005,y)*(1.-smoothstep(hi-.005,hi+.01,y));
  // soil washed over the rim, running down in tongues that thin out
  float tg=n3(vec3(P.x*8.,P.y*1.3,P.z*8.)+21.)*.78+n3(P*vec3(26.,6.,26.))*.22, dn=clamp((hi+.12-y)/(hi+.12),0.,1.), dr=tg-.34*dn+.06*up, dw=max(.014,fwidth(dr)*.8);
  vec3 mud=mix(vec3(.135,.085,.048),vec3(.27,.18,.105),clamp(.15+.7*d+.4*(e-.5),0.,1.)); c=mix(c,mud,smoothstep(.560-dw,.560+dw,dr)*.84); c=mix(c,mud*1.5,dry(pp.yx,vec2(15.,6.),.55*smoothstep(.38,.56,dr),5.5)*.80);
  // mud splashed up from the ground : solid at the foot, a ragged edge, then loose spots
  float sp=n3(P*8.+31.)*.55+n3(P*21.+3.)*.45, ed=y-(.030+.30*(sp-.36)), ew=max(.010,fwidth(ed)*.8); c=mix(c,mix(mud,c,.16),(1.-smoothstep(-ew,ew,ed))*.94);
  float dn_=1.-smoothstep(.05,.36,y); c=mix(c,mud,spat(pp*21.,.46*dn_)*.92); c=mix(c,mud,spat(pp*44.+3.,.42*dn_+.06)*.88);
  // a little green at the damp foot
  c=mix(c,mix(vec3(.13,.19,.05),vec3(.32,.39,.12),step(.5,e)),dry(pp.yx,vec2(16.,8.),.75*smoothstep(.40,.62,n3(P*5.+51.))*(1.-smoothstep(.02,.20,y)),9.1)*.9);
  c*=1.-.22*(1.-smoothstep(.0,.05,y));`:w===4?`vec3 P=vWp;float y=P.y-uF,d=dab(q*vec2(5.,3.2)),e=dab(rot(q,.6)*11.+3.),up=max(wn.y,0.),t=n2(q*2.1+7.),px=max(.010,fwidth(P.y)*1.2);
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
  c*=mix(vec3(.80,.80,.88),vec3(1.),smoothstep(-.55,.10,wn.y));`:w===3?"float t=n3(vec3(vWp.x*1.7,vWp.y*26.,vWp.z*1.7)),b=n3(vWp*vec3(1.4,2.,1.4)+6.);c*=mix(.76,1.18,smoothstep(.25,.75,t));c*=mix(vec3(1.12,.95,.80),vec3(.92,1.03,1.12),smoothstep(.3,.7,b));":`float st=mix(n2(rot(q,.5)*vec2(2.4,12.)),n2(rot(q,-1.)*vec2(2.6,10.)),smoothstep(.42,.58,n2(q*1.5+9.)));st=mix(st,floor(st*4.+.5)/4.,.6);c*=1.+(st-.5)*${g.toFixed(2)}+(lo-.5)*${y.toFixed(2)};c*=mix(vec3(1.03,1.,.94),vec3(.95,.99,1.07),lo);`}
  ${v.userData.tread?"if(wn.y>.5){vec2 p=rot(q,.35);float wetp=n3(vWp*1.9+23.),e=dab(q*vec2(8.,5.));c=mix(c,mix(vec3(.165,.225,.055),vec3(.30,.375,.095),step(.5,e)),dry(p,vec2(6.,2.6),smoothstep(.50,.72,wetp)*.55*mk,5.7)*(c.r>c.g*1.7?.80:.88));c=mix(c,vec3(.21,.27,.07),spat(q*15.,.14*smoothstep(.45,.65,wetp))*.85*mk);}":""}
  ${v.userData.cell?`if(vK<1.5&&!(${v.userData.tread?"true":"false"}&&wn.y>.5)){float up=smoothstep(.25,.95,wn.y),mm=n2(q*1.25+3.)*.62+n2(q*5.5+1.)*.38,wet=smoothstep(1.3,-.1,vWp.y),k=smoothstep(.55,.72,mm+.13*up+.17*wet-.06)*(.30+.62*up)*(vK>.5?.45:1.);float g=dab(q*9.);if(c.r>c.g*1.7)k=smoothstep(.30,.44,k)*.95;k*=mk;c=mix(c,mix(vec3(.23,.29,.07),vec3(.50,.56,.15),clamp(.25+.7*g*(.55+.45*up),0.,1.)),k*.82);}
  else{float al=vU.x,n=n2(q*1.3+4.),st=n2(vec2(al*3.+vWp.x+vWp.z,vU.y*7.+vWp.y*.0));float g=smoothstep(.0,.95,al+.45*(n-.5));c*=mix(vec3(.82,.75,.80),vec3(1.12,1.10,1.02),g);c*=mix(vec3(1.10,.95,.80),vec3(.93,1.03,1.10),smoothstep(.30,.72,n2(q*.9+11.)));c=mix(c,c*vec3(1.30,1.24,1.08),smoothstep(.56,.74,st)*.55);
  float L=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(1.22,1.08,.86)*L*1.12,max(wn.y,0.)*.42*smoothstep(.30,.65,n));}`:""}
  ${z===1?`{vec2 p=vLf.xy*vec2(1.5,1.)+vLf.z*vec2(9.,4.);float br=bris(p),lw=n2(p*vec2(13.,6.)+3.),k=(br-.5)*.95+(lw-.5)*.75,aa=max(.03,fwidth(k)*.6),tp=clamp(vLf.y/.40,0.,1.),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));
   float dk=smoothstep(-aa,aa,k+.20-.95*tp),lt=smoothstep(-aa,aa,-k-.62+.95*tp); dk=mix(dk,.25,far); lt=mix(lt,.22,far);
   c=mix(c,c*vec3(.56,.70,.76),dk*.80); c=mix(c,c*vec3(1.26,1.20,.96)+vec3(.012,.012,.0),lt*.80);}`:""}
  ${z===2?"{vec2 p=rot(q,.7);float k=(bris(p*1.2)-.5)*.95+(n2(p*9.+vLf.z*7.)-.5)*.8,aa=max(.03,fwidth(k)*.6),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));c=mix(c,c*vec3(.70,.78,.84),mix(smoothstep(-aa,aa,k-.17),.2,far)*.75); c=mix(c,c*vec3(1.20,1.15,.98),mix(smoothstep(-aa,aa,-k-.17),.2,far)*.75);}":""}
  ${X?`{vec2 p=rot(q,.45);float br=bris(p),S=strk(p*vec2(5.5,2.6),br),e=dab(q*vec2(6.,4.)),k=(S-.5)*.34+(br-.5)*.55,aa=max(.02,fwidth(k)*.55);
   c*=.96+.10*step(.5,e);
   c=mix(c,vec3(.44,.275,.125)*(.88+.24*e),smoothstep(-aa,aa,vW.y+k-.50)*.80);
   c*=1.-.30*smoothstep(aa,-aa,vW.z+k*.55-.34); c=mix(c,c*vec3(1.22,1.18,1.08),smoothstep(-aa,aa,vW.z*.45+max(wn.y,0.)*.40+k*.9-.72)*.8);
   c=mix(c,mix(vec3(.165,.22,.060),vec3(.34,.41,.12),step(.48,e)),smoothstep(-aa,aa,vW.x+k*1.1-.46)*.92);
   c=mix(c,vec3(.30,.37,.11),spat(q*11.,.30*smoothstep(.10,.40,vW.x))*.9); c=mix(c,vec3(.20,.14,.09),spat(q*17.+4.,.34*smoothstep(.50,.68,n3(vWp*1.7+5.)))*.7);}`:""}
  ${O?`{vec3 c0=c,A=vWp;float h_=A.y-gnd(A,wn)-${O>1?".24":"0."};vec2 p=vec2(w.x>w.z?A.z:A.x,A.y);float n1=n3(vec3(A.x*2.6,A.y*.5,A.z*2.6)+40.),gn=n3(A*vec3(2.6,1.4,2.6)+77.),e=dab(p*vec2(8.,5.)),u1=clamp(1.-h_/(.75+1.35*n1),0.,1.),u2=clamp(1.-h_/(.38+.95*n1),0.,1.),u3=clamp(1.-h_/(.25+1.0*gn),0.,1.),cl=smoothstep(.46,.66,n3(A*2.3+61.));
   c=mix(c,vec3(.60,.455,.275)*(.92+.16*e),dry(p,vec2(7.,2.2),.98*pow(u1,1.05),1.3)*.80);          // thin ochre, dragged upward
   c=mix(c,vec3(.335,.235,.140)*(.84+.32*e),dry(p,vec2(8.5,2.7),1.02*pow(u2,1.05),4.1)*.90);          // earth
   c=mix(c,mix(vec3(.175,.235,.070),vec3(.36,.43,.135),step(.5,e)),dry(p,vec2(9.5,3.6),smoothstep(.36,.60,gn)*.92*pow(u3,1.15),8.7)*.94);   // green
   float dn=clamp(1.-h_/1.55,0.,1.); c=mix(c,vec3(.29,.20,.115),spat(p*11.,.46*dn*dn*cl)*.92); c=mix(c,vec3(.29,.20,.115),spat(p*26.+5.,.62*dn*(.10+cl))*.88); c=mix(c,vec3(.25,.32,.095),spat(p*16.+11.,.40*dn*dn*cl)*.92);
   // what is left of the dirt is dragged sideways too, so that no upright hairs cross the strokes
   vec2 sw=vec2(A.y,${O>1?"dot(A.xz,normalize(vec2(wn.z,-wn.x)+1e-4))+floor(atan(wn.z,-wn.x)*1.3+.5)*1.7":"p.x"}); float br_=bris(sw+1.7),ft=smoothstep(-.03,.03,h_+.06-.13*n1+(br_-.5)*.16),k_=u1*.85+(br_-.5)*.55+(strk(sw*vec2(7.,1.5)+3.,br_)-.5)*.35,ak=max(.03,fwidth(k_)*.6);
   vec3 sm=mix(c0,mix(vec3(.50,.40,.27),vec3(.40,.35,.21),step(.55,gn)),smoothstep(.42-ak,.42+ak,k_)*.62); c=mix(c,sm,ft);
   float s1=dry(sw,vec2(6.,1.15),mix(.46,.68,ft),2.6),s2=dry(sw+vec2(.07,.4),vec2(8.5,1.6),mix(.16,.46,ft),9.8),tn=h2(floor(sw*vec2(6.,1.15)+5.));
   vec3 wh=max(c0,vec3(.70,.66,.57)); c=mix(c,wh*(.93+.06*tn),s1*.95); c=mix(c,wh*1.02,s2*.92); c=mix(c,c0,max(smoothstep(1.32,1.55,c0.r/max(c0.g,.001)),1.-smoothstep(.36,.50,c0.g)));   // bare brick stays bare
  }`:""}
  ${v.userData.cell?`if(vK>1.5){vec3 A=vWp;if(length(A.xz-vec2(-.35,-.40))<1.42){float h_=A.y-gnd(A,wn);if(h_<1.5){vec2 p=vec2(w.x>w.z?A.z:A.x,A.y);float n1=n3(A*vec3(3.,.8,3.)+15.),e=dab(p*vec2(10.,6.));
   c=mix(c,vec3(.085,.050,.030),dry(p,vec2(11.,2.6),.80*pow(clamp(1.-h_/(.40+.70*n1),0.,1.),1.2),2.2)*.80); c=mix(c,mix(vec3(.12,.165,.045),vec3(.29,.35,.11),step(.5,e)),dry(p,vec2(12.,3.6),.85*pow(clamp(1.-h_/(.22+.60*n1),0.,1.),1.2),6.4)*.92);
   float dn=clamp(1.-h_/1.1,0.,1.);c=mix(c,vec3(.075,.045,.027),spat(p*20.,.40*dn*smoothstep(.45,.65,n3(A*3.1+9.)))*.8);}}}`:""}
  c*=mix(vec3(.76,.86,1.04),vec3(1.),smoothstep(-1.,.25,wn.y)); c=mix(c,c*vec3(1.13,1.05,.86),max(wn.y,0.)*.6);
  c*=mix(vec3(.91,.94,1.0),vec3(1.04,1.03,1.02),smoothstep(-.4,4.2,vWp.y));
  diffuseColor.rgb=c;}`)},v.customProgramCacheKey=()=>"p"+g+"_"+y+"_"+w+"_"+T+"_"+O+"_"+X+"_"+z+(v.userData.tread?"t":"")+(v.userData.cell?1:0),v),M={value:3.2},N={value:new Ft(0,4.4)},D={value:2.2},_={value:4.55},R={value:new Bn(0,0,0,0)},j={value:new W(2.2,.3,4.4)},k={value:1},Q=128,it=new Uint8Array(Q*Q*4),gt={value:(()=>{let v=new zs(it,Q,Q);return v.magFilter=v.minFilter=oi,v})()},$={value:new W(.482,.494,.48)},ut={stone:v=>{let g=v%8;return[g%4*.25,1-(Math.floor(g/4)+1)*.125,.25,.125]},slate:v=>[v%8*.125,1-.375,.125,.125],wood:v=>[0,1-(.375+.0625*(v%4+1)),1,.0625]},vt="stone",dt=0,Dt=(v,g,y=0)=>{let w=vt,T=dt;vt=v,dt=y,g(),vt=w,dt=T},ft=v=>{let g=he;v(),he=g},Ct=(()=>{let v=document.createElement("canvas");v.width=1024,v.height=512;let g=v.getContext("2d"),y=g.createLinearGradient(0,0,0,512);for(let[z,H]of[[0,"#fff6dc"],[.24,"#d8caa4"],[.4,"#8f8062"],[.45,"#2c2318"],[.58,"#17130e"],[.64,"#4a3b22"],[.8,"#74603a"],[1,"#2e2415"]])y.addColorStop(z,H);g.fillStyle=y,g.fillRect(0,0,1024,512);let w=(z,H,q,L,F,V)=>{g.save(),g.translate(z*1024,H*512),g.scale(q,L);let U=g.createRadialGradient(0,0,0,0,0,1);U.addColorStop(0,F),U.addColorStop(.55,F),U.addColorStop(1,"rgba(255,240,200,0)"),g.globalAlpha=V,g.fillStyle=U,g.fillRect(-1,-1,2,2),g.restore()};for(let z of[-1,0,1]){w(.36+z,.3,70,130,"#ffffff",1),w(.36+z,.52,34,120,"#fff1c8",.9),w(.8+z,.34,90,60,"#cfe3ee",.9),w(.1+z,.36,30,110,"#fff3d4",.7);for(let H=0;H<9;H++)w(H/9+.03+z,.47,30+H%3*14,18+H%4*9,"#1d1810",.7)}let T=new $r(v);T.mapping=oo,T.colorSpace=di;let O=new co(i),X=O.fromEquirectangular(T).texture;return T.dispose(),X})(),ve=new Gn({color:"#cdbca4",roughness:.92}),Oe=new Gn({color:"#b9a68c",roughness:.95}),St=new Gn({color:"#2f5d57",roughness:.9}),ce=(v,g)=>{let y=new li(v,g);return y.castShadow=y.receiveShadow=!0,n.add(y),y},we=new ea({color:"#7aa2e0",opacity:.4});we.onBeforeCompile=v=>{v.uniforms.uFK=k,v.vertexShader=`varying vec2 vFl;
`+v.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vFl=(modelMatrix*vec4(position,1.)).xz;`),v.fragmentShader=`varying vec2 vFl; uniform float uFK;
`+v.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","max(opacity*(1.-getShadow(directionalShadowMap[4],directionalLightShadows[4].shadowMapSize,directionalLightShadows[4].shadowIntensity,directionalLightShadows[4].shadowBias,directionalLightShadows[4].shadowRadius,vDirectionalShadowCoord[4])),.34*pow(1.-smoothstep(4.2,6.6,length(vFl)*uFK),1.8))")};let Ne=ce(new Go(60,48),we);Ne.rotation.x=-Math.PI/2,Ne.position.y=-.55,Ne.castShadow=!1;let re=ce(new ds(1,1,.55,96),Oe);re.position.y=-.275;let Se=(v,g)=>P(new Gn({color:v,roughness:.92,flatShading:!1}),g),Pn=Se("#c9b08c",{mortar:2}),Ge=Se("#b7b58f",{mortar:2}),je=Se("#a9b6ae",{mortar:1}),an=Se("#ecdfc2"),Pt=Se("#231f28"),Jt=Se("#6b4630",{a:.34}),te=P(new Gn({map:x,roughness:.92}),{a:.06,age:1}),ye=Se("#ecdfc2",{age:2}),$t=Se("#6f4430",{a:.36,kind:3}),tn=P(new Gn({vertexColors:!0,roughness:.92}),{a:.2,kind:3}),Ue=Se("#3f7f78"),fn=P(new Gn({color:"#b9975a",roughness:.23,metalness:1,envMap:Ct,envMapIntensity:1.15}),{a:.3,b:.55}),hn=Se("#9aab5c",{kind:1}),Mn=P(new Gn({color:"#8f876a",roughness:.95,flatShading:!0}),{a:.3}),tt=[1,2,3,4].map(()=>{let v=new fi;return n.add(v),v}),Vn=4,ot=Math.PI/180,Ut=(v,g)=>[v*Math.sin(g*ot),v*Math.cos(g*ot)],yt=v=>v<=Pe.hw?Pe.r0+(Pe.rw-Pe.r0)*v/Pe.hw:Pe.rw+(Pe.rt-Pe.rw)*(v-Pe.hw)/Math.max(.1,Pe.h-Pe.hw),Bt=(v,g,y,w)=>{if(Et)return;let T=new li(g,y);return T.castShadow=T.receiveShadow=!0,w&&w(T),(v.isObject3D?v:tt[v-1]).add(T),T},B=(v,g)=>{let y=new lr(v.map(w=>new Ft(...w)),g);return $i(y,.75)},b=(v,g=48)=>$i(new lr(v.map(y=>new Ft(...y)),g),.35),at=(v,g,y)=>new ks(v,g,y),Yt={r:[[.62,.045],[.34,.045]],p:.13,h:.8},ie=(v,g,y)=>{v=v.toNonIndexed();let w=v.attributes.uv,T=new Float32Array(w.count*3);for(let O=0;O<w.count;O+=3){let X=(w.getX(O)+w.getX(O+1)+w.getX(O+2))/3,z=Math.min(g-1,Math.floor(X*g)),H=_s("fence",...y(z));for(let q=0;q<3;q++){let L=w.getX(O+q)*g-z,F=.8+.24*Math.pow(Math.sin(Math.PI*Math.max(0,Math.min(1,L))),.6);T.set([H.r*F,H.g*F*(.97+.03*F),H.b*F],(O+q)*3)}}return v.setAttribute("color",new Jn(T,3)),v},wt=(v,g,y,w,T,O)=>ft(()=>Dt("wood",()=>Si("fence",()=>{let X=J(g,y,w)-.5;E(v,[0,-.02,0],[X*.03,O.h-.02+X*.06,0],O.p*1.14,O.p*1.1,ae([g,y,w],[0,T*ot+X*.2]))}))),Zt=new fi;for(let[v,g]of[[new ko(.42,.95,6,20),.9],[new Qo(.5,24,16),2.17]]){let y=ce(v,St);y.position.y=g,Zt.add(y)}n.add(Zt),Zt.visible=!1;let K=0,Et=!1,Mt=[],jt=P(new Gn({color:"#efe7d2",roughness:.94}),{a:.16,b:.1,kind:4}),Le=new Map,sn=new Gn({map:d,roughness:.88,flatShading:!0});sn.color.setRGB(1.62,1.6,1.55),sn.userData.cell=1,P(sn,{a:.05,b:.14});let zt,he=7,_e=!0,C=(v=0,g=1)=>{he=he+1831565813|0;let y=Math.imul(he^he>>>15,1|he);return y=y+Math.imul(y^y>>>7,61|y)^y,v+(g-v)*(((y^y>>>14)>>>0)/4294967296)},Be=v=>v[Math.floor(C(0,v.length))],ki=(v,g)=>Math.max(g,Math.round(v/g)*g),ya=new Oi,uo=new Kn,fo=["#b4b7a8","#cdc09c","#a9b08c","#a5aaa0","#dacfac"],Ma=["#a8553c","#b8694c","#93493a"],as=["#1d6a63","#28857a","#36a088","#4bb39a","#256f78","#6cc4ae"],po=["#6b4027","#7a4a2c","#8a5633"],Gi=(v=.17)=>C()<v*.62?Be(Ma):Be(fo),_r=[.44,.6,.78],xr={low:["#6f452a","#744a2d","#6b4028","#784d30"],lowbeam:["#75482b","#6e4228","#7b4d2f"],lowbrace:["#83522f","#7a4b2c","#8a5934"],sunpost:["#a3743a","#96683a","#ac7d40","#9c6f34"],sunbeam:["#ab7a3c","#9b6c36","#b58645","#a27238"],post:["#6e4a38","#83583a","#8d5f3c","#74503f"],beam:["#9a5731","#87482d","#a86b38","#8e5834"],brace:["#a9713a","#94602f","#b5813f","#8a5a38"],honey:["#b98842","#a4713a","#c4964e","#96683c"],fence:["#9a7850","#84664a","#a98a5c","#7a5a40","#8f6a44","#94805f"],board:["#a87242","#7a4e36","#bd8c54","#93603f","#a07a55"],bench:["#b98a4e","#a06a3c","#c49a62","#ab7c4a"],leg:["#75492f","#825638"],frame:["#7d3f2a","#8c4a2e","#74402f"],lat:["#b98d55","#a67844"]},Is=null,Si=(v,g)=>{let y=Is;Is=v,g(),Is=y},_s=(v,g,y,w)=>{let T=xr[v];return new Me(T[Math.floor(J(g*11.3+1,y*7.7+2,w*9.1+3)*T.length)%T.length]).offsetHSL((J(w*5+1,g*9,y*3)-.5)*.016,(J(y*9,w*4+2,g*7)-.5)*.08,(J(g*3+5,w*8,y*6)-.5)*.05)},vr={"#a9793f":"honey","#8a5633":"board","#8a5a30":"sunbeam","#7a5030":"lowbrace","#7a4a2c":"board","#9a6a40":"lat","#8f5f3a":"bench","#a06d44":"bench","#7a4e2e":"leg"},mo={},Sa=v=>mo[v]||(mo[v]=(()=>{let g=new Gn({map:d,roughness:.88,flatShading:!0});return g.color.set(v),g.color.r*=1.62,g.color.g*=1.6,g.color.b*=1.55,g.userData.cell=1,P(g,{a:.05,b:.14})})()),bi=v=>((v+180)%360+360)%360-180,E=(v,g,y,w,T,O,X)=>{let z=new W(...g),H=new W(...y),q=H.clone().sub(z),L=q.length(),F=z.clone().add(H).multiplyScalar(.5),V=new Fe().compose(F,new Kn().setFromUnitVectors(new W(0,1,0),q.normalize()),new W(1,1,1));O&&V.premultiply(O);let U=X||Be(po),Y=Math.abs(q.y);Si(Is||(X?vr[X]:Math.max(w,T)<.13||Y>.25&&Y<.93?"brace":Y>.8?"post":"beam"),()=>Mi(v,w,L,T,[0,0,0],[0,0,0],U,V))},J=(v,g,y)=>{let w=Math.sin(v*127.1+g*311.7+y*74.7)*43758.5453;return w-Math.floor(w)},xt=v=>v*v*(3-2*v),et=(v,g,y)=>{let w=Math.floor(v),T=Math.floor(g),O=Math.floor(y),X=xt(v-w),z=xt(g-T),H=xt(y-O),q=(F,V,U)=>F+(V-F)*U,L=(F,V,U)=>J(w+F,T+V,O+U);return q(q(q(L(0,0,0),L(1,0,0),X),q(L(0,1,0),L(1,1,0),X),z),q(q(L(0,0,1),L(1,0,1),X),q(L(0,1,1),L(1,1,1),X),z),H)*2-1},Vt=()=>-9,de=()=>0,Qt=(v,g,y)=>{v*=1.18,g*=1.18*1.25,y*=1.18,v+=.35*et(v*1.3,g*1.3,y*1.3+2),g+=.3*et(v*1.2+7,g*1.4,y*1.2);let T=Math.floor(v),O=Math.floor(g),X=Math.floor(y),z=9,H=9,q=0,L=0;for(let F=-1;F<2;F++)for(let V=-1;V<2;V++)for(let U=-1;U<2;U++){let Y=T+F,I=O+V,G=X+U,Z=Y+J(Y,I,G)-v,nt=I+J(I+3,G,Y)-g,rt=G+J(G,Y+5,I)-y,ct=Math.hypot(Z,nt,rt);ct<z?(H=z,z=ct,q=J(Y+2,I+8,G+4),L=-nt):ct<H&&(H=ct)}return[z,H-z,q,L]},se=(v,g,y)=>{let w=Math.max(0,Math.min(1,(y-v)/(g-v)));return w*w*(3-2*w)},Te=[[14,-1],[24,-.5],[33,.45],[45,1.25],[57,1.65],[70,1.5],[81,1.05],[92,1.35],[104,2.1],[117,3.3],[130,3.9],[143,3.2],[155,2],[168,1.45],[180,1.9],[192,3.1],[206,4.1],[219,3.9],[231,2.9],[243,2.7],[254,3.4],[268,3.6],[279,2.4],[290,1.5],[300,-1]],be=new Gn({map:d,vertexColors:!0,roughness:.88,flatShading:!0});be.color.setRGB(1.62,1.6,1.55),be.userData.cell=1,be.userData.tread=1,P(be,{a:.05,b:.14});let on={},Sn=[],Ie=P(new Gn({vertexColors:!0,roughness:.9,flatShading:!0,side:pi}),{a:.26,b:.22}),yn=(v,g,y,w=6)=>new ds(g,v,y,w).translate(0,y/2,0),zn={leaf:mi(.36,.16,.018,.07),blade:mi(.44,.12,.018,.05),petal:mi(.108,.112,.016,.012,5,1.5),cup:mi(.25,.2,.03,-.1,5,.85),bead:new fs(1,1),stem:yn(.016,.013,1,5)},ls,ae=(v,g,y=1)=>new Fe().compose(new W(...v),new Kn().setFromEuler(new Oi(g[0],g[1],g[2]||0,"YXZ")),Array.isArray(y)?new W(...y):new W(y,y,y)),xs={leaf:1,blade:1,ivy:1,weed:1,grass:1},mn=!1,$n=!1,Je=(v,g,y,w)=>{if(mn||v===1&&(g==="grass"||g==="weed"||g==="blade"&&$n)){C();return}let T=v+"|"+g;ls.has(T)||ls.set(T,{l:v,k:g,m:[],c:[]});let O=ls.get(T);O.m.push(y);let X=new Me(w).offsetHSL(0,0,C(-.02,.02));if(xs[g]){let z=y.elements,H=et(z[12]*1.4+3,z[13]*1.4,z[14]*1.4+9)*.9+(J(z[12]*9,z[13]*7,z[14]*8)-.5)*1.1;X.offsetHSL(Math.max(-.045,Math.min(.105,H*(H>0?.1:.05))),H>0?.02:.04,H>0?-.012:.018)}O.c.push(X)},Fn=["#6f8a35","#87a043","#5d7a35"],Tn=(v,g,y)=>{for(let w=0;w<v;w++)y(360*w/v+g,w)},si=(v,g,y,w,T,O,X=0,z)=>Tn(w,X,H=>Je(v,y,g.clone().multiply(ae([0,0,0],[0,H*ot])).multiply(ae([0,0,.05*T],[-O*ot,0],T)),z||Fn[w%3])),Sr=(v,g,y,w)=>{Tn(5,0,T=>Je(v,"petal",g.clone().multiply(ae([0,0,0],[0,T*ot])).multiply(ae([0,0,.018],[-.1,0])),y)),Je(v,"bead",g.clone().multiply(ae([0,.016,0],[0,0],[.036,.022,.036])),w)},Ic=(v,g,y)=>{let w=g.clone().multiply(ae([0,0,0],[0,0],y));Je(v,"stem",w.clone().multiply(ae([0,0,0],[0,0],[1,.78,1])),"#6f8a35");for(let T=0;T<8;T++){let O=.082*(1-T/9.5),X=.041*(1-T/14),z=.27+T*.066;Tn(T<6?7:5,T*26,H=>{let[q,L]=Ut(O,H);Je(v,"bead",w.clone().multiply(ae([q,z,L],[0,H*ot],[X,X*.95,X*1.12])),T<2?"#8e79bd":T<6?"#9f8ccb":"#b7a8d8")})}Je(v,"bead",w.clone().multiply(ae([0,.8,0],[0,0],[.022,.034,.022])),"#c2b6de")},pu=(v,g,y,w)=>{let T=g.clone().multiply(ae([0,0,0],[0,0],y));Je(v,"stem",T.clone().multiply(ae([0,0,0],[0,0],[1.2,w,1.2])),"#6f8a35");for(let[O,X]of[[0,0],[60,.012]])Tn(3,O,z=>Je(v,"cup",T.clone().multiply(ae([0,w-.01,0],[0,z*ot])).multiply(ae([0,0,.03+X],[-84*ot,0])),X?"#c23f31":"#a9322b"));Je(v,"bead",T.clone().multiply(ae([0,w+.03,0],[0,0],[.05,.06,.05])),"#8b2a26")},Vf=Se("#c06a42",{kind:5}),ba=Se("#4f3a2a"),Lc=Se("#2f6f69",{kind:6}),Wf=[[0,0],[.195,0],[.21,.015],[.275,.315],[.31,.315],[.325,.33],[.325,.415],[.31,.43],[.275,.43],[.265,.37],[0,.37]],Xf=(v,g,y,w,T,O,X)=>ft(()=>{he=Math.floor(J(g*3,w*5,y)*9e6);let z=C(0,360);for(let H=0;H<9;H++){let q=(H<6?z+C(-48,48):C(0,360))*ot,L=1+C(.06,.62)*(H<6?1:.7),F=Math.sin(q)*T*L,V=Math.cos(q)*O*L,U=Math.cos(X*ot),Y=Math.sin(X*ot),I=C(.012,.03);Je(v,"crumb",new Fe().compose(new W(g+F*U+V*Y,y+(v>1?.004:.012),w-F*Y+V*U),new Kn().setFromAxisAngle(new W(0,1,0),C(0,6)),new W(I*1.25,I*.62,I)),Be(["#4a3424","#5c422d","#3d2b1e"]))}}),qf={beech:["#3f5520","#758c33","#b3bd52"],cedar:["#29452f","#4c6e3e","#869b50"],willow:["#4a611f","#82962f","#bcc757"]},Nc={},K1=v=>Uint8Array.from(atob(v),g=>g.charCodeAt(0)).buffer,Zf={beech:.24,cedar:.05,willow:.1},Ea=(v,g)=>{let y=[],w=[],T=(z,...H)=>{for(let q of H)y.push(q.x,q.y,q.z),w.push(...z)},O=(z,H,q)=>new W(z,H,q);for(let[z,H,q,L,F,V,U,Y,I,G]of v){let Z=new Fe().makeTranslation(z,H,q).multiply(new Fe().makeRotationZ(-L*ot)).multiply(new Fe().makeRotationX(F*ot)).multiply(new Fe().makeRotationY((G||0)*ot)),nt=4,rt=It=>Math.sin(Math.PI*Math.pow(It,I))*U/2,ct=(It,Nt)=>O(Nt*rt(It),It*V,-V*.22*It*It-(Nt?0:U*.16)*Math.sin(Math.PI*It)).applyMatrix4(Z);for(let It=0;It<nt;It++){let Nt=It/nt,Ht=(It+1)/nt;for(let Gt of[-1,1]){let pe=[.94,.97,1].map(Ke=>Ke*Y*(Gt>0?1.07:.93)*(.86+.18*(Nt+Ht)/2));It<nt-1&&T(pe,ct(Nt,0),ct(Ht,0),ct(Ht,Gt)),It>0&&It<nt&&T(pe,ct(Nt,0),ct(Ht,Gt),ct(Nt,Gt)),nt-1}}}if(g){let[z,H]=g;for(let q of[0,120,240]){let L=F=>O(Math.sin(F*ot)*z,0,Math.cos(F*ot)*z-.01);T([.62,.5,.4],L(q),L(q+120),O(0,H,-.02))}}let X=new pn;return X.setAttribute("position",new Re(y,3)),X.setAttribute("color",new Re(w,3)),X.computeVertexNormals(),X},$1={beech:[Ea([[0,.02,-.02,-78,8,.27,.17,.8,.72],[0,.02,-.02,74,6,.26,.165,.86,.72],[0,.07,0,-34,-4,.3,.185,.96,.72],[0,.08,.01,30,-8,.29,.18,1.04,.72],[0,.05,.035,-2,14,.25,.165,1.14,.72]]),Ea([[0,.02,-.02,-62,4,.28,.175,.84,.72],[0,.02,-.02,86,10,.25,.16,.78,.72],[0,.07,0,-12,-6,.31,.19,1,.72],[0,.06,.03,46,12,.27,.175,1.12,.72]])],cedar:[Ea([[0,.02,0,-64,2,.21,.085,.8,.8],[0,.03,0,62,2,.21,.085,.86,.8],[0,.12,0,-48,0,.2,.082,.94,.8],[0,.13,0,46,0,.2,.082,1,.8],[0,.22,0,-32,0,.18,.078,1.04,.8],[0,.23,0,30,0,.18,.078,1.1,.8],[0,.28,.005,0,0,.18,.08,1.16,.8]],[.016,.34])],willow:[Ea([[0,.04,0,-46,8,.23,.075,.82,.8],[0,.1,0,42,4,.24,.078,.9,.8],[0,.2,0,-38,6,.24,.076,.98,.8],[0,.28,0,36,2,.23,.074,1.04,.8],[0,.38,0,-32,4,.22,.072,1.08,.8],[0,.45,0,26,2,.2,.068,1.12,.8],[0,.5,0,-4,0,.19,.066,1.14,.8]],[.013,.56])]},wa=P(new Gn({vertexColors:!0,roughness:.85,side:pi}),{a:.1,b:.1,leaf:1});{let v=wa.onBeforeCompile,g=wa.customProgramCacheKey;wa.customProgramCacheKey=()=>g()+"leaf",wa.onBeforeCompile=y=>{v(y),y.vertexShader=`attribute vec3 aN;
`+y.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 {vec3 fn=normalize(mat3(instanceMatrix)*normal); fn*=dot(fn,aN)<0.?-1.:1.; transformedNormal=normalMatrix*normalize(fn*.62+aN*.55);}`),y.fragmentShader=y.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}let j1={beech:{n:330,h:.36,gap:.105,s:[.86,1.18],pal:["#446b3b","#698a42","#8ea34c"],warm:"#97a246",cool:"#3f8466",odd:["#c4b04a"]},cedar:{n:440,h:.44,gap:.09,s:[.8,1.15],pal:["#33684f","#58885a","#8aa65a"],warm:"#8fa244",cool:"#2f7a80",odd:["#a3a650"]},willow:{n:500,h:.66,gap:.066,s:[.78,1.12],pal:["#5c7d40","#889b49","#adb75c"],warm:"#b9b554",cool:"#5a9c6e",odd:["#d8cc70"]}},Q1={},br=P(new Gn({roughness:.95,alphaMap:p,alphaTest:.5}),{a:0,b:.05}),Uc=new Ws({depthPacking:Mc,alphaMap:p,alphaTest:.5});br.shadowSide=pi;{let v=`attribute vec3 aN; attribute vec3 aD; attribute vec4 aS; varying vec3 vBn;
`,g=`#include <begin_vertex>
  {vec3 cr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 g=vec2(dot(aD,cr),dot(aD,cu));float gl=length(g);g=gl>.04?g/gl:vec2(0.,1.);
   vec2 o=vec2(position.x*aS.x,(position.y+aS.z)*aS.y*mix(.62,1.,gl)),k=vec2(g.y*o.x+g.x*o.y,g.y*o.y-g.x*o.x);transformed=cr*k.x+cu*k.y;}`,y=`
 vAlphaMapUv=vec2((uv.x+mod(aS.w,4.))*.25,1.-(floor(aS.w/4.)+1.-uv.y)*.5);`,w=br.onBeforeCompile,T=br.customProgramCacheKey;br.customProgramCacheKey=()=>T()+"bunch",br.onBeforeCompile=O=>{w(O),O.vertexShader=v+O.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN; vBn=aN;`).replace("#include <begin_vertex>",g).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+aN*.30+vec3(-.12,.16,.10),1.);
#endif`),O.fragmentShader=`varying vec3 vBn;
`+O.fragmentShader.replace("#include <alphamap_fragment>","vec3 dabT=texture2D(alphaMap,vAlphaMapUv).rgb; diffuseColor.a*=dabT.g;").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  {vec3 c=diffuseColor.rgb;float t=(dabT.r-.5)*2.,far=smoothstep(.030,.075,fwidth(vWp.x)+fwidth(vWp.y));t*=mix(1.,.7,far);c*=t<0.?mix(vec3(1.),vec3(.34,.50,.60),-t*1.15):mix(vec3(1.),vec3(1.62,1.50,1.02),t*1.10);
   c=mix(c,vec3(.62,.36,.16)*(.7+.6*dabT.r),dabT.b*step(.5,dabT.b)*step(.80,fract(vWp.x*1.7+vWp.y*2.3+vWp.z*1.1))*.55);diffuseColor.rgb=c;}`)},Uc.onBeforeCompile=O=>{O.vertexShader=v+O.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <begin_vertex>",g)},Uc.customProgramCacheKey=()=>"bunchdepth"}let gu=new Vs(1,1),tv={beech:{sh:"#234f4b",lo:"#3c6a48",mi:"#6f9047",hi:"#a6b355"},cedar:{sh:"#1d474a",lo:"#2c5a4b",mi:"#487247",hi:"#738f4f"},willow:{sh:"#33594a",lo:"#557a48",mi:"#86994c",hi:"#b9bb60"}},ev={},Jf=v=>window.TREES[v].crown,Kf=(v,g,y)=>ft(()=>{let w=Jf(g),T=w.p.length/3,O=gu.clone(),X=new Cs(O,br,T),z=new Float32Array(T*3),H=new Float32Array(T*3),q=new Float32Array(w.s),L=new W,F=new Fe,V=new Me,U=y.scale.x;y.updateMatrix();for(let Y=0;Y<T;Y++)L.fromArray(w.p,Y*3).applyMatrix4(y.matrix),X.setMatrixAt(Y,F.makeTranslation(L.x,L.y,L.z)),L.fromArray(w.n,Y*3).applyQuaternion(y.quaternion).toArray(z,Y*3),L.fromArray(w.d,Y*3).applyQuaternion(y.quaternion).toArray(H,Y*3),q[Y*4]*=U,q[Y*4+1]*=U,X.setColorAt(Y,V.fromArray(w.c,Y*3));return O.setAttribute("aN",new Ri(z,3)),O.setAttribute("aD",new Ri(H,3)),O.setAttribute("aS",new Ri(q,4)),X.customDepthMaterial=Uc,X.castShadow=X.receiveShadow=!0,X.frustumCulled=!1,X.name=g,tt[v-1].add(X),y}),_u=P(new Gn({vertexColors:!0,roughness:.92}),{kind:2}),Fc=(v,g,y,w,T,O,X)=>{let z;return Bt(v,Yf(g),_u,H=>{H.position.set(y,w,T),H.scale.setScalar(O),H.rotation.y=X*ot,H.name=g,z=H,H.geometry.setDrawRange(window.TREES[g].leaf*3,1/0)}),Kf(v,g,z),z},Er=P(new Gn({roughness:.95,alphaMap:m,alphaTest:.5}),{a:0,b:.05}),Bc=new Ws({depthPacking:Mc,alphaMap:m,alphaTest:.5});Er.shadowSide=pi;{let v=`attribute vec3 aN; attribute vec4 aS; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`,g=`#include <begin_vertex>
  {vec3 cr=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])),cu=normalize(mix(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),vec3(0.,1.,0.),.62));
   transformed=cr*(position.x*aS.x+aS.z*(position.y+.5)*aS.y)+cu*(position.y+.5)*aS.y;}`,y=`
 vCe=uv; {float fl=aS.w<0.?1.:0.,ce=abs(aS.w)-1.;vAlphaMapUv=vec2((mix(uv.x,1.-uv.x,fl)*.985+.0075+mod(ce,4.))*.25,.5-(floor(ce/4.)+1.-uv.y*.99-.005)/6.);}`,w=Er.onBeforeCompile,T=Er.customProgramCacheKey;Er.customProgramCacheKey=()=>T()+"herb",Er.onBeforeCompile=O=>{w(O),O.uniforms.uLw2={value:A},O.vertexShader=v+O.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN;`).replace("#include <begin_vertex>",g+`
 vHy=(position.y+.5)*aS.y; vHb=instanceMatrix[3].xz+transformed.xz*.8;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+vec3(0.,aS.y*mix(.45,.85,position.y+.5),0.)+aN*.10,1.);
#endif`),O.fragmentShader=`uniform sampler2D uLw2; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`+O.fragmentShader.replace("#include <alphamap_fragment>",`vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x); float hbA=ce_k*texture2D(alphaMap,vAlphaMapUv).g,far=smoothstep(.006,.022,fwidth(vHb.x)+fwidth(vHb.y)+fwidth(vHy)); diffuseColor.a*=hbA*mix(1.,1.35,far);
   {vec3 k=pow(texture2D(alphaMap,vAlphaMapUv+vec2(0.,.5)).rgb,vec3(2.2)); k*=diffuseColor.rgb; vec3 g=textureLod(uLw2,vHb/9.4+.5,3.).rgb; g=mix(g,vec3(g.g*.80,g.g,g.g*.42),.85*smoothstep(.92,1.04,g.r/max(g.g,.001))); float nb=n2(vec2((vHb.x+vHb.y)*38.,(vHb.x-vHb.y)*9.)),up_=smoothstep(.0,.105,vHy-.055*nb); diffuseColor.a*=step(.030*nb,vHy); diffuseColor.rgb=mix(g*1.02,k*mix(vec3(.70,.80,.80),vec3(1.),smoothstep(.04,.20,vHy)),up_);}`)},Bc.onBeforeCompile=O=>{O.fragmentShader=`varying vec2 vCe;
`+O.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
 {vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x);diffuseColor.a*=ce_k;}`),O.vertexShader=v+O.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+y).replace("#include <begin_vertex>",g+`
 {float ce_=abs(aS.w)-1.;if(ce_<1.5||abs(ce_-3.)<.5)transformed*=0.;}`)},Bc.customProgramCacheKey=()=>"herbdepth"}let $f=Se("#7a5a3c",{kind:7}),jf=P(new Gn({color:"#4b2b22",roughness:.55}),{kind:8}),go=.78,_o=.72,Qs=v=>{let g=v*ot;return-.15+.05*Math.sin(3*g+1)+.04*Math.sin(5*g+2.2)+.028*Math.sin(11*g+.5)+.016*Math.sin(23*g)},ip=[[-.8,.22,4,.46],[-.5,.22,5,.56],[-.18,.3,4,.6],[.08,.42,5,.56],[.3,.34,4,.5],[.2,.6,10,.32],[.26,.6,6,.34],[.44,.15,8,.68],[.64,.17,8,.62],[.6,.42,6,.38],[.88,.2,4,.66],[1.18,.26,4,.56],[1,.5,11,.4],[1.42,.22,11,.54],[1.34,.48,10,.32],[1.62,.36,5,.56],[1.84,.34,4,.5],[1.7,.58,11,.36],[1.99,.24,5,.46],[2.2,.16,6,.36],[2.42,.14,10,.3],[-.44,.46,6,.32]],sp=P(new Gn({color:"#fff",roughness:.85}),{a:.16,b:.12,leaf:2});for(let v=0;v<2;v++)zn["pad"+v]=(()=>{let g=new fs(1,1),y=g.attributes.position,w=[];for(let O=0;O<y.count;O+=3){let X=[0,1,2].map(z=>[y.getX(O+z),y.getY(O+z),y.getZ(O+z)]);if(!(X[0][1]+X[1][1]+X[2][1]<-.6))for(let[z,H,q]of X){let L=1+.2*et(z*1.6+v*7,H*1.6,q*1.6+3);w.push(z*L,H*L,q*L)}}let T=new pn;return T.setAttribute("position",new Re(w,3)),T.computeVertexNormals(),T})();zn.rock=(()=>{let v=new fs(1,1),g=v.attributes.position;for(let y=0;y<g.count;y++){let w=[g.getX(y),g.getY(y),g.getZ(y)],T=1+.22*et(w[0]*1.7+3,w[1]*1.7,w[2]*1.7+8);g.setXYZ(y,...w.map(O=>O*T))}return v.computeVertexNormals(),v})(),zn.lf=mi(.13,.075,.008,.015,2,1),zn.pet=mi(.122,.1,.014,.016,4,1.7),zn.vine=yn(.017,.014,1,4),zn.ivy=(()=>{let v=[[0,.012],[.075,.055],[.128,.03],[.098,-.04],[.172,-.095],[.08,-.14],[0,-.275]],g=[...v,...v.slice(1,-1).reverse().map(([z,H])=>[-z,H])],y=[],w=[0,-.085,.04],T=[0,-.085,-.014],O=g.length;for(let z=0;z<O;z++){let H=[...g[z],0],q=[...g[(z+1)%O],0];y.push(...w,...q,...H,...T,...H,...q)}let X=new pn;return X.setAttribute("position",new Re(y,3)),X.computeVertexNormals(),X})();let op=["#566f3a","#66803f","#758f4a","#4b6235"],ap=["#93a955","#a2b562"];Object.assign(zn,(()=>{let v={};for(let y=0;y<3;y++){let w=new fs(1,1),T=w.attributes.position;for(let O=0;O<T.count;O++){let X=T.getX(O),z=T.getY(O),H=T.getZ(O),q=1+.26*et(X*1.9+y*9,z*1.9,H*1.9);T.setXYZ(O,X*q,z*q,H*q)}w.computeVertexNormals(),v["moss"+y]=w}let g=new fs(1,0);return v.crumb=g,v})(),{grass:mi(.34,.042,.012,-.1,4,.6),weed:mi(.22,.085,.012,-.05,4,1.2)});let cp=["#77853f","#87934a","#697739","#8f9850"],vu=["#7d9440","#91a64c","#6a8138"],up=new Me("#a57f5a"),dp=Se("#56643a",{a:.3,b:.55}),Ta=P(new Gn({vertexColors:!0,roughness:.95}),{a:.24,b:.1,rock:1}),nv=P(new Gn({vertexColors:!0,roughness:.95,flatShading:!0}),{a:.42,b:.3}),Ra=!0,yu=["#d98b3a","#6b3d22"],Mu=["#a08fcb","#e0b64a"],Su=["#efe8d6","#e0b64a"],zc=(v,g)=>Ut(g,v),Ei=new wi(28,1,.8,160),hi=new Pc(Ei,i.domElement);hi.enableDamping=!0,hi.enablePan=!1,hi.minDistance=8,hi.maxDistance=60,hi.maxPolarAngle=1.56;let vs=null,Eu=(v,g,y)=>new W(v,g,y),mp={all:[-.22,.34,1],side:[0,.03,1],back:[.35,.5,-1],top:[0,1,.02]};hi.addEventListener("start",()=>{vs=null,document.body.classList.add("touched")}),hi.maxDistance=48,gr.addEventListener("keydown",v=>{let g={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[v.key];if(!g)return;v.preventDefault(),vs=null;let y=new Zs().setFromVector3(Ei.position.clone().sub(hi.target));y.theta+=g[0],y.phi=Math.min(hi.maxPolarAngle,Math.max(.05,y.phi+g[1])),Ei.position.setFromSpherical(y).add(hi.target),t=!0,document.body.classList.add("touched")});let gi={stale:!0,list:[],scene:new rr,calm:matchMedia("(prefers-reduced-motion:reduce)").matches};{let v=[[0,.05],[.08,.21,.19,.31,.265,.265],[.315,.225,.31,.11,.26,.035],[.19,-.015,.09,-.02,0,-.02]],g=[[0,.03],[.1,.04,.225,.045,.25,-.045],[.268,-.15,.2,-.222,.125,-.215],[.065,-.205,.02,-.14,0,-.05]],y=(X,z)=>{let H=new Gs;H.moveTo(...X[0]);for(let F of X.slice(1))H.bezierCurveTo(...F);let q=new jo(H,7),L=q.attributes.position;for(let F=0;F<L.count;F++){let V=L.getX(F),U=L.getY(F);L.setXYZ(F,V,z+.1*V*V,U)}return q},w=y(v,.006),T=y(g,0),O=[["#93a7cf","#8296c1"],["#edca55","#dfb945"],["#efe8d2","#e2d9be"]];for(let[X,z,H,q]of[[1,"f",3,.54],[0,"f",11,.45],[0,"f",23,.46],[2,"f",37,.52]]){let L=new fi,F=new fi,V=new fi,U=()=>O[X].map(G=>{let Z=new Kr({color:G,side:pi});return Z.userData.c=Z.color.clone(),Z}),Y=U(),I=U();[w,T].forEach((G,Z)=>{F.add(new li(G,Y[Z])),V.add(new li(G,I[Z]))}),V.scale.x=-1,L.add(F,V),L.scale.setScalar(q),gi.scene.add(L),gi.list.push({g:L,R:F,L:V,m:Y,lm:I,kind:z,sd:H})}}let Ca=(v,g,y)=>{let w=v.sd,T=Math.sin;if(v.kind==="o"){let X=w===5?1:-1,z=(w===5?-40:150)*ot+X*(g*.125+.35*T(g*.19+w)),H=6.05+.38*T(g*.41+w)+.12*T(g*1.7+w);return y.set(H*Math.sin(z),Pe.f1+3.1+1.55*T(g*.23+w*2)+.42*T(g*.83+w)+.1*T(g*3.3+w),H*Math.cos(z))}if(v.kind==="h"){let X=(70+13*T(g*.31+1)+5*T(g*.9))*ot,z=Pe.rt+.95+.3*T(g*.47+2);return y.set(z*Math.sin(X),Pe.f1+1.55+.95*T(g*.37)+.28*T(g*1.1+3)+.07*T(g*3.7),z*Math.cos(X))}let O=v.amp;return y.set(v.home.x+O*(.55*T(g*.61+w)+.17*T(g*1.63+w*3)),v.home.y+O*(.3*T(g*.79+w*2)+.09*T(g*3.1+w)),v.home.z+O*(.55*Math.cos(g*.53+w*1.7)+.17*T(g*1.41+w)))},Hc=(v,g,y)=>(y=Math.max(0,Math.min(1,(y-v)/(g-v))),y*y*(3-2*y)),Pa=new W,Tu=new W,ys=new W,Nn={ok:!1,q:null},_p=new Ws({side:pi}),Ru=()=>{i.autoClear=!1,i.render(gi.scene,Ei),i.autoClear=!0},kc=v=>{Au(v),i.render(n,Ei),Ru(),Nn.ok=!1},Cu=v=>{Au(v),Nn.ok||xp(),i.render(Nn.s,Nn.c),Ru()};new ResizeObserver(Pu).observe(gr),await a(.9),Pu(),bu(),wu("all",!0),await a(.95),window.hold||await Promise.race([i.compileAsync(n,Ei).catch(()=>{}),new Promise(v=>setTimeout(v,6e3))]),await a(.97),hi.update(),kc(0),t=!1,await a(1),kf.textContent="",document.body.classList.add("ready"),window.ready=1,window.go=wu,window.S=Pe,window.cam=Ei,window.UJ=$,window.view=(v,g)=>{vs=null,Ei.position.set(...v),hi.target.set(...g),hi.maxPolarAngle=3,hi.update()},window.stat=()=>{let v=0,g=0;return n.traverse(y=>{y.isInstancedMesh?(v+=y.count,g+=y.count*y.geometry.attributes.position.count/3):y.isMesh&&(g+=(y.geometry.index?y.geometry.index.count:y.geometry.attributes.position.count)/3)}),{copies:v,kinds:Le.size,tris:Math.round(g),calls:i.info.render.calls}},window.build=bu,window.all=()=>{let v=[];return n.traverse(g=>{g.isMesh&&g!==Ne&&!g.geometry.attributes.color&&v.push(g.geometry)}),v};let Iu=()=>(vs&&(hi.target.lerp(vs[0],.12),Ei.position.lerp(vs[1],.12),Ei.position.distanceTo(vs[1])<.02&&(vs=null),t=!0),hi.update());window.frame=(v=0,g)=>{Iu(),(g?Cu:kc)(v),t=!1},window.FLY=gi,window.fhit=(v,g,y,w)=>{let T=gi.list[v],O=[],X=new no,z=new W,H=new W;n.traverse(L=>{L.isMesh&&L.name!=="meadow"&&L.name!=="plants"&&!L.customDepthMaterial&&L.visible&&L!==Ne&&L!==re&&O.push(L)}),n.updateMatrixWorld(!0);let q=[];Ca(T,g,z);for(let L=g+w;L<y;L+=w){Ca(T,L,H);let F=H.clone().sub(z),V=F.length();X.set(z,F.normalize()),X.far=V,X.intersectObjects(O,!1).length&&q.push([+L.toFixed(1),...H.toArray().map(U=>+U.toFixed(2))]),z.copy(H)}return q};let Ia=-99,vp=performance.now();(function v(g=0){if(!window.hold){let y=Iu()||t,w=(performance.now()-vp)/1e3;y?(kc(gi.calm?0:w),t=!1,Ia=g):(!gi.calm&&g-Ia>30||!Nn.ok&&gi.calm&&g-Ia>200)&&(Cu(gi.calm?0:w),Ia=g)}window.hold||requestAnimationFrame(v)})()}catch(i){kf.textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u7ACB\u4F53\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",console.error(i)}
