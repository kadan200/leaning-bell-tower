var Gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qu=0,dh=1,td=2;var Ko=1,ed=2,Zr=3,Xs=0,Mi=1,Si=2,sr=0,Jr=1,fh=2,ph=3,mh=4,nd=5;var rr=100,id=101,sd=102,rd=103,od=104,ad=200,ld=201,cd=202,hd=203,gh=204,_h=205,ud=206,dd=207,fd=208,pd=209,md=210,gd=211,_d=212,xd=213,vd=214,qa=0,Ya=1,Za=2,Dr=3,Ja=4,Ka=5,$a=6,ja=7,xh=0,yd=1,Md=2,fs=0,vh=1,yh=2,Mh=3,Sh=4,bh=5,Eh=6,$o=7;var wh=300,or=301,Kr=302,$r=303,Tl=304,Nr=1e3,Gi=1001,Ur=1002,si=1003,Sd=1004;var jo=1005;var ri=1006,Al=1007;var ts=1008;var wi=1009,Th=1010,Ah=1011,jr=1012,Rl=1013,es=1014,qi=1015,ns=1016,Cl=1017,Pl=1018,ar=1020,Rh=35902,Ch=35899,Ph=1021,Ih=1022,is=1023,Es=1026,Rs=1027,Il=1028,Ll=1029,qs=1030,Dl=1031;var Nl=1033,Qo=33776,ta=33777,ea=33778,na=33779,Ul=35840,Fl=35841,Ol=35842,Bl=35843,zl=36196,Hl=37492,kl=37496,Vl=37488,Gl=37489,ia=37490,Wl=37491,Xl=37808,ql=37809,Yl=37810,Zl=37811,Jl=37812,Kl=37813,$l=37814,jl=37815,Ql=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,sa=36285,hc=36286;var xo=2300,Qa=2301,Wa=2302,eh=2303,nh=2400,ih=2401,sh=2402;var bd=3200,uc=3201;var dc=0,Ed=1,Yi="",li="srgb",vo="srgb-linear",yo="linear",Pn="srgb";var Xa=7680;var wd=519,Td=512,Ad=513,Rd=514,Lh=515,Cd=516,Pd=517,Dh=518,Nh=519,Id=35044;var Uh="300 es",Wi=2e3,Fr=2001;function rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){let i=Mo("canvas");return i.style.display="block",i}var Mu={},Or=null;function Fh(...i){let t="THREE."+i.shift();Or?Or("log",t,...i):console.log(t,...i)}function Dd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Dd(i);let t="THREE."+i.shift();if(Or)Or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qe(...i){i=Dd(i);let t="THREE."+i.shift();if(Or)Or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fo(...i){let t=i.join(" ");t in Mu||(Mu[t]=!0,$e(...i))}function Nd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ud={[qa]:qa,[Za]:$a,[Ja]:Ja,[Dr]:Ka,[Ya]:Ya,[$a]:Za,[ja]:ja,[Ka]:Dr},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,po=Math.PI/180,Br=180/Math.PI;function lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]).toLowerCase()}function un(i,t,e){return Math.max(t,Math.min(e,i))}function Oh(i,t){return(i%t+t)%t}function ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lp(i,t,e){return i!==t?(e-i)/(t-i):0}function mo(i,t,e){return(1-e)*i+e*t}function cp(i,t,e,n){return mo(i,t,1-Math.exp(-e*n))}function hp(i,t=1){return t-Math.abs(Oh(i,t*2)-t)}function up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function pp(i,t){return i+Math.random()*(t-i)}function mp(i){return i*(.5-Math.random())}function gp(i){i!==void 0&&(Su=i);let t=Su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _p(i){return i*po}function xp(i){return i*Br}function vp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*d,a*h,a*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fd(i,t){if(t.constructor===Float32Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Od(i,t){if(t.constructor===Float32Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fc={DEG2RAD:po,RAD2DEG:Br,generateUUID:lr,clamp:un,euclideanModulo:Oh,mapLinear:ap,inverseLerp:lp,lerp:mo,damp:cp,pingpong:hp,smoothstep:up,smootherstep:dp,randInt:fp,randFloat:pp,randFloatSpread:mp,seededRandom:gp,degToRad:_p,radToDeg:xp,isPowerOfTwo:vp,ceilPowerOfTwo:yp,floorPowerOfTwo:Bh,setQuaternionFromProperEuler:Mp,normalize:Od,denormalize:Fd},kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=un(this.x,t.x,e.x),this.y=un(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=un(this.x,t,e),this.y=un(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],v=r[o+2],R=r[o+3];if(f!==R||l!==u||c!==d||h!==v){let m=l*u+c*d+h*v+f*R;m<0&&(u=-u,d=-d,v=-v,R=-R,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),I=Math.sin(M);p=Math.sin(p*M)/I,a=Math.sin(a*M)/I,l=l*p+u*a,c=c*p+d*a,h=h*p+v*a,f=f*p+R*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+v*a,f=f*p+R*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*f+l*d-c*u,t[e+1]=l*v+h*u+c*f-a*d,t[e+2]=c*v+h*d+a*u-l*f,t[e+3]=h*v-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"YXZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"ZXY":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"ZYX":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"YZX":this._x=u*h*f+c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f-u*d*v;break;case"XZY":this._x=u*h*f-c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f+u*d*v;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=un(this.x,t.x,e.x),this.y=un(this.y,t.y,e.y),this.z=un(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=un(this.x,t,e),this.y=un(this.y,t,e),this.z=un(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new X,bu=new qn,rn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],v=n[8],R=s[0],m=s[3],p=s[6],M=s[1],I=s[4],y=s[7],F=s[2],N=s[5],x=s[8];return r[0]=o*R+a*M+l*F,r[3]=o*m+a*I+l*N,r[6]=o*p+a*y+l*x,r[1]=c*R+h*M+f*F,r[4]=c*m+h*I+f*N,r[7]=c*p+h*y+f*x,r[2]=u*R+d*M+v*F,r[5]=u*m+d*I+v*N,r[8]=u*p+d*y+v*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,v=e*f+n*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/v;return t[0]=f*R,t[1]=(s*c-h*n)*R,t[2]=(a*n-s*o)*R,t[3]=u*R,t[4]=(h*e-s*l)*R,t[5]=(s*r-a*e)*R,t[6]=d*R,t[7]=(n*l-c*e)*R,t[8]=(o*e-n*r)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return fo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return fo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return fo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new rn,Eu=new rn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new rn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){let i={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pn&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pn&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vo]:{primaries:t,whitePoint:n,transfer:yo,toXYZ:Eu,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:n,transfer:Pn,toXYZ:Eu,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),i}var yn=Sp();function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xr===void 0&&(xr=Mo("canvas")),xr.width=t.width,xr.height=t.height;let s=xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Ep=0,Uc=new X,ci=class i extends Qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=ri,o=ts,a=is,l=wi,c=i.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=lr(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case Ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case Ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=wh;ci.DEFAULT_ANISOTROPY=1;var On=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],v=l[9],R=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-R)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+R)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,y=(d+1)/2,F=(p+1)/2,N=(h+u)/4,x=(f+R)/4,A=(v+m)/4;return I>y&&I>F?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=N/n,r=x/n):y>F?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=N/s,r=A/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=x/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-v)*(m-v)+(f-R)*(f-R)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(f-R)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=un(this.x,t.x,e.x),this.y=un(this.y,t.y,e.y),this.z=un(this.z,t.z,e.z),this.w=un(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=un(this.x,t,e),this.y=un(this.y,t,e),this.z=un(this.z,t,e),this.w=un(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new On(0,0,t,e),this.scissorTest=!1,this.viewport=new On(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ci({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},So=class extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,v,R,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,v,R,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,v,R,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=v,p[11]=R,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),o=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,v=a*h,R=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+v*c,e[5]=u-R*c,e[9]=-a*l,e[2]=R-u*c,e[6]=v+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,v=c*h,R=c*f;e[0]=u+R*a,e[4]=v*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=R+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,v=c*h,R=c*f;e[0]=u-R*a,e[4]=-o*f,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=R-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,v=a*h,R=a*f;e[0]=l*h,e[4]=v*c-d,e[8]=u*c+R,e[1]=l*f,e[5]=R*c+u,e[9]=d*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,v=a*l,R=a*c;e[0]=l*h,e[4]=R-u*f,e[8]=v*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+v,e[10]=u-R*f}else if(t.order==="XZY"){let u=o*l,d=o*c,v=a*l,R=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+R,e[5]=o*h,e[9]=d*f-v,e[2]=v*f-d,e[6]=a*h,e[10]=R*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,Tp)}lookAt(t,e,n){let s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Cs.crossVectors(n,Li),Cs.lengthSq()===0&&(Math.abs(n.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Cs.crossVectors(n,Li)),Cs.normalize(),Ma.crossVectors(Li,Cs),s[0]=Cs.x,s[4]=Ma.x,s[8]=Li.x,s[1]=Cs.y,s[5]=Ma.y,s[9]=Li.y,s[2]=Cs.z,s[6]=Ma.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],v=n[2],R=n[6],m=n[10],p=n[14],M=n[3],I=n[7],y=n[11],F=n[15],N=s[0],x=s[4],A=s[8],$=s[12],V=s[1],Q=s[5],it=s[9],mt=s[13],K=s[2],dt=s[6],vt=s[10],ht=s[14],Lt=s[3],yt=s[7],Rt=s[11],Ut=s[15];return r[0]=o*N+a*V+l*K+c*Lt,r[4]=o*x+a*Q+l*dt+c*yt,r[8]=o*A+a*it+l*vt+c*Rt,r[12]=o*$+a*mt+l*ht+c*Ut,r[1]=h*N+f*V+u*K+d*Lt,r[5]=h*x+f*Q+u*dt+d*yt,r[9]=h*A+f*it+u*vt+d*Rt,r[13]=h*$+f*mt+u*ht+d*Ut,r[2]=v*N+R*V+m*K+p*Lt,r[6]=v*x+R*Q+m*dt+p*yt,r[10]=v*A+R*it+m*vt+p*Rt,r[14]=v*$+R*mt+m*ht+p*Ut,r[3]=M*N+I*V+y*K+F*Lt,r[7]=M*x+I*Q+y*dt+F*yt,r[11]=M*A+I*it+y*vt+F*Rt,r[15]=M*$+I*mt+y*ht+F*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],v=t[3],R=t[7],m=t[11],p=t[15],M=l*d-c*u,I=a*d-c*f,y=a*u-l*f,F=o*d-c*h,N=o*u-l*h,x=o*f-a*h;return e*(R*M-m*I+p*y)-n*(v*M-m*F+p*N)+s*(v*I-R*F+p*x)-r*(v*y-R*N+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],v=t[12],R=t[13],m=t[14],p=t[15],M=e*a-n*o,I=e*l-s*o,y=e*c-r*o,F=n*l-s*a,N=n*c-r*a,x=s*c-r*l,A=h*R-f*v,$=h*m-u*v,V=h*p-d*v,Q=f*m-u*R,it=f*p-d*R,mt=u*p-d*m,K=M*mt-I*it+y*Q+F*V-N*$+x*A;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let dt=1/K;return t[0]=(a*mt-l*it+c*Q)*dt,t[1]=(s*it-n*mt-r*Q)*dt,t[2]=(R*x-m*N+p*F)*dt,t[3]=(u*N-f*x-d*F)*dt,t[4]=(l*V-o*mt-c*$)*dt,t[5]=(e*mt-s*V+r*$)*dt,t[6]=(m*y-v*x-p*I)*dt,t[7]=(h*x-u*y+d*I)*dt,t[8]=(o*it-a*V+c*A)*dt,t[9]=(n*V-e*it-r*A)*dt,t[10]=(v*N-R*y+p*M)*dt,t[11]=(f*y-h*N-d*M)*dt,t[12]=(a*$-o*Q-l*A)*dt,t[13]=(e*Q-n*$+s*A)*dt,t[14]=(R*I-v*F-m*M)*dt,t[15]=(h*F-f*I+u*M)*dt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,v=r*f,R=o*h,m=o*f,p=a*f,M=l*c,I=l*h,y=l*f,F=n.x,N=n.y,x=n.z;return s[0]=(1-(R+p))*F,s[1]=(d+y)*F,s[2]=(v-I)*F,s[3]=0,s[4]=(d-y)*N,s[5]=(1-(u+p))*N,s[6]=(m+M)*N,s[7]=0,s[8]=(v+I)*x,s[9]=(m-M)*x,s[10]=(1-(u+R))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ki.copy(this);let c=1/o,h=1/a,f=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=f,Ki.elements[9]*=f,Ki.elements[10]*=f,e.setFromRotationMatrix(Ki),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Wi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),v,R;if(l)v=r/(o-r),R=o*r/(o-r);else if(a===Wi)v=-(o+r)/(o-r),R=-2*o*r/(o-r);else if(a===Fr)v=-o/(o-r),R=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=R,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),v,R;if(l)v=1/(o-r),R=o/(o-r);else if(a===Wi)v=-2/(o-r),R=-(o+r)/(o-r);else if(a===Fr)v=-1/(o-r),R=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=R,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vr=new X,Ki=new De,wp=new X(0,0,0),Tp=new X(1,1,1),Cs=new X,Ma=new X,Li=new X,Tu=new De,Au=new qn,Fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-un(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,Ru=new X,yr=new qn,xs=new De,Sa=new X,ro=new X,Rp=new X,Cp=new qn,Cu=new X(1,0,0),Pu=new X(0,1,0),Iu=new X(0,0,1),Lu={type:"added"},Pp={type:"removed"},Mr={type:"childadded",child:null},Fc={type:"childremoved",child:null},pi=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Fi,n=new qn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new rn}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Pu,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Ru.copy(t).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Pu,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sa.copy(t):Sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(ro,Sa,this.up):xs.lookAt(Sa,ro,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(xs),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pi.DEFAULT_UP=new X(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let R of t.hand.values()){let m=e.getJointPose(R,n),p=this._getHandJoint(c,R);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,yn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=yn.workingColorSpace){return this.r=t,this.g=e,this.b=n,yn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=yn.workingColorSpace){if(t=Oh(t,1),e=un(e,0,1),n=un(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Oc(o,r,t+1/3),this.g=Oc(o,r,t),this.b=Oc(o,r,t-1/3)}return yn.colorSpaceToWorking(this,s),this}setStyle(t,e=li){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let n=Bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return yn.workingToColorSpace(fi.copy(this),t),Math.round(un(fi.r*255,0,255))*65536+Math.round(un(fi.g*255,0,255))*256+Math.round(un(fi.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=yn.workingColorSpace){yn.workingToColorSpace(fi.copy(this),e);let n=fi.r,s=fi.g,r=fi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=yn.workingColorSpace){return yn.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=li){yn.workingToColorSpace(fi.copy(this),t);let e=fi.r,n=fi.g,s=fi.b;return t!==li?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(ba);let n=mo(Ps.h,ba.h,e),s=mo(Ps.s,ba.s,e),r=mo(Ps.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new ye;ye.NAMES=Bd;var Eo=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new X,vs=new X,Bc=new X,ys=new X,Sr=new X,br=new X,Du=new X,zc=new X,Hc=new X,kc=new X,Vc=new On,Gc=new On,Wc=new On,Ns=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$i.subVectors(s,e),vs.subVectors(n,e),Bc.subVectors(t,e);let o=$i.dot($i),a=$i.dot(vs),l=$i.dot(Bc),c=vs.dot(vs),h=vs.dot(Bc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,v=(o*h-a*l)*u;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(o,ys.y),l.addScaledVector(a,ys.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Vc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(t,e,n,s){return $i.subVectors(n,e),vs.subVectors(t,e),$i.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),$i.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,n),br.subVectors(r,n),zc.subVectors(t,n);let l=Sr.dot(zc),c=br.dot(zc);if(l<=0&&c<=0)return e.copy(n);Hc.subVectors(t,s);let h=Sr.dot(Hc),f=br.dot(Hc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Sr,o);kc.subVectors(t,r);let d=Sr.dot(kc),v=br.dot(kc);if(v>=0&&d<=v)return e.copy(r);let R=d*c-l*v;if(R<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(br,a);let m=h*v-d*f;if(m<=0&&f-h>=0&&d-v>=0)return Du.subVectors(r,s),a=(f-h)/(f-h+(d-v)),e.copy(s).addScaledVector(Du,a);let p=1/(m+R+u);return o=R*p,a=u*p,e.copy(n).addScaledVector(Sr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),wa.subVectors(this.max,oo),Er.subVectors(t.a,oo),wr.subVectors(t.b,oo),Tr.subVectors(t.c,oo),Is.subVectors(wr,Er),Ls.subVectors(Tr,wr),Js.subVectors(Er,Tr);let e=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-Js.z,Js.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,Js.z,0,-Js.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-Js.y,Js.x,0];return!Xc(e,Er,wr,Tr,wa)||(e=[1,0,0,0,1,0,0,0,1],!Xc(e,Er,wr,Tr,wa))?!1:(Ta.crossVectors(Is,Ls),e=[Ta.x,Ta.y,Ta.z],Xc(e,Er,wr,Tr,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new X,new X,new X,new X,new X,new X,new X,new X],ji=new X,Ea=new Xi,Er=new X,wr=new X,Tr=new X,Is=new X,Ls=new X,Js=new X,oo=new X,wa=new X,Ta=new X,Ks=new X;function Xc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $n=new X,Aa=new kt,Lp=0,Xn=class extends Qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?zh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix3(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Od(t,this.array)}};var wo=class extends Xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var To=class extends Xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pe=class extends Xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dp=new Xi,ao=new X,qc=new X,Us=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(qc)),this.expandByPoint(ao.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Np=0,Vi=new De,Yc=new pi,Ar=new X,Di=new Xi,lo=new Xi,ii=new X,gn=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rp(t)?To:wo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,n){return Vi.makeTranslation(t,e,n),this.applyMatrix4(Vi),this}scale(t,e,n){return Vi.makeScale(t,e,n),this.applyMatrix4(Vi),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(ii.addVectors(Di.min,lo.min),Di.expandByPoint(ii),ii.addVectors(Di.max,lo.max),Di.expandByPoint(ii)):(Di.expandByPoint(lo.min),Di.expandByPoint(lo.max))}Di.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ii.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(t,c),ii.add(Ar)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let $=0;$<n.count;$++)a[$]=new X,l[$]=new X;let h=new X,f=new X,u=new X,d=new kt,v=new kt,R=new kt,m=new X,p=new X;function M($,V,Q){c[$]=c[V]=c[Q]=1,h.fromBufferAttribute(n,$),f.fromBufferAttribute(n,V),u.fromBufferAttribute(n,Q),d.fromBufferAttribute(r,$),v.fromBufferAttribute(r,V),R.fromBufferAttribute(r,Q),f.sub(h),u.sub(h),v.sub(d),R.sub(d);let it=1/(v.x*R.y-R.x*v.y);isFinite(it)&&(m.copy(f).multiplyScalar(R.y).addScaledVector(u,-v.y).multiplyScalar(it),p.copy(u).multiplyScalar(v.x).addScaledVector(f,-R.x).multiplyScalar(it),a[$].add(m),a[V].add(m),a[Q].add(m),l[$].add(p),l[V].add(p),l[Q].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let $=0,V=I.length;$<V;++$){let Q=I[$],it=Q.start,mt=Q.count;for(let K=it,dt=it+mt;K<dt;K+=3)M(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let y=new X,F=new X,N=new X,x=new X;function A($){N.fromBufferAttribute(s,$),x.copy(N);let V=a[$];y.copy(V),y.sub(N.multiplyScalar(N.dot(V))).normalize(),F.crossVectors(x,V);let it=F.dot(l[$])<0?-1:1;o.setXYZW($,y.x,y.y,y.z,it)}for(let $=0,V=n.count;$<V;++$)c[$]&&A($);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),R=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,R),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,v=0;for(let R=0,m=l.length;R<m;R++){a.isInterleavedBufferAttribute?d=l[R]*a.data.stride+a.offset:d=l[R]*h;for(let p=0;p<h;p++)u[v++]=c[d++]}return new Xn(u,h,f)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new X,Up=new X,Fp=new rn,Ni=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fp.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Op=0,ws=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=Jr,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=_h,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ss=new X,Jc=new X,Ra=new X,Ca=new X,kr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-o*o),f,u,d,v;if(h>0)if(f=o*l-a,u=o*a-l,v=r*h,f>=0)if(u>=-v)if(u<=v){let R=1/h;f*=R,u*=R,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jc).addScaledVector(Ra,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,v=e.x-o.x,R=e.y-o.y,m=e.z-o.z,p=n.x-o.x,M=n.y-o.y,I=n.z-o.z,y=Math.abs(l),F=Math.abs(c),N=Math.abs(h),x,A,$,V,Q,it,mt,K,dt,vt,ht,Lt;if(y>=F&&y>=N?($=l,it=f,dt=v,Lt=p,l>=0?(x=c,A=h,V=u,Q=d,mt=R,K=m,vt=M,ht=I):(x=h,A=c,V=d,Q=u,mt=m,K=R,vt=I,ht=M)):F>=N?($=c,it=u,dt=R,Lt=M,c>=0?(x=h,A=l,V=d,Q=f,mt=m,K=v,vt=I,ht=p):(x=l,A=h,V=f,Q=d,mt=v,K=m,vt=p,ht=I)):($=h,it=d,dt=m,Lt=I,h>=0?(x=l,A=c,V=f,Q=u,mt=v,K=R,vt=p,ht=M):(x=c,A=l,V=u,Q=f,mt=R,K=v,vt=M,ht=p)),$===0)return null;let yt=x/$,Rt=A/$,Ut=1/$,Me=V-yt*it,ze=Q-Rt*it,bt=mt-yt*dt,ue=K-Rt*dt,Se=vt-yt*Lt,Ue=ht-Rt*Lt,Xt=Se*ue-Ue*bt,Ve=Me*Ue-ze*Se,Dn=bt*ze-ue*Me;if(s){if(Xt<0||Ve<0||Dn<0)return null}else if((Xt<0||Ve<0||Dn<0)&&(Xt>0||Ve>0||Dn>0))return null;let Fe=Xt+Ve+Dn;if(Fe===0)return null;let on=Ut*(Xt*it+Ve*dt+Dn*Lt);return(Fe>0?on<0:on>0)?null:this.at(on/Fe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},il=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nu=new De,$s=new kr,Pa=new Us,Uu=new X,Ia=new X,La=new X,Da=new X,Kc=new X,Na=new X,Fu=new X,Ua=new X,vi=class extends pi{constructor(t=new gn,e=new il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Kc.fromBufferAttribute(f,t),o?Na.addScaledVector(Kc,h):Na.addScaledVector(Kc.sub(e),h))}e.add(Na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),$s.copy(t.ray).recast(t.near),!(Pa.containsPoint($s.origin)===!1&&($s.intersectSphere(Pa,Uu)===null||$s.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),$s.copy(t.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,R=u.length;v<R;v++){let m=u[v],p=o[m.materialIndex],M=Math.max(m.start,d.start),I=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,F=I;y<F;y+=3){let N=a.getX(y),x=a.getX(y+1),A=a.getX(y+2);s=Fa(this,p,t,n,c,h,f,N,x,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),R=Math.min(a.count,d.start+d.count);for(let m=v,p=R;m<p;m+=3){let M=a.getX(m),I=a.getX(m+1),y=a.getX(m+2);s=Fa(this,o,t,n,c,h,f,M,I,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,R=u.length;v<R;v++){let m=u[v],p=o[m.materialIndex],M=Math.max(m.start,d.start),I=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,F=I;y<F;y+=3){let N=y,x=y+1,A=y+2;s=Fa(this,p,t,n,c,h,f,N,x,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),R=Math.min(l.count,d.start+d.count);for(let m=v,p=R;m<p;m+=3){let M=m,I=m+1,y=m+2;s=Fa(this,o,t,n,c,h,f,M,I,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bp(i,t,e,n,s,r,o,a){let l;if(t.side===Mi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xs,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let h=Bp(i,t,e,n,Ia,La,Da,Fu);if(h){let f=new X;Ns.getBarycoord(Fu,Ia,La,Da,f),s&&(h.uv=Ns.getInterpolatedAttribute(s,a,l,c,f,new kt)),r&&(h.uv1=Ns.getInterpolatedAttribute(r,a,l,c,f,new kt)),o&&(h.normal=Ns.getInterpolatedAttribute(o,a,l,c,f,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new X,materialIndex:0};Ns.getNormal(Ia,La,Da,u.normal),h.face=u,h.barycoord=f}return h}var Fs=class extends ci{constructor(t=null,e=1,n=1,s,r,o,a,l,c=si,h=si,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class extends Xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new De,Ou=new De,Oa=[],Bu=new Xi,zp=new De,co=new vi,ho=new Us,Ts=class extends vi{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Bu.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),ho.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Ou.multiplyMatrices(n,Rr),co.matrixWorld=Ou,co.raycast(t,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=r,l.object=this,e.push(l)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(s*this.count),s,this.count,Il,qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new Us,Hp=new kt(.5,.5),Ba=new X,Os=class{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],v=r[8],R=r[9],m=r[10],p=r[11],M=r[12],I=r[13],y=r[14],F=r[15];if(s[0].setComponents(c-o,d-h,p-v,F-M).normalize(),s[1].setComponents(c+o,d+h,p+v,F+M).normalize(),s[2].setComponents(c+a,d+f,p+R,F+I).normalize(),s[3].setComponents(c-a,d-f,p-R,F-I).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,p-m,F-y).normalize();else if(s[4].setComponents(c-l,d-u,p-m,F-y).normalize(),e===Wi)s[5].setComponents(c+l,d+u,p+m,F+y).normalize();else if(e===Fr)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=Hp.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zu=new De,sl=class i{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Os),n[s].setFromProjectionMatrix(zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Os),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ao=class extends ci{constructor(t=[],e=or,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vr=class extends ci{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var As=class extends ci{constructor(t,e,n=es,s,r,o,a=si,l=si,c,h=Es,f=1){if(h!==Es&&h!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ro=class extends As{constructor(t,e=es,n=or,s,r,o=si,a=si,l,c=Es){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Co=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bs=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(f,2));function v(R,m,p,M,I,y,F,N,x,A,$){let V=y/x,Q=F/A,it=y/2,mt=F/2,K=N/2,dt=x+1,vt=A+1,ht=0,Lt=0,yt=new X;for(let Rt=0;Rt<vt;Rt++){let Ut=Rt*Q-mt;for(let Me=0;Me<dt;Me++){let ze=Me*V-it;yt[R]=ze*M,yt[m]=Ut*I,yt[p]=K,c.push(yt.x,yt.y,yt.z),yt[R]=0,yt[m]=0,yt[p]=N>0?1:-1,h.push(yt.x,yt.y,yt.z),f.push(Me/x),f.push(1-Rt/A),ht+=1}}for(let Rt=0;Rt<A;Rt++)for(let Ut=0;Ut<x;Ut++){let Me=u+Ut+dt*Rt,ze=u+Ut+dt*(Rt+1),bt=u+(Ut+1)+dt*(Rt+1),ue=u+(Ut+1)+dt*Rt;l.push(Me,ze,ue),l.push(ze,bt,ue),Lt+=6}a.addGroup(d,Lt,$),d+=Lt,u+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Po=class i extends gn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,v=n*2+r,R=s+1,m=new X,p=new X;for(let M=0;M<=v;M++){let I=0,y=0,F=0,N=0;if(M<=n){let $=M/n,V=$*Math.PI/2;y=-h-t*Math.cos(V),F=t*Math.sin(V),N=-t*Math.cos(V),I=$*f}else if(M<=n+r){let $=(M-n)/r;y=-h+$*e,F=t,N=0,I=f+$*u}else{let $=(M-n-r)/n,V=$*Math.PI/2;y=h+t*Math.sin(V),F=t*Math.cos(V),N=t*Math.sin(V),I=f+u+$*f}let x=Math.max(0,Math.min(1,I/d)),A=0;M===0?A=.5/s:M===v&&(A=-.5/s);for(let $=0;$<=s;$++){let V=$/s,Q=V*Math.PI*2,it=Math.sin(Q),mt=Math.cos(Q);p.x=-F*mt,p.y=y,p.z=F*it,a.push(p.x,p.y,p.z),m.set(-F*mt,N,F*it),m.normalize(),l.push(m.x,m.y,m.z),c.push(V+A,x)}if(M>0){let $=(M-1)*R;for(let V=0;V<s;V++){let Q=$+V,it=$+V+1,mt=M*R+V,K=M*R+V+1;o.push(Q,it,mt),o.push(it,K,mt)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Io=class i extends gn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hs=class i extends gn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],v=0,R=[],m=n/2,p=0;M(),o===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(d,2));function M(){let y=new X,F=new X,N=0,x=(e-t)/n;for(let A=0;A<=r;A++){let $=[],V=A/r,Q=V*(e-t)+t;for(let it=0;it<=s;it++){let mt=it/s,K=mt*l+a,dt=Math.sin(K),vt=Math.cos(K);F.x=Q*dt,F.y=-V*n+m,F.z=Q*vt,f.push(F.x,F.y,F.z),y.set(dt,x,vt).normalize(),u.push(y.x,y.y,y.z),d.push(mt,1-V),$.push(v++)}R.push($)}for(let A=0;A<s;A++)for(let $=0;$<r;$++){let V=R[$][A],Q=R[$+1][A],it=R[$+1][A+1],mt=R[$][A+1];(t>0||$!==0)&&(h.push(V,Q,mt),N+=3),(e>0||$!==r-1)&&(h.push(Q,it,mt),N+=3)}c.addGroup(p,N,0),p+=N}function I(y){let F=v,N=new kt,x=new X,A=0,$=y===!0?t:e,V=y===!0?1:-1;for(let it=1;it<=s;it++)f.push(0,m*V,0),u.push(0,V,0),d.push(.5,.5),v++;let Q=v;for(let it=0;it<=s;it++){let K=it/s*l+a,dt=Math.cos(K),vt=Math.sin(K);x.x=$*vt,x.y=m*V,x.z=$*dt,f.push(x.x,x.y,x.z),u.push(0,V,0),N.x=dt*.5+.5,N.y=vt*.5*V+.5,d.push(N.x,N.y),v++}for(let it=0;it<s;it++){let mt=F+it,K=Q+it;y===!0?h.push(K,K+1,mt):h.push(K+1,K,mt),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rl=class i extends gn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let I=new X,y=new X,F=new X;for(let N=0;N<e.length;N+=3)d(e[N+0],I),d(e[N+1],y),d(e[N+2],F),l(I,y,F,M)}function l(M,I,y,F){let N=F+1,x=[];for(let A=0;A<=N;A++){x[A]=[];let $=M.clone().lerp(y,A/N),V=I.clone().lerp(y,A/N),Q=N-A;for(let it=0;it<=Q;it++)it===0&&A===N?x[A][it]=$:x[A][it]=$.clone().lerp(V,it/Q)}for(let A=0;A<N;A++)for(let $=0;$<2*(N-A)-1;$++){let V=Math.floor($/2);$%2===0?(u(x[A][V+1]),u(x[A+1][V]),u(x[A][V])):(u(x[A][V+1]),u(x[A+1][V+1]),u(x[A+1][V]))}}function c(M){let I=new X;for(let y=0;y<r.length;y+=3)I.x=r[y+0],I.y=r[y+1],I.z=r[y+2],I.normalize().multiplyScalar(M),r[y+0]=I.x,r[y+1]=I.y,r[y+2]=I.z}function h(){let M=new X;for(let I=0;I<r.length;I+=3){M.x=r[I+0],M.y=r[I+1],M.z=r[I+2];let y=m(M)/2/Math.PI+.5,F=p(M)/Math.PI+.5;o.push(y,1-F)}v(),f()}function f(){for(let M=0;M<o.length;M+=6){let I=o[M+0],y=o[M+2],F=o[M+4],N=Math.max(I,y,F),x=Math.min(I,y,F);N>.9&&x<.1&&(I<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),F<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,I){let y=M*3;I.x=t[y+0],I.y=t[y+1],I.z=t[y+2]}function v(){let M=new X,I=new X,y=new X,F=new X,N=new kt,x=new kt,A=new kt;for(let $=0,V=0;$<r.length;$+=9,V+=6){M.set(r[$+0],r[$+1],r[$+2]),I.set(r[$+3],r[$+4],r[$+5]),y.set(r[$+6],r[$+7],r[$+8]),N.set(o[V+0],o[V+1]),x.set(o[V+2],o[V+3]),A.set(o[V+4],o[V+5]),F.copy(M).add(I).add(y).divideScalar(3);let Q=m(F);R(N,V+0,M,Q),R(x,V+2,I,Q),R(A,V+4,y,Q)}}function R(M,I,y,F){F<0&&M.x===1&&(o[I]=M.x-1),y.x===0&&y.z===0&&(o[I]=F/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new kt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new De;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(un(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends Oi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Gr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Hu=new X,ku=new X,$c=new Hh,jc=new Hh,Qc=new Hh,al=class extends Oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ku.subVectors(s[0],s[1]).add(s[0]),c=ku);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),d),R=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);R<1e-4&&(R=1),v<1e-4&&(v=R),m<1e-4&&(m=R),$c.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,R,m),jc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,R,m),Qc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,R,m)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),jc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Qc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set($c.calc(l),jc.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function kp(i,t){let e=1-i;return e*e*t}function Vp(i,t){return 2*(1-i)*i*t}function Gp(i,t){return i*i*t}function go(i,t,e,n){return kp(i,t)+Vp(i,e)+Gp(i,n)}function Wp(i,t){let e=1-i;return e*e*e*t}function Xp(i,t){let e=1-i;return 3*e*e*i*t}function qp(i,t){return 3*(1-i)*i*i*t}function Yp(i,t){return i*i*i*t}function _o(i,t,e,n,s){return Wp(i,t)+Xp(i,e)+qp(i,n)+Yp(i,s)}var Lo=class extends Oi{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(t,s.x,r.x,o.x,a.x),_o(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends Oi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(t,s.x,r.x,o.x,a.x),_o(t,s.y,r.y,o.y,a.y),_o(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends Oi{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Oi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Oi{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Oi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y),go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Vu(a,l.x,c.x,h.x,f.x),Vu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},rh=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:al,CubicBezierCurve:Lo,CubicBezierCurve3:ll,EllipseCurve:Gr,LineCurve:Do,LineCurve3:cl,QuadraticBezierCurve:No,QuadraticBezierCurve3:hl,SplineCurve:Uo}),ul=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fo=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Do(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new No(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Lo(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Gr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wr=class extends Fo{constructor(t){super(t),this.uuid=lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fo().fromJSON(s))}return this}};function Zp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Qp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],v=i[u+1];d<a&&(a=d),v<l&&(l=v),d>h&&(h=d),v>f&&(f=v)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Oo(r,o,e,a,l,c,0),o}function zd(i,t,e,n,s){let r;if(s===hm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gu(o/n|0,i[o],i[o+1],r);return r&&Xr(r,r.next)&&(zo(r),r=r.next),r}function tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||Wn(e.prev,e,e.next)===0)){if(zo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&sm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kp(i,n,s,r):Jp(i)){t.push(l.i,i.i,c.i),zo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$p(tr(i),t),Oo(i,t,e,n,s,r,2)):o===2&&jp(i,t,e,n,s,r):Oo(tr(i),t,e,n,s,r,1);break}}}function Jp(i){let t=i.prev,e=i,n=i.next;if(Wn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=u&&v.y>=f&&v.y<=d&&uo(s,a,r,l,o,c,v.x,v.y)&&Wn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Kp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Wn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),v=Math.min(h,f,u),R=Math.max(a,l,c),m=Math.max(h,f,u),p=oh(d,v,t,e,n),M=oh(R,m,t,e,n),I=i.prevZ,y=i.nextZ;for(;I&&I.z>=p&&y&&y.z<=M;){if(I.x>=d&&I.x<=R&&I.y>=v&&I.y<=m&&I!==s&&I!==o&&uo(a,h,l,f,c,u,I.x,I.y)&&Wn(I.prev,I,I.next)>=0||(I=I.prevZ,y.x>=d&&y.x<=R&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&uo(a,h,l,f,c,u,y.x,y.y)&&Wn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;I&&I.z>=p;){if(I.x>=d&&I.x<=R&&I.y>=v&&I.y<=m&&I!==s&&I!==o&&uo(a,h,l,f,c,u,I.x,I.y)&&Wn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=R&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&uo(a,h,l,f,c,u,y.x,y.y)&&Wn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $p(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xr(n,s)&&kd(n,e,e.next,s)&&Bo(n,s)&&Bo(s,n)&&(t.push(n.i,e.i,s.i),zo(e),zo(e.next),e=i=s),e=e.next}while(e!==i);return tr(e)}function jp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&am(o,a)){let l=Vd(o,a);o=tr(o,o.next),l=tr(l,l.next),Oo(o,t,e,n,s,r,0),Oo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=zd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(om(c))}s.sort(tm);for(let r=0;r<s.length;r++)e=em(s[r],e);return e}function tm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function em(i,t){let e=nm(i,t);if(!e)return t;let n=Vd(e,i);return tr(n,n.next),tr(e,e.next)}function nm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Hd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Bo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&im(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function im(i,t){return Wn(i.prev,i,t.prev)<0&&Wn(t.next,i,i.next)<0}function sm(i,t,e,n){let s=i;do s.z===0&&(s.z=oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rm(s)}function rm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function uo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Hd(i,t,e,n,s,r,o,a)}function am(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lm(i,t)&&(Bo(i,t)&&Bo(t,i)&&cm(i,t)&&(Wn(i.prev,i,t.prev)||Wn(i,t.prev,t))||Xr(i,t)&&Wn(i.prev,i,i.next)>0&&Wn(t.prev,t,t.next)>0)}function Wn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function kd(i,t,e,n){let s=Ha(Wn(i,t,e)),r=Ha(Wn(i,t,n)),o=Ha(Wn(e,n,i)),a=Ha(Wn(e,n,t));return!!(s!==r&&o!==a||s===0&&za(i,e,t)||r===0&&za(i,n,t)||o===0&&za(e,i,n)||a===0&&za(e,t,n))}function za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ha(i){return i>0?1:i<0?-1:0}function lm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bo(i,t){return Wn(i.prev,i,i.next)<0?Wn(i,t,i.next)>=0&&Wn(i,i.prev,t)>=0:Wn(i,t,i.prev)<0||Wn(i,i.next,t)<0}function cm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vd(i,t){let e=ah(i.i,i.x,i.y),n=ah(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gu(i,t,e,n){let s=ah(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ah(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lh=class{static triangulate(t,e,n=2){return Zp(t,e,n)}},Qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wu(t),Xu(n,t);let o=t.length;e.forEach(Wu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xu(n,e[l]);let a=lh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ho=class i extends gn{constructor(t=new Wr([new kt(.5,.5),new kt(-.5,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,R=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:um,I,y=!1,F,N,x,A;if(p){I=p.getSpacedPoints(h),y=!0,u=!1;let Pt=p.isCatmullRomCurve3?p.closed:!1;F=p.computeFrenetFrames(h,Pt),N=new X,x=new X,A=new X}u||(m=0,d=0,v=0,R=0);let $=a.extractPoints(c),V=$.shape,Q=$.holes;if(!Qs.isClockWise(V)){V=V.reverse();for(let Pt=0,re=Q.length;Pt<re;Pt++){let ie=Q[Pt];Qs.isClockWise(ie)&&(Q[Pt]=ie.reverse())}}function mt(Pt){let ie=10000000000000001e-36,_e=Pt[0];for(let he=1;he<=Pt.length;he++){let en=he%Pt.length,Ne=Pt[en],cn=Ne.x-_e.x,_n=Ne.y-_e.y,nn=cn*cn+_n*_n,et=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(_e.x),Math.abs(_e.y)),_t=ie*et*et;if(nn<=_t){Pt.splice(en,1),he--;continue}_e=Ne}}mt(V),Q.forEach(mt);let K=Q.length,dt=V;for(let Pt=0;Pt<K;Pt++){let re=Q[Pt];V=V.concat(re)}function vt(Pt,re,ie){return re||Qe("ExtrudeGeometry: vec does not exist"),Pt.clone().addScaledVector(re,ie)}let ht=V.length;function Lt(Pt,re,ie){let _e,he,en,Ne=Pt.x-re.x,cn=Pt.y-re.y,_n=ie.x-Pt.x,nn=ie.y-Pt.y,et=Ne*Ne+cn*cn,_t=Ne*nn-cn*_n;if(Math.abs(_t)>Number.EPSILON){let Dt=Math.sqrt(et),oe=Math.sqrt(_n*_n+nn*nn),Qt=re.x-cn/Dt,kn=re.y+Ne/Dt,zt=ie.x-nn/oe,Je=ie.y+_n/oe,O=((zt-Qt)*nn-(Je-kn)*_n)/(Ne*nn-cn*_n);_e=Qt+Ne*O-Pt.x,he=kn+cn*O-Pt.y;let S=_e*_e+he*he;if(S<=2)return new kt(_e,he);en=Math.sqrt(S/2)}else{let Dt=!1;Ne>Number.EPSILON?_n>Number.EPSILON&&(Dt=!0):Ne<-Number.EPSILON?_n<-Number.EPSILON&&(Dt=!0):Math.sign(cn)===Math.sign(nn)&&(Dt=!0),Dt?(_e=-cn,he=Ne,en=Math.sqrt(et)):(_e=Ne,he=cn,en=Math.sqrt(et/2))}return new kt(_e/en,he/en)}let yt=[];for(let Pt=0,re=dt.length,ie=re-1,_e=Pt+1;Pt<re;Pt++,ie++,_e++)ie===re&&(ie=0),_e===re&&(_e=0),yt[Pt]=Lt(dt[Pt],dt[ie],dt[_e]);let Rt=[],Ut,Me=yt.concat();for(let Pt=0,re=K;Pt<re;Pt++){let ie=Q[Pt];Ut=[];for(let _e=0,he=ie.length,en=he-1,Ne=_e+1;_e<he;_e++,en++,Ne++)en===he&&(en=0),Ne===he&&(Ne=0),Ut[_e]=Lt(ie[_e],ie[en],ie[Ne]);Rt.push(Ut),Me=Me.concat(Ut)}let ze;if(m===0)ze=Qs.triangulateShape(dt,Q);else{let Pt=[],re=[];for(let ie=0;ie<m;ie++){let _e=ie/m,he=d*Math.cos(_e*Math.PI/2),en=v*Math.sin(_e*Math.PI/2)+R;for(let Ne=0,cn=dt.length;Ne<cn;Ne++){let _n=vt(dt[Ne],yt[Ne],en);Ve(_n.x,_n.y,-he),_e===0&&Pt.push(_n)}for(let Ne=0,cn=K;Ne<cn;Ne++){let _n=Q[Ne];Ut=Rt[Ne];let nn=[];for(let et=0,_t=_n.length;et<_t;et++){let Dt=vt(_n[et],Ut[et],en);Ve(Dt.x,Dt.y,-he),_e===0&&nn.push(Dt)}_e===0&&re.push(nn)}}ze=Qs.triangulateShape(Pt,re)}let bt=ze.length,ue=v+R;for(let Pt=0;Pt<ht;Pt++){let re=u?vt(V[Pt],Me[Pt],ue):V[Pt];y?(x.copy(F.normals[0]).multiplyScalar(re.x),N.copy(F.binormals[0]).multiplyScalar(re.y),A.copy(I[0]).add(x).add(N),Ve(A.x,A.y,A.z)):Ve(re.x,re.y,0)}for(let Pt=1;Pt<=h;Pt++)for(let re=0;re<ht;re++){let ie=u?vt(V[re],Me[re],ue):V[re];y?(x.copy(F.normals[Pt]).multiplyScalar(ie.x),N.copy(F.binormals[Pt]).multiplyScalar(ie.y),A.copy(I[Pt]).add(x).add(N),Ve(A.x,A.y,A.z)):Ve(ie.x,ie.y,f/h*Pt)}for(let Pt=m-1;Pt>=0;Pt--){let re=Pt/m,ie=d*Math.cos(re*Math.PI/2),_e=v*Math.sin(re*Math.PI/2)+R;for(let he=0,en=dt.length;he<en;he++){let Ne=vt(dt[he],yt[he],_e);Ve(Ne.x,Ne.y,f+ie)}for(let he=0,en=Q.length;he<en;he++){let Ne=Q[he];Ut=Rt[he];for(let cn=0,_n=Ne.length;cn<_n;cn++){let nn=vt(Ne[cn],Ut[cn],_e);y?Ve(nn.x,nn.y+I[h-1].y,I[h-1].x+ie):Ve(nn.x,nn.y,f+ie)}}}Se(),Ue();function Se(){let Pt=s.length/3;if(u){let re=0,ie=ht*re;for(let _e=0;_e<bt;_e++){let he=ze[_e];Dn(he[2]+ie,he[1]+ie,he[0]+ie)}re=h+m*2,ie=ht*re;for(let _e=0;_e<bt;_e++){let he=ze[_e];Dn(he[0]+ie,he[1]+ie,he[2]+ie)}}else{for(let re=0;re<bt;re++){let ie=ze[re];Dn(ie[2],ie[1],ie[0])}for(let re=0;re<bt;re++){let ie=ze[re];Dn(ie[0]+ht*h,ie[1]+ht*h,ie[2]+ht*h)}}n.addGroup(Pt,s.length/3-Pt,0)}function Ue(){let Pt=s.length/3,re=0;Xt(dt,re),re+=dt.length;for(let ie=0,_e=Q.length;ie<_e;ie++){let he=Q[ie];Xt(he,re),re+=he.length}n.addGroup(Pt,s.length/3-Pt,1)}function Xt(Pt,re){let ie=Pt.length;for(;--ie>=0;){let _e=ie,he=ie-1;he<0&&(he=Pt.length-1);for(let en=0,Ne=h+m*2;en<Ne;en++){let cn=ht*en,_n=ht*(en+1),nn=re+_e+cn,et=re+he+cn,_t=re+he+_n,Dt=re+_e+_n;Fe(nn,et,_t,Dt)}}}function Ve(Pt,re,ie){l.push(Pt),l.push(re),l.push(ie)}function Dn(Pt,re,ie){on(Pt),on(re),on(ie);let _e=s.length/3,he=M.generateTopUV(n,s,_e-3,_e-2,_e-1);dn(he[0]),dn(he[1]),dn(he[2])}function Fe(Pt,re,ie,_e){on(Pt),on(re),on(_e),on(re),on(ie),on(_e);let he=s.length/3,en=M.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);dn(en[0]),dn(en[1]),dn(en[3]),dn(en[1]),dn(en[2]),dn(en[3])}function on(Pt){s.push(l[Pt*3+0]),s.push(l[Pt*3+1]),s.push(l[Pt*3+2])}function dn(Pt){r.push(Pt.x),r.push(Pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rh[s.type]().fromJSON(s)),new i(n,t.options)}},um={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new kt(r,o),new kt(a,l),new kt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],v=t[s*3+2],R=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new kt(o,1-l),new kt(c,1-f),new kt(u,1-v),new kt(R,1-p)]:[new kt(a,1-l),new kt(h,1-f),new kt(d,1-v),new kt(m,1-p)]}};function dm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var us=class i extends rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},er=class i extends gn{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=un(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new X,u=new kt,d=new X,v=new X,R=new X,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,R.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:R.normalize(),l.push(R.x,R.y,R.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.x+=R.x,d.y+=R.y,d.z+=R.z,d.normalize(),l.push(d.x,d.y,d.z),R.copy(v)}for(let M=0;M<=e;M++){let I=n+M*h*s,y=Math.sin(I),F=Math.cos(I);for(let N=0;N<=t.length-1;N++){f.x=t[N].x*y,f.y=t[N].y,f.z=t[N].x*F,o.push(f.x,f.y,f.z),u.x=M/e,u.y=N/(t.length-1),a.push(u.x,u.y);let x=l[3*N+0]*y,A=l[3*N+1],$=l[3*N+0]*F;c.push(x,A,$)}}for(let M=0;M<e;M++)for(let I=0;I<t.length-1;I++){let y=I+M*t.length,F=y,N=y+t.length,x=y+t.length+1,A=y+1;r.push(F,N,A),r.push(x,A,N)}this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var nr=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],v=[],R=[],m=[];for(let p=0;p<h;p++){let M=p*u-o;for(let I=0;I<c;I++){let y=I*f-r;v.push(y,-M,0),R.push(0,0,1),m.push(I/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let I=M+c*p,y=M+c*(p+1),F=M+1+c*(p+1),N=M+1+c*p;d.push(I,y,N),d.push(y,F,N)}this.setIndex(d),this.setAttribute("position",new Pe(v,3)),this.setAttribute("normal",new Pe(R,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ko=class i extends gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new X,u=new X,d=[],v=[],R=[],m=[];for(let p=0;p<=n;p++){let M=[],I=p/n,y=o+I*a,F=t*Math.cos(y),N=Math.sqrt(t*t-F*F),x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let $=A/e,V=s+$*r;f.x=-N*Math.cos(V),f.y=F,f.z=N*Math.sin(V),v.push(f.x,f.y,f.z),u.copy(f).normalize(),R.push(u.x,u.y,u.z),m.push($+x,1-I),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let I=h[p][M+1],y=h[p][M],F=h[p+1][M],N=h[p+1][M+1];(p!==0||o>0)&&d.push(I,y,N),(p!==n-1||l<Math.PI)&&d.push(y,F,N)}this.setIndex(d),this.setAttribute("position",new Pe(v,3)),this.setAttribute("normal",new Pe(R,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vo=class i extends gn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new X,d=new X,v=new X;for(let R=0;R<=n;R++){let m=o+R/n*a;for(let p=0;p<=s;p++){let M=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),v.subVectors(d,u).normalize(),h.push(v.x,v.y,v.z),f.push(p/s),f.push(R/n)}}for(let R=1;R<=n;R++)for(let m=1;m<=s;m++){let p=(s+1)*R+m-1,M=(s+1)*(R-1)+m-1,I=(s+1)*(R-1)+m,y=(s+1)*R+m;l.push(p,M,y),l.push(M,I,y)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Go=class extends ws{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ye(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qu(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mi(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var Gd={clone:cr,merge:mi},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ds=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new On().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends ds{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hn=class extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ir=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=t,a=2*e-n;break;case sh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=t,l=2*n-e;break;case sh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),R=v*v,m=R*v,p=-u*m+2*u*R-u*v,M=(1+u)*m+(-1.5-2*u)*R+(-.5+u)*v+1,I=(-1-d)*m+(1.5+d)*R+.5*v,y=d*m-d*R;for(let F=0;F!==a;++F)r[F]=p*o[h+F]+M*o[c+F]+I*o[l+F]+y*o[f+F];return r}},ml=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},gl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-e)/(s-e),R=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*R+o[l+m]*v;return r}let u=a*2,d=t-1;for(let v=0;v!==a;++v){let R=o[c+v],m=o[l+v],p=d*u+v*2,M=f[p],I=f[p+1],y=t*u+v*2,F=h[y],N=h[y+1],x=_m(n,e,M,F,s);r[v]=Wd(x,R,I,N,m)}return r}};function Wd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function gm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _m(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Wd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=gm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ka(t.settings)&&(n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xo:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ka(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ka(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&op(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let v=0;v!==n;++v){let R=e[f+v];if(R!==e[u+v]||R!==e[d+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bi.prototype.ValueTypeName="";Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Qa;var Hs=class extends Bi{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=xo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="color";var vl=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="number";var yl=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Bi{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=xo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xd=new Sl,bl=class{constructor(t){this.manager=t!==void 0?t:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=class extends pi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qo=class extends Xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},th=new De,Ju=new X,Ku=new X,El=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new On(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),Ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ku),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Va=new X,Ga=new qn,cs=new X,Yo=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Ga,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ga,cs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Va,Ga,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ga,cs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new X,$u=new kt,ju=new kt,xi=class extends Yo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,$u,ju),e.subVectors(ju,$u)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zo=class extends Yo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ch=class extends El{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Pr=-90,Ir=1,Yr=class extends pi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xi(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new xi(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let o=new xi(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let a=new xi(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let l=new xi(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new xi(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=R,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},wl=class extends xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",xm=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",vm="[^"+Vh.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Mm=/(WCOD+)?/.source.replace("WCOD",vm),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Em=new RegExp("^"+ym+Mm+Sm+bm+"$"),wm=["material","materials","bones","map"],hh=class{constructor(t,e,n){let s=n||zn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},zn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(t){let e=Em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zn.Composite=hh;zn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zn.prototype.GetterByBindingType=[zn.prototype._getValue_direct,zn.prototype._getValue_array,zn.prototype._getValue_arrayElement,zn.prototype._getValue_toArray];zn.prototype.SetterByBindingTypeAndVersioning=[[zn.prototype._setValue_direct,zn.prototype._setValue_direct_setNeedsUpdate,zn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_array,zn.prototype._setValue_array_setNeedsUpdate,zn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_arrayElement,zn.prototype._setValue_arrayElement_setNeedsUpdate,zn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zn.prototype._setValue_fromArray,zn.prototype._setValue_fromArray_setNeedsUpdate,zn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);var Vs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=un(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(un(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Jo=class extends Qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Wh(i,t,e,n){let s=Tm(n);switch(e){case Ph:return i*t;case Il:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case qs:return i*t*2/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case Ih:return i*t*3/s.components*s.byteLength;case is:return i*t*4/s.components*s.byteLength;case Nl:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case zl:case Hl:case Vl:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:case ia:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rc:case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sa:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tm(i){switch(i){case wi:case Th:return{byteLength:1,components:1};case jr:case Ah:case ns:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case es:case Rl:case qi:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<f.length;d++){let v=f[u],R=f[d];R.start<=v.start+v.count+1?v.count=Math.max(v.count,R.start+R.count-v.start):(++u,f[u]=R)}f.length=u+1;for(let d=0,v=f.length;d<v;d++){let R=f[d];i.bufferSubData(c,R.start*h.BYTES_PER_ELEMENT,h,R.start,R.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform float backgroundBlurriness;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,n_=`#define PHONG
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
}`,i_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,r_=`#define TOON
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
}`,o_=`#define TOON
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
}`,a_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,pn={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:zm,aomap_fragment:Hm,aomap_pars_fragment:km,batching_pars_vertex:Vm,batching_vertex:Gm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:$m,clipping_planes_vertex:jm,color_fragment:Qm,color_pars_fragment:t0,color_pars_vertex:e0,color_vertex:n0,common:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:a0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:d0,envmap_pars_fragment:f0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:w0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:_0,fog_fragment:x0,fog_pars_fragment:v0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:b0,lights_pars_begin:E0,lights_toon_fragment:T0,lights_toon_pars_fragment:A0,lights_phong_fragment:R0,lights_phong_pars_fragment:C0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:N0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:B0,logdepthbuf_vertex:z0,map_fragment:H0,map_pars_fragment:k0,map_particle_fragment:V0,map_particle_pars_fragment:G0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:X0,morphinstance_vertex:q0,morphcolor_vertex:Y0,morphnormal_vertex:Z0,morphtarget_pars_vertex:J0,morphtarget_vertex:K0,normal_fragment_begin:$0,normal_fragment_maps:j0,normal_pars_fragment:Q0,normal_pars_vertex:tg,normal_vertex:eg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:_g,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:yg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:bg,specularmap_pars_fragment:Eg,tonemapping_fragment:wg,tonemapping_pars_fragment:Tg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Pg,uv_vertex:Ig,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:Bg,depth_vert:zg,depth_frag:Hg,distance_vert:kg,distance_frag:Vg,equirect_vert:Gg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:Zg,meshlambert_vert:Jg,meshlambert_frag:Kg,meshmatcap_vert:$g,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:t_,meshphong_vert:e_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:s_,meshtoon_vert:r_,meshtoon_frag:o_,points_vert:a_,points_frag:l_,shadow_vert:c_,shadow_frag:h_,sprite_vert:u_,sprite_frag:d_},xe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rn}},envmap:{envMap:{value:null},envMapRotation:{value:new rn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rn},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0},uvTransform:{value:new rn}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}}},ms={basic:{uniforms:mi([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:pn.meshbasic_vert,fragmentShader:pn.meshbasic_frag},lambert:{uniforms:mi([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:pn.meshlambert_vert,fragmentShader:pn.meshlambert_frag},phong:{uniforms:mi([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pn.meshphong_vert,fragmentShader:pn.meshphong_frag},standard:{uniforms:mi([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pn.meshphysical_vert,fragmentShader:pn.meshphysical_frag},toon:{uniforms:mi([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ye(0)}}]),vertexShader:pn.meshtoon_vert,fragmentShader:pn.meshtoon_frag},matcap:{uniforms:mi([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:pn.meshmatcap_vert,fragmentShader:pn.meshmatcap_frag},points:{uniforms:mi([xe.points,xe.fog]),vertexShader:pn.points_vert,fragmentShader:pn.points_frag},dashed:{uniforms:mi([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pn.linedashed_vert,fragmentShader:pn.linedashed_frag},depth:{uniforms:mi([xe.common,xe.displacementmap]),vertexShader:pn.depth_vert,fragmentShader:pn.depth_frag},normal:{uniforms:mi([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:pn.meshnormal_vert,fragmentShader:pn.meshnormal_frag},sprite:{uniforms:mi([xe.sprite,xe.fog]),vertexShader:pn.sprite_vert,fragmentShader:pn.sprite_frag},background:{uniforms:{uvTransform:{value:new rn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pn.background_vert,fragmentShader:pn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rn}},vertexShader:pn.backgroundCube_vert,fragmentShader:pn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pn.cube_vert,fragmentShader:pn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pn.equirect_vert,fragmentShader:pn.equirect_frag},distance:{uniforms:mi([xe.common,xe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pn.distance_vert,fragmentShader:pn.distance_frag},shadow:{uniforms:mi([xe.lights,xe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:pn.shadow_vert,fragmentShader:pn.shadow_frag}};ms.physical={uniforms:mi([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rn},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rn},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rn},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rn},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rn},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rn}}]),vertexShader:pn.meshphysical_vert,fragmentShader:pn.meshphysical_frag};var pc={r:0,b:0,g:0},f_=new De,mf=new rn;mf.set(-1,0,0,0,1,0,0,0,1);function p_(i,t,e,n,s,r){let o=new ye(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let I=M.isScene===!0?M.background:null;if(I&&I.isTexture){let y=M.backgroundBlurriness>0;I=t.get(I,y)}return I}function v(M){let I=!1,y=d(M);y===null?m(o,a):y&&y.isColor&&(m(y,1),I=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?e.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(M,I){let y=d(I);y&&y.isCubeTexture?(c===void 0&&(c=new vi(new Bs(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:cr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(F,N,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(I.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mf),c.material.toneMapped=yn.getTransfer(y.colorSpace)!==Pn,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new vi(new nr(2,2),new ds({name:"BackgroundMaterial",uniforms:cr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=yn.getTransfer(y.colorSpace)!==Pn,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,I){M.getRGB(pc,kh(i)),e.buffers.color.setClear(pc.r,pc.g,pc.b,I,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,I=1){o.set(M),a=I,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:v,addToRenderList:R,dispose:p}}function m_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(Q,it,mt,K,dt){let vt=!1,ht=f(Q,K,mt,it);r!==ht&&(r=ht,c(r.object)),vt=d(Q,K,mt,dt),vt&&v(Q,K,mt,dt),dt!==null&&t.update(dt,i.ELEMENT_ARRAY_BUFFER),(vt||o)&&(o=!1,y(Q,it,mt,K),dt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(dt).buffer))}function l(){return i.createVertexArray()}function c(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function f(Q,it,mt,K){let dt=K.wireframe===!0,vt=n[it.id];vt===void 0&&(vt={},n[it.id]=vt);let ht=Q.isInstancedMesh===!0?Q.id:0,Lt=vt[ht];Lt===void 0&&(Lt={},vt[ht]=Lt);let yt=Lt[mt.id];yt===void 0&&(yt={},Lt[mt.id]=yt);let Rt=yt[dt];return Rt===void 0&&(Rt=u(l()),yt[dt]=Rt),Rt}function u(Q){let it=[],mt=[],K=[];for(let dt=0;dt<e;dt++)it[dt]=0,mt[dt]=0,K[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:it,enabledAttributes:mt,attributeDivisors:K,object:Q,attributes:{},index:null}}function d(Q,it,mt,K){let dt=r.attributes,vt=it.attributes,ht=0,Lt=mt.getAttributes();for(let yt in Lt)if(Lt[yt].location>=0){let Ut=dt[yt],Me=vt[yt];if(Me===void 0&&(yt==="instanceMatrix"&&Q.instanceMatrix&&(Me=Q.instanceMatrix),yt==="instanceColor"&&Q.instanceColor&&(Me=Q.instanceColor)),Ut===void 0||Ut.attribute!==Me||Me&&Ut.data!==Me.data)return!0;ht++}return r.attributesNum!==ht||r.index!==K}function v(Q,it,mt,K){let dt={},vt=it.attributes,ht=0,Lt=mt.getAttributes();for(let yt in Lt)if(Lt[yt].location>=0){let Ut=vt[yt];Ut===void 0&&(yt==="instanceMatrix"&&Q.instanceMatrix&&(Ut=Q.instanceMatrix),yt==="instanceColor"&&Q.instanceColor&&(Ut=Q.instanceColor));let Me={};Me.attribute=Ut,Ut&&Ut.data&&(Me.data=Ut.data),dt[yt]=Me,ht++}r.attributes=dt,r.attributesNum=ht,r.index=K}function R(){let Q=r.newAttributes;for(let it=0,mt=Q.length;it<mt;it++)Q[it]=0}function m(Q){p(Q,0)}function p(Q,it){let mt=r.newAttributes,K=r.enabledAttributes,dt=r.attributeDivisors;mt[Q]=1,K[Q]===0&&(i.enableVertexAttribArray(Q),K[Q]=1),dt[Q]!==it&&(i.vertexAttribDivisor(Q,it),dt[Q]=it)}function M(){let Q=r.newAttributes,it=r.enabledAttributes;for(let mt=0,K=it.length;mt<K;mt++)it[mt]!==Q[mt]&&(i.disableVertexAttribArray(mt),it[mt]=0)}function I(Q,it,mt,K,dt,vt,ht){ht===!0?i.vertexAttribIPointer(Q,it,mt,dt,vt):i.vertexAttribPointer(Q,it,mt,K,dt,vt)}function y(Q,it,mt,K){R();let dt=K.attributes,vt=mt.getAttributes(),ht=it.defaultAttributeValues;for(let Lt in vt){let yt=vt[Lt];if(yt.location>=0){let Rt=dt[Lt];if(Rt===void 0&&(Lt==="instanceMatrix"&&Q.instanceMatrix&&(Rt=Q.instanceMatrix),Lt==="instanceColor"&&Q.instanceColor&&(Rt=Q.instanceColor)),Rt!==void 0){let Ut=Rt.normalized,Me=Rt.itemSize,ze=t.get(Rt);if(ze===void 0)continue;let bt=ze.buffer,ue=ze.type,Se=ze.bytesPerElement,Ue=ue===i.INT||ue===i.UNSIGNED_INT||Rt.gpuType===Rl;if(Rt.isInterleavedBufferAttribute){let Xt=Rt.data,Ve=Xt.isInterleavedBuffer===!0?Xt.stride:Xt.itemSize,Dn=Rt.offset;if(Xt.isInstancedInterleavedBuffer||Xt.isInstancedBufferAttribute){for(let Fe=0;Fe<yt.locationSize;Fe++)p(yt.location+Fe,Xt.meshPerAttribute);Q.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let Fe=0;Fe<yt.locationSize;Fe++)m(yt.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Fe=0;Fe<yt.locationSize;Fe++)I(yt.location+Fe,Me/yt.locationSize,ue,Ut,Ve*Se,(Dn+Me/yt.locationSize*Fe)*Se,Ue)}else{if(Rt.isInstancedBufferAttribute){for(let Xt=0;Xt<yt.locationSize;Xt++)p(yt.location+Xt,Rt.meshPerAttribute);Q.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Xt=0;Xt<yt.locationSize;Xt++)m(yt.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Xt=0;Xt<yt.locationSize;Xt++)I(yt.location+Xt,Me/yt.locationSize,ue,Ut,Me*Se,Me/yt.locationSize*Xt*Se,Ue)}}else if(ht!==void 0){let Ut=ht[Lt];if(Ut!==void 0)switch(Ut.length){case 2:i.vertexAttrib2fv(yt.location,Ut);break;case 3:i.vertexAttrib3fv(yt.location,Ut);break;case 4:i.vertexAttrib4fv(yt.location,Ut);break;default:i.vertexAttrib1fv(yt.location,Ut)}}}}M()}function F(){$();for(let Q in n){let it=n[Q];for(let mt in it){let K=it[mt];for(let dt in K){let vt=K[dt];for(let ht in vt)h(vt[ht].object),delete vt[ht];delete K[dt]}}delete n[Q]}}function N(Q){if(n[Q.id]===void 0)return;let it=n[Q.id];for(let mt in it){let K=it[mt];for(let dt in K){let vt=K[dt];for(let ht in vt)h(vt[ht].object),delete vt[ht];delete K[dt]}}delete n[Q.id]}function x(Q){for(let it in n){let mt=n[it];for(let K in mt){let dt=mt[K];if(dt[Q.id]===void 0)continue;let vt=dt[Q.id];for(let ht in vt)h(vt[ht].object),delete vt[ht];delete dt[Q.id]}}}function A(Q){for(let it in n){let mt=n[it],K=Q.isInstancedMesh===!0?Q.id:0,dt=mt[K];if(dt!==void 0){for(let vt in dt){let ht=dt[vt];for(let Lt in ht)h(ht[Lt].object),delete ht[Lt];delete dt[vt]}delete mt[K],Object.keys(mt).length===0&&delete n[it]}}}function $(){V(),o=!0,r!==s&&(r=s,c(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:$,resetDefaultState:V,dispose:F,releaseStatesOfGeometry:N,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:R,enableAttribute:m,disableUnusedAttributes:M}}function g_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function __(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==is&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==wi&&x!==qi&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:R,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:y,maxSamples:F,samples:N}}function x_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ni,a=new rn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let v=f.clippingPlanes,R=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,I=M*4,y=p.clippingState||null;l.value=y,y=h(v,u,I,d);for(let F=0;F!==I;++F)y[F]=e[F];p.clippingState=y,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,v){let R=f!==null?f.length:0,m=null;if(R!==0){if(m=l.value,v!==!0||m===null){let p=d+R*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let I=0,y=d;I!==R;++I,y+=4)o.copy(f[I]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,m}}var aa=class extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new ds({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mi,blending:sr});r.uniforms.tEquirect.value=e;let o=new vi(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=ri),new Yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},qd=256,v_=3,y_=20,gf=256,_f=16,M_=3,S_=new X,b_=new ye,to=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new vi(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=S_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,R=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,R===null&&(t.background=l.getClearColor(b_));let m=new Yr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,t.background=R,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qd,Bh(t))}_fromTexture(t,e){t.mapping===or||t.mapping===Kr?this._setSize(t.image.length===0?qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yd(t,!1,!1),n=Math.log2(t)-v_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===or||t.mapping===Kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E_(),this._integrationMaterial=w_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_f);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-M_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(gf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=T_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Yd(i,t,e){return new aa(i,{minFilter:ts,generateMipmaps:t,type:ns,colorSpace:vo,depthBuffer:e})}function la(i,t,e){return new ds({name:i,uniforms:t,vertexShader:pn.cube_vert,fragmentShader:e,side:Mi,blending:sr,depthTest:!1,depthWrite:!1})}function E_(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gf}u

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
	`)}function w_(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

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
	`)}function T_(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y_}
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
	`)}function Zd(){return la("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jd(){return la("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$r||d===Tl)if(t.has(u)){let v=t.get(u).texture;return a(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let R=new aa(v.height);return R.fromEquirectangularTexture(i,u),t.set(u,R),u.addEventListener("dispose",c),a(R.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===$r||d===Tl,R=d===or||d===Kr;if(v||R){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new to(i)),m=v?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return v&&M&&M.height>0||R&&M&&l(M)?(n===null&&(n=new to(i)),m=v?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===$r?u.mapping=or:d===Tl&&(u.mapping=Kr),u}function l(u){let d=0,v=6;for(let R=0;R<v;R++)u[R]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function R_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fo("WebGLRenderer: "+n+" extension not supported."),s}}}function C_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let R=r.get(v);R&&(t.remove(R),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,R){return s[R.id]!==void 0||(R.addEventListener("dispose",a),s[R.id]=new WeakRef(R),o.register(R,R.id,R),e.memory.geometries++),R}function h(v){let R=v.attributes;for(let m in R)t.update(R[m],i.ARRAY_BUFFER)}function f(v){let R=v.index,m=v.attributes.position,p=0;if(m===void 0)return;let M=R!==null?R.array.length:m.array.length/3-1,I=m.count>=65535?To:wo,y=new I(Math.ceil(M/3)*6,1),F=y.array;if(R!==null){let x=R.array;p=R.version;for(let A=0,$=0;A<M;A+=3){let V=x[A+0],Q=x[A+1],it=x[A+2];F[$++]=V,F[$++]=Q,F[$++]=Q,F[$++]=it,F[$++]=it,F[$++]=V}}else{p=m.version;for(let x=0,A=0;x<M;x+=3){let $=x+0,V=x+1,Q=x+2;F[A++]=$,F[A++]=V,F[A++]=V,F[A++]=Q,F[A++]=Q,F[A++]=$}}y.version=p;let N=r.get(v);N&&t.remove(N),r.set(v,y)}function u(v){let R=r.get(v);if(R){let m=v.index;m!==null&&R.version<m.version&&f(v)}else f(v);return r.get(v)}function d(){for(let v in s){let R=s[v].deref();R!==void 0&&l(R)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function P_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let R=0;for(let m=0;m<d;m++)R+=u[m];e.update(R,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function I_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L_(i,t,e){let n=new WeakMap,s=new On;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let $=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",$)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,R=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],I=0;d===!0&&(I=1),v===!0&&(I=2),R===!0&&(I=3);let y=a.attributes.position.count*I,F=1;y>t.maxTextureSize&&(F=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let N=new Float32Array(y*F*4*f),x=new So(N,y,F,f);x.type=qi,x.needsUpdate=!0;let A=I*4;for(let V=0;V<f;V++){let Q=m[V],it=p[V],mt=M[V],K=y*F*4*V;for(let dt=0;dt<Q.count;dt++){let vt=dt*A;d===!0&&(s.fromBufferAttribute(Q,dt),N[K+vt+0]=s.x,N[K+vt+1]=s.y,N[K+vt+2]=s.z,N[K+vt+3]=0),v===!0&&(s.fromBufferAttribute(it,dt),N[K+vt+4]=s.x,N[K+vt+5]=s.y,N[K+vt+6]=s.z,N[K+vt+7]=0),R===!0&&(s.fromBufferAttribute(mt,dt),N[K+vt+8]=s.x,N[K+vt+9]=s.y,N[K+vt+10]=s.z,N[K+vt+11]=mt.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new kt(y,F)},n.set(a,u),a.addEventListener("dispose",$)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let R=0;R<c.length;R++)d+=c[R];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function D_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var N_={[vh]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[$o]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};function U_(i,t,e,n,s,r){let o=new Ui(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new gn;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let f=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vi(h,f),d=new Zo(-1,1,1,-1,0,1),v=null,R=null,m=!1,p,M=null,I=[],y=!1;this.setSize=function(F,N){o.setSize(F,N),a!==null&&a.setSize(F,N),l!==null&&l.setSize(F,N);for(let x=0;x<I.length;x++){let A=I[x];A.setSize&&A.setSize(F,N)}},this.setEffects=function(F){I=F,y=I.length>0&&I[0].isRenderPass===!0;let N=o.width,x=o.height;I.length>0&&a===null&&(a=new Ui(N,x,{type:ns,depthBuffer:!1,stencilBuffer:!1}),l=new Ui(N,x,{type:ns,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&I.some($=>$.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new As(N,x),r===!0&&(c.format=Rs,c.type=ar)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let $=0;$<I.length;$++){let V=I[$];V.setSize&&V.setSize(N,x),A&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(F,N){if(m||F.toneMapping===fs&&I.length===0)return!1;if(M=N,N!==null){let x=N.width,A=N.height;(o.width!==x||o.height!==A)&&this.setSize(x,A)}return y===!1&&F.setRenderTarget(o),p=F.toneMapping,F.toneMapping=fs,!0},this.hasRenderPass=function(){return y},this.end=function(F,N){F.toneMapping=p,m=!0;let x=o,A=a;for(let $=0;$<I.length;$++){let V=I[$];V.enabled!==!1&&(V.render(F,A,x,N),V.needsSwap!==!1&&(x=A,A=A===a?l:a))}if(v!==F.outputColorSpace||R!==F.toneMapping){v=F.outputColorSpace,R=F.toneMapping,f.defines={},yn.getTransfer(v)===Pn&&(f.defines.SRGB_TRANSFER="");let $=N_[R];$&&(f.defines[$]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,F.setRenderTarget(M),F.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var xf=new ci,vf=new As(1,1),yf=new Ro(1),Mf=new So,Sf=new nl,bf=new Ao,Kd=[],$d=[],jd=new Float32Array(16),Qd=new Float32Array(9),tf=new Float32Array(4);function eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function jn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _c(i,t){let e=$d[t];e===void 0&&(e=new Int32Array(t),$d[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(jn(e,t))return;i.uniform2fv(this.addr,t),Qn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(jn(e,t))return;i.uniform3fv(this.addr,t),Qn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(jn(e,t))return;i.uniform4fv(this.addr,t),Qn(e,t)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(jn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qn(e,t)}else{if(jn(e,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),Qn(e,n)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(jn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qn(e,t)}else{if(jn(e,n))return;Qd.set(n),i.uniformMatrix3fv(this.addr,!1,Qd),Qn(e,n)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(jn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qn(e,t)}else{if(jn(e,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),Qn(e,n)}}function G_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(jn(e,t))return;i.uniform2iv(this.addr,t),Qn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(jn(e,t))return;i.uniform3iv(this.addr,t),Qn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(jn(e,t))return;i.uniform4iv(this.addr,t),Qn(e,t)}}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(jn(e,t))return;i.uniform2uiv(this.addr,t),Qn(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(jn(e,t))return;i.uniform3uiv(this.addr,t),Qn(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(jn(e,t))return;i.uniform4uiv(this.addr,t),Qn(e,t)}}function xc(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xc(vf):r=xf,e.setTexture2D(t||r,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sf,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xc(yf):r=bf,e.setTextureCube(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mf,s)}function ex(i){switch(i){case 5126:return F_;case 35664:return O_;case 35665:return B_;case 35666:return z_;case 35674:return H_;case 35675:return k_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return J_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(i,t){i.uniform1fv(this.addr,t)}function ix(i,t){let e=eo(t,this.size,2);i.uniform2fv(this.addr,e)}function sx(i,t){let e=eo(t,this.size,3);i.uniform3fv(this.addr,e)}function rx(i,t){let e=eo(t,this.size,4);i.uniform4fv(this.addr,e)}function ox(i,t){let e=eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ax(i,t){let e=eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lx(i,t){let e=eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cx(i,t){i.uniform1iv(this.addr,t)}function hx(i,t){i.uniform2iv(this.addr,t)}function ux(i,t){i.uniform3iv(this.addr,t)}function dx(i,t){i.uniform4iv(this.addr,t)}function fx(i,t){i.uniform1uiv(this.addr,t)}function px(i,t){i.uniform2uiv(this.addr,t)}function mx(i,t){i.uniform3uiv(this.addr,t)}function gx(i,t){i.uniform4uiv(this.addr,t)}function _x(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);jn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xc(vf):o=xf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function xx(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);jn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sf,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);jn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xc(yf):o=bf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function yx(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);jn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mf,r[o])}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}},Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mx(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function ef(i,t){i.seq.push(t),i.map[t.id]=t}function Sx(i,t,e){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),o=Xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ef(e,c===void 0?new Yh(a,i,t):new Zh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Jh(a),ef(e,f)),e=f}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Sx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function nf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bx=37297,Ex=0;function wx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sf=new rn;function Tx(i){yn._getMatrix(sf,yn.workingColorSpace,i);let t=`mat3( ${sf.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(i)){case yo:return[t,"LinearTransferOETF"];case Pn:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+wx(i.getShaderSource(t),a)}else return r}function Ax(i,t){let e=Tx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rx={[vh]:"Linear",[yh]:"Reinhard",[Mh]:"Cineon",[Sh]:"ACESFilmic",[Eh]:"AgX",[$o]:"Neutral",[bh]:"Custom"};function Cx(i,t){let e=Rx[t];return e===void 0?($e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new X;function Px(){yn.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function Lx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function oa(i){return i!==""}function of(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(i){return i.replace(Nx,Ux)}function Ux(i,t){let e=pn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kh(e)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(i){return i.replace(Fx,Ox)}function Ox(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Bx={[Ko]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function zx(i){return Bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hx={[Kr]:"ENVMAP_MODE_REFRACTION"};function kx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vx={[xh]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[Md]:"ENVMAP_BLENDING_ADD"};function Gx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Wx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kx(e),f=Gx(e),u=Ix(e),d=Lx(r),v=s.createProgram(),R,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oa).join(`
`),R.length>0&&(R+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(R=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?pn.tonemapping_pars_fragment:"",e.toneMapping!==fs?Cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pn.colorspace_pars_fragment,Ax("linearToOutputTexel",e.outputColorSpace),Px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),o=Kh(o),o=of(o,e),o=af(o,e),a=Kh(a),a=of(a,e),a=af(a,e),o=lf(o),a=lf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,R=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,m=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+R+o,I=p+m+a,y=nf(s,s.VERTEX_SHADER,M),F=nf(s,s.FRAGMENT_SHADER,I);s.attachShader(v,y),s.attachShader(v,F),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function N(V){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(v)||"",it=s.getShaderInfoLog(y)||"",mt=s.getShaderInfoLog(F)||"",K=Q.trim(),dt=it.trim(),vt=mt.trim(),ht=!0,Lt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ht=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,F);else{let yt=rf(s,y,"vertex"),Rt=rf(s,F,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+K+`
`+yt+`
`+Rt)}else K!==""?$e("WebGLProgram: Program Info Log:",K):(dt===""||vt==="")&&(Lt=!1);Lt&&(V.diagnostics={runnable:ht,programLog:K,vertexShader:{log:dt,prefix:R},fragmentShader:{log:vt,prefix:m}})}s.deleteShader(y),s.deleteShader(F),x=new Qr(s,v),A=Dx(s,v)}let x;this.getUniforms=function(){return x===void 0&&N(this),x};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(v,bx)),$},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=F,this}var Xx=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=Xx++,this.code=t,this.usedTimes=0}};function qx(i){return i===qs||i===ia||i===sa}function Yx(i,t,e,n,s,r){let o=new bo,a=new $h,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,A,$,V,Q,it){let mt=V.fog,K=Q.geometry,dt=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?V.environment:null,vt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ht=t.get(x.envMap||dt,vt),Lt=u[x.type],yt=n.precision;x.precision!==null&&(yt=n.getMaxPrecision(x.precision),yt!==x.precision&&$e("WebGLProgram.getParameters:",x.precision,"not supported, using",yt,"instead."));let Rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ut=Rt!==void 0?Rt.length:0,Me=0;K.morphAttributes.position!==void 0&&(Me=1),K.morphAttributes.normal!==void 0&&(Me=2),K.morphAttributes.color!==void 0&&(Me=3);let ze,bt,ue,Se;if(Lt){let Ht=ms[Lt];ze=Ht.vertexShader,bt=Ht.fragmentShader}else{ze=x.vertexShader,bt=x.fragmentShader;let Ht=a.getVertexShaderStage(x),En=a.getFragmentShaderStage(x);a.update(x,Ht,En),ue=Ht.id,Se=En.id}let Ue=i.getRenderTarget(),Xt=i.state.buffers.depth.getReversed(),Ve=Q.isInstancedMesh===!0,Dn=Q.isBatchedMesh===!0,Fe=!!x.map,on=!!x.matcap,dn=!!ht,Pt=dn&&ht.isPMREMTexture===!0,re=!!x.aoMap,ie=!!x.lightMap,_e=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,en=!!x.displacementMap,Ne=!!x.emissiveMap,cn=!!x.metalnessMap,_n=!!x.roughnessMap,nn=x.anisotropy>0,et=x.clearcoat>0,_t=x.diffuseRoughness>0,Dt=x.dispersion>0,oe=x.retroreflectivity>0,Qt=x.iridescence>0,kn=x.sheen>0,zt=x.transmission>0,Je=nn&&!!x.anisotropyMap,O=et&&!!x.clearcoatMap,S=et&&!!x.clearcoatNormalMap,ut=et&&!!x.clearcoatRoughnessMap,Vt=_t&&!!x.diffuseRoughnessMap,Ct=Qt&&!!x.iridescenceMap,te=Qt&&!!x.iridescenceThicknessMap,ae=kn&&!!x.sheenColorMap,wt=kn&&!!x.sheenRoughnessMap,Tt=!!x.specularMap,ee=!!x.specularColorMap,J=!!x.specularIntensityMap,At=zt&&!!x.transmissionMap,St=zt&&!!x.thicknessMap,se=!!x.gradientMap,Jt=!!x.alphaMap,Kt=x.alphaTest>0,Ie=!!x.alphaHash,sn=!!x.extensions,It=fs;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(It=i.toneMapping);let le=Pt?ht.isCompressedCubeTexture?ht.image[0].mipmaps:ht.mipmaps:null,T={shaderID:Lt,shaderType:x.type,shaderName:x.name,vertexShader:ze,fragmentShader:bt,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:yt,batching:Dn,batchingColor:Dn&&Q._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&Q.instanceColor!==null,instancingMorph:Ve&&Q.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:on,envMap:dn,envMapMode:dn&&ht.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?le.length-1:null,envMapSize:Pt?le[0].width:null,aoMap:re,lightMap:ie,bumpMap:_e,normalMap:he,displacementMap:en,emissiveMap:Ne,normalMapObjectSpace:he&&x.normalMapType===Ed,normalMapTangentSpace:he&&x.normalMapType===dc,packedNormalMap:he&&x.normalMapType===dc&&qx(x.normalMap.format),metalnessMap:cn,roughnessMap:_n,anisotropy:nn,anisotropyMap:Je,clearcoat:et,clearcoatMap:O,clearcoatNormalMap:S,clearcoatRoughnessMap:ut,diffuseRoughness:_t,diffuseRoughnessMap:Vt,dispersion:Dt,retroreflection:oe,iridescence:Qt,iridescenceMap:Ct,iridescenceThicknessMap:te,sheen:kn,sheenColorMap:ae,sheenRoughnessMap:wt,specularMap:Tt,specularColorMap:ee,specularIntensityMap:J,transmission:zt,transmissionMap:At,thicknessMap:St,gradientMap:se,opaque:x.transparent===!1&&x.blending===Jr&&x.alphaToCoverage===!1,alphaMap:Jt,alphaTest:Kt,alphaHash:Ie,combine:x.combine,mapUv:Fe&&d(x.map.channel),aoMapUv:re&&d(x.aoMap.channel),lightMapUv:ie&&d(x.lightMap.channel),bumpMapUv:_e&&d(x.bumpMap.channel),normalMapUv:he&&d(x.normalMap.channel),displacementMapUv:en&&d(x.displacementMap.channel),emissiveMapUv:Ne&&d(x.emissiveMap.channel),metalnessMapUv:cn&&d(x.metalnessMap.channel),roughnessMapUv:_n&&d(x.roughnessMap.channel),anisotropyMapUv:Je&&d(x.anisotropyMap.channel),clearcoatMapUv:O&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Vt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Ct&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:te&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:wt&&d(x.sheenRoughnessMap.channel),specularMapUv:Tt&&d(x.specularMap.channel),specularColorMapUv:ee&&d(x.specularColorMap.channel),specularIntensityMapUv:J&&d(x.specularIntensityMap.channel),transmissionMapUv:At&&d(x.transmissionMap.channel),thicknessMapUv:St&&d(x.thicknessMap.channel),alphaMapUv:Jt&&d(x.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(he||nn),vertexNormals:!!K.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!K.attributes.uv&&(Fe||Jt),fog:!!mt,useFog:x.fog===!0,fogExp2:!!mt&&mt.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||K.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Xt,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Me,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:it.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&$.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&yn.getTransfer(x.map.colorSpace)===Pn,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&yn.getTransfer(x.emissiveMap.colorSpace)===Pn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Si,flipSided:x.side===Mi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:sn&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(sn&&x.extensions.multiDraw===!0||Dn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return T.vertexUv1s=l.has(1),T.vertexUv2s=l.has(2),T.vertexUv3s=l.has(3),l.clear(),T}function R(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let $ in x.defines)A.push($),A.push(x.defines[$]);return x.isRawShaderMaterial===!1&&(m(A,x),p(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function p(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let A=u[x.type],$;if(A){let V=ms[A];$=Gd.clone(V.uniforms)}else $=x.uniforms;return $}function I(x,A){let $=h.get(A);return $!==void 0?++$.usedTimes:($=new Wx(i,A,x,s),c.push($),h.set(A,$)),$}function y(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function F(x){a.remove(x)}function N(){a.dispose()}return{getParameters:v,getProgramCacheKey:R,getUniforms:M,acquireProgram:I,releaseProgram:y,releaseShaderCache:F,programs:c,dispose:N}}function Zx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,v,R,m,p){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:v,materialVariant:o(u),groupOrder:R,renderOrder:u.renderOrder,z:m,group:p},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=v,M.materialVariant=o(u),M.groupOrder=R,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,d,v,R,m,p,M){M.reversedDepth===!0&&(m=-m);let I=a(u,d,v,R,m,p);v.transmission>0?n.push(I):v.transparent===!0?s.push(I):e.push(I)}function c(u,d,v,R,m,p){let M=a(u,d,v,R,m,p);v.transmission>0?n.unshift(M):v.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||Jx),n.length>1&&n.sort(d||hf),s.length>1&&s.sort(d||hf)}function f(){for(let u=t,d=i.length;u<d;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Kx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new uf,i.set(n,[o])):s>=r.length?(o=new uf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ye};break;case"SpotLight":e={position:new X,direction:new X,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qx=0;function t1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e1(i){let t=new $x,e=jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new De,o=new De;function a(c){let h=0,f=0,u=0;for(let it=0;it<9;it++)n.probe[it].set(0,0,0);let d=0,v=0,R=0,m=0,p=0,M=0,I=0,y=0,F=0,N=0,x=0,A=0,$=0,V=0;c.sort(t1);for(let it=0,mt=c.length;it<mt;it++){let K=c[it],dt=K.color,vt=K.intensity,ht=K.distance,Lt=null;if(K.shadow&&K.shadow.map&&(K.shadow.map.texture.format===qs?Lt=K.shadow.map.texture:Lt=K.shadow.map.depthTexture||K.shadow.map.texture),K.isAmbientLight)h+=dt.r*vt,f+=dt.g*vt,u+=dt.b*vt;else if(K.isLightProbe){for(let yt=0;yt<9;yt++)n.probe[yt].addScaledVector(K.sh.coefficients[yt],vt);V++}else if(K.isSunLight){let yt=t.get(K);if(yt.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let Rt=K.shadow,Ut=e.get(K);Ut.shadowIntensity=Rt.intensity,Ut.shadowBias=Rt.bias,Ut.shadowNormalBias=Rt.normalBias,Ut.shadowRadius=Rt.radius,Ut.shadowMapSize.copy(Rt.mapSize).multiply(Rt.getFrameExtents()),n.sunShadow[v]=Ut,n.sunShadowMap[v]=Lt;let Me=Rt.getViewportCount();for(let ze=0;ze<Me;ze++)n.sunShadowMatrix[R+ze]=Rt.getMatrix(ze),n.sunShadowCascade[R+ze]=Rt._cascadeData[ze];R+=Me,v++}n.sun[d]=yt,d++}else if(K.isDirectionalLight){let yt=t.get(K);if(yt.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let Rt=K.shadow,Ut=e.get(K);Ut.shadowIntensity=Rt.intensity,Ut.shadowBias=Rt.bias,Ut.shadowNormalBias=Rt.normalBias,Ut.shadowRadius=Rt.radius,Ut.shadowMapSize=Rt.mapSize,n.directionalShadow[m]=Ut,n.directionalShadowMap[m]=Lt,n.directionalShadowMatrix[m]=K.shadow.matrix,F++}n.directional[m]=yt,m++}else if(K.isSpotLight){let yt=t.get(K);yt.position.setFromMatrixPosition(K.matrixWorld),yt.color.copy(dt).multiplyScalar(vt),yt.distance=ht,yt.coneCos=Math.cos(K.angle),yt.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),yt.decay=K.decay,n.spot[M]=yt;let Rt=K.shadow;if(K.map&&(n.spotLightMap[A]=K.map,A++,Rt.updateMatrices(K),K.castShadow&&$++),n.spotLightMatrix[M]=Rt.matrix,K.castShadow){let Ut=e.get(K);Ut.shadowIntensity=Rt.intensity,Ut.shadowBias=Rt.bias,Ut.shadowNormalBias=Rt.normalBias,Ut.shadowRadius=Rt.radius,Ut.shadowMapSize=Rt.mapSize,n.spotShadow[M]=Ut,n.spotShadowMap[M]=Lt,x++}M++}else if(K.isRectAreaLight){let yt=t.get(K);yt.color.copy(dt).multiplyScalar(vt),yt.halfWidth.set(K.width*.5,0,0),yt.halfHeight.set(0,K.height*.5,0),n.rectArea[I]=yt,I++}else if(K.isPointLight){let yt=t.get(K);if(yt.color.copy(K.color).multiplyScalar(K.intensity),yt.distance=K.distance,yt.decay=K.decay,K.castShadow){let Rt=K.shadow,Ut=e.get(K);Ut.shadowIntensity=Rt.intensity,Ut.shadowBias=Rt.bias,Ut.shadowNormalBias=Rt.normalBias,Ut.shadowRadius=Rt.radius,Ut.shadowMapSize=Rt.mapSize,Ut.shadowCameraNear=Rt.camera.near,Ut.shadowCameraFar=Rt.camera.far,n.pointShadow[p]=Ut,n.pointShadowMap[p]=Lt,n.pointShadowMatrix[p]=K.shadow.matrix,N++}n.point[p]=yt,p++}else if(K.isHemisphereLight){let yt=t.get(K);yt.skyColor.copy(K.color).multiplyScalar(vt),yt.groundColor.copy(K.groundColor).multiplyScalar(vt),n.hemi[y]=yt,y++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let Q=n.hash;(Q.sunLength!==d||Q.directionalLength!==m||Q.pointLength!==p||Q.spotLength!==M||Q.rectAreaLength!==I||Q.hemiLength!==y||Q.numSunShadows!==v||Q.numDirectionalShadows!==F||Q.numPointShadows!==N||Q.numSpotShadows!==x||Q.numSpotMaps!==A||Q.numLightProbes!==V)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=I,n.point.length=p,n.hemi.length=y,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-$,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=$,n.numLightProbes=V,Q.sunLength=d,Q.directionalLength=m,Q.pointLength=p,Q.spotLength=M,Q.rectAreaLength=I,Q.hemiLength=y,Q.numSunShadows=v,Q.numDirectionalShadows=F,Q.numPointShadows=N,Q.numSpotShadows=x,Q.numSpotMaps=A,Q.numLightProbes=V,n.version=Qx++)}function l(c,h){let f=0,u=0,d=0,v=0,R=0,m=0,p=h.matrixWorldInverse;for(let M=0,I=c.length;M<I;M++){let y=c[M];if(y.isSunLight){let F=n.sun[f];F.direction.setFromMatrixPosition(y.matrixWorld),F.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let F=n.directional[u];F.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(p),u++}else if(y.isSpotLight){let F=n.spot[v];F.position.setFromMatrixPosition(y.matrixWorld),F.position.applyMatrix4(p),F.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(p),v++}else if(y.isRectAreaLight){let F=n.rectArea[R];F.position.setFromMatrixPosition(y.matrixWorld),F.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),F.halfWidth.set(y.width*.5,0,0),F.halfHeight.set(0,y.height*.5,0),F.halfWidth.applyMatrix4(o),F.halfHeight.applyMatrix4(o),R++}else if(y.isPointLight){let F=n.point[d];F.position.setFromMatrixPosition(y.matrixWorld),F.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let F=n.hemi[m];F.direction.setFromMatrixPosition(y.matrixWorld),F.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function df(i){let t=new e1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function n1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new df(i),t.set(s,[a])):r>=o.length?(a=new df(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s1=`uniform sampler2D shadow_pass;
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
}`,r1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],o1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],ff=new De,ra=new X,qh=new X;function a1(i,t,e){let n=new Os,s=new kt,r=new kt,o=new On,a=new ir,l=new fl,c={},h=e.maxTextureSize,f={[Xs]:Mi,[Mi]:Xs,[Si]:Si},u=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:i1,fragmentShader:s1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new gn;v.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new vi(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let p=this.type;this.render=function(N,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||N.length===0)return;this.type===ed&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ko);let $=i.getRenderTarget(),V=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),it=i.state;it.setBlending(sr),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let mt=p!==this.type;mt&&x.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(dt=>dt.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,dt=N.length;K<dt;K++){let vt=N[K],ht=vt.shadow;if(ht===void 0){$e("WebGLShadowMap:",vt,"has no shadow.");continue}if(ht.autoUpdate===!1&&ht.needsUpdate===!1)continue;s.copy(ht.mapSize);let Lt=ht.getFrameExtents();s.multiply(Lt),r.copy(ht.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Lt.x),s.x=r.x*Lt.x,ht.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Lt.y),s.y=r.y*Lt.y,ht.mapSize.y=r.y));let yt=i.state.buffers.depth.getReversed();if(ht.camera._reversedDepth=yt,ht.map===null||mt===!0){if(ht.map!==null&&(ht.map.depthTexture!==null&&(ht.map.depthTexture.dispose(),ht.map.depthTexture=null),ht.map.dispose()),this.type===Zr){if(vt.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ht.map=new Ui(s.x,s.y,{format:qs,type:ns,minFilter:ri,magFilter:ri,generateMipmaps:!1}),ht.map.texture.name=vt.name+".shadowMap",ht.map.depthTexture=new As(s.x,s.y,qi),ht.map.depthTexture.name=vt.name+".shadowMapDepth",ht.map.depthTexture.format=Es,ht.map.depthTexture.compareFunction=null,ht.map.depthTexture.minFilter=si,ht.map.depthTexture.magFilter=si}else vt.isPointLight?(ht.map=new aa(s.x),ht.map.depthTexture=new Ro(s.x,es)):(ht.map=new Ui(s.x,s.y),ht.map.depthTexture=new As(s.x,s.y,es)),ht.map.depthTexture.name=vt.name+".shadowMap",ht.map.depthTexture.format=Es,this.type===Ko?(ht.map.depthTexture.compareFunction=yt?Dh:Lh,ht.map.depthTexture.minFilter=ri,ht.map.depthTexture.magFilter=ri):(ht.map.depthTexture.compareFunction=null,ht.map.depthTexture.minFilter=si,ht.map.depthTexture.magFilter=si);ht.camera.updateProjectionMatrix()}ht.map.isWebGLCubeRenderTarget!==!0&&(ht.map.width!==s.x||ht.map.height!==s.y)&&ht.map.setSize(s.x,s.y);let Rt=ht.map.isWebGLCubeRenderTarget?6:ht.getViewportCount();vt.isPointLight!==!0&&ht.updateMatrices(vt,A);let Ut=(ht.camera.layers.mask&4294967294)!==0?ht.camera.layers:A.layers;for(let Me=0;Me<Rt;Me++){let ze=ht.getCamera(Me);if(vt.isPointLight){let bt=ht.camera,ue=ht.matrix,Se=vt.distance||bt.far;Se!==bt.far&&(bt.far=Se,bt.updateProjectionMatrix()),ra.setFromMatrixPosition(vt.matrixWorld),bt.position.copy(ra),qh.copy(bt.position),qh.add(r1[Me]),bt.up.copy(o1[Me]),bt.lookAt(qh),bt.updateMatrixWorld(),ue.makeTranslation(-ra.x,-ra.y,-ra.z),ff.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),ht._frustum.setFromProjectionMatrix(ff,bt.coordinateSystem,bt.reversedDepth)}if(ht.map.isWebGLCubeRenderTarget)i.setRenderTarget(ht.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(ht.map),i.clear());let bt=ht.getViewport(Me);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),it.viewport(o)}n=ht.getFrustum(Me),y(x,A,ze,vt,Ut,this.type)}ht.isPointLightShadow!==!0&&this.type===Zr&&M(ht,A),ht.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget($,V,Q)};function M(N,x){let A=t.update(R);u.defines.VSM_SAMPLES!==N.blurSamples&&(u.defines.VSM_SAMPLES=N.blurSamples,d.defines.VSM_SAMPLES=N.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),N.mapPass===null?N.mapPass=new Ui(s.x,s.y,{format:qs,type:ns}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),u.uniforms.shadow_pass.value=N.map.depthTexture,u.uniforms.resolution.value.set(N.map.width,N.map.height),u.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(x,null,A,u,R,null),d.uniforms.shadow_pass.value=N.mapPass.texture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(x,null,A,d,R,null)}function I(N,x,A,$){let V=null,Q=A.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(Q!==void 0)V=Q;else if(V=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let it=V.uuid,mt=x.uuid,K=c[it];K===void 0&&(K={},c[it]=K);let dt=K[mt];dt===void 0&&(dt=V.clone(),K[mt]=dt,x.addEventListener("dispose",F)),V=dt}if(V.visible=x.visible,V.wireframe=x.wireframe,$===Zr?V.side=x.shadowSide!==null?x.shadowSide:x.side:V.side=x.shadowSide!==null?x.shadowSide:f[x.side],V.alphaMap=x.alphaMap,V.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,V.map=x.map,V.clipShadows=x.clipShadows,V.clippingPlanes=x.clippingPlanes,V.clipIntersection=x.clipIntersection,V.displacementMap=x.displacementMap,V.displacementScale=x.displacementScale,V.displacementBias=x.displacementBias,V.wireframeLinewidth=x.wireframeLinewidth,V.linewidth=x.linewidth,A.isPointLight===!0&&V.isMeshDistanceMaterial===!0){let it=i.properties.get(V);it.light=A}return V}function y(N,x,A,$,V,Q){if(N.visible===!1)return;if(N.layers.test(V)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&Q===Zr)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,N.matrixWorld);let K=t.update(N),dt=N.material;if(Array.isArray(dt)){let vt=K.groups;for(let ht=0,Lt=vt.length;ht<Lt;ht++){let yt=vt[ht],Rt=dt[yt.materialIndex];if(Rt&&Rt.visible){let Ut=I(N,Rt,$,Q);N.onBeforeShadow(i,N,x,A,K,Ut,yt),i.renderBufferDirect(A,null,K,Ut,N,yt),N.onAfterShadow(i,N,x,A,K,Ut,yt)}}}else if(dt.visible){let vt=I(N,dt,$,Q);N.onBeforeShadow(i,N,x,A,K,vt,null),i.renderBufferDirect(A,null,K,vt,N,null),N.onAfterShadow(i,N,x,A,K,vt,null)}}let mt=N.children;for(let K=0,dt=mt.length;K<dt;K++)y(mt[K],x,A,$,V,Q)}function F(N){N.target.removeEventListener("dispose",F);for(let A in c){let $=c[A],V=N.target.uuid;V in $&&($[V].dispose(),delete $[V])}}}function l1(i,t){function e(){let J=!1,At=new On,St=null,se=new On(0,0,0,0);return{setMask:function(Jt){St!==Jt&&!J&&(i.colorMask(Jt,Jt,Jt,Jt),St=Jt)},setLocked:function(Jt){J=Jt},setClear:function(Jt,Kt,Ie,sn,It){It===!0&&(Jt*=sn,Kt*=sn,Ie*=sn),At.set(Jt,Kt,Ie,sn),se.equals(At)===!1&&(i.clearColor(Jt,Kt,Ie,sn),se.copy(At))},reset:function(){J=!1,St=null,se.set(-1,0,0,0)}}}function n(){let J=!1,At=!1,St=null,se=null,Jt=null;return{setReversed:function(Kt){if(At!==Kt){let Ie=t.get("EXT_clip_control");Kt?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),At=Kt;let sn=Jt;Jt=null,this.setClear(sn)}},getReversed:function(){return At},setTest:function(Kt){Kt?Xt(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(Kt){St!==Kt&&!J&&(i.depthMask(Kt),St=Kt)},setFunc:function(Kt){if(At&&(Kt=Ud[Kt]),se!==Kt){switch(Kt){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=Kt}},setLocked:function(Kt){J=Kt},setClear:function(Kt){Jt!==Kt&&(Jt=Kt,At&&(Kt=1-Kt),i.clearDepth(Kt))},reset:function(){J=!1,St=null,se=null,Jt=null,At=!1}}}function s(){let J=!1,At=null,St=null,se=null,Jt=null,Kt=null,Ie=null,sn=null,It=null;return{setTest:function(le){J||(le?Xt(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(le){At!==le&&!J&&(i.stencilMask(le),At=le)},setFunc:function(le,T,Ht){(St!==le||se!==T||Jt!==Ht)&&(i.stencilFunc(le,T,Ht),St=le,se=T,Jt=Ht)},setOp:function(le,T,Ht){(Kt!==le||Ie!==T||sn!==Ht)&&(i.stencilOp(le,T,Ht),Kt=le,Ie=T,sn=Ht)},setLocked:function(le){J=le},setClear:function(le){It!==le&&(i.clearStencil(le),It=le)},reset:function(){J=!1,At=null,St=null,se=null,Jt=null,Kt=null,Ie=null,sn=null,It=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,v=[],R=null,m=!1,p=null,M=null,I=null,y=null,F=null,N=null,x=null,A=new ye(0,0,0),$=0,V=!1,Q=null,it=null,mt=null,K=null,dt=null,vt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ht=!1,Lt=0,yt=i.getParameter(i.VERSION);yt.indexOf("WebGL")!==-1?(Lt=parseFloat(/^WebGL (\d)/.exec(yt)[1]),ht=Lt>=1):yt.indexOf("OpenGL ES")!==-1&&(Lt=parseFloat(/^OpenGL ES (\d)/.exec(yt)[1]),ht=Lt>=2);let Rt=null,Ut={},Me=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),bt=new On().fromArray(Me),ue=new On().fromArray(ze);function Se(J,At,St,se){let Jt=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(J,Kt),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<St;Ie++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,Jt):i.texImage2D(At+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Jt);return Kt}let Ue={};Ue[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Xt(i.DEPTH_TEST),o.setFunc(Dr),_e(!1),he(dh),Xt(i.CULL_FACE),re(sr);function Xt(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function Ve(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function Dn(J,At){return u[J]!==At?(i.bindFramebuffer(J,At),u[J]=At,J===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),J===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Fe(J,At){let St=v,se=!1;if(J){St=d.get(At),St===void 0&&(St=[],d.set(At,St));let Jt=J.textures;if(St.length!==Jt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,Ie=Jt.length;Kt<Ie;Kt++)St[Kt]=i.COLOR_ATTACHMENT0+Kt;St.length=Jt.length,se=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,se=!0);se&&i.drawBuffers(St)}function on(J){return R!==J?(i.useProgram(J),R=J,!0):!1}let dn={[rr]:i.FUNC_ADD,[id]:i.FUNC_SUBTRACT,[sd]:i.FUNC_REVERSE_SUBTRACT};dn[rd]=i.MIN,dn[od]=i.MAX;let Pt={[ad]:i.ZERO,[ld]:i.ONE,[cd]:i.SRC_COLOR,[gh]:i.SRC_ALPHA,[md]:i.SRC_ALPHA_SATURATE,[fd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[hd]:i.ONE_MINUS_SRC_COLOR,[_h]:i.ONE_MINUS_SRC_ALPHA,[pd]:i.ONE_MINUS_DST_COLOR,[dd]:i.ONE_MINUS_DST_ALPHA,[gd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function re(J,At,St,se,Jt,Kt,Ie,sn,It,le){if(J===sr){m===!0&&(Ve(i.BLEND),m=!1);return}if(m===!1&&(Xt(i.BLEND),m=!0),J!==nd){if(J!==p||le!==V){if((M!==rr||F!==rr)&&(i.blendEquation(i.FUNC_ADD),M=rr,F=rr),le)switch(J){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fh:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",J);break}else switch(J){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ph:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",J);break}I=null,y=null,N=null,x=null,A.set(0,0,0),$=0,p=J,V=le}return}Jt=Jt||At,Kt=Kt||St,Ie=Ie||se,(At!==M||Jt!==F)&&(i.blendEquationSeparate(dn[At],dn[Jt]),M=At,F=Jt),(St!==I||se!==y||Kt!==N||Ie!==x)&&(i.blendFuncSeparate(Pt[St],Pt[se],Pt[Kt],Pt[Ie]),I=St,y=se,N=Kt,x=Ie),(sn.equals(A)===!1||It!==$)&&(i.blendColor(sn.r,sn.g,sn.b,It),A.copy(sn),$=It),p=J,V=!1}function ie(J,At){J.side===Si?Ve(i.CULL_FACE):Xt(i.CULL_FACE);let St=J.side===Mi;At&&(St=!St),_e(St),J.blending===Jr&&J.transparent===!1?re(sr):re(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let se=J.stencilWrite;a.setTest(se),se&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ne(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Xt(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(J){Q!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),Q=J)}function he(J){J!==Qu?(Xt(i.CULL_FACE),J!==it&&(J===dh?i.cullFace(i.BACK):J===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),it=J}function en(J){J!==mt&&(ht&&i.lineWidth(J),mt=J)}function Ne(J,At,St){J?(Xt(i.POLYGON_OFFSET_FILL),(K!==At||dt!==St)&&(K=At,dt=St,o.getReversed()&&(At=-At,St=-St),i.polygonOffset(At,St))):Ve(i.POLYGON_OFFSET_FILL)}function cn(J){J?Xt(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function _n(J){J===void 0&&(J=i.TEXTURE0+vt-1),Rt!==J&&(i.activeTexture(J),Rt=J)}function nn(J,At,St){St===void 0&&(Rt===null?St=i.TEXTURE0+vt-1:St=Rt);let se=Ut[St];se===void 0&&(se={type:void 0,texture:void 0},Ut[St]=se),(se.type!==J||se.texture!==At)&&(Rt!==St&&(i.activeTexture(St),Rt=St),i.bindTexture(J,At||Ue[J]),se.type=J,se.texture=At)}function et(){let J=Ut[Rt];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function oe(){try{i.texSubImage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function kn(){try{i.compressedTexSubImage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function Je(){try{i.texStorage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function O(){try{i.texStorage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function S(){try{i.texImage2D(...arguments)}catch(J){Qe("WebGLState:",J)}}function ut(){try{i.texImage3D(...arguments)}catch(J){Qe("WebGLState:",J)}}function Vt(J){return f[J]!==void 0?f[J]:i.getParameter(J)}function Ct(J,At){f[J]!==At&&(i.pixelStorei(J,At),f[J]=At)}function te(J){bt.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),bt.copy(J))}function ae(J){ue.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),ue.copy(J))}function wt(J,At){let St=c.get(At);St===void 0&&(St=new WeakMap,c.set(At,St));let se=St.get(J);se===void 0&&(se=i.getUniformBlockIndex(At,J.name),i.uniformBlockBinding(At,se,se),St.set(J,se))}function Tt(J,At,St){let Jt=c.get(At).get(J);l[Jt]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Jt,St),l[Jt]=St)}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Rt=null,Ut={},u={},l={},d=new WeakMap,v=[],R=null,m=!1,p=null,M=null,I=null,y=null,F=null,N=null,x=null,A=new ye(0,0,0),$=0,V=!1,Q=null,it=null,mt=null,K=null,dt=null,bt.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Xt,disable:Ve,bindFramebuffer:Dn,drawBuffers:Fe,useProgram:on,setBlending:re,setMaterial:ie,setFlipSided:_e,setCullFace:he,setLineWidth:en,setPolygonOffset:Ne,setScissorTest:cn,activeTexture:_n,bindTexture:nn,unbindTexture:et,compressedTexImage2D:_t,compressedTexImage3D:Dt,texImage2D:S,texImage3D:ut,pixelStorei:Ct,getParameter:Vt,updateUBOMapping:wt,uniformBlockBinding:Tt,texStorage2D:Je,texStorage3D:O,texSubImage2D:oe,texSubImage3D:Qt,compressedTexSubImage2D:kn,compressedTexSubImage3D:zt,scissor:te,viewport:ae,reset:ee}}function c1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f=new Set,u,d=new WeakMap,v=new Set,R=new FinalizationRegistry(O=>v.delete(O)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,S){return m?new OffscreenCanvas(O,S):Mo("canvas")}function M(O,S,ut){let Vt=1,Ct=Je(O);if((Ct.width>ut||Ct.height>ut)&&(Vt=ut/Math.max(Ct.width,Ct.height)),Vt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let te=Math.floor(Vt*Ct.width),ae=Math.floor(Vt*Ct.height);u===void 0&&(u=p(te,ae));let wt=S?p(te,ae):u;return wt.width=te,wt.height=ae,wt.getContext("2d").drawImage(O,0,0,te,ae),$e("WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+te+"x"+ae+")."),wt}else return"data"in O&&$e("WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),O;return O}function I(O){return O.generateMipmaps}function y(O){i.generateMipmap(O)}function F(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(O,S,ut,Vt,Ct,te=!1){if(O!==null){if(i[O]!==void 0)return i[O];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ae;Vt&&(ae=t.get("EXT_texture_norm16"),ae||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let wt=S;if(S===i.RED&&(ut===i.FLOAT&&(wt=i.R32F),ut===i.HALF_FLOAT&&(wt=i.R16F),ut===i.UNSIGNED_BYTE&&(wt=i.R8),ut===i.UNSIGNED_SHORT&&ae&&(wt=ae.R16_EXT),ut===i.SHORT&&ae&&(wt=ae.R16_SNORM_EXT)),S===i.RED_INTEGER&&(ut===i.UNSIGNED_BYTE&&(wt=i.R8UI),ut===i.UNSIGNED_SHORT&&(wt=i.R16UI),ut===i.UNSIGNED_INT&&(wt=i.R32UI),ut===i.BYTE&&(wt=i.R8I),ut===i.SHORT&&(wt=i.R16I),ut===i.INT&&(wt=i.R32I)),S===i.RG&&(ut===i.FLOAT&&(wt=i.RG32F),ut===i.HALF_FLOAT&&(wt=i.RG16F),ut===i.UNSIGNED_BYTE&&(wt=i.RG8),ut===i.UNSIGNED_SHORT&&ae&&(wt=ae.RG16_EXT),ut===i.SHORT&&ae&&(wt=ae.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(ut===i.UNSIGNED_BYTE&&(wt=i.RG8UI),ut===i.UNSIGNED_SHORT&&(wt=i.RG16UI),ut===i.UNSIGNED_INT&&(wt=i.RG32UI),ut===i.BYTE&&(wt=i.RG8I),ut===i.SHORT&&(wt=i.RG16I),ut===i.INT&&(wt=i.RG32I)),S===i.RGB_INTEGER&&(ut===i.UNSIGNED_BYTE&&(wt=i.RGB8UI),ut===i.UNSIGNED_SHORT&&(wt=i.RGB16UI),ut===i.UNSIGNED_INT&&(wt=i.RGB32UI),ut===i.BYTE&&(wt=i.RGB8I),ut===i.SHORT&&(wt=i.RGB16I),ut===i.INT&&(wt=i.RGB32I)),S===i.RGBA_INTEGER&&(ut===i.UNSIGNED_BYTE&&(wt=i.RGBA8UI),ut===i.UNSIGNED_SHORT&&(wt=i.RGBA16UI),ut===i.UNSIGNED_INT&&(wt=i.RGBA32UI),ut===i.BYTE&&(wt=i.RGBA8I),ut===i.SHORT&&(wt=i.RGBA16I),ut===i.INT&&(wt=i.RGBA32I)),S===i.RGB&&(ut===i.UNSIGNED_SHORT&&ae&&(wt=ae.RGB16_EXT),ut===i.SHORT&&ae&&(wt=ae.RGB16_SNORM_EXT),ut===i.UNSIGNED_INT_5_9_9_9_REV&&(wt=i.RGB9_E5),ut===i.UNSIGNED_INT_10F_11F_11F_REV&&(wt=i.R11F_G11F_B10F)),S===i.RGBA){let Tt=te?yo:yn.getTransfer(Ct);ut===i.FLOAT&&(wt=i.RGBA32F),ut===i.HALF_FLOAT&&(wt=i.RGBA16F),ut===i.UNSIGNED_BYTE&&(wt=Tt===Pn?i.SRGB8_ALPHA8:i.RGBA8),ut===i.UNSIGNED_SHORT&&ae&&(wt=ae.RGBA16_EXT),ut===i.SHORT&&ae&&(wt=ae.RGBA16_SNORM_EXT),ut===i.UNSIGNED_SHORT_4_4_4_4&&(wt=i.RGBA4),ut===i.UNSIGNED_SHORT_5_5_5_1&&(wt=i.RGB5_A1)}return(wt===i.R16F||wt===i.R32F||wt===i.RG16F||wt===i.RG32F||wt===i.RGBA16F||wt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),wt}function x(O,S){let ut;return O?S===null||S===es||S===ar?ut=i.DEPTH24_STENCIL8:S===qi?ut=i.DEPTH32F_STENCIL8:S===jr&&(ut=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===es||S===ar?ut=i.DEPTH_COMPONENT24:S===qi?ut=i.DEPTH_COMPONENT32F:S===jr&&(ut=i.DEPTH_COMPONENT16),ut}function A(O,S){return I(O)===!0||O.isFramebufferTexture&&O.minFilter!==si&&O.minFilter!==ri?Math.log2(Math.max(S.width,S.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?S.mipmaps.length:1}function $(O){let S=new WeakRef(O);n.get(O).__ref=S,v.add(S),R.register(O,S,S)}function V(O){let S=n.get(O).__ref;S!==void 0&&(v.delete(S),R.unregister(S))}function Q(O){mt(O.target)}function it(O){K(O.target)}function mt(O){O.removeEventListener("dispose",Q),V(O),vt(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&f.delete(O)}function K(O){O.removeEventListener("dispose",it),V(O),Lt(O)}function dt(){for(let O of v){let S=O.deref();S!==void 0&&(S.isRenderTarget===!0?K(S):mt(S))}v.clear(),f.clear()}function vt(O){let S=n.get(O);if(S.__webglInit===void 0)return;let ut=O.source,Vt=d.get(ut);if(Vt){let Ct=Vt[S.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&ht(O),Object.keys(Vt).length===0&&d.delete(ut)}n.remove(O)}function ht(O){let S=n.get(O);i.deleteTexture(S.__webglTexture);let ut=O.source,Vt=d.get(ut);delete Vt[S.__cacheKey],o.memory.textures--}function Lt(O){let S=n.get(O);S.__depthDisposeCallback&&S.__depthDisposeCallback();let ut=O.depthTexture;if(ut&&ut.renderTarget===O&&mt(ut),O.isWebGLCubeRenderTarget)for(let Ct=0;Ct<6;Ct++){if(Array.isArray(S.__webglFramebuffer[Ct]))for(let te=0;te<S.__webglFramebuffer[Ct].length;te++)i.deleteFramebuffer(S.__webglFramebuffer[Ct][te]);else i.deleteFramebuffer(S.__webglFramebuffer[Ct]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let Ct=0;Ct<S.__webglFramebuffer.length;Ct++)i.deleteFramebuffer(S.__webglFramebuffer[Ct]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Ct=0;Ct<S.__webglColorRenderbuffer.length;Ct++)S.__webglColorRenderbuffer[Ct]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Ct]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Vt=O.textures;for(let Ct=0,te=Vt.length;Ct<te;Ct++){let ae=n.get(Vt[Ct]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(Vt[Ct])}n.remove(O)}let yt=0;function Rt(){yt=0}function Ut(){return yt}function Me(O){yt=O}function ze(){let O=yt;return O>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),yt+=1,O}function bt(O){let S=[];return S.push(O.wrapS),S.push(O.wrapT),S.push(O.wrapR||0),S.push(O.magFilter),S.push(O.minFilter),S.push(O.anisotropy),S.push(O.internalFormat),S.push(O.format),S.push(O.type),S.push(O.generateMipmaps),S.push(O.mipmapsAutoUpdate),S.push(O.premultiplyAlpha),S.push(O.flipY),S.push(O.unpackAlignment),S.push(O.colorSpace),S.join()}function ue(O,S){let ut=n.get(O);if(O.isVideoTexture&&kn(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ut.__version!==O.version){let Vt=O.image;if(Vt===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(Vt.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(ut,O,S);return}}else O.isExternalTexture&&(ut.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture,i.TEXTURE0+S)}function Se(O,S){let ut=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ut.__version!==O.version){ie(ut,O,S);return}else O.isExternalTexture&&(ut.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ut.__webglTexture,i.TEXTURE0+S)}function Ue(O,S){let ut=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ut.__version!==O.version){ie(ut,O,S);return}e.bindTexture(i.TEXTURE_3D,ut.__webglTexture,i.TEXTURE0+S)}function Xt(O,S){let ut=n.get(O);if(O.version>0&&ut.__version!==O.version){_e(ut,O,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture,i.TEXTURE0+S)}let Ve={[Nr]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},Dn={[si]:i.NEAREST,[Sd]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[Al]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Fe={[Td]:i.NEVER,[Nh]:i.ALWAYS,[Ad]:i.LESS,[Lh]:i.LEQUAL,[Rd]:i.EQUAL,[Dh]:i.GEQUAL,[Cd]:i.GREATER,[Pd]:i.NOTEQUAL};function on(O,S){if(S.type===qi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ri||S.magFilter===Al||S.magFilter===jo||S.magFilter===ts||S.minFilter===ri||S.minFilter===Al||S.minFilter===jo||S.minFilter===ts)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Ve[S.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Ve[S.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Ve[S.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Dn[S.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Dn[S.minFilter]),S.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Fe[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===si||S.minFilter!==jo&&S.minFilter!==ts||S.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function dn(O,S){let ut=!1;O.__webglInit===void 0&&(O.__webglInit=!0,S.addEventListener("dispose",Q),$(S));let Vt=S.source,Ct=d.get(Vt);Ct===void 0&&(Ct={},d.set(Vt,Ct));let te=bt(S);if(te!==O.__cacheKey){Ct[te]===void 0&&(Ct[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ut=!0),Ct[te].usedTimes++;let ae=Ct[O.__cacheKey];ae!==void 0&&(Ct[O.__cacheKey].usedTimes--,ae.usedTimes===0&&ht(S)),O.__cacheKey=te,O.__webglTexture=Ct[te].texture}return ut}function Pt(O,S,ut){return Math.floor(Math.floor(O/ut)/S)}function re(O,S,ut,Vt){let te=O.updateRanges;if(te.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,ut,Vt,S.data);else{te.sort((J,At)=>J.start-At.start);let ae=0;for(let J=1;J<te.length;J++){let At=te[ae],St=te[J],se=At.start+At.count,Jt=Pt(St.start,S.width,4),Kt=Pt(At.start,S.width,4);St.start<=se+1&&Jt===Kt&&Pt(St.start+St.count-1,S.width,4)===Jt?At.count=Math.max(At.count,St.start+St.count-At.start):(++ae,te[ae]=St)}te.length=ae+1;let wt=e.getParameter(i.UNPACK_ROW_LENGTH),Tt=e.getParameter(i.UNPACK_SKIP_PIXELS),ee=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let J=0,At=te.length;J<At;J++){let St=te[J],se=Math.floor(St.start/4),Jt=Math.ceil(St.count/4),Kt=se%S.width,Ie=Math.floor(se/S.width),sn=Jt,It=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),e.texSubImage2D(i.TEXTURE_2D,0,Kt,Ie,sn,It,ut,Vt,S.data)}O.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,wt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ee)}}function ie(O,S,ut){let Vt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Vt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Vt=i.TEXTURE_3D);let Ct=dn(O,S),te=S.source;e.bindTexture(Vt,O.__webglTexture,i.TEXTURE0+ut);let ae=n.get(te);if(te.version!==ae.__version||Ct===!0){if(e.activeTexture(i.TEXTURE0+ut),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let It=yn.getPrimaries(yn.workingColorSpace),le=S.colorSpace===Yi?null:yn.getPrimaries(S.colorSpace),T=S.colorSpace===Yi||It===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,T)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Tt=M(S.image,!1,s.maxTextureSize);Tt=zt(S,Tt);let ee=r.convert(S.format,S.colorSpace),J=r.convert(S.type),At=N(S.internalFormat,ee,J,S.normalized,S.colorSpace,S.isVideoTexture);on(Vt,S);let St,se=S.mipmaps,Jt=S.isVideoTexture!==!0,Kt=ae.__version===void 0||Ct===!0,Ie=te.dataReady,sn=A(S,Tt);if(S.isDepthTexture)At=x(S.format===Rs,S.type),Kt&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,At,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,At,Tt.width,Tt.height,0,ee,J,null));else if(S.isDataTexture)if(se.length>0){Jt&&Kt&&e.texStorage2D(i.TEXTURE_2D,sn,At,se[0].width,se[0].height);for(let It=0,le=se.length;It<le;It++)St=se[It],Jt?Ie&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,St.width,St.height,ee,J,St.data):e.texImage2D(i.TEXTURE_2D,It,At,St.width,St.height,0,ee,J,St.data);S.generateMipmaps=!1}else Jt?(Kt&&e.texStorage2D(i.TEXTURE_2D,sn,At,Tt.width,Tt.height),Ie&&re(S,Tt,ee,J)):e.texImage2D(i.TEXTURE_2D,0,At,Tt.width,Tt.height,0,ee,J,Tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Jt&&Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,sn,At,se[0].width,se[0].height,Tt.depth);for(let It=0,le=se.length;It<le;It++)if(St=se[It],S.format!==is)if(ee!==null)if(Jt){if(Ie)if(S.layerUpdates.size>0){let T=Wh(St.width,St.height,S.format,S.type);for(let Ht of S.layerUpdates){let En=St.data.subarray(Ht*T/St.data.BYTES_PER_ELEMENT,(Ht+1)*T/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,Ht,St.width,St.height,1,ee,En)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,St.width,St.height,Tt.depth,ee,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,It,At,St.width,St.height,Tt.depth,0,St.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?Ie&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,St.width,St.height,Tt.depth,ee,J,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,It,At,St.width,St.height,Tt.depth,0,ee,J,St.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Jt&&Kt&&e.texStorage2D(i.TEXTURE_2D,sn,At,se[0].width,se[0].height);for(let It=0,le=se.length;It<le;It++)St=se[It],S.format!==is?ee!==null?Jt?Ie&&e.compressedTexSubImage2D(i.TEXTURE_2D,It,0,0,St.width,St.height,ee,St.data):e.compressedTexImage2D(i.TEXTURE_2D,It,At,St.width,St.height,0,St.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?Ie&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,St.width,St.height,ee,J,St.data):e.texImage2D(i.TEXTURE_2D,It,At,St.width,St.height,0,ee,J,St.data)}else if(S.isDataArrayTexture)if(Jt){if(Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,sn,At,Tt.width,Tt.height,Tt.depth),Ie)if(S.layerUpdates.size>0){let It=Wh(Tt.width,Tt.height,S.format,S.type);for(let le of S.layerUpdates){let T=Tt.data.subarray(le*It/Tt.data.BYTES_PER_ELEMENT,(le+1)*It/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,Tt.width,Tt.height,1,ee,J,T)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,ee,J,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,Tt.width,Tt.height,Tt.depth,0,ee,J,Tt.data);else if(S.isData3DTexture)Jt?(Kt&&e.texStorage3D(i.TEXTURE_3D,sn,At,Tt.width,Tt.height,Tt.depth),Ie&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,ee,J,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,At,Tt.width,Tt.height,Tt.depth,0,ee,J,Tt.data);else if(S.isFramebufferTexture){if(Kt)if(Jt)e.texStorage2D(i.TEXTURE_2D,sn,At,Tt.width,Tt.height);else{let It=Tt.width,le=Tt.height;for(let T=0;T<sn;T++)e.texImage2D(i.TEXTURE_2D,T,At,It,le,0,ee,J,null),It>>=1,le>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let It=i.canvas;if(It.hasAttribute("layoutsubtree")||It.setAttribute("layoutsubtree","true"),Tt.parentNode!==It){It.appendChild(Tt),f.add(S),It.onpaint=le=>{let T=le.changedElements;for(let Ht of f)T.includes(Ht.image)&&(Ht.needsUpdate=!0)},It.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Tt);else{let T=i.RGBA,Ht=i.RGBA,En=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,T,Ht,En,Tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(Jt&&Kt){let It=Je(se[0]);e.texStorage2D(i.TEXTURE_2D,sn,At,It.width,It.height)}for(let It=0,le=se.length;It<le;It++)St=se[It],Jt?Ie&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,ee,J,St):e.texImage2D(i.TEXTURE_2D,It,At,ee,J,St);S.generateMipmaps=!1}else if(Jt){if(Kt){let It=Je(Tt);e.texStorage2D(i.TEXTURE_2D,sn,At,It.width,It.height)}Ie&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,J,Tt)}else e.texImage2D(i.TEXTURE_2D,0,At,ee,J,Tt);I(S)&&S.mipmapsAutoUpdate===!0&&y(Vt),ae.__version=te.version,S.onUpdate&&S.onUpdate(S)}O.__version=S.version}function _e(O,S,ut){if(S.image.length!==6)return;let Vt=dn(O,S),Ct=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ut);let te=n.get(Ct);if(Ct.version!==te.__version||Vt===!0){e.activeTexture(i.TEXTURE0+ut);let ae=yn.getPrimaries(yn.workingColorSpace),wt=S.colorSpace===Yi?null:yn.getPrimaries(S.colorSpace),Tt=S.colorSpace===Yi||ae===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let ee=S.isCompressedTexture||S.image[0].isCompressedTexture,J=S.image[0]&&S.image[0].isDataTexture,At=[];for(let Ht=0;Ht<6;Ht++)!ee&&!J?At[Ht]=M(S.image[Ht],!0,s.maxCubemapSize):At[Ht]=J?S.image[Ht].image:S.image[Ht],At[Ht]=zt(S,At[Ht]);let St=At[0],se=r.convert(S.format,S.colorSpace),Jt=r.convert(S.type),Kt=N(S.internalFormat,se,Jt,S.normalized,S.colorSpace),Ie=S.isVideoTexture!==!0,sn=te.__version===void 0||Vt===!0,It=Ct.dataReady,le=A(S,St);on(i.TEXTURE_CUBE_MAP,S);let T;if(S.isDepthTexture){if(Kt=x(S.format===Rs,S.type),sn)if(Ie)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Kt,St.width,St.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Kt,St.width,St.height,0,se,Jt,null)}else if(ee){Ie&&sn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Kt,St.width,St.height);for(let Ht=0;Ht<6;Ht++){T=At[Ht].mipmaps;for(let En=0;En<T.length;En++){let Yn=T[En];S.format!==is?se!==null?Ie?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,En,0,0,Yn.width,Yn.height,se,Yn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,En,Kt,Yn.width,Yn.height,0,Yn.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,En,0,0,Yn.width,Yn.height,se,Jt,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,En,Kt,Yn.width,Yn.height,0,se,Jt,Yn.data)}}}else{if(T=S.mipmaps,Ie&&sn){T.length>0&&le++;let Ht=Je(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Kt,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(J){Ie?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,At[Ht].width,At[Ht].height,se,Jt,At[Ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Kt,At[Ht].width,At[Ht].height,0,se,Jt,At[Ht].data);for(let En=0;En<T.length;En++){let ss=T[En].image[Ht].image;Ie?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,En+1,0,0,ss.width,ss.height,se,Jt,ss.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,En+1,Kt,ss.width,ss.height,0,se,Jt,ss.data)}}else{Ie?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,se,Jt,At[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Kt,se,Jt,At[Ht]);for(let En=0;En<T.length;En++){let Yn=T[En];Ie?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,En+1,0,0,se,Jt,Yn.image[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,En+1,Kt,se,Jt,Yn.image[Ht])}}}I(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),te.__version=Ct.version,S.onUpdate&&S.onUpdate(S)}O.__version=S.version}function he(O,S,ut,Vt,Ct,te){let ae=r.convert(ut.format,ut.colorSpace),wt=r.convert(ut.type),Tt=N(ut.internalFormat,ae,wt,ut.normalized,ut.colorSpace),ee=n.get(S),J=n.get(ut);if(J.__renderTarget=S,!ee.__hasExternalTextures){let At=Math.max(1,S.width>>te),St=Math.max(1,S.height>>te);Ct===i.TEXTURE_3D||Ct===i.TEXTURE_2D_ARRAY?e.texImage3D(Ct,te,Tt,At,St,S.depth,0,ae,wt,null):e.texImage2D(Ct,te,Tt,At,St,0,ae,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Qt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,Ct,J.__webglTexture,0,oe(S)):(Ct===i.TEXTURE_2D||Ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Vt,Ct,J.__webglTexture,te),e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(O,S,ut){if(i.bindRenderbuffer(i.RENDERBUFFER,O),S.depthBuffer){let Vt=S.depthTexture,Ct=Vt&&Vt.isDepthTexture?Vt.type:null,te=x(S.stencilBuffer,Ct),ae=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Qt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(S),te,S.width,S.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(S),te,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,te,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,O)}else{let Vt=S.textures;for(let Ct=0;Ct<Vt.length;Ct++){let te=Vt[Ct],ae=r.convert(te.format,te.colorSpace),wt=r.convert(te.type),Tt=N(te.internalFormat,ae,wt,te.normalized,te.colorSpace);Qt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(S),Tt,S.width,S.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(S),Tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(O,S,ut){let Vt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ct=n.get(S.depthTexture);Ct.__renderTarget=S;let te=Vt?S.depthTexture.image[0]:S.depthTexture.image;(!Ct.__webglTexture||te.width!==S.width||te.height!==S.height)&&(te.width=S.width,te.height=S.height,S.depthTexture.needsUpdate=!0),Vt?Xt(S.depthTexture,0):ue(S.depthTexture,0);let ae=Ct.__webglTexture,wt=oe(S),Tt=Vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ut:i.TEXTURE_2D,ee=S.depthTexture.format===Rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Es)Qt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Tt,ae,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,ee,Tt,ae,0);else if(S.depthTexture.format===Rs)Qt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Tt,ae,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,ee,Tt,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(O){let S=n.get(O),ut=O.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==O.depthTexture){let Vt=O.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Vt){let Ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Vt.removeEventListener("dispose",Ct)};Vt.addEventListener("dispose",Ct),S.__depthDisposeCallback=Ct}S.__boundDepthTexture=Vt}if(O.depthTexture&&!S.__autoAllocateDepthBuffer)if(ut)for(let Vt=0;Vt<6;Vt++)Ne(S.__webglFramebuffer[Vt],O,Vt);else O.texture.mipmaps.length>0?Ne(S.__webglFramebuffer[0],O,0):Ne(S.__webglFramebuffer,O,0);else if(ut){S.__webglDepthbuffer=[];for(let Vt=0;Vt<6;Vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Vt]),S.__webglDepthbuffer[Vt]===void 0)S.__webglDepthbuffer[Vt]=i.createRenderbuffer(),en(S.__webglDepthbuffer[Vt],O,!1);else{let Ct=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer[Vt];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,te)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),en(S.__webglDepthbuffer,O,!1);else{let Ct=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,te)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(O,S,ut){let Vt=n.get(O);S!==void 0&&he(Vt.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ut!==void 0&&cn(O)}function nn(O){let S=O.texture,ut=n.get(O),Vt=n.get(S);O.addEventListener("dispose",it),$(O);let Ct=O.textures,te=O.isWebGLCubeRenderTarget===!0,ae=Ct.length>1;if(ae||(Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture()),Vt.__version=S.version,o.memory.textures++),te){ut.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(S.mipmaps.length>0){ut.__webglFramebuffer[wt]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)ut.__webglFramebuffer[wt][Tt]=i.createFramebuffer()}else ut.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){ut.__webglFramebuffer=[];for(let wt=0;wt<S.mipmaps.length;wt++)ut.__webglFramebuffer[wt]=i.createFramebuffer()}else ut.__webglFramebuffer=i.createFramebuffer();if(ae)for(let wt=0,Tt=Ct.length;wt<Tt;wt++){let ee=n.get(Ct[wt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Qt(O)===!1){ut.__webglMultisampledFramebuffer=i.createFramebuffer(),ut.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let wt=0;wt<Ct.length;wt++){let Tt=Ct[wt];ut.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ut.__webglColorRenderbuffer[wt]);let ee=r.convert(Tt.format,Tt.colorSpace),J=r.convert(Tt.type),At=N(Tt.internalFormat,ee,J,Tt.normalized,Tt.colorSpace,O.isXRRenderTarget===!0),St=oe(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,At,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ut.__webglDepthRenderbuffer=i.createRenderbuffer(),en(ut.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){e.bindTexture(i.TEXTURE_CUBE_MAP,Vt.__webglTexture),on(i.TEXTURE_CUBE_MAP,S);for(let wt=0;wt<6;wt++)if(S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)he(ut.__webglFramebuffer[wt][Tt],O,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Tt);else he(ut.__webglFramebuffer[wt],O,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);I(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ae){for(let wt=0,Tt=Ct.length;wt<Tt;wt++){let ee=Ct[wt],J=n.get(ee),At=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(At=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,J.__webglTexture),on(At,ee),he(ut.__webglFramebuffer,O,ee,i.COLOR_ATTACHMENT0+wt,At,0),I(ee)&&y(At)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(wt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,Vt.__webglTexture),on(wt,S),S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)he(ut.__webglFramebuffer[Tt],O,S,i.COLOR_ATTACHMENT0,wt,Tt);else he(ut.__webglFramebuffer,O,S,i.COLOR_ATTACHMENT0,wt,0);I(S)?y(wt):S.mipmaps.length>0&&i.texParameteri(wt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&cn(O)}function et(O){let S=O.textures;for(let ut=0,Vt=S.length;ut<Vt;ut++){let Ct=S[ut];if(I(Ct)&&Ct.mipmapsAutoUpdate===!0){let te=F(O),ae=n.get(Ct).__webglTexture;e.bindTexture(te,ae),y(te),e.unbindTexture()}}}let _t=[];function Dt(O){if(O.samples>0){if(Qt(O)===!1){let S=O.textures,ut=O.width,Vt=O.height,Ct=i.COLOR_BUFFER_BIT,te=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(O),wt=S.length>1;if(wt)for(let ee=0;ee<S.length;ee++)e.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ee=0;ee<S.length;ee++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Ct|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Ct|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ee]);let J=n.get(S[ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,ut,Vt,0,0,ut,Vt,Ct,i.NEAREST),l===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+ee),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&_t.push(te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let ee=0;ee<S.length;ee++){e.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ee]);let J=n.get(S[ee]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,J,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let S=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function oe(O){return Math.min(s.maxSamples,O.samples)}function Qt(O){let S=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function kn(O){let S=o.render.frame;h.get(O)!==S&&(h.set(O,S),O.update())}function zt(O,S){let ut=O.colorSpace,Vt=O.format,Ct=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ut!==vo&&ut!==Yi&&(yn.getTransfer(ut)===Pn?(Vt!==is||Ct!==wi)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",ut)),S}function Je(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=Rt,this.getTextureUnits=Ut,this.setTextureUnits=Me,this.setTexture2D=ue,this.setTexture2DArray=Se,this.setTexture3D=Ue,this.setTextureCube=Xt,this.rebindTextures=_n,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Qt,this.dispose=dt}function h1(i,t){function e(n,s=Yi){let r,o=yn.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Th)return i.BYTE;if(n===Ah)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===qi)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Ih)return i.RGB;if(n===is)return i.RGBA;if(n===Es)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===Pn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Hl||n===kl||n===Vl||n===Gl||n===ia||n===Wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===Hl)return o===Pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===Pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===Pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===sa||n===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ds({vertexShader:u1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vi(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends Qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,v=null,R=typeof XRWebGLBinding<"u",m=new Qh,p={},M=e.getContextAttributes(),I=null,y=null,F=[],N=[],x=new kt,A=null,$=null,V=new xi;V.viewport=new On;let Q=new xi;Q.viewport=new On;let it=[V,Q],mt=new wl,K=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(bt){let ue=F[bt];return ue===void 0&&(ue=new Hr,F[bt]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(bt){let ue=F[bt];return ue===void 0&&(ue=new Hr,F[bt]=ue),ue.getGripSpace()},this.getHand=function(bt){let ue=F[bt];return ue===void 0&&(ue=new Hr,F[bt]=ue),ue.getHandSpace()};function vt(bt){let ue=N.indexOf(bt.inputSource);if(ue===-1)return;let Se=F[ue];Se!==void 0&&(Se.update(bt.inputSource,bt.frame,c||o),Se.dispatchEvent({type:bt.type,data:bt.inputSource}))}function ht(){s.removeEventListener("select",vt),s.removeEventListener("selectstart",vt),s.removeEventListener("selectend",vt),s.removeEventListener("squeeze",vt),s.removeEventListener("squeezestart",vt),s.removeEventListener("squeezeend",vt),s.removeEventListener("end",ht),s.removeEventListener("inputsourceschange",Lt);for(let bt=0;bt<F.length;bt++){let ue=N[bt];ue!==null&&(N[bt]=null,F[bt].disconnect(ue))}K=null,dt=null,m.reset();for(let bt in p)delete p[bt];if(t.setRenderTarget(I),d=null,u=null,f=null,s=null,y=null,ze.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),$!==null){let bt=$.camera;bt.fov=$.fov,bt.zoom=$.zoom,bt.updateProjectionMatrix(),$=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(bt){r=bt,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(bt){a=bt,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(bt){c=bt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&R&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(bt){if(s=bt,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",vt),s.addEventListener("selectstart",vt),s.addEventListener("selectend",vt),s.addEventListener("squeeze",vt),s.addEventListener("squeezestart",vt),s.addEventListener("squeezeend",vt),s.addEventListener("end",ht),s.addEventListener("inputsourceschange",Lt),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ue=null,Xt=null;M.depth&&(Xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Se=M.stencil?Rs:Es,Ue=M.stencil?ar:es);let Ve={colorFormat:e.RGBA8,depthFormat:Xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ve),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Ui(u.textureWidth,u.textureHeight,{format:is,type:wi,depthTexture:new As(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Se),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ui(d.framebufferWidth,d.framebufferHeight,{format:is,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Lt(bt){for(let ue=0;ue<bt.removed.length;ue++){let Se=bt.removed[ue],Ue=N.indexOf(Se);Ue>=0&&(N[Ue]=null,F[Ue].disconnect(Se))}for(let ue=0;ue<bt.added.length;ue++){let Se=bt.added[ue],Ue=N.indexOf(Se);if(Ue===-1){for(let Ve=0;Ve<F.length;Ve++)if(Ve>=N.length){N.push(Se),Ue=Ve;break}else if(N[Ve]===null){N[Ve]=Se,Ue=Ve;break}if(Ue===-1)break}let Xt=F[Ue];Xt&&Xt.connect(Se)}}function yt(bt,ue){ue===null?bt.matrixWorld.copy(bt.matrix):bt.matrixWorld.multiplyMatrices(ue.matrixWorld,bt.matrix),bt.matrixWorldInverse.copy(bt.matrixWorld).invert()}this.updateCamera=function(bt){if(s===null)return;let ue=bt.near,Se=bt.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),mt.near=Q.near=V.near=ue,mt.far=Q.far=V.far=Se,(K!==mt.near||dt!==mt.far)&&(s.updateRenderState({depthNear:mt.near,depthFar:mt.far}),K=mt.near,dt=mt.far),mt.layers.mask=bt.layers.mask|6,V.layers.mask=mt.layers.mask&-5,Q.layers.mask=mt.layers.mask&-3;let Ue=bt.parent,Xt=mt.cameras;yt(mt,Ue);for(let Ve=0;Ve<Xt.length;Ve++)yt(Xt[Ve],Ue);mt.projectionMatrix.copy(V.projectionMatrix),mt.projectionMatrixInverse.copy(V.projectionMatrixInverse),$===null&&bt.isPerspectiveCamera&&($={camera:bt,fov:bt.fov,zoom:bt.zoom}),Rt(bt,mt,Ue)};function Rt(bt,ue,Se){Se===null?bt.matrix.copy(ue.matrixWorld):(bt.matrix.copy(Se.matrixWorld),bt.matrix.invert(),bt.matrix.multiply(ue.matrixWorld)),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.updateMatrixWorld(!0),bt.projectionMatrix.copy(ue.projectionMatrix),bt.projectionMatrixInverse.copy(ue.projectionMatrixInverse),bt.isPerspectiveCamera&&(bt.fov=Br*2*Math.atan(1/bt.projectionMatrix.elements[5]),bt.zoom=1)}this.getCamera=function(){return mt},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(bt){l=bt,u!==null&&(u.fixedFoveation=bt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=bt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(mt)},this.getCameraTexture=function(bt){return p[bt]};let Ut=null;function Me(bt,ue){if(h=ue.getViewerPose(c||o),v=ue,h!==null){let Se=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ue=!1;Se.length!==mt.cameras.length&&(mt.cameras.length=0,Ue=!0);for(let Fe=0;Fe<Se.length;Fe++){let on=Se[Fe],dn=null;if(d!==null)dn=d.getViewport(on);else{let re=f.getViewSubImage(u,on);dn=re.viewport,Fe===0&&(t.setRenderTargetTextures(y,re.colorTexture,re.depthStencilTexture),t.setRenderTarget(y))}let Pt=it[Fe];Pt===void 0&&(Pt=new xi,Pt.layers.enable(Fe),Pt.viewport=new On,it[Fe]=Pt),Pt.matrix.fromArray(on.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(on.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(dn.x,dn.y,dn.width,dn.height),Fe===0&&(mt.matrix.copy(Pt.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale)),Ue===!0&&mt.cameras.push(Pt)}let Xt=s.enabledFeatures;if(Xt&&Xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){f=n.getBinding();let Fe=f.getDepthInformation(Se[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(Xt&&Xt.includes("camera-access")&&R){t.state.unbindTexture(),f=n.getBinding();for(let Fe=0;Fe<Se.length;Fe++){let on=Se[Fe].camera;if(on){let dn=p[on];dn||(dn=new Co,p[on]=dn);let Pt=f.getCameraImage(on);dn.sourceTexture=Pt}}}}for(let Se=0;Se<F.length;Se++){let Ue=N[Se],Xt=F[Se];Ue!==null&&Xt!==void 0&&Xt.update(Ue,ue,c||o)}Ut&&Ut(bt,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),v=null}let ze=new pf;ze.setAnimationLoop(Me),this.setAnimationLoop=function(bt){Ut=bt},this.dispose=function(){}}},f1=new De,Ef=new rn;Ef.set(-1,0,0,0,1,0,0,0,1);function p1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,I,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),R(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,I):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),I=M.envMap,y=M.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(y)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ef),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,I){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=I*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function R(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m1(i,t,e,n){let s={},r={};function o(M,I){let y=I.program;n.uniformBlockBinding(M,y,s[M.id])}function a(M,I){let y=s[M.id];y===void 0&&(v(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m));let F=I.program;n.updateUBOMapping(M,F);let N=t.render.frame;r[M.id]!==N&&(c(M),r[M.id]=N)}function l(M){let I=i.createBuffer(),y=M.__size,F=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,y,F),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(M){let I=s[M.id],y=M.uniforms,F=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let N=0,x=y.length;N<x;N++){let A=y[N];if(Array.isArray(A))for(let $=0,V=A.length;$<V;$++)h(A[$],N,$,F);else h(A,N,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,I,y,F){if(u(M,I,y,F)===!0){let N=M.__offset,x=M.value;if(Array.isArray(x)){let A=0;for(let $=0;$<x.length;$++){let V=x[$],Q=R(V,!0);f(V,M.__data,A),A+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,M.__data)}}function f(M,I,y){typeof M=="number"||typeof M=="boolean"?I[y]=M:M.isMatrix3?(I[y]=M.elements[0],I[y+1]=M.elements[1],I[y+2]=M.elements[2],I[y+3]=0,I[y+4]=M.elements[3],I[y+5]=M.elements[4],I[y+6]=M.elements[5],I[y+7]=0,I[y+8]=M.elements[6],I[y+9]=M.elements[7],I[y+10]=M.elements[8],I[y+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-y),y):M.toArray(I,y)}function u(M,I,y,F){let N=M.value,x=I+"_"+y;if(Array.isArray(N)){F[x]===void 0&&(F[x]=[]);let A=F[x],$=!1;for(let V=0;V<N.length;V++)d(N[V],A,V)===!0&&($=!0);return $}return d(N,F,x)}function d(M,I,y){if(I[y]===void 0)return typeof M=="number"||typeof M=="boolean"?I[y]=M:ArrayBuffer.isView(M)?I[y]=M.slice():I[y]=M.clone(),!0;{let F=I[y];if(typeof M=="number"||typeof M=="boolean"){if(F!==M)return I[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(F.equals(M)===!1)return F.copy(M),!0}}return!1}function v(M){let I=M.uniforms,y=0,F=16;for(let x=0,A=I.length;x<A;x++){let $=Array.isArray(I[x])?I[x]:[I[x]];for(let V=0,Q=$.length;V<Q;V++){let it=$[V],mt=Array.isArray(it.value)?it.value:[it.value],K=Array.isArray(I[x])||Array.isArray(it.value),dt=y;for(let ht=0,Lt=mt.length;ht<Lt;ht++){let yt=mt[ht],Rt=R(yt,K),Ut=y%F,Me=Ut%Rt.boundary,ze=Ut+Me;y+=Me,ze!==0&&F-ze<Rt.storage&&(y+=F-ze),ht===0&&(dt=y),y+=Rt.storage}let vt=it.type==="int"?Int32Array:it.type==="uint"?Uint32Array:Float32Array;it.__data=new vt((y-dt)/Float32Array.BYTES_PER_ELEMENT),it.__offset=dt}}let N=y%F;return N>0&&(y+=F-N),M.__size=y,M.__cache={},this}function R(M,I){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let I=M.target;I.removeEventListener("dispose",m),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var g1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function _1(){return ps===null&&(ps=new Fs(g1,16,16,qs,ns),ps.name="DFG_LUT",ps.minFilter=ri,ps.magFilter=ri,ps.wrapS=Gi,ps.wrapT=Gi,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var gc=class{constructor(t={}){let{canvas:e=Ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=wi}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let R=d,m=new Set([Nl,Dl,Ll]),p=new Set([wi,es,jr,ar,Cl,Pl]),M=new Uint32Array(4),I=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},F=null,N=null,x=[],A=[],$=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let V=this,Q=!1,it=null,mt=null,K=null,dt=null;this._outputColorSpace=li;let vt=0,ht=0,Lt=null,yt=-1,Rt=null,Ut=new On,Me=new On,ze=null,bt=new ye(0),ue=0,Se=e.width,Ue=e.height,Xt=1,Ve=null,Dn=null,Fe=new On(0,0,Se,Ue),on=new On(0,0,Se,Ue),dn=!1,Pt=new Os,re=new sl,ie=!1,_e=!1,he=new De,en=new X,Ne=new On,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function nn(){return Lt===null?Xt:1}let et=n;function _t(E,tt){return e.getContext(E,tt)}let Dt,oe,Qt,kn,zt,Je,O,S,ut,Vt,Ct,te,ae,wt,Tt,ee,J,At,St,se,Jt,Kt,Ie;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",T,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),et===null){let tt="webgl2";if(et=_t(tt,E),et===null)throw _t(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}sn()}catch(E){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",T,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),Qe("WebGLRenderer: "+E.message),E}function sn(){Dt=new R_(et),Dt.init(),Jt=new h1(et,Dt),oe=new __(et,Dt,t,Jt),Qt=new l1(et,Dt),oe.reversedDepthBuffer&&u&&Qt.buffers.depth.setReversed(!0),mt=et.createFramebuffer(),K=et.createFramebuffer(),dt=et.createFramebuffer(),kn=new I_(et),zt=new Zx,Je=new c1(et,Dt,Qt,zt,oe,Jt,kn),O=new A_(V),S=new Dm(et),Kt=new m_(et,S),ut=new C_(et,S,kn,Kt),Vt=new D_(et,ut,S,Kt,kn),At=new L_(et,oe,Je),Tt=new x_(zt),Ct=new Yx(V,O,Dt,oe,Kt,Tt),te=new p1(V,zt),ae=new Kx,wt=new n1(Dt),J=new p_(V,O,Qt,Vt,v,l),ee=new a1(V,Vt,oe),Ie=new m1(et,kn,oe,Qt),St=new g_(et,Dt,kn),se=new P_(et,Dt,kn),kn.programs=Ct.programs,V.capabilities=oe,V.extensions=Dt,V.properties=zt,V.renderLists=ae,V.shadowMap=ee,V.state=Qt,V.info=kn}R!==wi&&($=new U_(R,e.width,e.height,a,s,r));let It=new tu(V,et);this.xr=It,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let E=Dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Xt},this.setPixelRatio=function(E){E!==void 0&&(Xt=E,this.setSize(Se,Ue,!1))},this.getSize=function(E){return E.set(Se,Ue)},this.setSize=function(E,tt,nt=!0){if(It.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=E,Ue=tt,e.width=Math.floor(E*Xt),e.height=Math.floor(tt*Xt),nt===!0&&(e.style.width=E+"px",e.style.height=tt+"px"),$!==null&&$.setSize(e.width,e.height),this.setViewport(0,0,E,tt)},this.getDrawingBufferSize=function(E){return E.set(Se*Xt,Ue*Xt).floor()},this.setDrawingBufferSize=function(E,tt,nt){Se=E,Ue=tt,Xt=nt,e.width=Math.floor(E*nt),e.height=Math.floor(tt*nt),this.setViewport(0,0,E,tt)},this.setEffects=function(E){if(R===wi){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let tt=0;tt<E.length;tt++)if(E[tt].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Ut)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,tt,nt,ct){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,tt,nt,ct),Qt.viewport(Ut.copy(Fe).multiplyScalar(nn()).round())},this.getScissor=function(E){return E.copy(on)},this.setScissor=function(E,tt,nt,ct){E.isVector4?on.set(E.x,E.y,E.z,E.w):on.set(E,tt,nt,ct),Qt.scissor(Me.copy(on).multiplyScalar(nn()).round())},this.getScissorTest=function(){return dn},this.setScissorTest=function(E){Qt.setScissorTest(dn=E)},this.setOpaqueSort=function(E){Ve=E},this.setTransparentSort=function(E){Dn=E},this.getClearColor=function(E){return E.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(E=!0,tt=!0,nt=!0){let ct=0;if(E){let at=!1;if(Lt!==null){let qt=Lt.texture.format;at=m.has(qt)}if(at){let qt=Lt.texture.type,Te=p.has(qt),Wt=J.getClearColor(),de=J.getClearAlpha(),Le=Wt.r,je=Wt.g,ln=Wt.b;Te?(M[0]=Le,M[1]=je,M[2]=ln,M[3]=de,et.clearBufferuiv(et.COLOR,0,M)):(I[0]=Le,I[1]=je,I[2]=ln,I[3]=de,et.clearBufferiv(et.COLOR,0,I))}else ct|=et.COLOR_BUFFER_BIT}tt&&(ct|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(ct|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&et.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),it=E},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",T,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),J.dispose(),ae.dispose(),wt.dispose(),Je.dispose(),zt.dispose(),O.dispose(),Vt.dispose(),ut.dispose(),Kt.dispose(),Ie.dispose(),Ct.dispose(),It.dispose(),It.removeEventListener("sessionstart",ua),It.removeEventListener("sessionend",no),gs.stop()};function le(E){E.preventDefault(),Fh("WebGLRenderer: Context Lost."),Q=!0}function T(){Fh("WebGLRenderer: Context Restored."),Q=!1;let E=kn.autoReset,tt=ee.enabled,nt=ee.autoUpdate,ct=ee.needsUpdate,at=ee.type;sn(),kn.autoReset=E,ee.enabled=tt,ee.autoUpdate=nt,ee.needsUpdate=ct,ee.type=at}function Ht(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function En(E){let tt=E.target;tt.removeEventListener("dispose",En),Yn(tt)}function Yn(E){ss(E),zt.remove(E)}function ss(E){let tt=zt.get(E).programs;tt!==void 0&&(tt.forEach(function(nt){Ct.releaseProgram(nt)}),E.isShaderMaterial&&Ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,tt,nt,ct,at,qt){tt===null&&(tt=cn);let Te=at.isMesh&&at.matrixWorld.determinantAffine()<0,Wt=_i(E,tt,nt,ct,at);Qt.setMaterial(ct,Te);let de=nt.index,Le=1;if(ct.wireframe===!0){if(de=ut.getWireframeAttribute(nt),de===void 0)return;Le=2}let je=nt.drawRange,ln=nt.attributes.position,we=je.start*Le,mn=(je.start+je.count)*Le;qt!==null&&(we=Math.max(we,qt.start*Le),mn=Math.min(mn,(qt.start+qt.count)*Le)),de!==null?(we=Math.max(we,0),mn=Math.min(mn,de.count)):ln!=null&&(we=Math.max(we,0),mn=Math.min(mn,ln.count));let Zn=mn-we;if(Zn<0||Zn===1/0)return;Kt.setup(at,ct,Wt,nt,de);let wn,In=St;if(de!==null&&(wn=S.get(de),In=se,In.setIndex(wn)),at.isMesh)ct.wireframe===!0?(Qt.setLineWidth(ct.wireframeLinewidth*nn()),In.setMode(et.LINES)):In.setMode(et.TRIANGLES);else if(at.isLine){let ei=ct.linewidth;ei===void 0&&(ei=1),Qt.setLineWidth(ei*nn()),at.isLineSegments?In.setMode(et.LINES):at.isLineLoop?In.setMode(et.LINE_LOOP):In.setMode(et.LINE_STRIP)}else at.isPoints?In.setMode(et.POINTS):at.isSprite&&In.setMode(et.TRIANGLES);if(at.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))In.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let ei=at._multiDrawStarts,Ce=at._multiDrawCounts,ni=at._multiDrawCount,fn=de?S.get(de).bytesPerElement:1,hi=zt.get(ct).currentProgram.getUniforms();for(let Jn=0;Jn<ni;Jn++)hi.setValue(et,"_gl_DrawID",Jn),In.render(ei[Jn]/fn,Ce[Jn])}else if(at.isInstancedMesh)In.renderInstances(we,Zn,at.count);else if(nt.isInstancedBufferGeometry){let ei=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ce=Math.min(nt.instanceCount,ei);In.renderInstances(we,Zn,Ce)}else In.render(we,Zn)};function ca(E,tt,nt,ct){it!==null&&E.isNodeMaterial&&it.setObject(ct,E),ie===!0&&Tt.setState(E,nt,!1),E.transparent===!0&&E.side===Si&&E.forceSinglePass===!1?(E.side=Mi,E.needsUpdate=!0,os(E,tt,ct),E.side=Xs,E.needsUpdate=!0,os(E,tt,ct),E.side=Si):os(E,tt,ct)}this.compile=function(E,tt,nt=null){nt===null&&(nt=E),it!==null&&it.renderStart(E,tt,nt),N=wt.get(nt),N.init(tt),A.push(N),nt.traverseVisible(function(at){at.isLight&&at.layers.test(tt.layers)&&(N.pushLight(at),at.castShadow&&N.pushShadow(at))}),E!==nt&&E.traverseVisible(function(at){at.isLight&&at.layers.test(tt.layers)&&(N.pushLight(at),at.castShadow&&N.pushShadow(at))}),N.setupLights(),it!==null&&it.updateLights(N.state.lightsArray),_e=this.localClippingEnabled,ie=Tt.init(this.clippingPlanes,_e),ie===!0&&Tt.setGlobalState(this.clippingPlanes,tt),it!==null&&ee.render(N.state.shadowsArray,nt,tt);let ct=new Set;return E.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let qt=at.material;if(qt)if(Array.isArray(qt))for(let Te=0;Te<qt.length;Te++){let Wt=qt[Te];ca(Wt,nt,tt,at),ct.add(Wt)}else ca(qt,nt,tt,at),ct.add(qt)}),N=A.pop(),it!==null&&it.renderEnd(),ct},this.compileAsync=function(E,tt,nt=null){let ct=this.compile(E,tt,nt);return new Promise(at=>{function qt(){if(ct.forEach(function(Te){let de=zt.get(Te).currentProgram;(de===void 0||de.isReady())&&ct.delete(Te)}),ct.size===0){at(E);return}setTimeout(qt,10)}Dt.get("KHR_parallel_shader_compile")!==null?qt():setTimeout(qt,10)})};let oi=null;function ha(E){oi&&oi(E)}function ua(){gs.stop()}function no(){gs.start()}let gs=new pf;gs.setAnimationLoop(ha),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(E){oi=E,It.setAnimationLoop(E),E===null?gs.stop():gs.start()},It.addEventListener("sessionstart",ua),It.addEventListener("sessionend",no),this.render=function(E,tt){if(tt!==void 0&&tt.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;it!==null&&it.renderStart(E,tt);let nt=It.enabled===!0&&It.isPresenting===!0,ct=$!==null&&(Lt===null||nt)&&$.begin(V,Lt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(tt),tt=It.getCamera()),E.isScene===!0&&E.onBeforeRender(V,E,tt,Lt),N=wt.get(E,A.length),N.init(tt),N.state.textureUnits=Je.getTextureUnits(),A.push(N),he.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?re.setFromArrayCamera(tt):Pt.setFromProjectionMatrix(he,Wi,tt.reversedDepth),_e=this.localClippingEnabled,ie=Tt.init(this.clippingPlanes,_e),F=ae.get(E,x.length),F.init(),x.push(F),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let Te=V.xr.getDepthSensingMesh();Te!==null&&Ai(Te,tt,-1/0,V.sortObjects)}Ai(E,tt,0,V.sortObjects),F.finish(),it!==null&&it.updateLights(N.state.lightsArray),V.sortObjects===!0&&F.sort(Ve,Dn),_n=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,_n&&J.addToRenderList(F,E),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Tt.beginShadows();let at=N.state.shadowsArray;if(ee.render(at,E,tt),ie===!0&&Tt.endShadows(),(ct&&$.hasRenderPass())===!1){let Te=F.opaque,Wt=F.transmissive;if(N.setupLights(),tt.isArrayCamera){let de=tt.cameras;if(Wt.length>0)for(let Le=0,je=de.length;Le<je;Le++){let ln=de[Le];da(Te,Wt,E,ln)}_n&&J.render(E);for(let Le=0,je=de.length;Le<je;Le++){let ln=de[Le];ur(F,E,ln,ln.viewport)}}else Wt.length>0&&da(Te,Wt,E,tt),_n&&J.render(E),ur(F,E,tt)}Lt!==null&&ht===0&&(Je.updateMultisampleRenderTarget(Lt),Je.updateRenderTargetMipmap(Lt)),ct&&$.end(V),E.isScene===!0&&E.onAfterRender(V,E,tt),Kt.resetDefaultState(),yt=-1,Rt=null,A.pop(),A.length>0?(N=A[A.length-1],Je.setTextureUnits(N.state.textureUnits),ie===!0&&Tt.setGlobalState(V.clippingPlanes,N.state.camera)):N=null,x.pop(),x.length>0?F=x[x.length-1]:F=null,it!==null&&it.renderEnd()};function Ai(E,tt,nt,ct){if(E.visible===!1)return;if(E.layers.test(tt.layers)){if(E.isGroup)nt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(tt);else if(E.isLight)N.pushLight(E),E.castShadow&&N.pushShadow(E);else if(E.isSprite){let Te=tt.isArrayCamera?re:Pt;if(!E.frustumCulled||E.intersectsFrustum(Te)){ct&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(he);let Wt=Vt.update(E),de=E.material;de.visible&&F.push(E,Wt,de,nt,Ne.z,null,tt)}}else if(E.isMesh||E.isLine||E.isPoints){let Te=tt.isArrayCamera?re:Pt;if(!E.frustumCulled||E.intersectsFrustum(Te)){let Wt=Vt.update(E),de=E.material;if(ct&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Ne.copy(Wt.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(he)),Array.isArray(de)){let Le=Wt.groups;for(let je=0,ln=Le.length;je<ln;je++){let we=Le[je],mn=de[we.materialIndex];mn&&mn.visible&&F.push(E,Wt,mn,nt,Ne.z,we,tt)}}else de.visible&&F.push(E,Wt,de,nt,Ne.z,null,tt)}}}let qt=E.children;for(let Te=0,Wt=qt.length;Te<Wt;Te++)Ai(qt[Te],tt,nt,ct)}function ur(E,tt,nt,ct){let{opaque:at,transmissive:qt,transparent:Te}=E;N.setupLightsView(nt),ie===!0&&Tt.setGlobalState(V.clippingPlanes,nt),ct&&Qt.viewport(Ut.copy(ct)),at.length>0&&rs(at,tt,nt),qt.length>0&&rs(qt,tt,nt),Te.length>0&&rs(Te,tt,nt),Qt.buffers.depth.setTest(!0),Qt.buffers.depth.setMask(!0),Qt.buffers.color.setMask(!0),Qt.setPolygonOffset(!1)}function da(E,tt,nt,ct){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[ct.id]===void 0){let we=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[ct.id]=new Ui(1,1,{generateMipmaps:!0,type:we?ns:wi,minFilter:ts,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let qt=N.state.transmissionRenderTarget[ct.id],Te=ct.viewport||Ut;qt.setSize(Te.z*V.transmissionResolutionScale,Te.w*V.transmissionResolutionScale);let Wt=V.getRenderTarget(),de=V.getActiveCubeFace(),Le=V.getActiveMipmapLevel();V.setRenderTarget(qt),V.getClearColor(bt),ue=V.getClearAlpha(),ue<1&&V.setClearColor(16777215,.5),V.clear(),_n&&J.render(nt);let je=V.toneMapping;V.toneMapping=fs;let ln=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),N.setupLightsView(ct),ie===!0&&Tt.setGlobalState(V.clippingPlanes,ct),rs(E,nt,ct),Je.updateMultisampleRenderTarget(qt),Je.updateRenderTargetMipmap(qt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let mn=0,Zn=tt.length;mn<Zn;mn++){let wn=tt[mn],{object:In,geometry:ei,material:Ce,group:ni}=wn;if(Ce.side===Si&&In.layers.test(ct.layers)){let fn=Ce.side;Ce.side=Mi,Ce.needsUpdate=!0,gi(In,nt,ct,ei,Ce,ni),Ce.side=fn,Ce.needsUpdate=!0,we=!0}}we===!0&&(Je.updateMultisampleRenderTarget(qt),Je.updateRenderTargetMipmap(qt))}V.setRenderTarget(Wt,de,Le),V.setClearColor(bt,ue),ln!==void 0&&(ct.viewport=ln),V.toneMapping=je}function rs(E,tt,nt){let ct=tt.isScene===!0?tt.overrideMaterial:null;for(let at=0,qt=E.length;at<qt;at++){let Te=E[at],{object:Wt,geometry:de,group:Le}=Te,je=Te.material;je.allowOverride===!0&&ct!==null&&(je=ct),Wt.layers.test(nt.layers)&&gi(Wt,tt,nt,de,je,Le)}}function gi(E,tt,nt,ct,at,qt){it!==null&&at.isNodeMaterial&&it.setObject(E,at),E.onBeforeRender(V,tt,nt,ct,at,qt),E.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),at.onBeforeRender(V,tt,nt,ct,E,qt),at.transparent===!0&&at.side===Si&&at.forceSinglePass===!1?(at.side=Mi,at.needsUpdate=!0,V.renderBufferDirect(nt,tt,ct,at,E,qt),at.side=Xs,at.needsUpdate=!0,V.renderBufferDirect(nt,tt,ct,at,E,qt),at.side=Si):V.renderBufferDirect(nt,tt,ct,at,E,qt),E.onAfterRender(V,tt,nt,ct,at,qt)}function dr(E){let tt=0;for(let nt of E)nt.texture!==null&&tt++;return tt}function os(E,tt,nt){tt.isScene!==!0&&(tt=cn);let ct=zt.get(E),at=N.state.lights,qt=N.state.shadowsArray,Te=at.state.version,Wt=Ct.getParameters(E,at.state,qt,tt,nt,N.state.lightProbeGridArray),de=Ct.getProgramCacheKey(Wt),Le=ct.programs;ct.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?tt.environment:null,ct.fog=tt.fog;let je=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ct.envMap=O.get(E.envMap||ct.environment,je),ct.envMapRotation=ct.environment!==null&&E.envMap===null?tt.environmentRotation:E.envMapRotation,Le===void 0&&(E.addEventListener("dispose",En),Le=new Map,ct.programs=Le,ct.programVariants=new Map);let ln=Le.get(de);if(ln!==void 0){if(ct.currentProgram===ln&&ct.lightsStateVersion===Te)return Ys(E,Wt),ln}else Wt.uniforms=Ct.getUniforms(E),it!==null&&E.isNodeMaterial&&it.build(E,nt,Wt),E.onBeforeCompile(Wt,V),ln=Ct.acquireProgram(Wt,de),Le.set(de,ln),ct.uniforms=Wt.uniforms;let we=ct.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=Tt.uniform),Ys(E,Wt),ct.needsLights=as(E),ct.lightsStateVersion=Te,ct.needsLights&&(we.ambientLightColor.value=at.state.ambient,we.lightProbe.value=at.state.probe,we.sunLights.value=at.state.sun,we.sunLightShadows.value=at.state.sunShadow,we.directionalLights.value=at.state.directional,we.directionalLightShadows.value=at.state.directionalShadow,we.spotLights.value=at.state.spot,we.spotLightShadows.value=at.state.spotShadow,we.rectAreaLights.value=at.state.rectArea,we.ltc_1.value=at.state.rectAreaLTC1,we.ltc_2.value=at.state.rectAreaLTC2,we.pointLights.value=at.state.point,we.pointLightShadows.value=at.state.pointShadow,we.hemisphereLights.value=at.state.hemi,we.sunShadowMatrix.value=at.state.sunShadowMatrix,we.sunShadowCascade.value=at.state.sunShadowCascade,we.directionalShadowMatrix.value=at.state.directionalShadowMatrix,we.spotLightMatrix.value=at.state.spotLightMatrix,we.spotLightMap.value=at.state.spotLightMap,we.pointShadowMatrix.value=at.state.pointShadowMatrix),ct.numLightProbeGrids=dr(N.state.lightProbeGridArray),ct.currentProgram=ln,ct.uniformsList=null,ln}function fa(E,tt,nt,ct,at){let qt=zt.get(E),Te=qt.currentProgram.id+","+ct+","+at,Wt=qt.programVariants.get(Te);return Wt===void 0?(Wt=os(E,tt,nt),qt.programVariants.set(Te,Wt)):(qt.currentProgram=Wt,qt.uniformsList=null,qt.outputColorSpace=ct,qt.toneMapping=at),Wt}function pa(E){if(E.uniformsList===null){let tt=E.currentProgram.getUniforms();E.uniformsList=Qr.seqWithValue(tt.seq,E.uniforms)}return E.uniformsList}function Ys(E,tt){let nt=zt.get(E);nt.outputColorSpace=tt.outputColorSpace,nt.batching=tt.batching,nt.batchingColor=tt.batchingColor,nt.instancing=tt.instancing,nt.instancingColor=tt.instancingColor,nt.instancingMorph=tt.instancingMorph,nt.skinning=tt.skinning,nt.morphTargets=tt.morphTargets,nt.morphNormals=tt.morphNormals,nt.morphColors=tt.morphColors,nt.morphTargetsCount=tt.morphTargetsCount,nt.numClippingPlanes=tt.numClippingPlanes,nt.numIntersection=tt.numClipIntersection,nt.vertexAlphas=tt.vertexAlphas,nt.vertexTangents=tt.vertexTangents,nt.toneMapping=tt.toneMapping}function _i(E,tt,nt,ct,at){tt.isScene!==!0&&(tt=cn),Je.resetTextureUnits();let qt=tt.fog,Te=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?tt.environment:null,Wt=Lt===null?V.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:yn.workingColorSpace,de=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,Le=O.get(ct.envMap||Te,de),je=ct.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ln=!!nt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),we=!!nt.morphAttributes.position,mn=!!nt.morphAttributes.normal,Zn=!!nt.morphAttributes.color,wn=fs;ct.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(wn=V.toneMapping);let In=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ei=In!==void 0?In.length:0,Ce=zt.get(ct),ni=N.state.lights;if(ie===!0&&(_e===!0||E!==Rt)){let Mn=E===Rt&&ct.id===yt;Tt.setState(ct,E,Mn)}let fn=!1,hi=!1;ct.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==ni.state.version||at.isBatchedMesh&&Ce.batching===!1||!at.isBatchedMesh&&Ce.batching===!0||at.isBatchedMesh&&Ce.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Ce.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Ce.instancing===!1||!at.isInstancedMesh&&Ce.instancing===!0||at.isSkinnedMesh&&Ce.skinning===!1||!at.isSkinnedMesh&&Ce.skinning===!0||at.isInstancedMesh&&Ce.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Ce.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Ce.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Ce.instancingMorph===!1&&at.morphTexture!==null||Ce.envMap!==Le||ct.fog===!0&&Ce.fog!==qt||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Tt.numPlanes||Ce.numIntersection!==Tt.numIntersection)||Ce.vertexAlphas!==je||Ce.vertexTangents!==ln||Ce.morphTargets!==we||Ce.morphNormals!==mn||Ce.morphColors!==Zn||Ce.morphTargetsCount!==ei||Ce.numLightProbeGrids!==dr(N.state.lightProbeGridArray)?fn=!0:(Ce.outputColorSpace!==Wt||Ce.toneMapping!==wn)&&(hi=!0):(fn=!0,Ce.__version=ct.version);let Jn=Ce.currentProgram;(fn===!0||hi===!0)&&(Jn=hi===!0?fa(ct,tt,at,Wt,wn):os(ct,tt,at),it&&ct.isNodeMaterial&&it.onUpdateProgram(ct,Jn,Ce));let fe=!1,ls=!1,Ji=!1,xn=Jn.getUniforms(),We=Ce.uniforms;if(Qt.useProgram(Jn.program)&&(fe=!0,ls=!0,Ji=!0),ct.id!==yt&&(yt=ct.id,ls=!0),fe||Rt!==E){Qt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xn.setValue(et,"projectionMatrix",E.projectionMatrix),xn.setValue(et,"viewMatrix",E.matrixWorldInverse);let Un=xn.map.cameraPosition;Un!==void 0&&Un.setValue(et,en.setFromMatrixPosition(E.matrixWorld)),oe.logarithmicDepthBuffer&&xn.setValue(et,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&xn.setValue(et,"isOrthographic",E.isOrthographicCamera===!0),Rt!==E&&(Rt=E,ls=!0,Ji=!0)}if(Ce.needsLights&&(ni.state.sunShadowMap.length>0&&xn.setValue(et,"sunShadowMap",ni.state.sunShadowMap,Je),ni.state.directionalShadowMap.length>0&&xn.setValue(et,"directionalShadowMap",ni.state.directionalShadowMap,Je),ni.state.spotShadowMap.length>0&&xn.setValue(et,"spotShadowMap",ni.state.spotShadowMap,Je),ni.state.pointShadowMap.length>0&&xn.setValue(et,"pointShadowMap",ni.state.pointShadowMap,Je)),at.isSkinnedMesh){xn.setOptional(et,at,"bindMatrix"),xn.setOptional(et,at,"bindMatrixInverse");let Mn=at.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),xn.setValue(et,"boneTexture",Mn.boneTexture,Je))}at.isBatchedMesh&&(xn.setOptional(et,at,"batchingTexture"),xn.setValue(et,"batchingTexture",at._matricesTexture,Je),xn.setOptional(et,at,"batchingIdTexture"),xn.setValue(et,"batchingIdTexture",at._indirectTexture,Je),xn.setOptional(et,at,"batchingColorTexture"),at._colorsTexture!==null&&xn.setValue(et,"batchingColorTexture",at._colorsTexture,Je));let bi=nt.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&At.update(at,nt,Jn),(ls||Ce.receiveShadow!==at.receiveShadow)&&(Ce.receiveShadow=at.receiveShadow,xn.setValue(et,"receiveShadow",at.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&tt.environment!==null&&(We.envMapIntensity.value=tt.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=_1()),ls){if(xn.setValue(et,"toneMappingExposure",V.toneMappingExposure),Ce.needsLights&&fr(We,Ji),qt&&ct.fog===!0&&te.refreshFogUniforms(We,qt),te.refreshMaterialUniforms(We,ct,Xt,Ue,N.state.transmissionRenderTarget[E.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Mn=y,Un=0;for(let Ri of N.state.lightProbeGridArray)Ri.texture!==null&&(Mn.textures[Un]=Ri.texture,Mn.min[Un]=Ri.boundingBox.min,Mn.max[Un]=Ri.boundingBox.max,Mn.resolution[Un]=Ri.resolution,Un++);for(let Ri in Mn)Mn[Ri].length=Un;We.probesSH.value=Mn.textures,We.probesMin.value=Mn.min,We.probesMax.value=Mn.max,We.probesResolution.value=Mn.resolution}Qr.upload(et,pa(Ce),We,Je)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Qr.upload(et,pa(Ce),We,Je),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&xn.setValue(et,"center",at.center),xn.setValue(et,"modelViewMatrix",at.modelViewMatrix),xn.setValue(et,"normalMatrix",at.normalMatrix),xn.setValue(et,"modelMatrix",at.matrixWorld),ct.uniformsGroups!==void 0){let Mn=ct.uniformsGroups;for(let Un=0,Ri=Mn.length;Un<Ri;Un++){let pr=Mn[Un];Ie.update(pr,Jn),Ie.bind(pr,Jn)}}return Jn}function fr(E,tt){E.ambientLightColor.needsUpdate=tt,E.lightProbe.needsUpdate=tt,E.sunLights.needsUpdate=tt,E.sunLightShadows.needsUpdate=tt,E.directionalLights.needsUpdate=tt,E.directionalLightShadows.needsUpdate=tt,E.pointLights.needsUpdate=tt,E.pointLightShadows.needsUpdate=tt,E.spotLights.needsUpdate=tt,E.spotLightShadows.needsUpdate=tt,E.rectAreaLights.needsUpdate=tt,E.hemisphereLights.needsUpdate=tt}function as(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return vt},this.getActiveMipmapLevel=function(){return ht},this.getRenderTarget=function(){return Lt},this.setRenderTargetTextures=function(E,tt,nt){let ct=zt.get(E);ct.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),zt.get(E.texture).__webglTexture=tt,zt.get(E.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:nt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,tt){let nt=zt.get(E);nt.__webglFramebuffer=tt,nt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(E,tt=0,nt=0){Lt=E,vt=tt,ht=nt;let ct=null,at=!1,qt=!1;if(E){let Wt=zt.get(E);if(Wt.__useDefaultFramebuffer!==void 0){Qt.bindFramebuffer(et.FRAMEBUFFER,Wt.__webglFramebuffer),Ut.copy(E.viewport),Me.copy(E.scissor),ze=E.scissorTest,Qt.viewport(Ut),Qt.scissor(Me),Qt.setScissorTest(ze),yt=-1;return}else if(Wt.__webglFramebuffer===void 0)Je.setupRenderTarget(E);else if(Wt.__hasExternalTextures)Je.rebindTextures(E,zt.get(E.texture).__webglTexture,zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let je=E.depthTexture;if(Wt.__boundDepthTexture!==je){if(je!==null&&zt.has(je)&&(E.width!==je.image.width||E.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(E)}}let de=E.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(qt=!0);let Le=zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Le[tt])?ct=Le[tt][nt]:ct=Le[tt],at=!0):E.samples>0&&Je.useMultisampledRTT(E)===!1?ct=zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Le)?ct=Le[nt]:ct=Le,Ut.copy(E.viewport),Me.copy(E.scissor),ze=E.scissorTest}else Ut.copy(Fe).multiplyScalar(Xt).floor(),Me.copy(on).multiplyScalar(Xt).floor(),ze=dn;if(nt!==0&&(ct=mt),Qt.bindFramebuffer(et.FRAMEBUFFER,ct)&&Qt.drawBuffers(E,ct),Qt.viewport(Ut),Qt.scissor(Me),Qt.setScissorTest(ze),at){let Wt=zt.get(E.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Wt.__webglTexture,nt)}else if(qt){let Wt=tt;for(let de=0;de<E.textures.length;de++){let Le=zt.get(E.textures[de]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+de,Le.__webglTexture,nt,Wt)}}else if(E!==null&&nt!==0){let Wt=zt.get(E.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Wt.__webglTexture,nt)}yt=-1};function Kn(E){let tt=zt.get(E);return(tt.__readFormat!==E.format||tt.__readType!==E.type)&&(tt.__readFormat=E.format,tt.__readType=E.type,tt.__formatReadable=oe.textureFormatReadable(E.format),tt.__typeReadable=oe.textureTypeReadable(E.type)),tt}this.readRenderTargetPixels=function(E,tt,nt,ct,at,qt,Te,Wt=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(de=de[Te],Array.isArray(de)&&(de=de[0])),de){Qt.bindFramebuffer(et.FRAMEBUFFER,de);try{let Le=E.textures[Wt],je=Le.format,ln=Le.type;E.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Wt);let we=Kn(Le);if(we.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=E.width-ct&&nt>=0&&nt<=E.height-at&&et.readPixels(tt,nt,ct,at,Jt.convert(je),Jt.convert(ln),qt)}finally{let Le=Lt!==null?zt.get(Lt).__webglFramebuffer:null;Qt.bindFramebuffer(et.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(E,tt,nt,ct,at,qt,Te,Wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(de=de[Te],Array.isArray(de)&&(de=de[0])),de)if(tt>=0&&tt<=E.width-ct&&nt>=0&&nt<=E.height-at){Qt.bindFramebuffer(et.FRAMEBUFFER,de);let Le=E.textures[Wt],je=Le.format,ln=Le.type;E.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Wt);let we=Kn(Le);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,mn),et.bufferData(et.PIXEL_PACK_BUFFER,qt.byteLength,et.STREAM_READ),et.readPixels(tt,nt,ct,at,Jt.convert(je),Jt.convert(ln),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);let Zn=Lt!==null?zt.get(Lt).__webglFramebuffer:null;Qt.bindFramebuffer(et.FRAMEBUFFER,Zn);let wn=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Nd(et,wn,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,mn),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,qt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(mn),et.deleteSync(wn),qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,tt=null,nt=0){let ct=Math.pow(2,-nt),at=Math.floor(E.image.width*ct),qt=Math.floor(E.image.height*ct),Te=tt!==null?tt.x:0,Wt=tt!==null?tt.y:0;Je.setTexture2D(E,0),et.copyTexSubImage2D(et.TEXTURE_2D,nt,0,0,Te,Wt,at,qt),Qt.unbindTexture()},this.copyTextureToTexture=function(E,tt,nt=null,ct=null,at=0,qt=0){let Te,Wt,de,Le,je,ln,we,mn,Zn,wn=E.isCompressedTexture?E.mipmaps[qt]:E.image;if(nt!==null)Te=nt.max.x-nt.min.x,Wt=nt.max.y-nt.min.y,de=nt.isBox3?nt.max.z-nt.min.z:1,Le=nt.min.x,je=nt.min.y,ln=nt.isBox3?nt.min.z:0;else{let xn=Math.pow(2,-at);Te=Math.floor(wn.width*xn),Wt=Math.floor(wn.height*xn),E.isDataArrayTexture?de=wn.depth:E.isData3DTexture?de=Math.floor(wn.depth*xn):de=1,Le=0,je=0,ln=0}ct!==null?(we=ct.x,mn=ct.y,Zn=ct.z):(we=0,mn=0,Zn=0);let In=Jt.convert(tt.format),ei=Jt.convert(tt.type),Ce;tt.isData3DTexture?(Je.setTexture3D(tt,0),Ce=et.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(Je.setTexture2DArray(tt,0),Ce=et.TEXTURE_2D_ARRAY):(Je.setTexture2D(tt,0),Ce=et.TEXTURE_2D),Qt.activeTexture(et.TEXTURE0),Qt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,tt.flipY),Qt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),Qt.pixelStorei(et.UNPACK_ALIGNMENT,tt.unpackAlignment);let ni=Qt.getParameter(et.UNPACK_ROW_LENGTH),fn=Qt.getParameter(et.UNPACK_IMAGE_HEIGHT),hi=Qt.getParameter(et.UNPACK_SKIP_PIXELS),Jn=Qt.getParameter(et.UNPACK_SKIP_ROWS),fe=Qt.getParameter(et.UNPACK_SKIP_IMAGES);Qt.pixelStorei(et.UNPACK_ROW_LENGTH,wn.width),Qt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,wn.height),Qt.pixelStorei(et.UNPACK_SKIP_PIXELS,Le),Qt.pixelStorei(et.UNPACK_SKIP_ROWS,je),Qt.pixelStorei(et.UNPACK_SKIP_IMAGES,ln);let ls=E.isDataArrayTexture||E.isData3DTexture,Ji=tt.isDataArrayTexture||tt.isData3DTexture;if(E.isDepthTexture){let xn=zt.get(E),We=zt.get(tt),bi=zt.get(xn.__renderTarget),Mn=zt.get(We.__renderTarget);Qt.bindFramebuffer(et.READ_FRAMEBUFFER,bi.__webglFramebuffer),Qt.bindFramebuffer(et.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let Un=0;Un<de;Un++)ls&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,zt.get(E).__webglTexture,at,ln+Un),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,zt.get(tt).__webglTexture,qt,Zn+Un)),et.blitFramebuffer(Le,je,Le+Te,je+Wt,we,mn,we+Te,mn+Wt,et.DEPTH_BUFFER_BIT,et.NEAREST);Qt.bindFramebuffer(et.READ_FRAMEBUFFER,null),Qt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(at!==0||E.isRenderTargetTexture||zt.has(E)){let xn=zt.get(E),We=zt.get(tt);Qt.bindFramebuffer(et.READ_FRAMEBUFFER,K),Qt.bindFramebuffer(et.DRAW_FRAMEBUFFER,dt);for(let bi=0;bi<de;bi++)ls?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,xn.__webglTexture,at,ln+bi):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,xn.__webglTexture,at),Ji?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,We.__webglTexture,qt,Zn+bi):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,We.__webglTexture,qt),at!==0?et.blitFramebuffer(Le,je,Le+Te,je+Wt,we,mn,we+Te,mn+Wt,et.COLOR_BUFFER_BIT,et.NEAREST):Ji?et.copyTexSubImage3D(Ce,qt,we,mn,Zn+bi,Le,je,Te,Wt):et.copyTexSubImage2D(Ce,qt,we,mn,Le,je,Te,Wt);Qt.bindFramebuffer(et.READ_FRAMEBUFFER,null),Qt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Ji?E.isDataTexture||E.isData3DTexture?et.texSubImage3D(Ce,qt,we,mn,Zn,Te,Wt,de,In,ei,wn.data):tt.isCompressedArrayTexture?et.compressedTexSubImage3D(Ce,qt,we,mn,Zn,Te,Wt,de,In,wn.data):et.texSubImage3D(Ce,qt,we,mn,Zn,Te,Wt,de,In,ei,wn):E.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,qt,we,mn,Te,Wt,In,ei,wn.data):E.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,qt,we,mn,wn.width,wn.height,In,wn.data):et.texSubImage2D(et.TEXTURE_2D,qt,we,mn,Te,Wt,In,ei,wn);Qt.pixelStorei(et.UNPACK_ROW_LENGTH,ni),Qt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,fn),Qt.pixelStorei(et.UNPACK_SKIP_PIXELS,hi),Qt.pixelStorei(et.UNPACK_SKIP_ROWS,Jn),Qt.pixelStorei(et.UNPACK_SKIP_IMAGES,fe),qt===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&et.generateMipmap(Ce),Qt.unbindTexture()},this.initRenderTarget=function(E){zt.get(E).__webglFramebuffer===void 0&&Je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Je.setTextureCube(E,0):E.isData3DTexture?Je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Je.setTexture2DArray(E,0):Je.setTexture2D(E,0),Qt.unbindTexture()},this.resetState=function(){vt=0,ht=0,Lt=null,Qt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(t),e.unpackColorSpace=yn._getUnpackColorSpace()}};var wf={type:"change"},nu={type:"start"},Af={type:"end"},vc=new kr,Tf=new Ni,v1=Math.cos(70*fc.DEG2RAD),ti=new X,Ti=2*Math.PI,An={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eu=1e-6,yc=class extends Jo{constructor(t,e=null){super(t,e),this.state=An.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new qn,this._lastTargetPosition=new X,this._quat=new qn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vs,this._sphericalDelta=new Vs,this._scale=1,this._panOffset=new X,this._rotateStart=new kt,this._rotateEnd=new kt,this._rotateDelta=new kt,this._panStart=new kt,this._panEnd=new kt,this._panDelta=new kt,this._dollyStart=new kt,this._dollyEnd=new kt,this._dollyDelta=new kt,this._dollyDirection=new X,this._mouse=new kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=M1.bind(this),this._onPointerDown=y1.bind(this),this._onPointerUp=S1.bind(this),this._onContextMenu=C1.bind(this),this._onMouseWheel=w1.bind(this),this._onKeyDown=T1.bind(this),this._onTouchStart=A1.bind(this),this._onTouchMove=R1.bind(this),this._onMouseDown=b1.bind(this),this._onMouseMove=E1.bind(this),this._interceptControlDown=P1.bind(this),this._interceptControlUp=I1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=An.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wf),this.update(),this.state=An.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ti.copy(e).sub(this.target),ti.applyQuaternion(this._quat),this._spherical.setFromVector3(ti),this.autoRotate&&this.state===An.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ti:n>Math.PI&&(n-=Ti),s<-Math.PI?s+=Ti:s>Math.PI&&(s-=Ti),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ti.setFromSpherical(this._spherical),ti.applyQuaternion(this._quatInverse),e.copy(this.target).add(ti),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ti.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ti.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vc.origin.copy(this.object.position),vc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vc.direction))<v1?this.object.lookAt(this.target):(Tf.setFromNormalAndCoplanarPoint(this.object.up,this.target),vc.intersectPlane(Tf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>eu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eu||this._lastTargetPosition.distanceToSquared(this.target)>eu?(this.dispatchEvent(wf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ti/60*this.autoRotateSpeed*t:Ti/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ti.setFromMatrixColumn(e,0),ti.multiplyScalar(-t),this._panOffset.add(ti)}_panUp(t,e){this.screenSpacePanning===!0?ti.setFromMatrixColumn(e,1):(ti.setFromMatrixColumn(e,0),ti.crossVectors(this.object.up,ti)),ti.multiplyScalar(t),this._panOffset.add(ti)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ti.copy(s).sub(this.target);let r=ti.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function y1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function M1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function S1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Af),this.state=An.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function b1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=An.DOLLY;break;case Gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=An.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=An.ROTATE}break;case Gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=An.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=An.PAN}break;default:this.state=An.NONE}this.state!==An.NONE&&this.dispatchEvent(nu)}function E1(i){switch(this.state){case An.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case An.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case An.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function w1(i){this.enabled===!1||this.enableZoom===!1||this.state!==An.NONE||(i.preventDefault(),this.dispatchEvent(nu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Af))}function T1(i){this.enabled!==!1&&this._handleKeyDown(i)}function A1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1){this.state=An.NONE;break}this._handleTouchStartRotate(i),this.state=An.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1){this.state=An.NONE;break}this._handleTouchStartPan(i),this.state=An.TOUCH_PAN;break;default:this.state=An.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=An.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=An.TOUCH_DOLLY_ROTATE;break;default:this.state=An.NONE}break;default:this.state=An.NONE}this.state!==An.NONE&&this.dispatchEvent(nu)}function R1(i){switch(this._trackPointer(i),this.state){case An.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case An.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case An.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case An.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=An.NONE}}function C1(i){this.enabled!==!1&&i.preventDefault()}function P1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function I1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zi(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let y=0;y<s;y++)r[3*y+0]=n.getX(y),r[3*y+1]=n.getY(y),r[3*y+2]=n.getZ(y)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let y=0;y<l;y++){let F=9*y,N=r[F+0],x=r[F+1],A=r[F+2],$=r[F+3],V=r[F+4],Q=r[F+5],it=r[F+6],mt=r[F+7],K=r[F+8],dt=it-$,vt=mt-V,ht=K-Q,Lt=N-$,yt=x-V,Rt=A-Q,Ut=vt*Rt-ht*yt,Me=ht*Lt-dt*Rt,ze=dt*yt-vt*Lt,bt=1/(Math.sqrt(Ut*Ut+Me*Me+ze*ze)||1);c[3*y+0]=Ut*bt,c[3*y+1]=Me*bt,c[3*y+2]=ze*bt}let h=new Int32Array(s),f=new Float64Array(s*3),u=1;for(;u<s*2;)u<<=1;let d=u-1,v=new Int32Array(u),R=0;for(let y=0;y<s;y++){let F=3*y,N=Math.trunc(r[F+0]*a),x=Math.trunc(r[F+1]*a),A=Math.trunc(r[F+2]*a),$=(Math.imul(N,73856093)^Math.imul(x,19349663)^Math.imul(A,83492791))&d;for(;;){let V=v[$];if(V===0){let it=3*R;f[it+0]=N,f[it+1]=x,f[it+2]=A,v[$]=R+1,h[y]=R++;break}let Q=3*(V-1);if(f[Q+0]===N&&f[Q+1]===x&&f[Q+2]===A){h[y]=V-1;break}$=$+1&d}}let m=new Int32Array(R+1);for(let y=0;y<s;y++)m[h[y]+1]++;for(let y=0;y<R;y++)m[y+1]+=m[y];let p=new Int32Array(s),M=m.slice(0,R);for(let y=0;y<l;y++){let F=3*y;p[M[h[F+0]]++]=y,p[M[h[F+1]]++]=y,p[M[h[F+2]]++]=y}let I=new Float32Array(s*3);for(let y=0;y<l;y++){let F=3*y,N=c[F+0],x=c[F+1],A=c[F+2];for(let $=0;$<3;$++){let V=F+$,Q=h[V],it=0,mt=0,K=0;for(let vt=m[Q],ht=m[Q+1];vt<ht;vt++){let Lt=3*p[vt],yt=c[Lt+0],Rt=c[Lt+1],Ut=c[Lt+2];N*yt+x*Rt+A*Ut>o&&(it+=yt,mt+=Rt,K+=Ut)}let dt=1/(Math.sqrt(it*it+mt*mt+K*K)||1);I[3*V+0]=it*dt,I[3*V+1]=mt*dt,I[3*V+2]=K*dt}}return e.setAttribute("normal",new Xn(I,3,!1)),e}var hr=document.getElementById("stage"),Rf=document.getElementById("msg"),Cf={r0:["\u4E0B\u306E\u5E83\u3055",3.2,2.4,4],rw:["\u304F\u3073\u308C\u306E\u7D30\u3055",2.8,1.8,3.6],hw:["\u304F\u3073\u308C\u306E\u9AD8\u3055",.7,.3,3],rt:["\u4E0A\u306E\u5E83\u3055",3.8,2.6,5],f1:["1.5\u968E\u306E\u9AD8\u3055",2.2,1.4,3.2],f2:["2\u968E\u306E\u9AD8\u3055",4.2,2.4,5.5],h:["\u88CF\u30C6\u30E9\u30B9\u306E\u9AD8\u3055",5.2,3.2,7],sw:["\u968E\u6BB5\u306E\u5E83\u3055",.9,.4,1.2,.02],sd:["\u968E\u6BB5\u306E\u5965\u884C\u304D",.31,.17,.39,.02],rp:["\u5186\u3044\u53F0\u306E\u5E83\u3055",1.7,1,2],ht:["\u9418\u697C\u306E\u9AD8\u3055",6.6,3.5,7.5]},ke={},L1=()=>{for(let i in Cf)ke[i]=Cf[i][1]};L1();try{let yt=function(_,g,b,P,C,z){let Z=g.elements,W=Math.floor(E(Z[12]*7.3,Z[13]*5.1,Z[14]*9.7)*64),B=_[0]==="w",q=K[B?"wood":_](W).map((D,U)=>U<2?D+(U&&B?.003:0)+.0015:D-(U===3&&B?.008:.003));return B?(q[0]=E(Z[14],Z[12],3),q[2]=Math.max(b,P,C)/3.4):_==="stone"&&W%2&&(q[0]+=q[2],q[2]*=-1),z&&(q[1]+=q[3],q[3]*=-1),[q,_==="slate"?1:_==="wood"?2:_==="woodx"?3:0]},Qt=function(_,g,b,P,C,z=0,Z=0){let W=b-g>=360,B=Math.max(2,Math.ceil((b-g)/4)),q=[P,..._===oe&&ke.hw>P+.01&&ke.hw<C-.01?[ke.hw]:[],C],D=[],U=(...w)=>{for(let k of w)D.push(...k)},H=w=>[z,w,Z],L=(w,k)=>{let[Y,j]=Dt(_(w),g+(b-g)*k/B);return[z+Y,w,Z+j]};for(let w=0;w<B;w++){for(let k=0;k<q.length-1;k++){let[Y,j]=[q[k],q[k+1]];U(L(Y,w),L(Y,w+1),L(j,w+1),L(Y,w),L(j,w+1),L(j,w))}U(H(C),L(C,w),L(C,w+1)),U(H(P),L(P,w+1),L(P,w))}if(!W)for(let w=0;w<q.length-1;w++){let[k,Y]=[q[w],q[w+1]];U(H(k),L(k,0),L(Y,0),H(k),L(Y,0),H(Y)),U(H(k),L(Y,B),L(k,B),H(k),H(Y),L(Y,B))}let G=new gn;return G.setAttribute("position",new Pe(D,3)),G.computeVertexNormals(),Zi(G,.35)},kn=function(_,g,b,P,C,z=96){let Z=[],W=(q,D)=>{let U=q%z*360/z,[H,L]=Dt(_(U),U);return[g+H,D,b+L]};for(let q=0;q<z;q++){let D=W(q,P),U=W(q+1,P),H=W(q+1,C),L=W(q,C);Z.push(...D,...U,...H,...D,...H,...L,g,C,b,...L,...H,g,P,b,...U,...D)}let B=new gn;return B.setAttribute("position",new Pe(Z,3)),B.computeVertexNormals(),Zi(B,.35)},ut=function(_,g,b,P,C,z){let Z=new hs(1,1,1,4,1),W=Z.attributes.position,B=S(1,1,1),q=B.attributes.position;for(let D=0;D<q.count;D++){let U=q.getY(D)>0;q.setXYZ(D,q.getX(D)*(U?b:_),U?z:C,q.getZ(D)*(U?P:g))}return Z.dispose(),B.computeVertexNormals(),B},Vt=function(_,g,b,P){let C=[-_/2,b,g/2],z=[_/2,b,g/2],Z=[0,b+P,g/2],W=[-_/2,b,-g/2],B=[_/2,b,-g/2],q=[0,b+P,-g/2],D=[C,z,Z,B,W,q,C,Z,q,C,q,W,z,B,q,z,q,Z,C,W,B,C,B,z].flat(),U=new gn;return U.setAttribute("position",new Pe(D,3)),U.computeVertexNormals(),U},ae=function(_,g,b,P,C,z,Z,W,B=0,q=0){for(let D of Z.r)zt(_,te(new Vo(b,D[1],6,W*Math.max(3,Math.ceil((C-P)/W/4)),(C-P)*_t),W,U=>[b+P,D[0]*9+_,U*3.7+1]),g===_e?he:g,U=>{U.rotation.set(-Math.PI/2,0,(P-90)*_t),U.position.set(B,z+D[0],q)});for(let D=0;D<=W;D++){let U=P+(C-P)*D/W,[H,L]=Dt(b,U);wt(_,B+H,z,q+L,U,Z)}},se=function(_,g,b,P,C){let z=Math.max(3,Math.ceil((P-b)/2.5)),Z=_.length,W=[],B=(U,H)=>{let L=b+(P-b)*U/z,[G,w]=_[H%Z],k=.005*nt(L*.35+H*3,w*9,g),[Y,j]=Dt(g+G+k,L);return[Y,C+w+k,j]},q=U=>{let[H,L]=Dt(g,b+(P-b)*U/z);return[H,C+_.reduce((G,w)=>G+w[1],0)/Z,L]};for(let U=0;U<Z;U++){for(let H=0;H<z;H++)W.push(...B(H,U),...B(H+1,U),...B(H+1,U+1),...B(H,U),...B(H+1,U+1),...B(H,U+1));W.push(...q(0),...B(0,U),...B(0,U+1),...q(z),...B(z,U+1),...B(z,U))}let D=new gn;return D.setAttribute("position",new Pe(W,3)),D.computeVertexNormals(),Zi(D,.45)},Jt=function(_,g,b,P,C){let z=g*(P-b)*_t,Z=Math.max(2,Math.round(z/1.28)),W=(P-b)/Z,B=Math.SQRT2,q=w=>{let k=O(w.map(([Y,j])=>[Y*B,j]),4);return k.rotateY(Math.PI/4),k},D=(w,k)=>{let Y=new Ts(w,St,k.length);k.forEach((j,st)=>Y.setMatrixAt(st,j)),Y.castShadow=Y.receiveShadow=!0,Y.userData.kit=1,Y.frustumCulled=!1,nn[_-1].add(Y)},U=(w,k=1)=>{let[Y,j]=Dt(g,w);return fe([Y,C,j],[0,w*_t]).multiply(new De().makeScale(k,1,k))},H=[],L=[],G=.09/g/_t;for(let w=0;w<=Z;w++)H.push(U(b+W*w));for(let w=0;w<Z;w++){let k=b+W*w+G,Y=b+W*(w+1)-G,j=Math.max(2,Math.round(g*(Y-k)*_t/.235));zt(_,se([[-.105,-.02],[.105,-.02],[.105,.08],[.082,.11],[-.082,.11],[-.105,.08]],g,k,Y,C),St),zt(_,se([[-.078,.52],[.078,.52],[.082,.55],[.112,.565],[.112,.605],[.088,.63],[-.088,.63],[-.112,.605],[-.112,.565],[-.082,.55]],g,k,Y,C),St);for(let st=0;st<j;st++){let rt=k+(Y-k)*(st+.5)/j;L.push(U(rt,1+.05*(E(rt,w,st)-.5)))}}D(q([[0,-.02],[.128,-.02],[.128,.1],[.104,.125],[.104,.6],[.118,.615],[.118,.638],[.142,.655],[.142,.705],[.118,.73],[0,.742]]),H),D(Je([[0,.1],[.06,.1],[.06,.135],[.04,.148],[.036,.162],[.052,.19],[.069,.235],[.067,.285],[.048,.345],[.032,.395],[.03,.43],[.045,.442],[.045,.458],[.033,.468],[.058,.485],[.058,.53],[0,.53]],14),L),D(Je([[0,.72],[.062,.72],[.062,.745],[.036,.758],[.036,.772],...[...Array(9)].map((w,k)=>{let Y=(-62+152*k/8)*_t;return[Math.max(0,.096*Math.cos(Y)),.858+.096*Math.sin(Y)]})],18),[H[0],H[Z]])},En=function(_,g,b){let P=Math.min(.03,Math.min(_,g,b)*.24),C=_/2,z=g/2,Z=b/2,W=[],B=(w,k,Y,j)=>[[w*(j===0?C:C-P),k*(j===1?z:z-P),Y*(j===2?Z:Z-P)]][0],q=(...w)=>{let k=new X(...w[1]).sub(new X(...w[0])).cross(new X(...w[2]).sub(new X(...w[0]))),Y=[0,1,2].map(j=>w[0][j]+w[1][j]+w[2][j]);k.x*Y[0]+k.y*Y[1]+k.z*Y[2]<0&&([w[1],w[2]]=[w[2],w[1]]),W.push(...w.flat())},D=(w,k,Y,j)=>{q(w,k,Y),q(w,Y,j)};for(let w of[1,-1]){D(B(w,-1,-1,0),B(w,1,-1,0),B(w,1,1,0),B(w,-1,1,0)),D(B(-1,w,-1,1),B(1,w,-1,1),B(1,w,1,1),B(-1,w,1,1)),D(B(-1,-1,w,2),B(1,-1,w,2),B(1,1,w,2),B(-1,1,w,2));for(let k of[1,-1]){D(B(w,k,-1,0),B(w,k,1,0),B(w,k,1,1),B(w,k,-1,1)),D(B(w,-1,k,0),B(w,1,k,0),B(w,1,k,2),B(w,-1,k,2)),D(B(-1,w,k,1),B(1,w,k,1),B(1,w,k,2),B(-1,w,k,2));for(let Y of[1,-1])q(B(w,k,Y,0),B(w,k,Y,1),B(w,k,Y,2))}}let U=[],H=Math.min(_,g,b)>.09?.013:.005,L=_*7+g*13+b*3;for(let w=0;w<W.length;w+=9){let k=[0,3,6].map(rt=>W.slice(w+rt,w+rt+3)),Y=new X(...k[1]).sub(new X(...k[0])).cross(new X(...k[2]).sub(new X(...k[0]))),j=[Math.abs(Y.x),Math.abs(Y.y),Math.abs(Y.z)],st=j.indexOf(Math.max(...j));for(let rt of k){let Mt=rt[0]/_+.5,xt=rt[1]/g+.5,Bt=rt[2]/b+.5;U.push(...st===2?[Mt,xt]:st===0?[Bt,xt]:[Mt,Bt])}}for(let w=0;w<W.length;w+=3){let[k,Y,j]=W.slice(w,w+3);for(let st=0;st<3;st++)W[w+st]+=H*nt(k*3.1+L+st*5,Y*3.1+st*3,j*3.1+L)}let G=new gn;return G.setAttribute("position",new Pe(W,3)),G.setAttribute("uv",new Pe(U,2)),G.computeVertexNormals(),G},oi=function(_,g,b,P,C,z,Z,W){if(J){T(),T();return}let B=Yn(g,.12),q=Yn(b,.05),D=Yn(P,.12),U=[B,q,D].map(rt=>rt.toFixed(2)).join("_"),H=_+"|"+U;Kt.has(U)||Kt.set(U,En(B,q,D)),sn.has(H)||sn.set(H,{l:_,key:U,m:[],c:[],t:[],k:[]});let L=new De().compose(new X(...C),ca.setFromEuler(ss.set(z[0],z[1],z[2]||0,"YXZ")),new X(g/B,b/q,P/D));W&&L.premultiply(W);let G=sn.get(H),[w,k]=yt(dt,L,g,b,P,vt);G.t.push(...w),G.k.push(ee||k),G.m.push(L);let Y=T(-.03,.03),j=T(-.035,.035),st=L.elements;G.c.push(dt[0]==="w"?dr(rs||os[Z]||"beam",st[12],st[13],st[14]).offsetHSL(0,Y*.6,j*.6):new ye(Z).offsetHSL(0,Y,j))},Ys=function(_,g,b,P,C,z,Z=1){let W=g.map(st=>new X(...st)),B=new X(...C),q=W.length,D=W.map((st,rt)=>{let Mt=W[Math.min(q-1,rt+1)].clone().sub(W[Math.max(0,rt-1)]).normalize(),xt=new X().crossVectors(B,Mt).normalize(),Bt=new X().crossVectors(Mt,xt).normalize(),Ft=(1+.05*Math.sin(rt*2.1+b*40))*(1+(Z-1)*rt/(q-1)),ne=1+(Z-1)*rt/(q-1);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([He,ve])=>st.clone().addScaledVector(xt,He*b/2*Ft).addScaledVector(Bt,ve*P/2*ne))}),U=[],H=[],L=(st,rt,Mt,xt,Bt,Ft)=>{for(let ne of[st,rt,Mt,st,Mt,xt])U.push(ne.x,ne.y,ne.z);H.push(0,Bt,1,Bt,1,Ft,0,Bt,1,Ft,0,Ft)};for(let st=0;st<q-1;st++)for(let rt=0;rt<4;rt++){let Mt=(rt+1)%4;L(D[st][rt],D[st][Mt],D[st+1][Mt],D[st+1][rt],st/(q-1),(st+1)/(q-1))}L(D[0][3],D[0][2],D[0][1],D[0][0],0,.05),L(D[q-1][0],D[q-1][1],D[q-1][2],D[q-1][3],0,.05);let G=new gn,w=U.length/3,k=W.slice(1).reduce((st,rt,Mt)=>st+rt.distanceTo(W[Mt]),0),Y=Math.floor(E(g[0][0]*3,g[0][1],g[0][2]*5)*4),j=new Float32Array(w*4);for(let st=0;st<w;st++)j.set([E(g[0][0],g[0][1],g[0][2]),1-(.375+.0625*(Y+1))+.004,k/3.4,.0545],st*4);return G.setAttribute("position",new Pe(U,3)),G.setAttribute("uv",new Pe(H,2)),G.setAttribute("aT",new Xn(j,4)),G.setAttribute("aK",new Xn(new Float32Array(w).fill(2),1)),G.computeVertexNormals(),zt(_,G,pa(!z||os[z]?"#"+dr(z?z==="#7a4a2c"?"beam":os[z]:"brace",g[0][0],g[0][1],g[0][2]).getHexString():z))},fr=function(_,g,b,P,C,z,{cx:Z=0,cz:W=0,red:B=.17,ch:q=ke.f1/7,hide:D,n0:U}={}){let H=typeof z=="function"?z:()=>z,L=typeof z=="function"?ke.h:z,G=U||Math.max(1,Math.round((L-C)/q)),w=(L-C)/G;for(let k=0;k<G;k++){let Y=C+k*w,j=g(Y+w/2),st=j*(P-b)*_t,rt=[],Mt=0;for(P-b<359;Mt<st-.22;){let Ft=Ht(ur);rt.push(Ft),Mt+=Ft}let xt=st/Mt,Bt=0;for(let Ft of rt){let ne=Ft*xt,He=b+(Bt+ne/2)/j/_t;Bt+=ne;let ve=Math.min(w,H(He)-Y);if(ve<.07||D&&D(He,Y,ve))continue;let Oe=Y+ve/2,qe=g(Oe),Rn=(g(Y+ve)-g(Y))/ve,Ot=T(-.012,.028),[pe,Xe]=Dt(qe-.055+Ot,He);oi(_,ne-.022,ve-.02,.19,[Z+pe,Oe,W+Xe],[Math.atan(Rn)+T(-.014,.014),He*_t+T(-.016,.016),T(-.01,.01)],Ai(B))}}},as=function(_,g,b,P,C,z,Z,W,{cx:B=0,cz:q=0,red:D=.14,hide:U}={}){let H=Math.max(1,Math.round(g*(P-b)*_t/W));for(let L=0;L<H;L++){let G=b+(P-b)*(L+.5)/H,[w,k]=Dt(g-Z/2,G);U&&U(B+w,q+k)||oi(_,2*g*Math.tan((P-b)*_t/H/2)*.985-.016,z,Z+T(-.02,.03),[B+w*(1+T(-.004,.006)),C+z/2+T(-.006,.008),q+k],[T(-.012,.012),G*_t+T(-.012,.012),T(-.01,.01)],Ai(D))}},ct=function(_){let P=[],C=q=>{for(let D=0;D<_.length-1;D++)if(q<=_[D+1][1]+1e-6){let[U,H]=[_[D],_[D+1]];return U[0]+(H[0]-U[0])*(q-U[1])/(H[1]-U[1])}return _.at(-1)[0]},z=_[0][1],Z=_.at(-1)[1],W=(q,D)=>{D%=96;let U=z+(Z-z)*q/30,H=D/96*Math.PI*2,L=Math.cos(H),G=Math.sin(H),w=q===30?.2:1,k=C(U),[Y,j,st]=Te(k*L,U,k*G),rt=k+w*(.1*nt(L*1.4+5,U*1.1,G*1.4)+(.17+.22*st)*Wt(0,.52,j)-.12+.03*nt(k*L*4,U*4,k*G*4));return[rt*L,U,rt*G]};for(let q=0;q<96;q++){for(let D=0;D<30;D++){let U=W(D,q),H=W(D,q+1),L=W(D+1,q+1),G=W(D+1,q);P.push(...U,...L,...H,...U,...G,...L)}P.push(0,z,0,...W(0,q),...W(0,q+1),0,Z,0,...W(30,q+1),...W(30,q))}let B=new gn;return B.setAttribute("position",new Pe(P,3)),B.computeVertexNormals(),Zi(B,.4)},Le=function(_){let g=ke.h/5.2,b=P=>{if(P=(P%360+360)%360,P<de[0][0]||P>de.at(-1)[0])return-1;for(let C=0;C<de.length-1;C++)if(P<=de[C+1][0]){let[z,Z]=[de[C],de[C+1]];return z[1]+(Z[1]-z[1])*tt((P-z[0])/(Z[0]-z[0]))}return-1};at=(P,C)=>{let z=Math.sin(P*_t)*3,Z=Math.cos(P*_t)*3;return Math.min(b(P)*g,_(P)-.42)-C+.42*nt(z*.95+4,C*1.25,Z*.95)+.2*nt(z*2.6,C*2.4+3,Z*2.6)},qt=(P,C)=>{let z=at(P,C);if(z<-.16)return 0;let Z=Math.sin(P*_t)*3.2,W=Math.cos(P*_t)*3.2,B=Wt(-.05,.42,z),[q,D,U]=Te(Z,C,W);return Math.max(0,B*(-.02+(.14+.24*U)*Wt(0,.34,D)+.08*nt(Z*.8+5,C*.9,W*.8)+.035*nt(Z*4,C*4,W*4)))}},je=function(_,g,b=0,P=360){let C=P-b>=360,z=Math.round((P-b)/2.1),Z=Math.max(4,Math.round((g-_)/.13)),W=[],B=(D,U)=>{let H=_+(g-_)*U/Z,L=b+(P-b)*(C?D%z:D)/z,G=at(L,H),w=Wt(-.1,.4,G),[k,Y]=Dt(oe(H)-.24*(1-w)+qt(L,H)+.035*w,L);return[k,H,Y]};for(let D=0;D<z;D++){for(let U=0;U<Z;U++){let H=B(D,U),L=B(D+1,U),G=B(D+1,U+1),w=B(D,U+1);U%2?W.push(...H,...L,...G,...H,...G,...w):W.push(...H,...L,...w,...L,...G,...w)}W.push(0,g,0,...B(D,Z),...B(D+1,Z),0,_,0,...B(D+1,0),...B(D,0))}if(!C)for(let[D,U]of[[0,1],[z,-1]])for(let H=0;H<Z;H++){let L=_+(g-_)*H/Z,G=_+(g-_)*(H+1)/Z,w=[0,L,0],k=[0,G,0],Y=B(D,H),j=B(D,H+1);U>0?W.push(...w,...Y,...j,...w,...j,...k):W.push(...w,...j,...Y,...w,...k,...j)}let q=new gn;return q.setAttribute("position",new Pe(W,3)),q.computeVertexNormals(),Zi(q,.4)},mn=function(_,g,b,P,C,z,Z,W){let B=we[_]||(we[_]={v:[],u:[],c:[],t:[]}),q=new ye(W).offsetHSL(0,T(-.03,.03),T(-.035,.035)),D=Math.max(1,Math.ceil((b-g)/5)),U=.011,H=K.stone(Math.floor(E(g,P,z)*64)).map((Y,j)=>j<2?Y+.0015:Y-.003),L=(P+C)/2,G=[[P+U,0,0],[C-U,0,0],[C-U,Z-.03,0],[C-U-.03,Z,.03],[P+U+.03,Z,.03],[P+U,Z-.03,0]],w=(Y,j,st=0)=>{let[rt,Mt,xt]=G[j],Bt=(U+xt)/rt/_t,Ft=g+Bt+(b-g-2*Bt)*Y/D,[ne,He]=Dt(rt,Ft);return[ne,z-Z+Mt,He,st===2?(rt-P)/(C-P):Y/D,st?Mt/Z:(rt-P)/(C-P)]},k=(...Y)=>{for(let[j,st,rt,Mt,xt]of Y)B.v.push(j,st,rt),B.u.push(Mt,xt),B.c.push(q.r,q.g,q.b),B.t.push(...H)};for(let Y=0;Y<D;Y++)for(let j=0;j<6;j++){let st=(j+1)%6,rt=j===3?0:1;k(w(Y,j,rt),w(Y+1,j,rt),w(Y+1,st,rt),w(Y,j,rt),w(Y+1,st,rt),w(Y,st,rt))}for(let Y=1;Y<5;Y++)k(w(0,0,2),w(0,Y,2),w(0,Y+1,2)),k(w(D,0,2),w(D,Y+1,2),w(D,Y,2))},Zn=function(){for(let _ in we){let g=we[_],b=new gn,P=g.v.length/3;b.setAttribute("position",new Pe(g.v,3)),b.setAttribute("uv",new Pe(g.u,2)),b.setAttribute("color",new Pe(g.c,3)),b.setAttribute("aT",new Pe(g.t,4)),b.setAttribute("aK",new Pe(new Float32Array(P),1)),b.computeVertexNormals(),zt(+_,b,ln)}we={}},In=function(_,g,b,P){wn=[];let C=.52,z=[];for(let q=-9;q<10;q++)for(let D=-9;D<10;D++)z.push([(q+(D&1)*.5+T(-.26,.26))*C,(D*.87+T(-.24,.24))*C]);let Z=[],W=[];for(let q of z){if(Math.hypot(...q)>g+.4)continue;let D=[...Array(26)].map((Y,j)=>Dt(g,j*360/26));for(let Y of z){let j=Y[0]-q[0],st=Y[1]-q[1],rt=Math.hypot(j,st);if(!rt||rt>1.7)continue;let Mt=j/rt,xt=st/rt,Bt=(q[0]+Y[0])/2*Mt+(q[1]+Y[1])/2*xt-.02,Ft=[];for(let ne=0;ne<D.length;ne++){let He=D[ne],ve=D[(ne+1)%D.length],Oe=He[0]*Mt+He[1]*xt-Bt,qe=ve[0]*Mt+ve[1]*xt-Bt;if(Oe<=0&&Ft.push(He),Oe*qe<0){let Rn=Oe/(Oe-qe);Ft.push([He[0]+(ve[0]-He[0])*Rn,He[1]+(ve[1]-He[1])*Rn])}}if(D=Ft,D.length<3)break}if(D.length<3)continue;let U=[D.reduce((Y,j)=>Y+j[0],0)/D.length,D.reduce((Y,j)=>Y+j[1],0)/D.length];if(!P(...U))continue;for(let Y=0;Y<D.length;Y++){let j=D[Y],st=D[(Y+1)%D.length],rt=Math.hypot(st[0]-j[0],st[1]-j[1]);if(rt<.02)continue;let Mt=(st[1]-j[1])/rt,xt=-(st[0]-j[0])/rt,Bt=(j[0]+st[0])/2,Ft=(j[1]+st[1])/2,ne=(Bt-U[0])*Mt+(Ft-U[1])*xt<0?-1:1,He=Math.hypot(Bt,Ft)>g-.03?-.012:.02,ve=[j[0]+Mt*ne*He,j[1]+xt*ne*He],Oe=[st[0]+Mt*ne*He,st[1]+xt*ne*He],qe=[(ve[0]+Oe[0])/2,(ve[1]+Oe[1])/2];wn.some(Rn=>Math.hypot(Rn.M[0]-qe[0],Rn.M[1]-qe[1])<.035)||wn.push({A:ve,B:Oe,M:qe,L:rt})}let H=b+.045+T(-.012,.012),L=Y=>{G.multiplyScalar(1.32),Y(),G.multiplyScalar(1/1.32)},G=new ye(Ht(ha)).offsetHSL(0,0,T(-.03,.03)),w=(...Y)=>{for(let j of Y)Z.push(...j),W.push(G.r,G.g,G.b)},k=(Y,j)=>[U[0]+(Y[0]-U[0])*j,U[1]+(Y[1]-U[1])*j];for(let Y=0;Y<D.length;Y++){let j=D[Y],st=D[(Y+1)%D.length],rt=k(j,.93),Mt=k(st,.93);Math.hypot(j[0]-st[0],j[1]-st[1])<1e-4||(w([U[0],H,U[1]],[rt[0],H,rt[1]],[Mt[0],H,Mt[1]]),L(()=>{w([rt[0],H,rt[1]],[j[0],H-.02,j[1]],[st[0],H-.02,st[1]]),w([rt[0],H,rt[1]],[st[0],H-.02,st[1]],[Mt[0],H,Mt[1]])}),w([j[0],H-.02,j[1]],[j[0],b-.05,j[1]],[st[0],b-.05,st[1]]),w([j[0],H-.02,j[1]],[st[0],b-.05,st[1]],[st[0],H-.02,st[1]]))}}let B=new gn;B.setAttribute("position",new Pe(Z,3)),B.setAttribute("color",new Pe(W,3)),B.computeVertexNormals(),zt(_,B,ei)},Ce=function(){for(let _ of sn.values()){let g=Kt.get(_.key),b=new gn;for(let C in g.attributes)b.setAttribute(C,g.attributes[C].clone());b.setAttribute("aT",new yi(new Float32Array(_.t),4)),b.setAttribute("aK",new yi(new Float32Array(_.k),1));let P=new Ts(b,Ie,_.m.length);_.m.forEach((C,z)=>{P.setMatrixAt(z,C),P.setColorAt(z,_.c[z])}),P.castShadow=P.receiveShadow=!0,P.userData.kit=1,P.frustumCulled=!1,nn[_.l-1].add(P)}},fn=function(_,g,b,P,C=5,z=.72){let Z=[],W=q=>{let D=q/C,U=Math.sin(Math.PI*Math.min(1,Math.pow(D,z)))*g/2*(D<1?1:0),H=_*D,L=P*D*D;return q===0||q===C?[[0,L,H]]:[[-U,L+b*.35,H],[0,L,H],[U,L+b*.35,H],[0,L-b,H]]};for(let q=0;q<C;q++){let D=W(q),U=W(q+1);for(let H=0;H<4;H++){let L=(H+1)%4;D.length===1?Z.push(...D[0],...U[H],...U[L]):U.length===1?Z.push(...D[L],...D[H],...U[0]):Z.push(...D[H],...U[H],...U[L],...D[H],...U[L],...D[L])}}let B=new gn;return B.setAttribute("position",new Pe(Z,3)),B.computeVertexNormals(),B},Sc=function(_,g,b,P,C,z,Z){let W=new Ei;W.position.set(g,b,P),W.scale.setScalar(C),nn[_-1].add(W),zt(W,O(If,24),Pf),zt(W,O([[0,.34],[.268,.34],[.268,.375],[.15,.4],[0,.41]],24),ma),Z(_,fe([g,b,P],[0,z*_t],C).multiply(fe([0,.39,0],[0,0]))),Lf(_,g,b,P,.24*C,.24*C,z)},su=function(_,g,b,P,C,z,Z){let W=new Ei;W.position.set(g,b,P),W.rotation.y=z*_t,nn[_-1].add(W);let B=fe([g,b,P],[0,z*_t]);zt(W,S(C-.02,.36,.5),Mc,H=>H.position.y=.18);for(let H of[-1,1])zt(W,S(C+.08,.1,.07),Mc,L=>L.position.set(0,.37,H*.255)),zt(W,S(.07,.1,.44),Mc,L=>L.position.set(H*(C/2+.005),.37,0));zt(W,S(C-.1,.05,.42),ma,H=>H.position.y=.375);let q=Math.max(3,Math.round(C/.27));for(let H of[-1,1])for(let L=0;L<q;L++)We(_,"leaf",B.clone().multiply(fe([(L-(q-1)/2)*(C-.22)/(q-1),.42,H*.12],[0,H>0?0:Math.PI])).multiply(fe([0,0,0],[-16*_t,0],.72)),bi[0]);let D=.19,U=Math.floor((C-.12)/D);for(let[H,L]of[[-1,0],[0,1],[1,0]]){let G=U-L;for(let w=0;w<G;w++){let k=(w-(G-1)/2)*D,Y=H*.15,j=.62-.35*(k/C)**2-1.2*Y*Y;We(_,"stem",B.clone().multiply(fe([k,.4,Y],[0,0],[.8,j-.4,.8])),"#6f8a35");let st=Z[(Math.abs(2*w-(G-1))/2|0)%2^(H!==0?1:0)];Ri(_,B.clone().multiply(fe([k,j,Y],[H*.42,0,-k*.7])),st[0],st[1])}}},ou=function(_){if(bc[_])return bc[_];let g=window.TREES[_],b=new Int16Array(ru(g.v)),P=new Uint16Array(ru(g.f)),C=new gn,z=new Float32Array(b.length);for(let k=0;k<b.length;k++)z[k]=b[k]*3.4/32767;C.setAttribute("position",new Xn(z,3)),C.setIndex(new Xn(P,1)),C.computeVertexNormals();let Z=C.toNonIndexed(),W=Z.attributes.position,B=Z.attributes.normal,q=new Float32Array(W.count*3),[D,U,H]=Df[_].map(k=>new ye(k)),L=new ye("#6a523d"),G=new ye("#9b7e5c"),w=new ye;for(let k=0;k<W.count;k++){let Y=W.getX(k),j=W.getY(k),st=W.getZ(k),rt=B.getY(k),Mt=nt(Y*2.3+4,j*2.3,st*2.3)*.18;if(k<g.leaf*3){let xt=Math.max(0,Math.min(1,.5+.42*rt+Mt+(j/g.h-.6)*.35));w.copy(D).multiplyScalar(.5).lerp(U,Math.max(0,xt-.35)*(_==="willow"?.3:.45));let Bt=Nf[_];W.setXYZ(k,Y-B.getX(k)*Bt,j-rt*Bt,st-B.getZ(k)*Bt)}else w.copy(L).lerp(G,Math.max(0,Math.min(1,.45+.3*rt+Mt*1.6)));w.toArray(q,k*3)}return Z.setAttribute("color",new Xn(q,3)),Z.userData.keep=1,C.dispose(),bc[_]=Z},lu=function(_){if(Ec[_])return Ec[_];let g=Uf[_],b=ou(_),P=b.attributes.position,C=window.TREES[_].leaf,z=new X,Z=new X,W=new X,B=new Float32Array(C),q=window.TREES[_].h,D=new Xi,U=0,H=new X,L=xt=>{z.fromBufferAttribute(P,xt*3),Z.fromBufferAttribute(P,xt*3+1),W.fromBufferAttribute(P,xt*3+2),H.crossVectors(Z.clone().sub(z),W.clone().sub(z))};for(let xt=0;xt<C;xt++)L(xt),U+=H.length(),B[xt]=U,D.expandByPoint(z);let G=xt=>(xt.y-D.min.y)/(D.max.y-D.min.y),w=D.getCenter(new X),k=au[_].map(()=>({m:[],c:[],n:[]})),[Y,j,st]=g.pal.map(xt=>new ye(xt)),rt=[],Mt=(...xt)=>new X(...xt);It=_.length*977+31;for(let xt=0,Bt=0;Bt<g.n&&xt<g.n*30;xt++){let Ft=T()*U,ne=0,He=C-1;for(;ne<He;){let ft=ne+He>>1;B[ft]<Ft?ne=ft+1:He=ft}if(L(ne),H.normalize(),_!=="willow"&&H.y<-.55&&T()<.75||_==="cedar"&&H.y<-.1&&T()<.7||_==="willow"&&H.y<.45&&Bt>120&&T()<.35||_==="willow"&&Bt<=120&&(H.y<.35||G(z)<.72))continue;let ve=T(),Oe=T();ve+Oe>1&&(ve=1-ve,Oe=1-Oe);let qe=z.clone().multiplyScalar(1-ve-Oe).addScaledVector(Z,ve).addScaledVector(W,Oe),Rn=g.gap;if(rt.some(ft=>ft.distanceToSquared(qe)<Rn*Rn))continue;rt.push(qe.clone()),Bt++;let Ot=_==="willow"?Mt(qe.x,0,qe.z).normalize():qe.clone().sub(Mt(w.x,_==="cedar"?qe.y-.25:w.y-.25,w.z)).normalize(),pe=Mt(T(-1,1),T(-1,1),T(-1,1)),Xe=_==="cedar"?Mt(Ot.x*.35,1,Ot.z*.35).addScaledVector(pe,.38).normalize():H.clone().addScaledVector(Ot,.7).addScaledVector(pe,_==="willow"?.3:.62).normalize(),Et=_==="willow"?Mt(0,-1,0).addScaledVector(H,Math.max(0,H.y)*.95).addScaledVector(Ot,.12+.5*Math.max(0,H.y)).addScaledVector(pe,.1+.12*Math.max(0,H.y)):_==="cedar"?Mt(Ot.x,-.16,Ot.z).addScaledVector(pe,.45):Mt(Ot.x*.7+pe.y,-.45+pe.x*.75,Ot.z*.7+pe.z);Et.addScaledVector(Xe,-Et.dot(Xe)).normalize();let ce=Mt().crossVectors(Et,Xe),$t=T(...g.s),Ae=qe.y/q,lt=qe.clone().addScaledVector(H,_==="beech"?.05:.02).addScaledVector(Et,-g.h*$t*(_==="willow"?.22:.38));if(_==="willow"&&lt.y-g.h*$t<.42)continue;let Yt=H.clone().multiplyScalar(_==="cedar"?.3:.42).addScaledVector(Ot,_==="cedar"?.45:.8).add(Mt(0,_==="cedar"?.65:_==="willow"?.35:.1,0)).normalize(),me=Math.max(0,Math.min(1,.42+.34*Yt.y+.74*nt(qe.x*1.9+7,qe.y*1.9,qe.z*1.9)+(Ae-.65)*.7+T(-.16,.16)*.45)),Re=me<.5?Y.clone().lerp(j,me*2):j.clone().lerp(st,me*2-1),Gt=nt(qe.x*1.5+13,qe.y*1.5+3,qe.z*1.5)*1.7+T(-.5,.5)*.3;Re.lerp(new ye(Gt>0?g.warm:g.cool),Math.min(.66,Math.abs(Gt)*.78)),T()<.05&&Re.lerp(new ye(Ht(g.odd)),.28);let ot=k[Bt%k.length];ot.m.push(new De().makeBasis(ce,Et,Xe).scale(Mt($t,$t,$t)).setPosition(lt)),ot.c.push(Re.multiplyScalar(1.06)),ot.n.push(Yt.x,Yt.y,Yt.z)}return Ec[_]=k.map((xt,Bt)=>{let Ft=au[_][Bt];return Ft.setAttribute("aN",new yi(new Float32Array(xt.n),3)),{g:Ft,q:xt}})},Of=function(_){if(Tc[_])return Tc[_];let g=(B,q,D)=>new X(B,q,D),b=Ff[_],P=["sh","lo","mi","hi"].map(B=>new ye(b[B])),C={p:[],n:[],d:[],s:[],c:[],wood:[]},z=B=>{B=Math.max(0,Math.min(2.999,B*3));let q=Math.floor(B);return P[q].clone().lerp(P[q+1],B-q)},Z=(B,q,D,U,H,L,G,w)=>{C.p.push(B.x,B.y,B.z),C.n.push(q.x,q.y,q.z),C.d.push(D.x,D.y,D.z),C.s.push(U,H,L,G);let k=z(w);C.c.push(k.r,k.g,k.b)},W=g(-9,12,8).normalize();if(_==="beech"){It=8101;let B=[[-.12,2.16,.02,.5],[.36,2.02,.22,.4],[-.62,1.92,.18,.42],[.1,1.86,.52,.4],[-.3,1.72,-.48,.42],[.42,1.76,-.36,.4],[-.98,1.56,-.1,.36],[-.62,1.5,.52,.34],[.76,1.6,-.02,.34],[.44,1.44,.56,.32],[-.16,1.42,.7,.3],[-.78,1.38,-.48,.31],[.12,1.36,-.62,.33],[.88,1.3,.3,.25],[-1.16,1.3,.26,.24],[.7,1.26,-.42,.27],[-.12,2.5,-.1,.27],[.2,2.42,.18,.24]],q=g(-.1,1.62,0);for(let[D,U,H,L]of B){let G=g(D,U,H),w=G.clone().sub(q).normalize(),k=Math.round(13+L*26),Y=T(-.07,.07);for(let j=0;j<k;j++){let st=1-2*(j+.5)/k,rt=j*2.39996+T(-.4,.4),Mt=Math.sqrt(1-st*st),xt=g(Math.cos(rt)*Mt,st,Math.sin(rt)*Mt);if(xt.dot(w)<-.45)continue;let Bt=G.clone().addScaledVector(xt,L*T(.52,.8)),Ft=xt.clone().multiplyScalar(.8).addScaledVector(w,.45).normalize(),ne=L*T(1.05,1.45),He=.4+.3*Ft.dot(W)+.16*Ft.y+.2*(U-1.7)+Y+T(-.06,.06),ve=T()<.13;Z(Bt,Ft,g(T(-1,1),T(-1,1),T(-1,1)).normalize(),ne,ne,0,ve?3:Math.floor(T(0,3)),He)}if(D===B[0][0])for(let[j,st,rt]of[[-.1,1.24,.02],[.14,1.3,.14],[-.34,1.3,-.06],[.02,1.34,-.26],[.3,1.3,-.1]])Z(g(j,st,rt),g(0,-.8,.3).normalize(),g(T(-1,1),T(-1,1),T(-1,1)).normalize(),.44,.44,0,Math.floor(T(0,3)),.03);for(let j=0;j<5;j++)Z(G.clone().addScaledVector(g(T(-1,1),T(-1,1),T(-1,1)),L*.3).addScaledVector(w,-L*.35),w.clone().multiplyScalar(.6).add(g(0,-.6,0)).normalize(),g(T(-1,1),T(-1,1),T(-1,1)).normalize(),L*1.55,L*1.55,0,Math.floor(T(0,3)),T(-.05,.1))}}else{let B=lu(_),q=window.TREES[_].h,D=_==="cedar",U=g(),H=g(),L=g(),G=g(),w=g(),k=[];D&&(B.forEach(({q:Y})=>Y.m.forEach(j=>{G.setFromMatrixPosition(j),G.y>q*.86&&k.push(G.clone())})),k.forEach(Y=>w.add(Y)),w.multiplyScalar(1/Math.max(1,k.length))),It=8200+_.length,B.forEach(({q:Y})=>Y.m.forEach((j,st)=>{if(T()<(D?.22:.4))return;j.extractBasis(U,H,L),G.setFromMatrixPosition(j);let rt=H.clone().normalize();D||(rt.x*=.22,rt.z*=.22,rt.y=-1,rt.normalize());let Mt=g(Y.n[st*3],Y.n[st*3+1],Y.n[st*3+2]);if(D){let xt=Math.max(0,Math.min(1,(q*.97-G.y)/(q*.46)));if(G.y>q*.9)return;let Bt=.3+.7*xt,Ft=1-xt;G.x=w.x*Ft+(G.x-w.x*Ft)*Bt,G.z=w.z*Ft+(G.z-w.z*Ft)*Bt,rt.y+=.1+.75*(1-xt)*(1-xt),rt.normalize();let ne=T(.5,.72)*(1.14-.42*G.y/q)*(.44+.56*xt),He=.36+.3*Mt.dot(W)+.16*Mt.y+.24*(G.y/q-.6)+.16*nt(G.x*2+3,G.y*2.4,G.z*2)+T(-.05,.05);Z(G.clone().addScaledVector(rt,-.1),Mt,rt,ne*.92,ne,.5,4+Math.floor(T(0,2)),He)}else{let xt=Math.atan2(G.x-.08,G.z),Bt=G.y/q,Ft=Math.sin(xt*4+.6)*.55+Math.sin(xt*7+2.1)*.45+.35*nt(G.x*2,1,G.z*2);if(Ft<-.12&&Bt<.8||T()<.3)return;let ne=Math.min(T(.62,.95)*(Ft>.2?1.12:.82),G.y-(Ft>.35?.42:.72));if(ne<.3)return;let He=.34+.16*Ft+.26*Mt.dot(W)+.12*Mt.y+.18*(G.y/q-.55)+.24*nt(G.x*2.2+3,G.y*1.1,G.z*2.2)+T(-.05,.05);Z(G,Mt,rt,T(.42,.56),ne,.5,6+Math.floor(T(0,2)),He)}}))}if(_==="cedar"){let B=window.TREES[_].h,q=0,D=0,U=0;lu(_).forEach(({q:H})=>H.m.forEach(L=>{let G=L.elements;G[13]>B*.86&&(q+=G[12],D+=G[14],U++)})),q/=U||1,D/=U||1;for(let[H,L,G,w,k]of[[B*.8,.1,7,.42,.35],[B*.88,.07,6,.34,.55],[B*.945,.045,5,.26,.85],[B*1,.025,4,.17,1.5]])for(let Y=0;Y<G;Y++){let j=Y*6.283/G+H*3,st=g(Math.sin(j)*.8,.45,Math.cos(j)*.8).normalize(),rt=g(Math.sin(j),k,Math.cos(j)).normalize();Z(g(q+Math.sin(j)*L,H,D+Math.cos(j)*L),st,rt,w*.72,w,.5,4+Y%2,.46+.3*st.dot(W)+T(-.05,.05))}for(let[H,L,G]of[[B*.9,.48,.22],[B*1,.46,.14]])for(let w of[.5,2.6,4.7])Z(g(q,H,D),g(Math.sin(w)*.8,.5,Math.cos(w)*.8).normalize(),g(Math.sin(w)*.05,1,Math.cos(w)*.05).normalize(),G,L,.5,5,.62)}if(_!=="beech"){let B=window.TREES[_].h;for(let q=0;q<(_==="cedar"?46:30);q++){let D=(q+.5)/(_==="cedar"?46:30),U=q*2.4,H=_==="cedar"?1.05+D*(B-1.45):1.95+D*.75,L=_==="cedar"?.5*(1-D)+.02:.22*Math.sin(Math.PI*(.25+.6*D)),G=_==="cedar"?g(Math.sin(U),-.25,Math.cos(U)).normalize():g(0,-1,0);Z(g(Math.sin(U)*L,H,Math.cos(U)*L),g(Math.sin(U)*.7,-.6,Math.cos(U)*.7).normalize(),G,_==="cedar"?.62*(1-.62*D):.46,_==="cedar"?.62*(1-.55*D):.55,.3,_==="cedar"?4+q%2:6+q%2,T(-.03,.1))}}return Tc[_]=C},Rc=function(_,g,b,P,C,z,Z,W,B){Lt(()=>{It=B;let q=[],D=[],U=new ye("#66503b"),H=new ye("#947757"),L=(k,Y,j)=>new X(k,Y,j),G=L(0,1,0);for(let k=0;k<Z;k++){let Y=(360*k/Z+T(-16,16))*_t,j=T(-.35,.35),st=z*T(.78,1.12),rt=C*T(.34,.46),Mt=6,xt=ve=>{let Oe=ve/Mt,qe=C*.55+(st-C*.55)*Oe,Rn=Y+j*Oe*Oe;return L(g+Math.sin(Rn)*qe,b+C*.95*Math.pow(1-Oe,2.1)-.03*Oe*Oe+.012*Math.sin(Oe*9+k),P+Math.cos(Rn)*qe)},Bt=[];for(let ve=0;ve<=Mt;ve++){let Oe=xt(ve),qe=xt(Math.min(Mt,ve+1)).sub(xt(Math.max(0,ve-1))).normalize(),Rn=L().crossVectors(qe,G).normalize(),Ot=L().crossVectors(Rn,qe),pe=rt*(1-.8*ve/Mt);Bt.push([...Array(6)].map((Xe,Et)=>{let ce=Et*Math.PI/3;return Oe.clone().addScaledVector(Rn,Math.cos(ce)*pe).addScaledVector(Ot,Math.sin(ce)*pe*.8)}))}let Ft=(...ve)=>{for(let Oe of ve){q.push(Oe.x,Oe.y,Oe.z);let qe=U.clone().lerp(H,Math.max(0,Math.min(1,(Oe.y-b)/(C*1.2)+.35)));D.push(qe.r,qe.g,qe.b)}};for(let ve=0;ve<Mt;ve++)for(let Oe=0;Oe<6;Oe++){let qe=(Oe+1)%6;Ft(Bt[ve][Oe],Bt[ve+1][Oe],Bt[ve+1][qe]),Ft(Bt[ve][Oe],Bt[ve+1][qe],Bt[ve][qe])}let ne=xt(0),He=xt(Mt);for(let ve=0;ve<6;ve++){let Oe=(ve+1)%6;Ft(ne,Bt[0][ve],Bt[0][Oe]),Ft(He,Bt[Mt][Oe],Bt[Mt][ve])}}let w=new gn;w.setAttribute("position",new Pe(q,3)),w.setAttribute("color",new Pe(D,3)),w.computeVertexNormals(),zt(_,Zi(w,.7),hu);for(let k=0;k<46;k++){let Y=T(0,360)*_t,j=C*.7+(z*1.05-C*.7)*Math.pow(T(),.8),st=g+Math.sin(Y)*j,rt=P+Math.cos(Y)*j,Mt=T(.026,.052);nt(st*3+5,1,rt*3)<-.12||We(_,"pad"+Math.floor(T(0,2)),new De().compose(L(st,b+.004,rt),new qn().setFromAxisAngle(G,T(0,6)),L(Mt,Mt*.55,Mt*1.2)),Ht(["#77853f","#5f7638","#8f9b4c","#6a7f3c"]))}for(let k=0;k<9;k++){let Y=(k*40+T(-15,15))*_t,j=C+(z-C)*T(.15,.9),st=g+Math.sin(Y)*j,rt=P+Math.cos(Y)*j;for(let Mt=0,xt=4+Math.floor(T(0,3)),Bt=T(0,360);Mt<xt;Mt++)We(_,"grass",new De().makeTranslation(st,b-.01,rt).multiply(fe([0,0,0],[0,(Bt+Mt*360/xt+T(-16,16))*_t])).multiply(fe([0,0,.01],[-T(48,80)*_t,0],T(.38,.72))),Ht(["#6f9440","#88a84c","#5c8440"]))}for(let k=0;k<10;k++){let Y=T(0,360)*_t,j=C+(z*1.5-C)*T();We(_,"lf",new De().makeTranslation(g+Math.sin(Y)*j,b+.022,P+Math.cos(Y)*j).multiply(fe([0,0,0],[T(-.25,.25),T(0,6),T(-.2,.2)],T(.45,.75))),Ht(W))}})},kf=function(_){let b=[],P=(w,k,Y)=>{let[j,st]=Dt(w,k);return[j,Y,st]},C=w=>w%288*360/288,z=w=>.075+.055*Math.max(0,nt(w*.16,3,0)*1.6)+.085*E(Math.round(w/1.25)%288,2,5),Z=[[-.16,0],[-.045,-.004],[.012,-.024],[.034,-.055]];for(let w=0;w<288;w++){let k=C(w),Y=C(w+1),j=(st,rt)=>st<4?P(_+Zs(rt)+Z[st][0],rt,Z[st][1]):st===4?P(_+Zs(rt)+.022,rt,-z(rt)):P(_+Zs(rt)-.1,rt,-z(rt)+.02);b.push(0,0,0,...j(0,k),...j(0,Y));for(let st=0;st<5;st++)b.push(...j(st,k),...j(st+1,k),...j(st+1,Y),...j(st,k),...j(st+1,Y),...j(st,Y));b.push(0,-.05,0,...j(5,Y),...j(5,k))}let W=new gn;W.setAttribute("position",new Pe(b,3)),W.computeVertexNormals(),zt(1,Zi(W,.8),cn);let B=20,q=[],D=(w,k)=>{let Y=C(w),j=_i(Y),st=j*_t,rt=.03+(io-.02)*k/B,Mt=.045*Math.sin(3*st+1)+.03*Math.sin(7*st+2)+.016*Math.sin(13*st),xt=(j>14+rt*14&&j<57-rt*12?.115:0)-(j>-118-rt*12&&j<-70+rt*12?.1:0),Bt=rt+Mt+xt,[Ft,ne]=Dt(4.4,Y),He=Bt<.15?-.035:Bt<.335?-.01:Bt<.43?.03:Bt<.61?-.02:.05;return P(_+Zs(Y)-.055+He+.03*nt(Ft*2.4,rt*7,ne*2.4)+.022*nt(Ft*6,rt*12,ne*6)+.05*k/B,Y,-rt)};for(let w=0;w<288;w++){for(let k=0;k<B;k++){let Y=D(w,k),j=D(w+1,k),st=D(w+1,k+1),rt=D(w,k+1);q.push(...Y,...rt,...st,...Y,...st,...j)}q.push(0,-.03,0,...D(w,0),...D(w+1,0),0,-io-.01,0,...D(w+1,B),...D(w,B))}W=new gn,W.setAttribute("position",new Pe(q,3)),W.computeVertexNormals(),zt(1,Zi(W,.55),zf);let U=_+.2,H=.44,L=.3,G=[[0,0],[U-.05,0],[U-.035,-.004],[U-.022,-.028],[U-.004,-.03],[U+.01,-.012]];for(let w=1;w<=12;w++){let k=w/12*Math.PI/2;G.push([U+.01+(H-.01)*Math.sin(k),-.012-(L-.012)*(1-Math.cos(k))])}G.push([U+H-.004,-L-.022],[U+H+.03,-L-.034],[U+H+.042,-L-.052],[U+H+.042,-so+.035],[U+H+.028,-so+.01],[U+H+.004,-so],[0,-so]),zt(1,Zi(new er(G.slice().reverse().map(w=>new kt(...w)),144),.42),Hf,w=>w.position.y=-io),N.value=_-.05,Se.position.y=-io-so,$.value=4.65/(U+H+.04),e()},Vf=function(_){Lt(()=>{It=7719;for(let g=0;g<34;g++){let b=g*360/34+T(-5,5),P=-T(.2,.7),C=T(.035,.085)*(P<-.5?1.35:1),[z,Z]=Dt(_+Zs(b)-.055,b);We(1,"rock",new De().compose(new X(z,P,Z),new qn().setFromEuler(new Fi(T(-.4,.4),b*_t+T(-.4,.4),T(-.5,.5))),new X(C*1.5,C*.85,C*.95)),Ht(["#a79a83","#8c8576","#b9a888","#7b756b"]))}for(let g=0;g<46;g++){let b=T(0,360)+20*Math.sin(g),[P,C]=Dt(_+Zs(b)+T(0,.16),b),z=T(.012,.034);We(1,g%5?"crumb":"rock",new De().compose(new X(P,-io+z*.35,C),new qn().setFromAxisAngle(new X(0,1,0),T(0,6)),new X(z*1.3,z*.8,z)),Ht(["#5c422d","#7a5a3c","#8c8576","#4a3424"]))}})},Gf=function({Rs:_}){Lt(()=>{It=62011;let g=Math.max(ke.r0,oe(.45))+.03,b=Math.max(_,Math.min(ke.rt,4.4))+.5,P=[],C=(L,G,w)=>new X(L,G,w),z=L=>L>-71&&L<11.5,Z=L=>z(L)?_+.06:g+qt(L,.05),W=b-.24,B=(L,G,w,k,Y,j=1,st=0)=>{let[rt,Mt]=Dt(G,L);P.push({x:rt,z:Mt,cell:w,w:k,hh:Y,tint:j,lean:st,n:C(rt/G*.42,1,Mt/G*.42).normalize()})},q=[[60,.62,.36],[29,.5,.3],[-113,.6,.34],[-138,.62,.62],[128,.62,.68]].map(([L,G,w])=>[...Dt(Math.max(ke.r0,oe(.45))+.02+G,L),w]),D=[...Array(14)].map((L,G)=>{let w=G/13;return[...Dt(3.45+1.2*w,17+7*Math.sin(w*2.6)+3*w),.24-.03*w]}),U=(L,G,w=0)=>q.every(k=>Math.hypot(L-k[0],G-k[1])>k[2]+w)&&D.every(k=>Math.hypot(L-k[0],G-k[1])>k[2]+w*.4);for(let L=0;L<760;L++){let G=T(-180,180),w=Z(G),k=w+(W-w)*Math.pow(T(),.85),[Y,j]=Dt(k,G),st=.55*nt(Y*1.25+4,1,j*1.25)+.3*nt(Y*3.1,2,j*3.1+7),rt=1-Math.min(1,(k-w)/.55),Mt=Math.min(1,(W-k)/.4);if(st+.42*rt-.2*(1-Mt)<.02||!U(Y,j,.05))continue;let xt=(.24+.26*rt+.18*Math.max(0,st))*(.58+.42*Mt)*T(.8,1.25),Bt=T(),Ft=nt(Y*.9+9,3,j*.9);B(G,k,Bt<.42?Ft>0?1:0:Bt<.74?Ft>0?0:1:Bt<.88?2:3,xt*T(1.35,1.75),xt*(Bt>.74&&Bt<.88?1.45:1),1+T(-.09,.09))}let H=[[45,.3,5,.78,2,.4],[52,.66,10,.46,2,.24],[38,.74,7,.4,1,.05],[73,.28,11,.8,2,.32],[81,.6,6,.62,2,.3],[92,.34,4,.92,2,.4],[103,.7,10,.46,2,.24],[112,.28,8,1,2,.26],[148,.32,8,1.02,2,.3],[156,.7,6,.56,2,.28],[168,.34,5,.84,2,.4],[181,.62,7,.52,2,.3],[-168,.34,4,.94,2,.46],[-155,.66,11,.62,2,.28],[-124,.26,8,.98,1,.05],[-101,.36,6,.7,2,.32],[-91,.74,10,.46,2,.24],[-82,.34,4,.88,2,.36],[-74.5,.42,5,.62,1,.05],[-63,.15,11,.52,1,.04],[-50,.17,10,.4,1,.05],[-38,.16,3,.32,2,.16],[-27,.17,7,.42,1,.05],[-14,.15,3,.32,2,.16],[-4,.17,10,.42,1,.05],[66,.95,3,.3,2,.16],[120,.92,3,.32,2,.16],[-146,1,3,.32,2,.16],[88,.92,9,.3,1,.04],[-70.5,.34,9,.36,1,.03],[139,.34,9,.42,1,.05],[-106,.86,9,.3,1,.04],[23.5,.16,9,.34,1,.03],[56,.22,9,.4,1,.03]];for(let[L,G,w,k,Y,j]of H)for(let st=0;st<Y;st++){let rt=L+(Y>1?(st-(Y-1)/2)*j/3.8/_t*1.05:0)+T(-.4,.4),Mt=Math.min(W-.05,Z(rt)+G+(Y>1?T(-.5,.5)*j:0)),[xt,Bt]=Dt(Mt,rt);if(!U(xt,Bt,w===4||w===5?.02:-.04))continue;let Ft=k*T(.84,1.12),ne={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98,3:1.5}[w]||1;if(B(rt,Mt,w,Ft*ne,Ft,1+T(-.05,.05),T(-.1,.1)),w!==3)for(let He=0;He<3;He++){let ve=rt+T(-1,1)*3.2,Oe=Math.min(W,Mt+T(.02,.2));B(ve,Oe,T()<.5?0:1,T(.34,.46),T(.2,.29),1+T(-.08,.08))}}if(le&&Vf(b),le)for(let L=-180;L<180;L+=T(1.5,2.9)){if(L>19&&L<29||nt(L*.09,1,4)<-.42)continue;let G=b+Zs(L)-T(.03,.11),w=T(.1,.19)*(1+.5*Math.max(0,nt(L*.12,7,1)));B(L,G,T()<.12?3:T()<.6?0:1,w*T(1.4,1.9),w,1+T(-.08,.08))}uu(P,1,.004)})},uu=function(_,g,b){let P=_.length,C=cu.clone(),z=new Ts(C,gr,P),Z=new Float32Array(P*3),W=new Float32Array(P*4),B=new De,q=new ye;_.forEach((D,U)=>{z.setMatrixAt(U,B.makeTranslation(D.x,b,D.z)),D.n.toArray(Z,U*3),W.set([D.w,D.hh,D.lean,(D.cell+1)*(T()<.5?-1:1)],U*4);let H=nt(D.x*.8+3,5,D.z*.8)*.5;z.setColorAt(U,q.setRGB(D.tint*(1.06+.1*H),D.tint*1.06,D.tint*(1.02-.1*H)))}),C.setAttribute("aN",new yi(Z,3)),C.setAttribute("aS",new yi(W,4)),z.customDepthMaterial=Cc,z.castShadow=z.receiveShadow=!0,z.frustumCulled=!1,z.name="meadow",nn[g-1].add(z)},Wf=function({h:_}){Lt(()=>{It=5150;let g=new De().makeTranslation(-.47,ke.f1,-.4).multiply(new De().makeRotationZ(-8*_t)).multiply(new De().makeRotationY(-24*_t)),b=[],P=(D,U,H)=>new X(D,U,H),C=.89,z=.79,Z=(D,U)=>{let H=P(D,0,U).applyMatrix4(g),L=P(D,1,U).applyMatrix4(g);return H.lerp(L,(_+.015-H.y)/(L.y-H.y))},W=(D,U)=>D<0?Z(C+U,-z-D):D<2*C?Z(C-D,-z-U):Z(-C-U,-z+(D-2*C)),B=(D,U,H,L,G,w=0)=>{let k=W(D,U),Y=_i(Math.atan2(k.x,k.z)/_t),j=Z(0,0),st=P(k.x-j.x,0,k.z-j.z).normalize();Y<108&&Y>-149||Math.hypot(k.x,k.z)>ke.rt-.62||le&&H>3&&At.some(rt=>Math.hypot(k.x-rt[0],k.z-rt[1])<rt[2]*.3)||b.push({x:k.x,z:k.z,cell:H,w:L*G,hh:L,tint:1+T(-.05,.05),lean:w,n:P(st.x*.5,1,st.z*.5).normalize()})},q={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98};for(let[D,U,H,L]of Xf)if(B(D,U,H,L*T(.95,1.06),q[H],T(-.06,.06)),H<6||H===8)for(let G=0;G<2;G++)B(D+T(-.2,.2),U+T(.05,.12),T()<.5?0:1,T(.15,.22),1.6);for(let D=0;D<84;D++){let U=T(-1,2.6),H=Math.pow(T(),1.3)*.66;B(U,H+.03,T()<.16?3:T()<.22?2:T()<.55?0:1,(.27-.2*H)*T(.8,1.25),T(1.35,1.7))}b.length&&uu(b,4,_+.012)})},Yf=function(){for(let _ of Jn.values()){let g=new Ts(hi[_.k],qf,_.m.length);_.m.forEach((b,P)=>{g.setMatrixAt(P,b),g.setColorAt(P,_.c[P])}),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,g.name="plants",nn[_.l-1].add(g)}},_r=function(_,g,b,P,C){let Z=new De,W=U=>new X(...U),B=(U,H,L)=>{let w=W(_.at(U,H,L)),k=W(_.at(U+.02,H,L)).sub(w).normalize(),Y=W(_.at(U,H+.02,L)).sub(w).normalize(),j=k.clone().cross(Y).normalize();return Y.copy(j).cross(k),Z.clone().makeBasis(k,Y,j).setPosition(w)},q=(U,H,L,G,w)=>{if(E(L*3.7+U.k,G*5.1,2)>(U.fl||.1))return;let k=It,Y=1+Math.floor(E(L,G,5)*3);for(let j=0;j<Y;j++){let st=E(L,G,j+9)*360,rt=j?.13:0,Mt=L+Math.sin(st*_t)*rt,xt=G+Math.cos(st*_t)*rt;if(!U.ok(Mt,xt))continue;let Bt=(j?.92:1.18)*(1-.25*w),Ft=E(L*2,G*3,1)<.28,ne=B(Mt,xt,.135).multiply(fe([0,0,0],[Math.PI/2-T(.05,.45),0,T(-.3,.3)])).multiply(fe([0,0,0],[0,T(0,6)],Bt));for(let He=0;He<5;He++)We(H,"pet",ne.clone().multiply(fe([0,0,0],[0,He*72*_t])).multiply(fe([0,0,.012],[-.22,0])),Ft?"#f0e3cf":Ht(["#dfa0a2","#d78f95","#e6b1ae"]));We(H,"crumb",ne.clone().multiply(fe([0,.016,0],[0,0],[.03,.02,.03])),"#e3b850")}if(w<.9){let j=E(L,G,20)*360,st=L+Math.sin(j*_t)*.17,rt=G+Math.abs(Math.cos(j*_t))*.17;U.ok(st,rt)&&We(H,"crumb",B(st,rt,.12).multiply(fe([0,0,0],[0,0],[.028,.04,.028])),"#c9808a")}It=k},D=(U,H,L,G,w)=>{let k=W(_.at(U,H,0)),Y=T()<.5?-1:1,j=Math.round(G/.105);for(let st=0;st<j;st++){L+=T(-.34,.34)-L*.16;let rt=U+Math.sin(L)*.105,Mt=H+Math.cos(L)*.105;if(!_.ok(rt,Mt))break;let xt=W(_.at(rt,Mt,0)),Bt=xt.clone().sub(k),Ft=Bt.length(),ne=st/j,He=(w?.72:1.15)*(1-.5*ne),ve=_.l(Mt);We(ve,"vine",new De().compose(k,new qn().setFromUnitVectors(new X(0,1,0),Bt.normalize()),new X(He,Ft*1.12,He)),"#6a4a30");let Oe=.62+.75*nt(rt*1.1+_.k,Mt*1.1,_.k)+(w?.12:0),qe=Oe>.95||st>j-3?2:Oe>.3||st%2?1:0;for(let Rn=0;Rn<qe;Rn++){Y=-Y;let Ot=rt+Y*T(.03,.12),pe=Mt+T(-.03,.07);if(!_.ok(Ot,pe))continue;let Xe=T(.72,1.12)*(1-.38*ne),Et=ne>.72&&T()<.6;We(ve,"ivy",B(Ot,pe,.036+T(0,.045)).multiply(fe([0,.05,0],[0,0,Y*T(.05,.75)])).multiply(fe([0,0,0],[-T(.1,.42),T(-.25,.25)],Xe)),Ht(Et?Jf:Zf))}qe&&Mt>_.y0+.25&&q(_,ve,rt,Mt,ne),w<2&&st>1&&T()<(w?.1:.2)&&D(rt,Mt,L+(T()<.5?-1:1)*T(.7,1.25),(G-st*.105)*T(.35,.62)+.25,w+1),U=rt,H=Mt,k=xt}};D(g,b,C??T(-.2,.2),P,0)},Kf=function({f1:_,f2:g,h:b,Rs:P}){let C=le?.085:.02,z=L=>{let G=_i(L);return G>-148&&G<-98?g+(b-g)*(Math.floor((-98-G)/50*8)+1)/9-.22:G>97||G<-98?b-.2:_-.2},Z=ke.rw,W={k:3,y0:0,fl:.11,l:L=>L<_?1:3,at:(L,G,w)=>{let k=L/Z/_t,[Y,j]=Dt(oe(G)+Math.max(C,qt(k,G)+(at(k,G)>-.1?.07:0))+w,k);return[Y,G,j]},ok:(L,G)=>{let w=L/Z/_t,k=_i(w);return G<z(w)&&G>.03&&(k>17||k<-101)}};for(let[L,G]of[[72,3],[47,2],[116,5.2],[150,3.4],[171,6],[201,4.4],[232,5]])_r(W,L*_t*Z,.05,G*(L>97?b/5.2:_/2.2));let B=L=>{let G=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70];for(let w=0;w<8;w++)if(L>=G[w+1])return Math.min(7,w+1)*_/7;return 0},q={k:11,y0:0,fl:.24,l:()=>2,at:(L,G,w)=>{let[k,Y]=Dt(P+(le?.07:.02)+w,L/P/_t);return[k,G,Y]},ok:(L,G)=>{let w=L/P/_t;return w>-68.5&&w<4&&G<Math.min(B(w-1.5),B(w+1.5))-.2}};_r(q,-58*_t*P,.04,2.6),_r(q,-31*_t*P,.04,1.3);let[D,U]=Dt(1,97),H={k:23,y0:_,fl:.16,l:()=>3,at:(L,G,w)=>{let k=(le?.155:.03)+w;return[D*L-U*k,G,U*L+D*k]},ok:(L,G)=>L>1.02&&L<oe(G)-.1&&G>_&&G<b-.2};for(let[L,G]of[[1.22,3.3],[1.62,2.7],[2.3,2.4],[2.85,3]])_r(H,L,_+.06,G*(b-_)/3);Lt(()=>{It=2024;let L=ke.ht*.57,G=new De().makeTranslation(-.47,_,-.4).multiply(new De().makeRotationZ(-8*_t)).multiply(new De().makeRotationY(-24*_t)),w=G.clone().invert(),k=xt=>.82+.07*(xt+.3)/(L+.3),Y=(xt,Bt,Ft)=>Math.max(0,1-((xt-Bt)/Ft)**2),j=xt=>-U*xt[0]+D*xt[2],st={k:31,y0:.1,fl:.045,l:()=>4,at:(xt,Bt,Ft)=>new X(k(Bt)+.018+Ft+.085*Math.max(Y(Bt,L*.54,.17),Y(Bt,.1,.2)),Bt,-xt).applyMatrix4(G).toArray(),ok:(xt,Bt)=>{if(xt<-.6||xt>.6||Bt<.12||Bt>L-.2)return!1;let Ft=st.at(xt,Bt,0);return j(Ft)>(le?.21:.08)||Ft[1]>b+.1}},rt={...H,k:29,fl:.07,ok:(xt,Bt)=>{if(xt>oe(Bt)-.1||Bt<_+.05||Bt>b-.2)return!1;let Ft=new X(...H.at(xt,Bt,0)).applyMatrix4(w);return Ft.x>k(Ft.y)+.1||Ft.z<-.9}},Mt=xt=>{let Bt=.58;for(;Bt>-.58&&!st.ok(Bt,xt);)Bt-=.02;return Bt-.05};for(let[xt,Bt,Ft,ne]of[[1.26,.1,2.3,-.7],[1.55,1.45,1.6,-1.35]])_r(rt,xt,_+Bt*(b-_)/3,Ft,ne);for(let[xt,Bt,Ft]of[[.3,3,-.25],[1.45,1.9,-1.05],[2.45,1,-.9]]){let ne=xt*L/3.76;_r(st,Mt(ne),ne,Bt,Ft)}})},jf=function({px:_,pz:g,ex:b,ez:P,f1:C,f2:z,h:Z,rp:W,Rs:B,SR:q,reach:D,n:U,ri:H}){let L=(Et,ce,$t)=>new De().makeTranslation(Et,ce,$t),G=(Et,ce,$t,Ae=5,lt=1)=>{Ji=!0;let Yt=new ye(Ht($f));$t*=1.15;for(let me=0;me<Ae*4+4;me++){let Re=me<4,Gt=T(0,360),ot=$t*(Re?me?T(.25,.62):0:Math.sqrt(T(.12,.98))),ft=$t*(Re?T(.46,.62):T(.17,.3)*(1.3-.6*ot/$t)),gt=Re?0:Math.max(0,$t*.12*(1-ot/$t));We(Et,Re?"moss"+me%3:"crumb",ce.clone().multiply(fe([Math.sin(Gt*_t)*ot*lt,gt,Math.cos(Gt*_t)*ot],[Re?0:T(0,3),Gt*_t],Re?[ft*1.2,ft*.46,ft]:ft)),Yt.clone().offsetHSL(T(-.012,.012),0,T(-.035,.045)))}Ji=!1},w=(Et,ce,$t,Ae,lt=1)=>{let Yt=5+Math.floor(T(0,4));Mn(Yt,T(0,360),me=>We(Et,"grass",L(ce,$t-.01,Ae).multiply(fe([0,0,0],[0,(me+T(-14,14))*_t])).multiply(fe([0,0,.012],[-T(52,82)*_t,0],lt*T(.65,1.1))),Ht(du)))},k=(Et,ce,$t,Ae,lt=1,Yt)=>{let me=L(ce,$t,Ae);if(Mn(7,T(0,360),Re=>We(Et,"weed",me.clone().multiply(fe([0,0,0],[0,Re*_t])).multiply(fe([0,.005,.015],[-T(16,34)*_t,0],lt*T(.8,1.1))),Ht(du))),Yt)for(let[Re,Gt]of[[T(0,360),.26],[T(0,360),.19]].slice(0,Yt)){let[ot,ft]=Dt(.05,Re);We(Et,"stem",me.clone().multiply(fe([ot*lt,0,ft*lt],[0,0],[.7*lt,Gt*lt,.7*lt])),"#7d9440"),We(Et,"bead",me.clone().multiply(fe([ot*lt,(Gt+.01)*lt,ft*lt],[0,0],[.045*lt,.026*lt,.045*lt])),"#e0b23c"),We(Et,"bead",me.clone().multiply(fe([ot*lt,(Gt+.028)*lt,ft*lt],[0,0],[.026*lt,.018*lt,.026*lt])),"#ecc75a")}},Y=Math.max(ke.r0,oe(.45))+.02,j=Math.max(B,Math.min(ke.rt,4.4))+.5,st=[[60,.62],[29,.5],[-113,.6],[-138,.62],[128,.62]].map(([Et,ce])=>Dt(Y+ce,Et)),rt=(Et,ce,$t,Ae)=>$t.every(lt=>Math.hypot(Et-lt[0],ce-lt[1])>Ae);for(let Et=0;Et<46;Et++){let ce=T(-180,180),$t=ce>-73&&ce<13,Ae=Et%3!==0,lt=$t?B+.1:Y+.1,Yt=j-.34,me=Ae?Math.min(Yt,lt+T(0,.12)):lt+(Yt-lt)*T();if(Yt<lt||ce>4&&ce<21)continue;let[Re,Gt]=Dt(Ae&&!$t?me+qt(ce,.05):me,ce);rt(Re,Gt,st,.55)&&(Et%5===1?k(1,Re,0,Gt,T(.85,1.15),Et%2+1):w(1,Re,0,Gt,T(.7,1.1)*(Ae?1.1:.8)))}for(let Et of[-160,-128,-97,22,38,83,104,142,168]){let[ce,$t]=Dt(Y+.03+qt(Et,.05),Et);G(1,L(ce,.01,$t).multiply(fe([0,0,0],[0,Et*_t])),T(.12,.19),6,1.5)}for(let Et of[-66,-44,-17]){let[ce,$t]=Dt(B+.07,Et);G(2,L(ce,.01,$t).multiply(fe([0,0,0],[0,Et*_t])),.11,5,1.5)}Lt(()=>{for(let[Et,ce,$t]of[[47,.1,.13],[76,.14,.2],[83,.3,.11],[101,.16,.17],[112,.12,.24],[118,.34,.12],[151,.14,.15],[178,.12,.2],[186,.32,.11],[200,.14,.25],[209,.36,.13],[238,.16,.18],[262,.2,.15],[-88,.3,.2],[-79,.55,.12]]){let[Ae,lt]=Dt(Y+qt(Et,.05)+ce,Et);rt(Ae,lt,st,.4+$t)&&We(1,"rock",fe([Ae,$t*.22,lt],[T(-.2,.2),T(0,6)],[$t*1.25,$t*.72,$t]),Ht(["#a99c7a","#9a8a68","#b3a684","#94704e"]))}}),Lt(()=>{for(let[Et,ce,$t]of[[-67.5,.1,.33],[-64,.36,.24],[-60.5,.06,.22],[-49,.08,.26],[-45.5,.02,.17],[-14,.06,.22],[-9.5,.02,.14]]){let[Ae,lt]=Dt(B+.01,Et);We(2,"rock",fe([Ae,ce,lt],[T(-.3,.3),Et*_t+T(-.4,.4)],[$t*1.2,$t*.92,$t*.62]),Ht(["#a99c7a","#9a8a68","#b3a684"]))}});let Mt=le?.055:0,xt=(Et,ce,$t,Ae=oe(ce)+Math.max(Mt,qt(Et,ce)+.02),lt=ce<C?1:3)=>{let[Yt,me]=Dt(Ae,Et);G(lt,L(Yt,ce,me).multiply(fe([0,0,0],[0,Et*_t])).multiply(fe([0,0,0],[Math.PI/2,0])),$t*.62,6,3.4)},Bt=C/7;for(let[Et,ce,$t]of[[33,2,.09],[58,3,.1],[88,1,.11],[108,3,.1],[134,2,.13],[141,5,.1],[162,1,.12],[183,3,.12],[190,6,.1],[214,2,.14],[222,4,.11],[243,2,.13],[250,5,.12],[256,3,.14]])xt(Et,Bt*ce,$t);for(let[Et,ce]of[[-62,.45],[-48,.3],[-24,.22]])xt(Et,C*ce,.09,B+Mt,2);let Ft=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],ne=le?.012:0;for(let[Et,ce,$t]of[[0,1,"m"],[1,0,"t"],[2,1,"m"],[3,0,"m"],[4,1,"t"],[5,0,"t"],[6,1,"m"],[7,0,"m"]]){let Ae=C*Math.min(1,(Et+1)/7)+ne,lt=ce?Ft[Et+1]+1.6:Ft[Et+1]+2.2,Yt=ce?B-.08:oe(Ae)+.12,[me,Re]=Dt(Yt,lt);$t==="m"?G(2,L(me,Ae,Re),.1,5):w(2,me,Ae,Re,.58)}let He=(Et,ce,$t,Ae,lt,Yt,me)=>{let[Re,Gt]=Dt(Ae,lt);G(Et,L(ce+Re,Yt,$t+Gt).multiply(fe([0,0,0],[0,lt*_t])),me,7,1.5);let[ot,ft]=Dt(Ae+(Et===2?.1:.155),lt+T(-1,1));G(Et,L(ce+ot,Yt-.1,$t+ft).multiply(fe([0,0,0],[0,lt*_t])).multiply(fe([0,0,0],[Math.PI/2,0])),me*.62,3,1.5)};for(let Et of[-41,-12,8,31,69])He(2,0,0,oe(C)+.02,Et,C+(le?.04:0),T(.1,.14));for(let Et of[100,133,147,176,204])He(3,0,0,ke.rt-.06,Et,Z+(le?.045:0),T(.1,.15));for(let Et of[-120,-82,-20,14,38])He(3,_,g,W-.12,Et,z+(le?.035:0),T(.1,.14));let ve=Dt(oe(C)-.72,78),Oe=C+(le?.045:0),qe=(Et,ce)=>{let[$t,Ae]=Dt(1,97);return[$t*Et-Ae*ce,Ae*Et+$t*ce]};for(let[Et,ce,$t]of[[1.05,.24,"t"],[1.95,.26,"b"],[2.55,.24,"t"]]){let[Ae,lt]=qe(Et,ce);Math.hypot(Ae-ve[0],lt-ve[1])>.42&&($t==="b"?k(2,Ae,Oe,lt,.75,1):w(2,Ae,Oe,lt,.75))}for(let Et of[1.4,2.75]){let[ce,$t]=qe(Et,.2);G(2,L(ce,Oe,$t),.13,6,1.4)}for(let[Et,ce]of[[2.72,22],[2.7,44],[2.74,63],[1.75,58],[1.9,84],[2.3,33]]){let[$t,Ae]=Dt(Et*oe(C)/3.13,ce);Math.hypot($t-b,Ae-P)<q(0)+.12||Math.hypot($t-ve[0],Ae-ve[1])<.5||(Et>2.6?w(2,$t,Oe,Ae,.55):G(2,L($t,Oe-.012,Ae),.075,4,1.3))}Lt(()=>{if(!le)return;let[Et,ce]=Dt(1,97),$t=new X(-9,12,8).normalize(),Ae=(gt,Nt,ge)=>{if(Nt<Z&&gt*-ce+ge*Et>0==0*-ce+-1*Et>0&&Math.hypot(gt,ge)<oe(Math.min(Nt,Z))||Math.hypot(gt+.42,ge+.4)<1&&Nt<ke.ht||Math.hypot(gt-_,ge-g)<W&&Nt>z-.9&&Nt<z)return 1;let Ee=Math.hypot(gt-b,ge-P);for(let be=0;be<U;be++)if(Nt<C+H*(be+1)&&Ee<q(be))return 1;let Be=Math.hypot(gt-ve[0],ge-ve[1]);return Nt>C+.75&&Nt<Z&&Be<.95?.8:0},lt=[];for(let gt of[22,48])for(let Nt=0;Nt<360;Nt+=45)lt.push(new X(Math.sin(Nt*_t)*Math.cos(gt*_t),Math.sin(gt*_t),Math.cos(Nt*_t)*Math.cos(gt*_t)));let Yt=(gt,Nt,ge)=>{let Ee=0;for(let Be=.1;Be<4.6&&(Ee=Math.max(Ee,Ae(gt+ge.x*Be,C+.05+ge.y*Be,Nt+ge.z*Be)),Ee!==1);Be+=.14);return Ee},me=[],Re=.046;for(let gt of wn){let Nt=Math.max(1,Math.round(gt.L/Re));for(let ge=0;ge<=Nt;ge++){let Ee=ge/Nt,Be=gt.A[0]+(gt.B[0]-gt.A[0])*Ee,be=gt.A[1]+(gt.B[1]-gt.A[1])*Ee,Ke=(bn,Bn)=>Math.pow(1-Math.min(1,Math.max(0,bn)/Bn),1.4),Ge=.45*Yt(Be,be,$t)+.55*lt.reduce((bn,Bn)=>bn+Yt(Be,be,Bn),0)/lt.length,tn=Math.abs(-Be*ce+be*Et)-.2,an=Math.hypot(Be-ve[0],be-ve[1]),Ln=Math.abs(Ee-.5)*2,Nn=Math.max(Ke(tn,.55),Ke(Math.hypot(Be-b,be-P)-q(0),.42),.85*Ke(oe(C)-.31-Math.hypot(Be,be),.36),.9*Ke(an-.4,.35),.55*Ke(Math.abs(an-.95),.22))+.16*Ln**3;me.push({x:Be,z:be,dx:(gt.B[0]-gt.A[0])/gt.L,dz:(gt.B[1]-gt.A[1])/gt.L,v:.95*Ge+.8*Nn+.42*nt(Be*1.2+4,2,be*1.2+8)+.22*nt(Be*3.6+1,5,be*3.6)})}}let Gt=me.map(gt=>gt.v).sort((gt,Nt)=>gt-Nt),ot=Gt[Math.floor(me.length/3)],ft=Gt[Math.floor(me.length*.96)];window.seam=[me.length,me.filter(gt=>gt.v>ot).length];for(let gt of me){if(gt.v<=ot)continue;let Nt=Math.min(1,(gt.v-ot)/(ft-ot)),ge=Math.atan2(gt.dx,gt.dz),Ee=new ye("#93a44c").lerp(new ye("#58753f"),Math.min(1,.15+.75*Nt+.35*nt(gt.x*1.6,1,gt.z*1.6))),Be=(Ke,Ge,tn,an,Ln,Nn,bn)=>We(2,Ke,fe([gt.x+gt.dx*tn-gt.dz*Ge,Nn,gt.z+gt.dz*tn+gt.dx*Ge],[0,ge+T(-.35,.35)],[an,bn,Ln]),Ee.clone().offsetHSL(T(-.012,.012),0,T(-.03,.035))),be=.028+.052*Nt*Nt+.014*Nt;Be("pad"+Math.floor(T(0,2)),T(-.008,.008)*(1+2*Nt),0,be*T(.8,1.22),.046*T(.95,1.3)+.018*Nt,C+.028+.012*Nt,.024+.03*Nt);for(let Ke=0,Ge=Nt>.3?(Nt-.22)*3.1:0;Ke<Ge;Ke++){if(T()>.72)continue;let tn=T()<.5?-1:1,an=T()*T()*(.05+.17*Nt),Ln=(1-an*3.2)*(.62+.5*Nt);Be("pad"+Math.floor(T(0,2)),tn*(be*.75+an),T(-.03,.03),T(.032,.054)*Ln,T(.038,.066)*Ln,C+.041,T(.02,.034)*Ln)}T()<.08+.16*Nt&&Be("crumb",(T()<.5?-1:1)*(be+T(.01,.05+.1*Nt)),T(-.02,.02),T(.012,.02),T(.012,.02),C+.05,.012)}});for(let[Et,ce,$t]of[[0,30,"t"],[0,78,"m"],[1,-6,"m"],[2,52,"t"],[2,12,"m"],[3,70,"m"],[3,24,"t"]]){if(Et>=U-1)continue;let Ae=$t==="t"?q(Et+1)+.09:q(Et)-.05;if(Ae>D(ce)-.05)continue;let[lt,Yt]=Dt(Ae,ce),me=C+H*(Et+1)+ne;$t==="t"?w(3,b+lt,me,P+Yt,.52):G(3,L(b+lt,me,P+Yt).multiply(fe([0,0,0],[0,ce*_t])),.085,5,1.4)}let Rn=W/1.7,Ot=[[Dt(.92*Rn,-48),.34],[Dt(.9*Rn,-142),.6]].map(([Et,ce])=>[_+Et[0],g+Et[1],ce]).concat([[-1.69,-.58,.66],[-.4,-.4,1.25]]),pe=(Et,ce)=>Ot.every($t=>Math.hypot(Et-$t[0],ce-$t[1])>$t[2]);for(let[Et,ce,$t]of[[1.22,-100,0],[1.25,-75,1],[1.2,-15,0],[1.25,8,0],[.55,-85,0],[1.2,62,0],[.62,25,1]]){let[Ae,lt]=Dt(Et*Rn,ce);pe(_+Ae,g+lt)&&($t?k(3,_+Ae,z+.01,g+lt,.85,2):w(3,_+Ae,z+.01,g+lt,.8))}for(let[Et,ce]of[[0,"m"],[2,"t"],[4,"m"],[5,"t"],[7,"m"]]){let $t=z+(Z-z)*(Et+1)/9+ne,Ae=-98-50*(Et+1)/8+1.6,[lt,Yt]=Dt(ce==="t"?1.55:oe($t)-.32,Ae);pe(lt,Yt)&&(ce==="t"?w(3,lt,$t,Yt,.5):G(3,L(lt,$t,Yt),.1,5,1.3))}let Xe=[121,155,189].map(Et=>Dt(oe(Z)-.62,Et));for(let Et=0;Et<17;Et++){let ce=T(103,206),$t=Et%2?oe(Z)-T(.36,.46):T(1.75,oe(Z)-.7),[Ae,lt]=Dt($t,ce);!rt(Ae,lt,Xe,.4)||!pe(Ae,lt)||(Et%5===2?k(3,Ae,Z+.015,lt,.95,Et%3?1:2):w(3,Ae,Z+.015,lt,T(.7,1)))}},va=function(_,g=0){let b=_.attributes.position,P=new Float32Array(b.count*3),C=new ye(g?"#c2b493":"#a0977a"),z=new ye("#7f8d40"),Z=new ye;if(g){let W=new ye("#8a6242"),B=new ye("#b08a60"),q=new Float32Array(b.count*3);for(let D=0;D<b.count;D++){let U=b.getX(D),H=b.getY(D),L=b.getZ(D),[G,w,k]=Te(U,H,L),Y=nt(U*.7+11,H*1.3,L*.7)+.3*nt(U*3,H*4,L*3),j=nt(U*1.5+2,H*1.1,L*1.5+6)+.35*nt(U*5,H*5,L*5);Z.copy(C).offsetHSL(.02*(k-.5),.02,.12*(k-.45)).multiplyScalar(1.02),Z.toArray(P,D*3),q[D*3]=Math.max(0,Math.min(1,(j+.1)*1.25)),q[D*3+1]=Math.max(0,Math.min(1,.42+Y*.95)),q[D*3+2]=Wt(0,.36,w)}return _.setAttribute("aW",new Xn(q,3)),_.setAttribute("color",new Xn(P,3)),_}for(let W=0;W<b.count;W+=3){let B=(b.getX(W)+b.getX(W+1)+b.getX(W+2))/3,q=(b.getY(W)+b.getY(W+1)+b.getY(W+2))/3,D=(b.getZ(W)+b.getZ(W+1)+b.getZ(W+2))/3,U=nt(B*1.5+2,q*1.1,D*1.5+6)+.35*nt(B*5,q*5,D*5);if(Z.copy(C),g&&Z.lerp(Qf,Math.max(0,Math.min(.8,(nt(B*.8+11,q*1.6,D*.8)+.4*nt(B*3,q*4,D*3)+.1)*1.7))),Z.lerp(z,Math.max(0,Math.min(g?.7:.85,(U-(g?.22:.12))*2.6))).offsetHSL(0,0,.03*nt(B*6,q*6,D*6)),g){let[H,L,G]=Te(B,q,D);Z.offsetHSL(.015*(G-.5),-.03*G,.1*(G-.45)),Z.multiplyScalar(.42+.72*Wt(.02,.26,L))}for(let H=0;H<3;H++)Z.toArray(P,(W+H)*3)}return _.setAttribute("color",new Xn(P,3)),_},ep=function({px:_,pz:g,ex:b,ez:P,f1:C,f2:z,h:Z,rp:W,Rs:B,SR:q,reach:D,n:U,ri:H}){Lt(()=>{It=4711;let L=(ot,ft,gt)=>new X(ot,ft,gt),G=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],w=C/7,k=W/1.7,Y=L(-9,12,8).normalize(),j=Dt(oe(C)-.72,78),st=Dt(.92*k,-48),rt=Dt(.9*k,-142),Mt=8,xt=ot=>ot>-148&&ot<-98?z+(Z-z)*(Math.min(7,Math.floor((-98-ot)/50*8))+1)/9:ot>97||ot<-98?Z:C,Bt=ot=>{if(ot>=11||ot<=-70)return 0;for(let ft=0;ft<8;ft++)if(ot>=G[ft+1])return Math.min(7,ft+1)*w;return 0},Ft=Math.hypot,ne=(ot,ft,gt)=>{if(ft<0)return 1;let Nt=Ft(ot,gt),ge=_i(Math.atan2(ot,gt)/_t);if(ft<Z&&Nt<oe(ft)-.03&&ft<xt(ge)||ft<C&&Nt<B-.03&&ft<Bt(ge))return 1;let Ee=Ft(ot-_,gt-g);if(ft<z&&ft>C*.4&&Ee<(ft>z-.42?W-.03:.55+(W-.7)*Math.max(0,(ft-C*.4)/(z-C*.4))))return 1;let Be=Ft(ot-b,gt-P);if(ft>C&&ft<z){for(let be=0;be<U;be++)if(ft<C+H*(be+1)&&Be<q(be)-.03)return 1}if(ft>C&&ft<C+3.8&&Ft(ot+.47-.14*(ft-C),gt+.4)<.92||ft>C+6.4&&ft<C+7.6&&Ft(ot-.5,gt+.4)<1.25||ft>C&&ft<z+3.1&&Ft(ot+1.69,gt+.58)<(ft>z+1.8?.75:.46))return 1;if(Pc){let be=Ft(ot-_-st[0],(ft-z-1.5)*1.1,gt-g-st[1]);if(be<.92*k||(be=Ft(ot-_-rt[0],gt-g-rt[1]),ft>z+1&&ft<z+2.9&&be<.95*k*(z+3.1-ft)/2.1)||ft>C+.8&&ft<Z&&Ft(ot-j[0],gt-j[1])<.95)return .8}return 0},He=[];for(let[ot,ft]of[[20,5],[52,4]])for(let gt=0;gt<ft;gt++){let Nt=(gt+.4)*360/ft;He.push(L(Math.sin(Nt*_t)*Math.cos(ot*_t),Math.sin(ot*_t),Math.cos(Nt*_t)*Math.cos(ot*_t)))}let ve=(ot,ft)=>{let gt=0;for(let Nt=.12;Nt<4.4&&(gt=Math.max(gt,ne(ot.x+ft.x*Nt,ot.y+ft.y*Nt,ot.z+ft.z*Nt)),gt!==1);Nt+=.21);return gt},Oe=(ot,ft)=>{let gt=ot.clone().addScaledVector(ft,.07),Nt=0,ge=0;for(let Ee of He)ft.dot(Ee)>.1&&(Nt+=ve(gt,Ee),ge++);return .5*(ft.dot(Y)<=.02?1:ve(gt,Y))+.5*(ge?Nt/ge:1)},qe=(ot,ft)=>Math.pow(1-Math.min(1,Math.max(0,ot)/ft),1.4),Rn=L(0,1,0),Ot={},pe=(ot,ft,gt,{w0:Nt=.026,w1:ge=.05,ln:Ee=.048,flat:Be=1,pre:be=0,lean:Ke=0,spill:Ge=1,drape:tn=0}={})=>{let an=tn?.45:1;for(let Ye of ft)Ye.v=.62*Ye.wet+.4*an*nt(Ye.p.x*1.25+4,Ye.p.y*1.25+2,Ye.p.z*1.25+8)+.2*an*nt(Ye.p.x*3.7,Ye.p.y*3.7,Ye.p.z*3.7+5);if(be){let Ye=ft.map(hn=>hn.v).sort((hn,pt)=>hn-pt)[Math.floor(ft.length*be)];ft=ft.filter(hn=>hn.v>=Ye),gt/=1-be}for(let Ye of ft)Ye.v+=1*Oe(Ye.p,Ye.n);let Ln=ft.map(Ye=>Ye.v).sort((Ye,hn)=>Ye-hn),Nn=Ln[Math.floor(Ln.length*(1-gt))],bn=Ln[Math.floor(Ln.length*.985)],Bn=0;for(let Ye of ft){if(Ye.v<=Nn)continue;Bn++;let hn=Math.min(1,(Ye.v-Nn)/Math.max(.08,bn-Nn)),pt=Ye.n.clone().cross(Ye.d).normalize(),Zt=new ye("#93a44c").lerp(new ye("#58753f"),Math.max(0,Math.min(1,.12+.7*hn+.35*nt(Ye.p.x*1.6,Ye.p.y,Ye.p.z*1.6)))),jt=(Fn,Vn,Cn,Gn,Sn,ai,Ci,Tn=Ye.n,Pi=Ye.p)=>{let Hi=Pi.clone().addScaledVector(pt,Vn).addScaledVector(Ye.d,Cn).addScaledVector(Tn,ai),ki=T(-.35,.35),Ii=Ye.d.clone().multiplyScalar(Math.cos(ki)).addScaledVector(pt,Math.sin(ki)),ya=Tn.clone().cross(Ii).normalize();We(Ye.l,Fn,new De().makeBasis(ya.multiplyScalar(Gn),Tn.clone().multiplyScalar(Ci),Ii.multiplyScalar(Sn)).setPosition(Hi),Zt.clone().offsetHSL(T(-.012,.012),0,T(-.03,.035)))},Ze=()=>"pad"+Math.floor(T(0,2)),vn=Nt+ge*hn*hn+.012*hn;jt(Ze(),Ke*vn*.45+T(-.008,.008)*(1+2*hn),0,vn*T(.8,1.22),Ee*T(.95,1.3)+.016*hn,0,(.02+.03*hn)*Be);for(let Fn=0,Vn=hn>.35?(hn-.25)*2.6*Ge:0;Fn<Vn;Fn++){if(T()>.7)continue;let Cn=Ke||(T()<.5?-1:1),Gn=T()*T()*(.05+.16*hn),Sn=(1-Gn*3.2)*(.62+.5*hn);jt(Ze(),Cn*(vn*.8+Gn),T(-.03,.03),T(.032,.054)*Sn,T(.038,.066)*Sn,-.002,T(.02,.034)*Sn*Be)}if(T()<.06+.12*hn&&jt("crumb",(Ke||(T()<.5?-1:1))*(vn+T(.01,.12)),T(-.02,.02),T(.012,.02),T(.012,.02),.004,.012),tn&&hn>.4&&T()<.55){let Fn=L(Ye.p.x-Ye.c[0],0,Ye.p.z-Ye.c[1]).normalize(),Vn=Ye.p.clone().addScaledVector(Fn,Ye.lip);for(let Cn=0;Cn<2;Cn++){let Gn=T(.03,.05+.1*hn);jt(Ze(),0,T(-.03,.03),T(.034,.052),T(.03,.05),.004,.024,Fn,Vn.clone().addScaledVector(Rn,-Gn))}}}Ot[ot]=[ft.length,Bn]},Xe=.052,Et=(ot,ft,gt,Nt,ge,{cx:Ee=0,cz:Be=0,N:be,l:Ke,step:Ge=Xe}={})=>{let tn=[],an=Math.max(1,Math.round((typeof ot=="function"?ot(ft):ot)*(gt-ft)*_t/Ge));for(let Ln=0;Ln<=an;Ln++){let Nn=ft+(gt-ft)*Ln/an,bn=typeof ot=="function"?ot(Nn):ot,[Bn,Ye]=Dt(bn,Nn),hn=ge(Nn,Ee+Bn,Be+Ye);if(hn===null)continue;let pt=Dt(1,Nn);tn.push({p:L(Ee+Bn,typeof Nt=="function"?Nt(Nn):Nt,Be+Ye),d:L(pt[1],0,-pt[0]),n:be==="out"?L(pt[0],0,pt[1]):Rn.clone(),wet:hn,l:Ke,a:Nn})}return tn},ce=(ot,ft,gt,Nt,ge,Ee)=>{let Be=[],be=Dt(1,ot),Ke=Math.max(1,Math.round((gt-ft)/Xe));if(gt<=ft)return Be;for(let Ge=0;Ge<=Ke;Ge++){let tn=ft+(gt-ft)*Ge/Ke,an=ge(tn,be[0]*tn,be[1]*tn);an!==null&&Be.push({p:L(be[0]*tn,Nt,be[1]*tn),d:L(be[0],0,be[1]),n:Rn.clone(),wet:an,l:Ee,a:ot})}return Be},$t=le?.017:.004,Ae=Math.max(ke.r0,oe(.45))+.03;pe("foot",Et(ot=>ot>-70&&ot<11?B+.055:Ae+qt(ot,.05),-180,179,.012,ot=>.75+.25*Wt(0,.6,at(ot,.1)),{l:1,step:.07}),.5,{lean:0,w1:.075,ln:.062});let lt=[];for(let ot=0;ot<6;ot++){let ft=C*(ot+1)/7+$t;lt.push(...ce(G[ot+1]+1.75,oe(ft)+.07,B-.04,ft,gt=>.85+.15*qe(gt-oe(ft),.4),2)),lt.push(...Et(oe(ft)+.062,G[ot+1]+1.9,G[ot]-.5,ft,gt=>.8+.2*qe((gt-G[ot+1])*_t*oe(ft),.3),{l:2}))}lt.push(...Et(B-.45,-69,-53,C+$t,()=>.35,{l:2})),pe("stair",lt,.6);let Yt=(ot,ft)=>Ft(ot-_,ft-g)<W-.1||ft<P-.72;lt=[];for(let ot=0;ot<U-1;ot++)lt.push(...Et(q(ot+1)+.066,-180,180,C+H*(ot+1)+$t,(ft,gt,Nt)=>Yt(gt,Nt)||q(ot+1)+.1>D(ft)?null:.7+.3*qe(Ft(gt-_,Nt-g)-W+.05,.35),{cx:b,cz:P,l:3}));pe("round",lt,.42,{w1:.04}),lt=[];for(let ot=0;ot<7;ot++){let ft=z+(Z-z)*(ot+1)/9+$t,gt=-98-50*(ot+1)/8+2.1;lt.push(...ce(gt,.95,oe(ft)-.24,ft,(Nt,ge,Ee)=>Ft(ge+1.69,Ee+.58)<.6||Ft(ge+.47-.3,Ee+.4)<1?null:.7+.2*qe(Ft(ge+1.69,Ee+.58)-.6,.4),3))}pe("back",lt,.55),lt=[];let me=(Z-C)/Math.round((Z-C)/w),Re=(ot,ft,gt,Nt,ge)=>Et(Ee=>oe(ot)+.03,ft,gt,ot,Ee=>at(Ee,ot)>-.06||!ge(_i(Ee))?null:.95*Wt(1.5,0,ot)+.45*qe(xt(_i(Ee))-.15-ot,.35)+.55*Wt(-.55,-.06,at(Ee,ot)),{N:"out",l:Nt,step:.1});for(let ot=1;ot<7;ot++)lt.push(...Re(ot*w,13,290,1,ft=>ft>13||ft<-72));for(let ot=0;C+ot*me<Z-.3;ot++)lt.push(...Re(C+ot*me,99,261,3,ft=>C+ot*me<xt(ft)-.22));for(let ot=1;ot<7;ot++)lt.push(...Et(B+.03,-69,10,ot*w,ft=>ot*w>Bt(ft)-.2?null:.95*Wt(1.5,0,ot*w)+.4*qe(Bt(ft)-.15-ot*w,.3),{N:"out",l:2,step:.1}));pe("joint",lt,.15,{w0:.02,w1:.026,ln:.08,flat:.75,pre:.45,spill:.5});let Gt=(ot,ft,gt)=>ot.map(Nt=>({...Nt,c:ft,lip:gt}));if(pe("copeA",Gt(Et(oe(C)+.03,-50,96,C+.045,()=>.3,{l:2}),[0,0],.082),.2,{w0:.03,w1:.07,drape:1}),pe("copeB",Gt(Et(ke.rt-.02,99,211,Z+.05,()=>.3,{l:3}),[0,0],.102),.3,{w0:.03,w1:.07,drape:1}),pe("copeC",Gt(Et(W-.05,-178,180,z+.043,(ot,ft,gt)=>Ft(ft,gt)<oe(z)+.05||Ft(ft-b,gt-P)<q(U-1)+.1?null:.3,{cx:_,cz:g,l:3}),[_,g],.1),.34,{w0:.03,w1:.07,drape:1}),At.length){let ot=Z+.017,ft=new ye("#8fa246"),gt=new ye("#577a3c"),Nt=(Ee,Be,be,Ke,Ge,tn,an)=>We(3,"pad"+Math.floor(T(0,2)),new De().compose(L(Ee,Be,be),new qn().setFromAxisAngle(Rn,an),L(Ke,tn,Ge)),ft.clone().lerp(gt,Math.max(0,Math.min(1,.35+.5*nt(Ee*1.7,1,be*1.7)+T(-.15,.15))))),ge=(Ee,Be,be)=>{for(let Ke=0,Ge=4+Math.floor(T(0,3)),tn=T(0,360);Ke<Ge;Ke++)We(3,"grass",new De().makeTranslation(Ee,ot-.01,Be).multiply(fe([0,0,0],[0,(tn+Ke*360/Ge+T(-16,16))*_t])).multiply(fe([0,0,.01],[-T(50,80)*_t,0],be*T(.6,1.05))),Ht(["#6f9440","#88a84c","#5c8440"]))};At.forEach(([Ee,Be,be,Ke,Ge],tn)=>{let an=Math.cos(Ge),Ln=Math.sin(Ge),Nn=(bn,Bn)=>[Ee+bn*an+Bn*Ln,Be-bn*Ln+Bn*an];for(let[bn,Bn]of[[be,(Ye,hn)=>[Ye,hn*(Ke/2+.012)]],[Ke,(Ye,hn)=>[hn*(be/2+.012),Ye]]])for(let Ye of[-1,1])for(let hn=-bn/2;hn<=bn/2;hn+=.052){let[pt,Zt]=Nn(...Bn(hn+T(-.012,.012),Ye)),jt=.5+.5*nt(pt*3.4+3,2,Zt*3.4)+T(-.1,.1);if(jt<.54)continue;let Ze=.62+1.5*(jt-.54);Nt(pt,ot,Zt,T(.032,.056)*Ze,T(.038,.064)*Ze,T(.02,.034)*Ze,Ge+(bn===be?Math.PI/2:0)+T(-.4,.4))}if(T()<.52){let[bn,Bn]=Nn((T()<.5?-1:1)*(be/2+.03),(T()<.5?-1:1)*(Ke/2+.02));ge(bn,Bn,T(.42,.66))}})}window.mossLog=Ot})},np=function(_){let{px:g,pz:b,f1:P,f2:C,h:z,rp:Z,Rs:W}=_;Jn=new Map;let B=Z/1.7;{let[U,H]=Dt(.92*B,-48),L=Ac(3,"beech",g+U,C-.05,b+H,.9*Math.min(1.1,B),12);Rc(3,g+U,C+.012,b+H,.2,.46,7,["#b3a548","#9bb04c","#c08a3c","#7d9a42"],3301)}{let[U,H]=Dt(.9*B,-142),L=g+U,G=b+H,w=.44;zt(3,O([[0,C-.05],[w-.05,C-.05],[w-.05,C+.27],[0,C+.27]],24),Fe,k=>k.position.set(L,0,G)),zt(3,O([[0,C+.2],[w-.14,C+.2],[w-.14,C+.3],[0,C+.31]],20),ma,k=>k.position.set(L,0,G)),le&&(as(3,w,0,360,C+.01,.155,.2,.32,{cx:L,cz:G}),as(3,w+.02,14,374,C+.165,.155,.24,.34,{cx:L,cz:G})),Ac(3,"cedar",L,C+.24,G,.86*Math.min(1.1,B),25),Rc(3,L,C+.3,G,.15,.29,6,["#58885a","#8aa65a","#6f7f45"],3302)}{let[U,H]=Dt(oe(P)-.72,78),L=.4;le&&as(2,L,0,360,P+.02,.15,.18,.3,{cx:U,cz:H}),zt(2,O([[0,P-.03],[L-.08,P-.03],[L-.08,P+.12],[0,P+.14]],20),ma,G=>G.position.set(U,0,H)),Ac(2,"willow",U,P+.06,H,Math.max(.7,Math.min(1.25,(z-P+.12)/2.98)),-20),Rc(2,U,P+.128,H,.16,.31,6,["#c0c660","#d8cc70","#95a648"],3303)}let q=(U,H,L,G,w)=>{let[k,Y]=Ic(U,H);Sc(1,k,0,Y,L,G,w)},D=Math.max(ke.r0,oe(.45))+.02;q(60,D+.62,1.1,0,(U,H)=>{Un(U,H,"leaf",8,1,22),Un(U,H,"leaf",8,.85,48,22.5),Mn(3,60,L=>{let[G,w]=Dt(.13,L);pr(U,H.clone().multiply(fe([G,0,w],[0,L*_t])).multiply(fe([0,0,0],[9*_t,0])),.92)}),pr(U,H,1.08)}),q(29,D+.5,.78,0,(U,H)=>{Un(U,H,"leaf",8,.8,38);let L=(G,w,k,Y)=>{let[j,st]=Dt(G,Y),rt=H.clone().multiply(fe([j,w,st],[0,Y*_t])).multiply(fe([0,0,0],[k*_t,0],1.25));We(U,"stem",H.clone().multiply(fe([j*.4,0,st*.4],[0,Y*_t])).multiply(fe([0,0,0],[k*.6*_t,0],[1,w+.02,1])),"#6f8a35"),Ri(U,rt,...fu)};L(0,.27,0,0),Mn(6,0,G=>L(.14,.2,34,G))}),q(-113,D+.6,.95,0,(U,H)=>{Un(U,H,"leaf",8,.85,32),Un(U,H,"leaf",8,.8,56,22.5),pr(U,H,.95)});{let[U,H]=Ic(-138,D+.62);su(1,U,0,H,1,-138,[pu,mu])}{let[U,H]=Ic(128,D+.62);su(1,U,0,H,1.15,128,[fu,pu])}{let[U,H]=Dt(W-.34,-57);Sc(2,U,P+.005,H,.86,0,(L,G)=>{Un(L,G,"blade",6,1,56),Un(L,G,"blade",6,.85,74,30),Mn(6,0,w=>{let[k,Y]=Dt(.05,w);iu(L,G.clone().multiply(fe([k,0,Y],[0,w*_t])).multiply(fe([0,0,0],[15*_t,0])),.85,.46)}),Mn(3,30,w=>{iu(L,G.clone().multiply(fe([0,0,0],[0,w*_t])).multiply(fe([0,0,.02],[5*_t,0])),.85,.62)})})}for(let U of[121,155,189]){let[H,L]=Dt(oe(z)-.62,U);Sc(3,H,z+.012,L,.82,U,(G,w)=>{Un(G,w,"leaf",8,.9,30);let k=(Y,j,st,rt)=>{let[Mt,xt]=Dt(Y,rt);We(G,"stem",w.clone().multiply(fe([Mt*.4,0,xt*.4],[0,rt*_t])).multiply(fe([0,0,0],[st*.6*_t,0],[1,j+.02,1])),"#6f8a35"),Ri(G,w.clone().multiply(fe([Mt,j,xt],[0,rt*_t])).multiply(fe([0,0,0],[st*_t,0],1.25)),...mu)};k(0,.3,0,0),Mn(6,0,Y=>k(.14,.22,34,Y))})}Kf({f1:P,f2:C,h:z,Rs:W}),xn=!0,jf(_),xn=!1,ep(_),Gf(_),Wf(_),Yf()},gu=function(){It=7,sn=new Map;let _=le?"#8c8a72":null;Ve.color.set(_||"#c9b08c"),Dn.color.set(_||"#b7b58f"),Fe.color.set(_||"#a9b6ae"),on.color.set(le?"#f3e7c8":"#ecdfc2"),At.length=0;for(let Ot of nn)Ot.traverse(pe=>{pe.isInstancedMesh?(pe.dispose(),pe.userData.kit&&pe.geometry.dispose()):pe.geometry&&!pe.geometry.userData.keep&&pe.geometry.dispose()}),Ot.clear();let{f1:g,f2:b,h:P,rp:C,ht:z}=ke,Z=ke.r0+.85,W=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],B=le?.036:0;zt(1,Qt(oe,0,360,0,g),Ve);let q=Math.max(Z,Math.min(ke.rt,4.4))+.5;Ue.scale.set(q,1,q),Ue.position.y=-.275,Ue.material=Me,Ue.visible=!le,le?kf(q):(Se.position.y=-.55,$.value=1);for(let Ot=0;Ot<8;Ot++)zt(2,Qt(()=>Z,W[Ot+1],W[Ot],0,g*Math.min(1,(Ot+1)/7)+(Ot>5?-.004:0)-B),Dn);Jt(2,oe(g)-.16,12,86,g+.03);let D=oe(g)-.05,[U,H]=Dt(D,-83),L=5,G=(b-g)/(L+1);le?(zt(3,va(ct([[.55,g*.3],[.85,g*.8],[1,g+.2],[C-.25,b-.75],[C-.1,b-.4]]),1),xa,Ot=>Ot.position.set(U,0,H)),zt(3,O([[0,b-.45],[C-.06,b-.45],[C-.06,b-.03],[0,b-.03]]),Fe,Ot=>Ot.position.set(U,0,H)),zt(3,O([[0,b-.1],[C-.26,b-.1],[C-.26,b+.01],[0,b+.01]]),cn,Ot=>Ot.position.set(U,0,H))):zt(3,O([[0,g*.45],[.35,g*.45],[.7,g],[C-.06,b-.42],[C,b-.38],[C,b],[0,b]]),Fe,Ot=>Ot.position.set(U,0,H));let w=U*(1-C/D),k=H*(1-C/D)+.1;{let Ot=C-.15,pe=Gt=>{let[ot,ft]=Dt(Ot,Gt);return[U+ot,H+ft]},Xe=-83,Et=-83;for(;Xe>-250;){let[Gt,ot]=pe(Xe-2),ft=Math.atan2(Gt,ot)/_t;if((ft<-97||ft>90)&&Math.hypot(Gt,ot)<oe(b)+.16)break;Xe-=2}for(;Et<90;){let[Gt,ot]=pe(Et+2);if(Math.hypot(Gt-w,ot-k)<ke.sw+.38)break;Et+=2}let ce=Math.max(5,Math.round(Ot*(Et-Xe)*_t/.7)),$t=3;ae(3,_e,Ot,Xe,Et-(Et-Xe)*$t/ce,b+.02,Ct,ce-$t,U,H);let[Ae,lt]=pe(Xe),Yt=Math.atan2(Ae,lt)/_t,me=[[Ae,b+.02,lt]],Re=(Gt,ot,ft)=>{let[gt,Nt]=Dt(ot,Gt);return me.push([gt,ft,Nt]),[gt,Nt]};for(let Gt=0;Gt<8;Gt++){let ot=-98-50*(Gt+.5)/8;if(ot>Yt-5||Gt%2&&Gt<7||Gt===6)continue;let ft=b+(P-b)*(Gt+1)/9,[gt,Nt]=Re(ot,oe(ft)-.13,ft);wt(3,gt,ft,Nt,ot,Ct)}Re(206,ke.rt-.18,P);for(let Gt=1;Gt<me.length;Gt++)for(let[ot,ft]of Ct.r){let gt=new X(...me[Gt-1]),Nt=new X(...me[Gt]);gt.y+=ot,Nt.y+=ot;let ge=Nt.clone().sub(gt),Ee=ge.length();zt(3,te((Be=>{let be=Be.attributes.uv;for(let Ke=0;Ke<be.count;Ke++)be.setX(Ke,be.getY(Ke));return Be})(new hs(ft,ft,Ee,6,3)),1,()=>[Gt*2.3,ot*9,Gt*5.1+2]),he,Be=>{Be.position.copy(gt).add(Nt).multiplyScalar(.5),Be.quaternion.setFromUnitVectors(new X(0,1,0),ge.normalize())})}window.railA=[Xe,Et]}let Y=Ot=>ke.sw+ke.sd*(L-1-Ot),j=oe(g)-.04,st=Ot=>{let pe=Math.sin(Ot*_t),Xe=Math.cos(Ot*_t),Et=w*pe+k*Xe;return-Et+Math.sqrt(Math.max(0,Et*Et+j*j-w*w-k*k))};for(let Ot=0;Ot<L;Ot++)zt(3,kn(pe=>Math.min(Y(Ot),st(pe)),w,k,g-.05,g+G*(Ot+1)-B),Fe);for(let Ot=0;Ot<8;Ot++)zt(3,Qt(oe,-98-50*(Ot+1)/8,-98-50*Ot/8,g-.05,b+(P-b)*(Ot+1)/9-B),Fe);zt(3,Qt(oe,97,212,g-.05,P),Fe),ae(3,_e,ke.rt-.18,104,206,P,Ct,9);let[rt,Mt]=[-1.69,-.58],xt=b+2.1;zt(4,O([[0,g],[.46,g],[.42,b+1],[.46,xt],[0,xt]],10),ie,Ot=>Ot.position.set(rt,0,Mt)),le||zt(4,O([[0,xt-.06],[.7,xt-.06],[.36,xt+.55],[.15,xt+1.15],[0,xt+1.5]],10),en,Ot=>Ot.position.set(rt,0,Mt));let Bt=new Ei,Ft=new Ei;Bt.position.set(-.47,g,-.4),Bt.rotation.z=-8*_t,Ft.rotation.y=-24*_t,Bt.add(Ft),nn[3].add(Bt);let ne=z*.57;{let Ot=ut(1.64,1.5,1.78,1.56,-.3,ne),pe=Ot.attributes.uv;for(let Xe=0;Xe<pe.count;Xe++)pe.setX(Xe,pe.getX(Xe)*.49+(Math.floor(Xe/4)===4||Math.floor(Xe/4)===1?.005:.505));zt(Ft,Ot,le?re:on)}zt(Ft,S(1.96,.2,1.76),_e,Ot=>Ot.position.y=ne);let He=2.62,ve=1.36;if(!le){for(let Ot of[-1,1])for(let pe of[-1,1])zt(Ft,S(.24,z-ne,.24),_e,Xe=>Xe.position.set(Ot*.8,(z+ne)/2,pe*.68));zt(Ft,S(1.94,.18,1.7),_e,Ot=>Ot.position.y=z),zt(Ft,Vt(1.78,1.5,z+.05,1.08),on);for(let Ot of[-1,1]){let pe=Math.hypot(He/2,ve*.98);zt(Ft,S(pe+.06,.13,2.25),en,Xe=>{Xe.position.set(Ot*He/4,z-.1+ve/2+.05,0),Xe.rotation.z=-Ot*Math.atan2(ve*.98,He/2)})}}let Oe=(z-ne)*.42;zt(Ft,Je([[0,.6],[.29,.585],[.36,.3],[.5,.035],[.565,-.03],[.605,-.045],[.645,-.02],[.655,.02],[.64,.055],[.605,.085],[.575,.115],[.583,.128],[.583,.15],[.56,.165],[.515,.235],[.475,.33],[.448,.44],[.432,.54],[.44,.552],[.44,.585],[.428,.597],[.417,.67],[.424,.68],[.424,.7],[.412,.712],[.385,.8],[.335,.89],[.255,.955],[.15,.99],[0,1]],72),Ne,Ot=>{Ot.scale.setScalar(Oe),Ot.position.y=z-.16-Oe}),zt(Ft,new us(.1,1),Pt,Ot=>Ot.position.y=z-.2-Oe*1.02),zt(Ft,new hs(.035,.035,.3,8),_e,Ot=>Ot.position.y=z-.12);{let Ot=pe=>{let Xe=_i(pe);return Xe>-148&&Xe<-98?b+(P-b)*(Math.floor((-98-Xe)/50*8)+1)/9:Xe>97||Xe<-98?P:g};le?(we={},Le(Ot),zt(1,va(je(0,g),1),xa),zt(3,va(je(g,P-.2,99,211),1),xa),zt(3,va(je(g,b,210,264),1),xa)):(at=()=>-9,qt=()=>0)}if(le){Bt.updateWorldMatrix(!0,!0);let Ot=Ft.matrixWorld.clone(),pe=g/7,Xe=lt=>{if(lt=_i(lt),lt>W[0]||lt<-70)return 0;for(let Yt=0;Yt<8;Yt++)if(lt>=W[Yt+1])return Math.min(7,Yt+1)*pe;return 0};fr(1,oe,0,360,0,g,{ch:pe,hide:(lt,Yt,me)=>{let Re=_i(lt),Gt=Math.min(Xe(Re-3),Xe(Re+3));return at(lt,Yt+me/2)>.24||Yt+me<=Gt+.01||Re<-52&&Re>-70}}),as(1,oe(g)+.09,-52,97,g-.13,.16,.4,.62,{red:.08});for(let lt=0;lt<7;lt++)fr(2,()=>Z,-70,W[Math.max(0,lt)]-0,lt*pe,Yt=>Math.min((lt+1)*pe,Xe(Yt)-.14),{ch:pe,n0:1,hide:(Yt,me,Re)=>Xe(Yt)-.14-me<.05});for(let lt=0;lt<8;lt++){let Yt=g*Math.min(1,(lt+1)/7),me=(W[lt]+W[lt+1])/2,Re=(W[lt]-W[lt+1])*_t,Gt=oe(Yt)-.05,ot=2,ft=(Z+.05-Gt)/ot;for(let gt=0;gt<ot;gt++){let Nt=Gt+ft*(gt+.5),ge=Re*Nt>.95?2:1;for(let Ee=0;Ee<ge;Ee++){let Be=(W[lt]-W[lt+1])/ge,be=Yt+.005+T(-.004,.006);T(),T(),mn(2,W[lt+1]+Be*Ee,W[lt+1]+Be*(Ee+1)+(Ee===ge-1?1.5:0),Gt+ft*gt,Gt+ft*(gt+1)+(gt===ot-1?.02:0),be,.15,Ai(.12))}}if(lt<7)for(let gt=0;gt<3;gt++){let Nt=(Z-Gt)/3,[ge,Ee]=Dt(Gt+Nt*(gt+.5),W[lt]-.35);oi(2,.12,pe-.17,Nt-.02,[ge,Yt-.145-(pe-.15)/2,Ee],[0,W[lt]*_t,0],Ai())}}for(let lt=0;lt<7;lt++){let Yt=oe(lt*pe)-.05,me=Z-Yt,Re=0;for(;Re<me-.1;){let Gt=Math.min(me-Re,Ht(ur)),[ot,ft]=Dt(Yt+Re+Gt/2,-70);oi(2,.16,pe-.02-(lt===6?.14:0),Gt-.02,[ot+.03*Math.sin(-160*_t),(lt+.5)*pe-(lt===6?.07:0),ft+.03*Math.cos(-160*_t)],[0,-70*_t,0],Ai()),Re+=Gt}}let Et=(P-g)/Math.round((P-g)/pe),ce=lt=>{let Yt=_i(lt);return Yt>-148&&Yt<-98?b+(P-b)*(Math.floor((-98-Yt)/50*8)+1)/9:P};fr(3,oe,97,262,g,lt=>ce(lt)-.13,{ch:Et,red:.09,hide:(lt,Yt,me)=>at(lt,Yt+me/2)>.24}),as(3,ke.rt+.06,97,212,P-.13,.17,.38,.6,{red:.08});for(let lt=0;lt<8;lt++){let Yt=b+(P-b)*(lt+1)/9,me=-98-50*(lt+1)/8,Re=-98-50*lt/8,Gt=oe(Yt)+.05,ot=5,ft=(Gt-.75)/ot;for(let gt=0;gt<ot;gt++){let Nt=Yt+.005+T(-.004,.006);T(),T(),mn(3,me,Re+1.5,.75+ft*gt,.75+ft*(gt+1),Nt,.15,Ai(.1))}}{let[lt,Yt]=Dt(1,97),me=ke.rt-.05;for(let Gt=0,ot=Math.round((P-g)/pe);Gt<ot;Gt++){let ft=(P-.13-g)/ot,gt=g+(Gt+.5)*ft,Nt=oe(gt)-.02,ge=.35;for(;ge<Nt-.08;){let Ee=Math.min(Nt-ge,Ht(ur));oi(3,Ee-.02,ft-.02,.17,[lt*(ge+Ee/2)+.035*Math.sin(7*_t)*-1+-0,gt,Yt*(ge+Ee/2)+.045+T(-.008,.016)],[T(-.012,.012),7*_t,T(-.008,.008)],Ai(.1)),ge+=Ee}}let Re=.4;for(;Re<me;){let Gt=Math.min(me-Re,.62);oi(3,Gt-.018,.17,.36,[lt*(Re+Gt/2),P-.045,Yt*(Re+Gt/2)-.08],[0,7*_t,0],Ai(.08)),Re+=Gt}}zt(3,Qt(lt=>ke.rt-.3,99,212.6,P-.05,P+.015),cn),Lt(()=>{It=9127;let lt=Dt(1,212),Yt=[-lt[1],lt[0]],me=ke.rt/3.8,Re=P+.015,Gt=(ot,ft,gt,Nt,ge,Ee,Be=.12,be=.034)=>{let Ke=lt[0]*ot+Yt[0]*ft,Ge=lt[1]*ot+Yt[1]*ft;if(Math.hypot(Ke,Ge)+gt*.4>ke.rt-.36||Math.hypot(Ke+.05,Ge+.4)<1+gt*.5)return;let an=Math.atan2(-lt[1],lt[0])+ge;ee=.7,oi(3,gt,Be,Nt,[Ke,Re+be-Be/2+T(-.006,.008),Ge],[T(-.022,.022),an,T(-.022,.022)],Ee||Ht(["#d8d3c0","#dccfae","#c4c7bc","#e2d9bf"])),ee=0,At.push([Ke,Ge,gt,Nt,an])};for(let ot=1.16;ot<ke.rt-.44;){let ft=Math.min(Ht([.4,.52,.64]),ke.rt-.4-ot);if(ft<.16)break;let gt=T(.22,.4);Gt(ot+ft/2,gt/2-.055,ft-.024,gt,T(-.025,.025),0,.14),ot+=ft}for(let[ot,ft,gt]of[[.47,.74,.05],[.74,.46,.09]])for(let Nt=1.22+ot*.55;Nt<ke.rt-.5;){let ge=Ht([.34,.44,.54]);T()<ft&&Gt(Nt+ge/2+T(-gt,gt),ot+T(-gt,gt),ge-.05,T(.19,.25),T(-gt,gt)*2.4),Nt+=ge+T(0,.1)}for(let[ot,ft,gt,Nt,ge,Ee]of[[1.02,1.72,.44,.26,.24],[1.06,2.3,.4,.24,-.18],[1.42,1.98,.42,.26,.12,"#b8694c"],[1.8,1.78,.4,.25,-.36],[2.16,2.02,.38,.25,.22],[2.58,1.84,.34,.23,-.2],[3.02,1.98,.3,.21,.3]])Gt(ft*me,ot*me,gt,Nt,ge,Ee,.12,.026)}),fr(3,()=>C-.03,0,360,b-.42,b-.14,{cx:U,cz:H,n0:1,red:.2}),as(3,C+.03,0,360,b-.14,.17,.36,.52,{cx:U,cz:H,red:.14});let $t=(lt,Yt)=>Math.hypot(lt-U,Yt-H)<C-.25||Yt<k-.75,Ae=(lt,Yt,me,Re,Gt,ot)=>{let ft=[],gt=null;for(let Nt=0;Nt<=240;Nt++){let ge=-180+Nt*1.5,[Ee,Be]=Dt(lt(ge),ge),be=[w+Ee,k+Be];if($t(...be)){gt=null;continue}gt||ft.push(gt=[]),gt.push(be)}for(let Nt of ft){let ge=[0];for(let tn=1;tn<Nt.length;tn++)ge.push(ge[tn-1]+Math.hypot(Nt[tn][0]-Nt[tn-1][0],Nt[tn][1]-Nt[tn-1][1]));let Ee=ge.at(-1);if(Ee<.2)continue;let Be=tn=>{let an=1;for(;an<ge.length-1&&ge[an]<tn;)an++;let Ln=(tn-ge[an-1])/(ge[an]-ge[an-1]||1);return[Nt[an-1][0]+(Nt[an][0]-Nt[an-1][0])*Ln,Nt[an-1][1]+(Nt[an][1]-Nt[an-1][1])*Ln]},be=Math.max(1,Math.round(Ee/.46)),Ke=Ee/be,Ge=ot?Ke/2:0;for(let tn=0;tn<be+(ot?1:0);tn++){let an=Math.max(0,tn*Ke-Ge),Ln=Math.min(Ee,(tn+1)*Ke-Ge);if(Ln-an<.08)continue;let Nn=Be(an),bn=Be(Ln),Bn=bn[0]-Nn[0],Ye=bn[1]-Nn[1],hn=Math.hypot(Bn,Ye),pt=Math.min(.09,hn*hn/8/Math.max(.3,Math.hypot((Nn[0]+bn[0])/2-w,(Nn[1]+bn[1])/2-k))),Zt=Ye/hn,jt=-Bn/hn,Ze=((Nn[0]+bn[0])/2-w)*Zt+((Nn[1]+bn[1])/2-k)*jt<0?-1:1,vn=Zt*Ze,Fn=jt*Ze;oi(3,hn-.018,me,Re,[(Nn[0]+bn[0])/2+vn*(Gt+pt-Re/2),Yt+me/2+T(-.004,.005),(Nn[1]+bn[1])/2+Fn*(Gt+pt-Re/2)],[T(-.008,.008),Math.atan2(vn,Fn)+T(-.008,.008),T(-.006,.006)],Ai(.14))}}};for(let lt=0;lt<L;lt++){let Yt=Y(lt),me=g+G*(lt+1),Re=Gt=>Math.min(Yt,st(Gt));if(Ae(Re,me-.15,.155,Math.min(.44,Yt*.9),.04,lt%2),Ae(Re,me-G+.005,G-.165,.17,.02,!(lt%2)),lt===L-1)for(let Gt=1;Yt-Gt*.42>.12;Gt++)Ae(ot=>Math.min(Yt,st(ot))-Gt*.42,me-.155,.155,.44,.03,Gt%2)}zt(2,O([[0,g-.06],[oe(g)-.29,g-.06],[oe(g)-.29,g+.012],[0,g+.012]],72),tp),In(2,oe(g)-.3,g,(lt,Yt)=>{let me=_i(Math.atan2(lt,Yt)/_t);return!(me>97||me<-98)&&Math.hypot(lt-w,Yt-k)>Y(0)-.12&&Math.hypot(lt+.47,Yt+.4)>.75&&!(Pc&&Math.hypot(lt-Dt(oe(g)-.72,78)[0],Yt-Dt(oe(g)-.72,78)[1])<.36)}),Lt(()=>{let Re=z+ve+.1,Gt=pt=>.17*(pt/1.2)**2-.05,ot=pt=>Re-1.62*(.46*pt+.54*(1-Math.pow(Math.max(0,1-pt),1.65))),ft=pt=>Math.atan2(ot(pt-.01)-ot(Math.min(1,pt+.01)),1.46*(Math.min(1,pt+.01)-pt+.01)),gt=(pt,Zt,jt,Ze,vn,Fn,Vn=9,Cn=[0,0,1])=>Ys(Ft,[...Array(Vn+1)].map((Gn,Sn)=>{let ai=Sn/Vn,Ci=Math.sin(Math.PI*ai)*jt,Tn=Zt[0]-pt[0],Pi=Zt[1]-pt[1],Hi=Math.hypot(Tn,Pi)||1;return[pt[0]+Tn*ai-Pi/Hi*Ci,pt[1]+Pi*ai+Tn/Hi*Ci,pt[2]+(Zt[2]-pt[2])*ai]}),Ze,vn,Cn,Fn),Nt="#a9793f";ht("wood",()=>{for(let pt of[-1,1])for(let Zt of[-1,1])gi("low",()=>Kn(4,[pt*.86,-.05,Zt*.78],[pt*.92,ne-.05,Zt*.8],.25,.25,Ot)),gi("sunpost",()=>Kn(4,[pt*.83,ne+.05,Zt*.7],[pt*.79,z+.02,Zt*.68],.23,.23,Ot));for(let pt of[-1,1])gi("lowbeam",()=>{Kn(4,[-.9,.1,pt*.82],[.9,.1,pt*.82],.2,.15,Ot),Kn(4,[-1.1,ne-.02,pt*.9],[1.1,ne+.02,pt*.9],.26,.2,Ot)}),gi("sunbeam",()=>Kn(4,[-1.04,z+.03,pt*.74],[1.04,z-.01,pt*.74],.22,.2,Ot)),J=pt<0,gi("lowbrace",()=>Kn(4,[-.3,ne-.74,pt*.815],[.3,ne-.74,pt*.815],.1,.08,Ot)),J=!1;for(let pt of[-1,1])gi("lowbeam",()=>Kn(4,[pt*.98,ne,-.84],[pt*.98,ne,.84],.24,.2,Ot)),gi("sunbeam",()=>Kn(4,[pt*.9,z+.01,-.72],[pt*.9,z+.01,.72],.2,.18,Ot)),gi("lowbeam",()=>{Kn(4,[pt*.88,.1,-.7],[pt*.88,.1,.7],.18,.13,Ot),Kn(4,[pt*.905,ne*.54,-.7],[pt*.905,ne*.54,.7],.14,.1,Ot)});for(let pt=0;pt<6;pt++)oi(4,1.86,.05,.265,[0,ne+.1+.006*(pt%2),-.7+.28*pt],[0,.01*(pt%3-1),0],"#8a5633",Ot)});for(let pt of[-1,1])for(let Zt of[-1,1])gt([Zt*.82,ne-1.02,pt*.82],[Zt*.16,ne-.1,pt*.82],Zt*.12,.15,.11,"#7a5030"),gt([Zt*.76,z-.74,pt*.7],[Zt*.24,z-.06,pt*.7],Zt*.13,.13,.12),Ys(Ft,[[.52,0],[.4,.02],[.27,.07],[.17,.15],[.11,.22]].map(([jt,Ze])=>[Zt*.88,ne-jt,pt*(.86+Ze)]),.16,.16,[1,0,0],"#7a5030");let ge=new Wr,Ee=9;ge.moveTo(-.9,z);for(let pt=Ee;pt>=-Ee;pt--){let Zt=Math.abs(pt)/Ee*.62;ge.lineTo(-Math.sign(pt)*1.46*Zt,Math.max(z+.02,ot(Zt)-.1))}ge.lineTo(.9,z),zt(Ft,new Ho(ge,{depth:1.44,bevelEnabled:!1}),on,pt=>pt.position.z=-.72),ht("wood",()=>{for(let pt of[-1,1]){gi("sunpost",()=>Kn(4,[0,z+.05,pt*.735],[0,Re-.22,pt*.735],.15,.09,Ot));for(let Zt of[-1,1])Kn(4,[Zt*.62,z+.06,pt*.735],[Zt*.08,z+.62,pt*.735],.11,.08,Ot)}});let Be=[],be=10,Ke=8,Ge=(pt,Zt,jt,Ze)=>{let vn=Zt/be,Fn=-1.2+2*1.2*jt/Ke,Vn=ft(vn);return[pt*(1.46*vn+Math.sin(Vn)*Ze*(Zt?1:0)),ot(vn)+Gt(Fn)+Math.cos(Vn)*Ze,Fn]},tn=(pt,...Zt)=>{let[jt,Ze,vn,Fn]=pt?Zt:[Zt[0],Zt[3],Zt[2],Zt[1]];Be.push(...jt,...Ze,...vn,...jt,...vn,...Fn)};for(let pt of[-1,1]){let Zt=pt>0;for(let jt=0;jt<be;jt++)for(let Ze=0;Ze<Ke;Ze++)tn(Zt,Ge(pt,jt,Ze,.03),Ge(pt,jt,Ze+1,.03),Ge(pt,jt+1,Ze+1,.03),Ge(pt,jt+1,Ze,.03)),tn(Zt,Ge(pt,jt,Ze,-.07),Ge(pt,jt+1,Ze,-.07),Ge(pt,jt+1,Ze+1,-.07),Ge(pt,jt,Ze+1,-.07));for(let jt=0;jt<be;jt++)tn(Zt,Ge(pt,jt,0,-.07),Ge(pt,jt,0,.03),Ge(pt,jt+1,0,.03),Ge(pt,jt+1,0,-.07)),tn(Zt,Ge(pt,jt,Ke,.03),Ge(pt,jt,Ke,-.07),Ge(pt,jt+1,Ke,-.07),Ge(pt,jt+1,Ke,.03));for(let jt=0;jt<Ke;jt++)tn(Zt,Ge(pt,be,jt,.03),Ge(pt,be,jt+1,.03),Ge(pt,be,jt+1,-.07),Ge(pt,be,jt,-.07)),tn(Zt,Ge(pt,0,jt,.03),Ge(pt,0,jt,-.07),Ge(pt,0,jt+1,-.07),Ge(pt,0,jt+1,.03))}let an=new gn;an.setAttribute("position",new Pe(Be,3)),an.computeVertexNormals(),zt(Ft,an,Pt);let Ln=10,Nn=9;for(let pt of[-1,1])ht("slate",()=>{for(let Zt=0;Zt<Ln;Zt++){let jt=-1.23,Ze=0;for(;jt<1.2-.02;){let vn=Math.min(1.23-jt,2.4/Nn*T(.72,1.28)),Fn=1.2+.03-jt-vn<.12?1.2+.03-jt:vn,Vn=jt+Fn/2;jt+=Fn;let Cn=Math.min(1,(Zt+.55+T(-.05,.09))/Ln),Gn=ft(Math.min(.97,Cn)),Sn=.085+T(0,.03),ai=1-Cn,Ci=Math.max(0,Math.min(.92,(ai-.5)*1.6+T(-.35,.35)+.25*nt(Vn*1.6+pt,Zt*.5,4))),Tn=new ye(Ht(no));T()<.16&&Tn.lerp(new ye("#8fc4bd"),.5),Ci>0&&Tn.lerp(new ye(Ht(["#a9b545","#8a9a3a","#c0c558"])),Ci),oi(4,.268+(Zt===Ln-1?.03:0),.052,Fn-.014,[pt*(1.46*Cn+Math.sin(Gn)*Sn),ot(Cn)+Gt(Vn)+Math.cos(Gn)*Sn,Vn],[T(-.03,.03),T(-.035,.035),-pt*(Gn-.1)+T(-.02,.02)],"#"+Tn.getHexString(),Ot)}}},pt<0?1:0);for(let pt=0;pt<9;pt++)ht("stone",()=>{let Zt=-1.2+2.4*(pt+.5)/9,jt=(Gt(Zt+.13)-Gt(Zt-.13))/.26;oi(4,.3,.13,.285,[T(-.012,.012),Re+Gt(Zt)+.105+T(-.01,.012),Zt],[-Math.atan(jt),T(-.04,.04),T(-.05,.05)],Ht(pt>2&&pt<7?["#a9b545","#b9c052","#93a23e"]:["#2f8a80","#46a091","#2b7086"]),Ot)});for(let pt of[-1,1])Ys(Ft,[[-.05,.2],[.07,.09],[.19,.01],[.31,-.04],[.42,-.05]].map(([Zt,jt])=>[0,Re+Gt(1.2)+Zt,pt*(1.2-jt)]),.23,.23,[1,0,0],"#3f9f8f",.38);ht("wood",()=>{for(let pt of[-1,1])for(let Zt of[-1,1]){let jt=Ze=>[Zt*1.46*Ze*1.012,ot(Ze)+Gt(1.2)-.075,pt*(1.165+.004*Zt)];Ys(Ft,[...Array(11)].map((Ze,vn)=>jt(vn/10*1.015)),.22,.11,[0,0,1],"#8a5a30");for(let Ze of[.3,.6,.88]){let vn=jt(Ze);Kn(4,[vn[0]-Zt*.05,vn[1]-.17,pt*(1.2-.42)],[vn[0]-Zt*.05,vn[1]-.17+.01,pt*(1.2+.05)],.13,.12,Ot,Nt)}}for(let pt of[-1,1])for(let Zt=0;Zt<6;Zt++){let jt=-.92+.368*Zt;Kn(4,[pt*1.46*.6,ot(.6)+Gt(jt)-.16,jt],[pt*1.46*.985,ot(.985)+Gt(jt)-.13,jt],.1,.11,Ot,Nt)}});let bn=(pt,Zt,jt,Ze=1,vn="#7a4a2c")=>{let Fn=.018+.036*Zt,Vn=(Sn,ai,Ci,Tn,Pi)=>{let Hi=Sn.length>2,ki=Tn<.7?.05:.08*(Ze>1?1.7:1),Ii=Fn*Tn*(Tn<.7?1:Ze)-ki/2;gi(Pi==="#7a4a2c"?"frame":null,()=>Kn(4,[Sn[0],Sn[1],Ii],[ai[0],ai[1],Ii],Ci,ki,pt,Pi))},Cn=Zt/2,Gn=jt-Cn;zt(nn[3],S(1,1,1),dn,Sn=>{Sn.matrixAutoUpdate=!1,Sn.matrix.copy(pt.clone().multiply(new De().makeTranslation(0,(Gn+Cn*.4)/2,-.01)).multiply(new De().makeScale(Zt,Gn+Cn*.4,.03)))}),zt(nn[3],new hs(Cn,Cn,.03,14).rotateX(Math.PI/2),dn,Sn=>{Sn.matrixAutoUpdate=!1,Sn.matrix.copy(pt.clone().multiply(new De().makeTranslation(0,Gn,-.01)))}),ht("wood",()=>{let Sn=Zt*.2;for(let Tn of[-1,1])Vn([Tn*(Cn+Sn*.3),-.02],[Tn*(Cn+Sn*.3),Gn+.02],Sn,1,vn);let ai=5;for(let Tn=0;Tn<ai;Tn++){let Pi=180*Tn/ai-4,Hi=180*(Tn+1)/ai+4,ki=Ii=>[Math.cos(Ii*_t)*(Cn+Sn*.3),Gn+Math.sin(Ii*_t)*(Cn+Sn*.3)];Vn(ki(Pi),ki(Hi),Sn*1.05,1.12,Tn===2?Nt:vn)}Vn([-Cn-Sn*1.3,-Sn*.4],[Cn+Sn*1.3,-Sn*.4],Sn*1.1,1.7,vn);let Ci=Zt*.055;for(let Tn=-3;Tn<=3;Tn++)for(let Pi of[-1,1]){let Hi=[];for(let ki=0;ki<=24;ki++){let Ii=jt*ki/24,ya=Pi*(Ii-jt/2)*.62+Tn*Zt*.3,sp=Ii<Gn?Cn:Math.sqrt(Math.max(0,Cn*Cn-(Ii-Gn)**2));Math.abs(ya)<sp&&Hi.push([ya,Ii])}Hi.length>3&&Vn(Hi[0],Hi.at(-1),Ci,Pi>0?.5:.42,"#9a6a40")}})};bn(Ot.clone().multiply(fe([0,ne-1.92,.766],[.0074,0])),.5,.86,2.15),J=!0,bn(Ot.clone().multiply(fe([0,ne-1.92,-.766],[.0074,Math.PI])),.5,.86,2.15),bn(Ot.clone().multiply(fe([.87,ne-1.15,0],[.0172,Math.PI/2])),.42,.62),J=!1;{let pt;for(let Zt of[-18,162]){pt=It;let[jt,Ze]=Dt(.405,Zt);bn(fe([rt+jt,b+1.16,Mt+Ze],[.0346,Zt*_t]),.19,.42)}It=It+(It-pt)|0}let Bn=[[.86,xt-.1],[.6,xt+.16],[.4,xt+.56],[.25,xt+1.05],[.12,xt+1.55],[0,xt+2]],Ye=pt=>{for(let Zt=0;Zt<Bn.length-1;Zt++)if(pt<=Bn[Zt+1][1]){let[jt,Ze]=[Bn[Zt],Bn[Zt+1]];return jt[0]+(Ze[0]-jt[0])*(pt-jt[1])/(Ze[1]-jt[1])}return 0},hn=[15,14,12,11,9,8,7,5];zt(4,O([[0,xt-.1],[.8,xt-.1],...Bn.slice(1).map(([pt,Zt])=>[Math.max(0,pt-.03),Zt])],14),Pt,pt=>pt.position.set(rt,0,Mt)),ht("slate",()=>hn.forEach((pt,Zt)=>{let jt=xt-.13+[0,.16,.35,.56,.78,1.02,1.26,1.48][Zt],Ze=.3,vn=Ye(jt),Fn=Ye(jt+Ze),Vn=(Fn-vn)/Ze,Cn=(vn+Fn)/2+.045;for(let Gn=0;Gn<pt;Gn++){let Sn=360*(Gn+Zt%2*.5+T(-.06,.06))/pt,[ai,Ci]=Dt(Cn+T(0,.016),Sn),Tn=new ye(Ht(no));T()<.16&&Tn.lerp(new ye("#8fc4bd"),.5),oi(4,2*(vn+.05)*Math.tan(Math.PI/pt)*T(.92,1.02),Ze*Math.hypot(1,Vn)*.98,.055,[rt+ai,jt+Ze/2+T(-.025,.012),Mt+Ci],[Math.atan(Vn)-.07,Sn*_t,T(-.03,.03)],"#"+Tn.getHexString())}}),0),zt(4,O([[0,xt+1.6],[.155,xt+1.6],[.17,xt+1.66],[.085,xt+1.8],[.04,xt+2.14],[.034,xt+2.18],[.062,xt+2.23],[.062,xt+2.28],[0,xt+2.33]],10),Pt,pt=>pt.position.set(rt,0,Mt)),ht("wood",()=>{for(let pt=0;pt<8;pt++){let[Zt,jt]=Dt(.47,pt*45+15),[Ze,vn]=Dt(.66,pt*45+15);Kn(4,[rt+Zt,xt-.42,Mt+jt],[rt+Ze,xt-.12,Mt+vn],.09,.09,null,Nt)}}),as(4,.5,0,360,b,.17,.16,.3,{cx:rt,cz:Mt}),as(4,.49,0,360,b+.17,.15,.14,.3,{cx:rt,cz:Mt})})}for(let Ot=0;Ot<V;Ot++)for(let pe=0;pe<V;pe++){let Xe=((pe+.5)/V-.5)*9,Et=((Ot+.5)/V-.5)*9,ce=(()=>{let $t=Math.hypot(Xe,Et),Ae=_i(Math.atan2(Xe,Et)/_t);if($t<ke.rt){if(Ae>97||Ae<=-148)return P;if(Ae<-98)return b+(P-b)*(Math.min(7,Math.floor((-98-Ae)/50*8))+1)/9}if(Math.hypot(Xe-U,Et-H)<C)return b;let lt=Math.hypot(Xe-w,Et-k);for(let Yt=L-1;Yt>=0;Yt--)if(lt<Y(Yt)&&$t<oe(g))return g+G*(Yt+1);return $t<oe(g)?g:0})();Q[(Ot*V+pe)*4]=Math.round(ce/8*255),Q[(Ot*V+pe)*4+3]=255}it.value.needsUpdate=!0,Zn(),It=1760306975,I.value=Math.max(ke.r0,oe(.45)),y.value.set(le?1:0,b),F.value=g,x.value.set(w,k,Y(0)+.07,ke.sd),A.value.set(g,G,b),Pc&&np({px:U,pz:H,ex:w,ez:k,f1:g,f2:b,h:P,rp:C,Rs:Z,SR:Y,reach:st,n:L,ri:G}),Ce(),e(),nn.forEach((Ot,pe)=>Ot.visible=pe<et);let[qe,Rn]=Dt(ke.r0+.36,-12);Tt.position.set(qe,g*3/7,Rn),et<2&&Tt.position.set(...(([Ot,pe])=>[Ot,g,pe])(Dt(1.4,10)))},xu=function(_,g){let b=_u(0,_==="top"?ke.h:(ke.f1+ke.ht+1.2)*.46-.42,0),P=hr.clientWidth/hr.clientHeight,C=_u(...ip[_]).normalize().multiplyScalar(Math.max(29.4,28.2/P)*(ke.f1+ke.ht+4)/11.5),z=b.clone().add(C);g?(ui.target.copy(b),zi.position.copy(z)):_s=[b,z]},vu=function(){let _=hr.clientWidth,g=hr.clientHeight;i.setSize(_,g),zi.aspect=_/g,zi.updateProjectionMatrix(),t=!0},i=new gc({antialias:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.autoUpdate=!1;let t=!0,e=()=>{i.shadowMap.needsUpdate=!0,t=!0};i.toneMapping=$o,i.toneMappingExposure=1.06,hr.prepend(i.domElement);let n=new Eo;{let _=document.createElement("canvas");_.width=_.height=1024;let g=_.getContext("2d"),b=g.createRadialGradient(500,430,40,512,480,760);b.addColorStop(0,"#4b5082"),b.addColorStop(.42,"#272a50"),b.addColorStop(1,"#0c0d20"),g.fillStyle=b,g.fillRect(0,0,1024,1024);let P=7,C=()=>(P=P*16807%2147483647)/2147483647;for(let Z=0;Z<1500;Z++){let W=C()*1024,B=C()*1024,q=(C()-.5)*1.5,D=50+C()*130,U=14+C()*34;g.save(),g.translate(W,B),g.rotate(q),g.globalAlpha=.012+C()*.014,g.fillStyle=["#8d86b8","#0d0e22","#5d6fa6","#7a5f8c"][Math.floor(C()*4)],g.beginPath(),g.ellipse(0,0,D,U,0,0,7),g.fill(),g.restore()}let z=new Vr(_);z.colorSpace=li,n.background=z}n.add(new qo("#9dbdff","#aeb8d6",2.35));for(let[_,g,b,P]of[[7,9,8,1.15],[-8,9,-6,1.35],[8,8,-8,1.5],[-1,15,2,.7]]){let C=new qr("#94b9fa",P);C.position.set(_,g,b),C.castShadow=!0,C.shadow.mapSize.set(1024,1024),Object.assign(C.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:1,far:34}),C.shadow.bias=-8e-4,C.shadow.normalBias=.05,C.shadow.radius=5,C.target.position.set(0,3.5,0),n.add(C,C.target)}let s=new qr("#ffcf86",5);s.position.set(-9,12,8),s.castShadow=!0,s.shadow.mapSize.set(4096,4096),s.shadow.radius=1.2,Object.assign(s.shadow.camera,{left:-10,right:10,top:11,bottom:-10,near:1,far:44}),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,n.add(s);let r=_=>new Promise(g=>{let b=new Image;b.onload=()=>g(b),b.onerror=()=>g(null),b.src=_||""}),o=(_,g)=>{let b=_?new ci(_):new Fs(new Uint8Array([200,200,200,255]),1,1);return b.colorSpace=li,b.wrapS=g||Gi,b.generateMipmaps=!0,b.minFilter=ts,b.magFilter=ri,b.anisotropy=8,b.needsUpdate=!0,b},[a,l,c,h,f]=await Promise.all([r(window.PAINT&&PAINT.sheet),r(window.PAINT&&PAINT.plaster),r(window.GRASS),r(window.DAB),r(window.HERB)]),u=o(a,Nr),d=o(l),v=o(c,Ur);v.flipY=!1,v.anisotropy=8;let R=o(h);R.colorSpace=Yi;let m=o(f);m.colorSpace=Yi;let p=`varying vec3 vWp; uniform float uG; uniform vec2 uM;uniform vec3 uJ;uniform float uF;uniform float uB; uniform vec4 uE; uniform vec3 uEy;uniform sampler2D uGT;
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
float dab(vec2 p){vec2 i=floor(p);float b=.35;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(x,y);float r=h2(g);vec2 d=rot(p-g-vec2(h2(g+3.1),h2(g+7.7)),r*3.+.4)*vec2(1.,2.1);float m=smoothstep(.62,.50,length(d));b=mix(b,h2(g+1.7),m);}return b;}`,M=(_,{a:g=.22,b=.16,kind:P=0,mortar:C=0,age:z=0,rock:Z=0,leaf:W=0}={})=>(_.onBeforeCompile=B=>{B.uniforms.uG=I,B.uniforms.uM=y,B.uniforms.uJ=mt,B.uniforms.uF=F,B.uniforms.uB=N,B.uniforms.uE=x,B.uniforms.uEy=A,B.uniforms.uGT=it,P===1&&(B.uniforms.uLW={value:v}),B.vertexShader=`varying vec3 vWp;
`+(W?`varying vec3 vLf;
`:"")+(Z?`attribute vec3 aW; varying vec3 vW;
`:"")+(P>4?`varying vec3 vLo;
`:"")+B.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 wq=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   wq=instanceMatrix*wq;
  #endif
  vWp=(modelMatrix*wq).xyz;`+(P>4?`
 vLo=position;`:"")+(Z?`
 vW=aW;`:"")+(W?`
#ifdef USE_INSTANCING
 vLf=vec3(position.xy,fract(dot(instanceMatrix[3].xyz,vec3(7.3,3.1,5.7))));
#else
 vLf=vec3(0.);
#endif`:"")),_.userData.cell&&(B.vertexShader=`attribute vec4 aT; attribute float aK; varying float vK; varying vec2 vU;
`+B.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vK=aK; vU=aK>.5&&aK<2.5?uv.yx:uv; vMapUv=aT.xy+(aK>.5&&aK<2.5?uv.yx:uv)*aT.zw;`)),B.fragmentShader=p+(W?`
varying vec3 vLf;
`:"")+(P===1?`
uniform sampler2D uLW;
`:"")+(Z?`
varying vec3 vW;
`:"")+(P>4?`
varying vec3 vLo;
`:"")+(_.userData.cell?`
varying float vK; varying vec2 vU;`:"")+`
`+B.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {vec3 wn=inverseTransformDirection(normal,viewMatrix),w=abs(wn);vec2 q=w.y>max(w.x,w.z)?vWp.xz:(w.x>w.z?vWp.zy:vWp.xy);vec3 c=diffuseColor.rgb;
  float lo=n2(q*.9+5.);
  ${_.userData.cell?"float ky=floor((vWp.y-uEy.x-.012)/uEy.y),mk=1.-step(length(vWp.xz-uE.xy),uE.z-uE.w*max(ky,0.))*step(uEy.x+.05,vWp.y)*step(vWp.y,uEy.z+.03);":""}
  ${C?`if(uM.x>.5){c=${C===2?"mix(uJ,vec3(.755,.757,.745),step(.6,wn.y))":"vec3(.755,.757,.745)"}+.04*(n2(q*2.2+8.)-.5);c*=c;}`:""}
  ${P===1?"c=texture2D(uLW,vWp.xz/9.4+.5).rgb;c*=mix(.72,1.,smoothstep(.2,.8,wn.y));if(vWp.y<.2){float r=length(vWp.xz);c*=mix(vec3(.50,.55,.66),vec3(1.),smoothstep(uG-.1,uG+.55,r));}":P===2?`float leaf=step(c.r,c.g);float bw=q.x*15.+2.6*n2(q*vec2(2.2,1.3)+4.)+q.y*1.1;float b1=n2(vec2(bw,q.y*1.5)),b2=n2(vec2(bw*2.3+7.,q.y*2.6));float d=mix(b1*.72+b2*.28,dab(q*vec2(6.2,6.2)),leaf);if(leaf<.5){vec2 p=vec2((w.x>w.z?vWp.z:vWp.x)+.10*sin(vWp.y*3.1),vWp.y);float e=dab(p*vec2(9.,4.)),h_=vWp.y-gnd(vWp,wn)-.02; c*=.90+.20*e; c=mix(c,c*vec3(.44,.43,.48),dry(p,vec2(11.,1.7),.46,2.1)*.85); c=mix(c,c*vec3(1.62,1.46,1.18),dry(p,vec2(13.,2.),.34,7.3)*.80);
   float ug=clamp(1.-h_/(.30+.60*n3(vWp*3.+8.)),0.,1.); c=mix(c,vec3(.10,.070,.043),dry(p,vec2(10.,3.),.85*ug*ug,3.7)*.85); c=mix(c,mix(vec3(.14,.19,.05),vec3(.31,.38,.11),step(.5,e)),dry(p,vec2(9.,3.2),.80*ug*smoothstep(.36,.60,n3(vWp*2.6+31.)),9.4)*.92);}else c*=.58+.86*d;c=mix(c,c*vec3(1.20,1.06,.70),leaf*smoothstep(.62,.9,d));`:P===7?`float an=atan(vWp.x,vWp.z),s=an*4.4,y=-vWp.y,wv=.045*sin(3.*an+1.)+.030*sin(7.*an+2.)+.016*sin(13.*an);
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
  c=mix(c,vec3(.035,.022,.016),(1.-smoothstep(.006,.030,fl+(e-.5)*.012))*.92); c*=1.-.50*(1.-smoothstep(.02,.15,y)); c*=1.-.45*smoothstep(.66,.80,y);`:P===8?`vec3 P=vLo;float rd=length(P.xz),tp=step(rd,uB+.24)*step(.5,wn.y),v=P.y*1.3-rd;vec3 Q=mix(vec3(P.x*.55,v,P.z*.55),vec3(P.x*.9,P.z,3.),tp);float gr=n3(vec3(Q.x,Q.y*17.,Q.z)),g2=n3(vec3(Q.x*2.4+4.,Q.y*52.,Q.z*2.4)),bw=n3(vec3(Q.x*.5+7.,Q.y*4.5,Q.z*.5)),d=dab(vec2((Q.x+Q.z)*2.2,Q.y*13.));
  c*=.72+.40*gr+.22*bw; c*=mix(.62,1.,smoothstep(.30,.42,g2)); c=mix(c,c*vec3(1.34,1.22,1.10),smoothstep(.60,.68,gr)*.60); c=mix(c,c*vec3(1.10,.90,.84),smoothstep(.45,.62,bw)*.7); c*=.92+.16*d;
  float sh=smoothstep(.35,.62,wn.y)*(1.-smoothstep(.80,.97,wn.y)); c=mix(c,c*vec3(1.55,1.46,1.40)+vec3(.012,.010,.011),sh*dry(vec2(v*1.6,P.x+P.z),vec2(9.,1.1),.62,3.1)*.60);   // the shoulder catches the light in broad strokes
  c*=1.-.62*(1.-smoothstep(uB-.02,uB+.22,rd))*step(.9,wn.y); c*=mix(vec3(.62,.58,.62),vec3(1.),smoothstep(-.74,-.56,P.y));`:P===5||P===6?`vec3 P=vWp*${P===5?"1.":".92"};float y=${P===5?"vLo.y":"vWp.y"},d=dab(q*vec2(9.,6.)),e=dab(rot(q,.8)*17.+5.),up=max(wn.y,0.),hi=.32;
  float al=${P===5?"atan(vLo.z,vLo.x)*.27":"(w.x>w.z?P.z:P.x)"};vec2 pp=vec2(y,al); c*=.90+.26*d+.10*(e-.5); float hu=step(.5,d);c*=mix(${P===5?"vec3(1.10,.86,.74),vec3(.98,1.12,1.16)":"vec3(.86,1.06,.92),vec3(1.06,1.00,1.10)"},hu*.85+.08);
  // chalky bloom where water dries on the wall of the pot
  float ch=n3(P*vec3(4.,3.,4.)+13.); c=mix(c,${P===5?"vec3(.70,.55,.42)":"vec3(.36,.50,.45)"}*(.88+.24*d),dry(pp,vec2(15.,5.),(smoothstep(.38,.62,ch)*.52)*(1.-step(hi,y)),3.3)*.85);
  // chips along the rim and the corners
  float cp_=n3(P*19.+7.)*.65+n3(P*43.)*.35+.10*smoothstep(hi+.05,hi+.10,y),cw=max(.012,fwidth(cp_)*.8); c=mix(c,${P===5?"vec3(.74,.36,.19)":"vec3(.33,.21,.12)"}*(.8+.4*e),smoothstep(.79-cw,.79+cw,cp_)*.85);
  c*=1.-.28*smoothstep(hi-.075,hi-.005,y)*(1.-smoothstep(hi-.005,hi+.01,y));
  // soil washed over the rim, running down in tongues that thin out
  float tg=n3(vec3(P.x*8.,P.y*1.3,P.z*8.)+21.)*.78+n3(P*vec3(26.,6.,26.))*.22, dn=clamp((hi+.12-y)/(hi+.12),0.,1.), dr=tg-.34*dn+.06*up, dw=max(.014,fwidth(dr)*.8);
  vec3 mud=mix(vec3(.135,.085,.048),vec3(.27,.18,.105),clamp(.15+.7*d+.4*(e-.5),0.,1.)); c=mix(c,mud,smoothstep(.560-dw,.560+dw,dr)*.84); c=mix(c,mud*1.5,dry(pp.yx,vec2(15.,6.),.55*smoothstep(.38,.56,dr),5.5)*.80);
  // mud splashed up from the ground : solid at the foot, a ragged edge, then loose spots
  float sp=n3(P*8.+31.)*.55+n3(P*21.+3.)*.45, ed=y-(.030+.30*(sp-.36)), ew=max(.010,fwidth(ed)*.8); c=mix(c,mix(mud,c,.16),(1.-smoothstep(-ew,ew,ed))*.94);
  float dn_=1.-smoothstep(.05,.36,y); c=mix(c,mud,spat(pp*21.,.46*dn_)*.92); c=mix(c,mud,spat(pp*44.+3.,.42*dn_+.06)*.88);
  // a little green at the damp foot
  c=mix(c,mix(vec3(.13,.19,.05),vec3(.32,.39,.12),step(.5,e)),dry(pp.yx,vec2(16.,8.),.75*smoothstep(.40,.62,n3(P*5.+51.))*(1.-smoothstep(.02,.20,y)),9.1)*.9);
  c*=1.-.22*(1.-smoothstep(.0,.05,y));`:P===4?`vec3 P=vWp;float y=P.y-uF,d=dab(q*vec2(5.,3.2)),e=dab(rot(q,.6)*11.+3.),up=max(wn.y,0.),t=n2(q*2.1+7.),px=max(.010,fwidth(P.y)*1.2);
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
  c*=mix(vec3(.80,.80,.88),vec3(1.),smoothstep(-.55,.10,wn.y));`:P===3?"float t=n3(vec3(vWp.x*1.7,vWp.y*26.,vWp.z*1.7)),b=n3(vWp*vec3(1.4,2.,1.4)+6.);c*=mix(.76,1.18,smoothstep(.25,.75,t));c*=mix(vec3(1.12,.95,.80),vec3(.92,1.03,1.12),smoothstep(.3,.7,b));":`float st=mix(n2(rot(q,.5)*vec2(2.4,12.)),n2(rot(q,-1.)*vec2(2.6,10.)),smoothstep(.42,.58,n2(q*1.5+9.)));st=mix(st,floor(st*4.+.5)/4.,.6);c*=1.+(st-.5)*${g.toFixed(2)}+(lo-.5)*${b.toFixed(2)};c*=mix(vec3(1.03,1.,.94),vec3(.95,.99,1.07),lo);`}
  ${_.userData.tread?"if(wn.y>.5){vec2 p=rot(q,.35);float wetp=n3(vWp*1.9+23.),e=dab(q*vec2(8.,5.));c=mix(c,mix(vec3(.165,.225,.055),vec3(.30,.375,.095),step(.5,e)),dry(p,vec2(6.,2.6),smoothstep(.50,.72,wetp)*.55*mk,5.7)*(c.r>c.g*1.7?.80:.88));c=mix(c,vec3(.21,.27,.07),spat(q*15.,.14*smoothstep(.45,.65,wetp))*.85*mk);}":""}
  ${_.userData.cell?`if(vK<1.5&&!(${_.userData.tread?"true":"false"}&&wn.y>.5)){float up=smoothstep(.25,.95,wn.y),mm=n2(q*1.25+3.)*.62+n2(q*5.5+1.)*.38,wet=smoothstep(1.3,-.1,vWp.y),k=smoothstep(.55,.72,mm+.13*up+.17*wet-.06)*(.30+.62*up)*(vK>.5?.45:1.);float g=dab(q*9.);if(c.r>c.g*1.7)k=smoothstep(.30,.44,k)*.95;k*=mk;c=mix(c,mix(vec3(.23,.29,.07),vec3(.50,.56,.15),clamp(.25+.7*g*(.55+.45*up),0.,1.)),k*.82);}
  else{float al=vU.x,n=n2(q*1.3+4.),st=n2(vec2(al*3.+vWp.x+vWp.z,vU.y*7.+vWp.y*.0));float g=smoothstep(.0,.95,al+.45*(n-.5));c*=mix(vec3(.82,.75,.80),vec3(1.12,1.10,1.02),g);c*=mix(vec3(1.10,.95,.80),vec3(.93,1.03,1.10),smoothstep(.30,.72,n2(q*.9+11.)));c=mix(c,c*vec3(1.30,1.24,1.08),smoothstep(.56,.74,st)*.55);
  float L=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(1.22,1.08,.86)*L*1.12,max(wn.y,0.)*.42*smoothstep(.30,.65,n));}`:""}
  ${W===1?`{vec2 p=vLf.xy*vec2(1.5,1.)+vLf.z*vec2(9.,4.);float br=bris(p),lw=n2(p*vec2(13.,6.)+3.),k=(br-.5)*.95+(lw-.5)*.75,aa=max(.03,fwidth(k)*.6),tp=clamp(vLf.y/.40,0.,1.),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));
   float dk=smoothstep(-aa,aa,k+.20-.95*tp),lt=smoothstep(-aa,aa,-k-.62+.95*tp); dk=mix(dk,.25,far); lt=mix(lt,.22,far);
   c=mix(c,c*vec3(.56,.70,.76),dk*.80); c=mix(c,c*vec3(1.26,1.20,.96)+vec3(.012,.012,.0),lt*.80);}`:""}
  ${W===2?"{vec2 p=rot(q,.7);float k=(bris(p*1.2)-.5)*.95+(n2(p*9.+vLf.z*7.)-.5)*.8,aa=max(.03,fwidth(k)*.6),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));c=mix(c,c*vec3(.70,.78,.84),mix(smoothstep(-aa,aa,k-.17),.2,far)*.75); c=mix(c,c*vec3(1.20,1.15,.98),mix(smoothstep(-aa,aa,-k-.17),.2,far)*.75);}":""}
  ${Z?`{vec2 p=rot(q,.45);float br=bris(p),S=strk(p*vec2(5.5,2.6),br),e=dab(q*vec2(6.,4.)),k=(S-.5)*.34+(br-.5)*.55,aa=max(.02,fwidth(k)*.55);
   c*=.96+.10*step(.5,e);
   c=mix(c,vec3(.44,.275,.125)*(.88+.24*e),smoothstep(-aa,aa,vW.y+k-.50)*.80);
   c*=1.-.30*smoothstep(aa,-aa,vW.z+k*.55-.34); c=mix(c,c*vec3(1.22,1.18,1.08),smoothstep(-aa,aa,vW.z*.45+max(wn.y,0.)*.40+k*.9-.72)*.8);
   c=mix(c,mix(vec3(.165,.22,.060),vec3(.34,.41,.12),step(.48,e)),smoothstep(-aa,aa,vW.x+k*1.1-.46)*.92);
   c=mix(c,vec3(.30,.37,.11),spat(q*11.,.30*smoothstep(.10,.40,vW.x))*.9); c=mix(c,vec3(.20,.14,.09),spat(q*17.+4.,.34*smoothstep(.50,.68,n3(vWp*1.7+5.)))*.7);}`:""}
  ${z?`{vec3 c0=c,A=vWp;float h_=A.y-gnd(A,wn)-${z>1?".24":"0."};vec2 p=vec2(w.x>w.z?A.z:A.x,A.y);float n1=n3(vec3(A.x*2.6,A.y*.5,A.z*2.6)+40.),gn=n3(A*vec3(2.6,1.4,2.6)+77.),e=dab(p*vec2(8.,5.)),u1=clamp(1.-h_/(.75+1.35*n1),0.,1.),u2=clamp(1.-h_/(.38+.95*n1),0.,1.),u3=clamp(1.-h_/(.25+1.0*gn),0.,1.),cl=smoothstep(.46,.66,n3(A*2.3+61.));
   c=mix(c,vec3(.60,.455,.275)*(.92+.16*e),dry(p,vec2(7.,2.2),.98*pow(u1,1.05),1.3)*.80);          // thin ochre, dragged upward
   c=mix(c,vec3(.335,.235,.140)*(.84+.32*e),dry(p,vec2(8.5,2.7),1.02*pow(u2,1.05),4.1)*.90);          // earth
   c=mix(c,mix(vec3(.175,.235,.070),vec3(.36,.43,.135),step(.5,e)),dry(p,vec2(9.5,3.6),smoothstep(.36,.60,gn)*.92*pow(u3,1.15),8.7)*.94);   // green
   float dn=clamp(1.-h_/1.55,0.,1.); c=mix(c,vec3(.29,.20,.115),spat(p*11.,.46*dn*dn*cl)*.92); c=mix(c,vec3(.29,.20,.115),spat(p*26.+5.,.62*dn*(.10+cl))*.88); c=mix(c,vec3(.25,.32,.095),spat(p*16.+11.,.40*dn*dn*cl)*.92);
   // what is left of the dirt is dragged sideways too, so that no upright hairs cross the strokes
   vec2 sw=vec2(A.y,${z>1?"dot(A.xz,normalize(vec2(wn.z,-wn.x)+1e-4))+floor(atan(wn.z,-wn.x)*1.3+.5)*1.7":"p.x"}); float br_=bris(sw+1.7),ft=smoothstep(-.03,.03,h_+.06-.13*n1+(br_-.5)*.16),k_=u1*.85+(br_-.5)*.55+(strk(sw*vec2(7.,1.5)+3.,br_)-.5)*.35,ak=max(.03,fwidth(k_)*.6);
   vec3 sm=mix(c0,mix(vec3(.50,.40,.27),vec3(.40,.35,.21),step(.55,gn)),smoothstep(.42-ak,.42+ak,k_)*.62); c=mix(c,sm,ft);
   float s1=dry(sw,vec2(6.,1.15),mix(.46,.68,ft),2.6),s2=dry(sw+vec2(.07,.4),vec2(8.5,1.6),mix(.16,.46,ft),9.8),tn=h2(floor(sw*vec2(6.,1.15)+5.));
   vec3 wh=max(c0,vec3(.70,.66,.57)); c=mix(c,wh*(.93+.06*tn),s1*.95); c=mix(c,wh*1.02,s2*.92); c=mix(c,c0,max(smoothstep(1.32,1.55,c0.r/max(c0.g,.001)),1.-smoothstep(.36,.50,c0.g)));   // bare brick stays bare
  }`:""}
  ${_.userData.cell?`if(vK>1.5){vec3 A=vWp;if(length(A.xz-vec2(-.35,-.40))<1.42){float h_=A.y-gnd(A,wn);if(h_<1.5){vec2 p=vec2(w.x>w.z?A.z:A.x,A.y);float n1=n3(A*vec3(3.,.8,3.)+15.),e=dab(p*vec2(10.,6.));
   c=mix(c,vec3(.085,.050,.030),dry(p,vec2(11.,2.6),.80*pow(clamp(1.-h_/(.40+.70*n1),0.,1.),1.2),2.2)*.80); c=mix(c,mix(vec3(.12,.165,.045),vec3(.29,.35,.11),step(.5,e)),dry(p,vec2(12.,3.6),.85*pow(clamp(1.-h_/(.22+.60*n1),0.,1.),1.2),6.4)*.92);
   float dn=clamp(1.-h_/1.1,0.,1.);c=mix(c,vec3(.075,.045,.027),spat(p*20.,.40*dn*smoothstep(.45,.65,n3(A*3.1+9.)))*.8);}}}`:""}
  c*=mix(vec3(.76,.86,1.04),vec3(1.),smoothstep(-1.,.25,wn.y)); c=mix(c,c*vec3(1.13,1.05,.86),max(wn.y,0.)*.6);
  c*=mix(vec3(.91,.94,1.0),vec3(1.04,1.03,1.02),smoothstep(-.4,4.2,vWp.y));
  diffuseColor.rgb=c;}`)},_.customProgramCacheKey=()=>"p"+g+"_"+b+"_"+P+"_"+C+"_"+z+"_"+Z+"_"+W+(_.userData.tread?"t":"")+(_.userData.cell?1:0),_),I={value:3.2},y={value:new kt(0,4.4)},F={value:2.2},N={value:4.55},x={value:new On(0,0,0,0)},A={value:new X(2.2,.3,4.4)},$={value:1},V=128,Q=new Uint8Array(V*V*4),it={value:(()=>{let _=new Fs(Q,V,V);return _.magFilter=_.minFilter=ri,_})()},mt={value:new X(.482,.494,.48)},K={stone:_=>{let g=_%8;return[g%4*.25,1-(Math.floor(g/4)+1)*.125,.25,.125]},slate:_=>[_%8*.125,1-.375,.125,.125],wood:_=>[0,1-(.375+.0625*(_%4+1)),1,.0625]},dt="stone",vt=0,ht=(_,g,b=0)=>{let P=dt,C=vt;dt=_,vt=b,g(),dt=P,vt=C},Lt=_=>{let g=It;_(),It=g},Rt=(()=>{let _=document.createElement("canvas");_.width=1024,_.height=512;let g=_.getContext("2d"),b=g.createLinearGradient(0,0,0,512);for(let[W,B]of[[0,"#fff6dc"],[.24,"#d8caa4"],[.4,"#8f8062"],[.45,"#2c2318"],[.58,"#17130e"],[.64,"#4a3b22"],[.8,"#74603a"],[1,"#2e2415"]])b.addColorStop(W,B);g.fillStyle=b,g.fillRect(0,0,1024,512);let P=(W,B,q,D,U,H)=>{g.save(),g.translate(W*1024,B*512),g.scale(q,D);let L=g.createRadialGradient(0,0,0,0,0,1);L.addColorStop(0,U),L.addColorStop(.55,U),L.addColorStop(1,"rgba(255,240,200,0)"),g.globalAlpha=H,g.fillStyle=L,g.fillRect(-1,-1,2,2),g.restore()};for(let W of[-1,0,1]){P(.36+W,.3,70,130,"#ffffff",1),P(.36+W,.52,34,120,"#fff1c8",.9),P(.8+W,.34,90,60,"#cfe3ee",.9),P(.1+W,.36,30,110,"#fff3d4",.7);for(let B=0;B<9;B++)P(B/9+.03+W,.47,30+B%3*14,18+B%4*9,"#1d1810",.7)}let C=new Vr(_);C.mapping=$r,C.colorSpace=li;let z=new to(i),Z=z.fromEquirectangular(C).texture;return C.dispose(),Z})(),Ut=new Hn({color:"#cdbca4",roughness:.92}),Me=new Hn({color:"#b9a68c",roughness:.95}),ze=new Hn({color:"#2f5d57",roughness:.9}),bt=(_,g)=>{let b=new vi(_,g);return b.castShadow=b.receiveShadow=!0,n.add(b),b},ue=new Go({color:"#06071a",opacity:.5});ue.onBeforeCompile=_=>{_.uniforms.uFK=$,_.vertexShader=`varying vec2 vFl;
`+_.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vFl=(modelMatrix*vec4(position,1.)).xz;`),_.fragmentShader=`varying vec2 vFl; uniform float uFK;
`+_.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","max(opacity*(1.-getShadow(directionalShadowMap[4],directionalLightShadows[4].shadowMapSize,directionalLightShadows[4].shadowIntensity,directionalLightShadows[4].shadowBias,directionalLightShadows[4].shadowRadius,vDirectionalShadowCoord[4])),.34*pow(1.-smoothstep(4.2,6.6,length(vFl)*uFK),1.8))")};let Se=bt(new Io(60,48),ue);Se.rotation.x=-Math.PI/2,Se.position.y=-.55,Se.castShadow=!1;let Ue=bt(new hs(1,1,.55,96),Me);Ue.position.y=-.275;let Xt=(_,g)=>M(new Hn({color:_,roughness:.92,flatShading:!1}),g),Ve=Xt("#c9b08c",{mortar:2}),Dn=Xt("#b7b58f",{mortar:2}),Fe=Xt("#a9b6ae",{mortar:1}),on=Xt("#ecdfc2"),dn=Xt("#231f28"),Pt=Xt("#6b4630",{a:.34}),re=M(new Hn({map:d,roughness:.92}),{a:.06,age:1}),ie=Xt("#ecdfc2",{age:2}),_e=Xt("#6f4430",{a:.36,kind:3}),he=M(new Hn({vertexColors:!0,roughness:.92}),{a:.2,kind:3}),en=Xt("#3f7f78"),Ne=M(new Hn({color:"#b9975a",roughness:.23,metalness:1,envMap:Rt,envMapIntensity:1.15}),{a:.3,b:.55}),cn=Xt("#9aab5c",{kind:1}),_n=M(new Hn({color:"#8f876a",roughness:.95,flatShading:!0}),{a:.3}),nn=[1,2,3,4].map(()=>{let _=new Ei;return n.add(_),_}),et=4,_t=Math.PI/180,Dt=(_,g)=>[_*Math.sin(g*_t),_*Math.cos(g*_t)],oe=_=>_<=ke.hw?ke.r0+(ke.rw-ke.r0)*_/ke.hw:ke.rw+(ke.rt-ke.rw)*(_-ke.hw)/Math.max(.1,ke.h-ke.hw),zt=(_,g,b,P)=>{if(J)return;let C=new vi(g,b);return C.castShadow=C.receiveShadow=!0,P&&P(C),(_.isObject3D?_:nn[_-1]).add(C),C},Je=(_,g)=>{let b=new er(_.map(P=>new kt(...P)),g);return Zi(b,.75)},O=(_,g=48)=>Zi(new er(_.map(b=>new kt(...b)),g),.35),S=(_,g,b)=>new Bs(_,g,b),Ct={r:[[.62,.045],[.34,.045]],p:.13,h:.8},te=(_,g,b)=>{_=_.toNonIndexed();let P=_.attributes.uv,C=new Float32Array(P.count*3);for(let z=0;z<P.count;z+=3){let Z=(P.getX(z)+P.getX(z+1)+P.getX(z+2))/3,W=Math.min(g-1,Math.floor(Z*g)),B=dr("fence",...b(W));for(let q=0;q<3;q++){let D=P.getX(z+q)*g-W,U=.8+.24*Math.pow(Math.sin(Math.PI*Math.max(0,Math.min(1,D))),.6);C.set([B.r*U,B.g*U*(.97+.03*U),B.b*U],(z+q)*3)}}return _.setAttribute("color",new Xn(C,3)),_},wt=(_,g,b,P,C,z)=>Lt(()=>ht("wood",()=>gi("fence",()=>{let Z=E(g,b,P)-.5;Kn(_,[0,-.02,0],[Z*.03,z.h-.02+Z*.06,0],z.p*1.14,z.p*1.1,fe([g,b,P],[0,C*_t+Z*.2]))}))),Tt=new Ei;for(let[_,g]of[[new Po(.42,.95,6,20),.9],[new ko(.5,24,16),2.17]]){let b=bt(_,ze);b.position.y=g,Tt.add(b)}n.add(Tt),Tt.visible=!1;let ee=0,J=!1,At=[],St=M(new Hn({color:"#efe7d2",roughness:.94}),{a:.16,b:.1,kind:4}),Kt=new Map,Ie=new Hn({map:u,roughness:.88,flatShading:!0});Ie.color.setRGB(1.62,1.6,1.55),Ie.userData.cell=1,M(Ie,{a:.05,b:.14});let sn,It=7,le=!0,T=(_=0,g=1)=>{It=It+1831565813|0;let b=Math.imul(It^It>>>15,1|It);return b=b+Math.imul(b^b>>>7,61|b)^b,_+(g-_)*(((b^b>>>14)>>>0)/4294967296)},Ht=_=>_[Math.floor(T(0,_.length))],Yn=(_,g)=>Math.max(g,Math.round(_/g)*g),ss=new Fi,ca=new qn,ha=["#b4b7a8","#cdc09c","#a9b08c","#a5aaa0","#dacfac"],ua=["#a8553c","#b8694c","#93493a"],no=["#1d6a63","#28857a","#36a088","#4bb39a","#256f78","#6cc4ae"],gs=["#6b4027","#7a4a2c","#8a5633"],Ai=(_=.17)=>T()<_*.62?Ht(ua):Ht(ha),ur=[.44,.6,.78],da={low:["#6f452a","#744a2d","#6b4028","#784d30"],lowbeam:["#75482b","#6e4228","#7b4d2f"],lowbrace:["#83522f","#7a4b2c","#8a5934"],sunpost:["#a3743a","#96683a","#ac7d40","#9c6f34"],sunbeam:["#ab7a3c","#9b6c36","#b58645","#a27238"],post:["#6e4a38","#83583a","#8d5f3c","#74503f"],beam:["#9a5731","#87482d","#a86b38","#8e5834"],brace:["#a9713a","#94602f","#b5813f","#8a5a38"],honey:["#b98842","#a4713a","#c4964e","#96683c"],fence:["#9a7850","#84664a","#a98a5c","#7a5a40","#8f6a44","#94805f"],board:["#a87242","#7a4e36","#bd8c54","#93603f","#a07a55"],bench:["#b98a4e","#a06a3c","#c49a62","#ab7c4a"],leg:["#75492f","#825638"],frame:["#7d3f2a","#8c4a2e","#74402f"],lat:["#b98d55","#a67844"]},rs=null,gi=(_,g)=>{let b=rs;rs=_,g(),rs=b},dr=(_,g,b,P)=>{let C=da[_];return new ye(C[Math.floor(E(g*11.3+1,b*7.7+2,P*9.1+3)*C.length)%C.length]).offsetHSL((E(P*5+1,g*9,b*3)-.5)*.016,(E(b*9,P*4+2,g*7)-.5)*.08,(E(g*3+5,P*8,b*6)-.5)*.05)},os={"#a9793f":"honey","#8a5633":"board","#8a5a30":"sunbeam","#7a5030":"lowbrace","#7a4a2c":"board","#9a6a40":"lat","#8f5f3a":"bench","#a06d44":"bench","#7a4e2e":"leg"},fa={},pa=_=>fa[_]||(fa[_]=(()=>{let g=new Hn({map:u,roughness:.88,flatShading:!0});return g.color.set(_),g.color.r*=1.62,g.color.g*=1.6,g.color.b*=1.55,g.userData.cell=1,M(g,{a:.05,b:.14})})()),_i=_=>((_+180)%360+360)%360-180,Kn=(_,g,b,P,C,z,Z)=>{let W=new X(...g),B=new X(...b),q=B.clone().sub(W),D=q.length(),U=W.clone().add(B).multiplyScalar(.5),H=new De().compose(U,new qn().setFromUnitVectors(new X(0,1,0),q.normalize()),new X(1,1,1));z&&H.premultiply(z);let L=Z||Ht(gs),G=Math.abs(q.y);gi(rs||(Z?os[Z]:Math.max(P,C)<.13||G>.25&&G<.93?"brace":G>.8?"post":"beam"),()=>oi(_,P,D,C,[0,0,0],[0,0,0],L,H))},E=(_,g,b)=>{let P=Math.sin(_*127.1+g*311.7+b*74.7)*43758.5453;return P-Math.floor(P)},tt=_=>_*_*(3-2*_),nt=(_,g,b)=>{let P=Math.floor(_),C=Math.floor(g),z=Math.floor(b),Z=tt(_-P),W=tt(g-C),B=tt(b-z),q=(U,H,L)=>U+(H-U)*L,D=(U,H,L)=>E(P+U,C+H,z+L);return q(q(q(D(0,0,0),D(1,0,0),Z),q(D(0,1,0),D(1,1,0),Z),W),q(q(D(0,0,1),D(1,0,1),Z),q(D(0,1,1),D(1,1,1),Z),W),B)*2-1},at=()=>-9,qt=()=>0,Te=(_,g,b)=>{_*=1.18,g*=1.18*1.25,b*=1.18,_+=.35*nt(_*1.3,g*1.3,b*1.3+2),g+=.3*nt(_*1.2+7,g*1.4,b*1.2);let C=Math.floor(_),z=Math.floor(g),Z=Math.floor(b),W=9,B=9,q=0,D=0;for(let U=-1;U<2;U++)for(let H=-1;H<2;H++)for(let L=-1;L<2;L++){let G=C+U,w=z+H,k=Z+L,Y=G+E(G,w,k)-_,j=w+E(w+3,k,G)-g,st=k+E(k,G+5,w)-b,rt=Math.hypot(Y,j,st);rt<W?(B=W,W=rt,q=E(G+2,w+8,k+4),D=-j):rt<B&&(B=rt)}return[W,B-W,q,D]},Wt=(_,g,b)=>{let P=Math.max(0,Math.min(1,(b-_)/(g-_)));return P*P*(3-2*P)},de=[[14,-1],[24,-.5],[33,.45],[45,1.25],[57,1.65],[70,1.5],[81,1.05],[92,1.35],[104,2.1],[117,3.3],[130,3.9],[143,3.2],[155,2],[168,1.45],[180,1.9],[192,3.1],[206,4.1],[219,3.9],[231,2.9],[243,2.7],[254,3.4],[268,3.6],[279,2.4],[290,1.5],[300,-1]],ln=new Hn({map:u,vertexColors:!0,roughness:.88,flatShading:!0});ln.color.setRGB(1.62,1.6,1.55),ln.userData.cell=1,ln.userData.tread=1,M(ln,{a:.05,b:.14});let we={},wn=[],ei=M(new Hn({vertexColors:!0,roughness:.9,flatShading:!0,side:Si}),{a:.26,b:.22}),ni=(_,g,b,P=6)=>new hs(g,_,b,P).translate(0,b/2,0),hi={leaf:fn(.36,.16,.018,.07),blade:fn(.44,.12,.018,.05),petal:fn(.108,.112,.016,.012,5,1.5),cup:fn(.25,.2,.03,-.1,5,.85),bead:new us(1,1),stem:ni(.016,.013,1,5)},Jn,fe=(_,g,b=1)=>new De().compose(new X(..._),new qn().setFromEuler(new Fi(g[0],g[1],g[2]||0,"YXZ")),Array.isArray(b)?new X(...b):new X(b,b,b)),ls={leaf:1,blade:1,ivy:1,weed:1,grass:1},Ji=!1,xn=!1,We=(_,g,b,P)=>{if(Ji||_===1&&(g==="grass"||g==="weed"||g==="blade"&&xn)){T();return}let C=_+"|"+g;Jn.has(C)||Jn.set(C,{l:_,k:g,m:[],c:[]});let z=Jn.get(C);z.m.push(b);let Z=new ye(P).offsetHSL(0,0,T(-.02,.02));if(ls[g]){let W=b.elements,B=nt(W[12]*1.4+3,W[13]*1.4,W[14]*1.4+9)*.9+(E(W[12]*9,W[13]*7,W[14]*8)-.5)*1.1;Z.offsetHSL(Math.max(-.045,Math.min(.105,B*(B>0?.1:.05))),B>0?.02:.04,B>0?-.012:.018)}z.c.push(Z)},bi=["#6f8a35","#87a043","#5d7a35"],Mn=(_,g,b)=>{for(let P=0;P<_;P++)b(360*P/_+g,P)},Un=(_,g,b,P,C,z,Z=0,W)=>Mn(P,Z,B=>We(_,b,g.clone().multiply(fe([0,0,0],[0,B*_t])).multiply(fe([0,0,.05*C],[-z*_t,0],C)),W||bi[P%3])),Ri=(_,g,b,P)=>{Mn(5,0,C=>We(_,"petal",g.clone().multiply(fe([0,0,0],[0,C*_t])).multiply(fe([0,0,.018],[-.1,0])),b)),We(_,"bead",g.clone().multiply(fe([0,.016,0],[0,0],[.036,.022,.036])),P)},pr=(_,g,b)=>{let P=g.clone().multiply(fe([0,0,0],[0,0],b));We(_,"stem",P.clone().multiply(fe([0,0,0],[0,0],[1,.78,1])),"#6f8a35");for(let C=0;C<8;C++){let z=.082*(1-C/9.5),Z=.041*(1-C/14),W=.27+C*.066;Mn(C<6?7:5,C*26,B=>{let[q,D]=Dt(z,B);We(_,"bead",P.clone().multiply(fe([q,W,D],[0,B*_t],[Z,Z*.95,Z*1.12])),C<2?"#8e79bd":C<6?"#9f8ccb":"#b7a8d8")})}We(_,"bead",P.clone().multiply(fe([0,.8,0],[0,0],[.022,.034,.022])),"#c2b6de")},iu=(_,g,b,P)=>{let C=g.clone().multiply(fe([0,0,0],[0,0],b));We(_,"stem",C.clone().multiply(fe([0,0,0],[0,0],[1.2,P,1.2])),"#6f8a35");for(let[z,Z]of[[0,0],[60,.012]])Mn(3,z,W=>We(_,"cup",C.clone().multiply(fe([0,P-.01,0],[0,W*_t])).multiply(fe([0,0,.03+Z],[-84*_t,0])),Z?"#c23f31":"#a9322b"));We(_,"bead",C.clone().multiply(fe([0,P+.03,0],[0,0],[.05,.06,.05])),"#8b2a26")},Pf=Xt("#c06a42",{kind:5}),ma=Xt("#4f3a2a"),Mc=Xt("#2f6f69",{kind:6}),If=[[0,0],[.195,0],[.21,.015],[.275,.315],[.31,.315],[.325,.33],[.325,.415],[.31,.43],[.275,.43],[.265,.37],[0,.37]],Lf=(_,g,b,P,C,z,Z)=>Lt(()=>{It=Math.floor(E(g*3,P*5,b)*9e6);let W=T(0,360);for(let B=0;B<9;B++){let q=(B<6?W+T(-48,48):T(0,360))*_t,D=1+T(.06,.62)*(B<6?1:.7),U=Math.sin(q)*C*D,H=Math.cos(q)*z*D,L=Math.cos(Z*_t),G=Math.sin(Z*_t),w=T(.012,.03);We(_,"crumb",new De().compose(new X(g+U*L+H*G,b+(_>1?.004:.012),P-U*G+H*L),new qn().setFromAxisAngle(new X(0,1,0),T(0,6)),new X(w*1.25,w*.62,w)),Ht(["#4a3424","#5c422d","#3d2b1e"]))}}),Df={beech:["#3f5520","#758c33","#b3bd52"],cedar:["#29452f","#4c6e3e","#869b50"],willow:["#4a611f","#82962f","#bcc757"]},bc={},ru=_=>Uint8Array.from(atob(_),g=>g.charCodeAt(0)).buffer,Nf={beech:.24,cedar:.05,willow:.1},ga=(_,g)=>{let b=[],P=[],C=(W,...B)=>{for(let q of B)b.push(q.x,q.y,q.z),P.push(...W)},z=(W,B,q)=>new X(W,B,q);for(let[W,B,q,D,U,H,L,G,w,k]of _){let Y=new De().makeTranslation(W,B,q).multiply(new De().makeRotationZ(-D*_t)).multiply(new De().makeRotationX(U*_t)).multiply(new De().makeRotationY((k||0)*_t)),j=4,st=Mt=>Math.sin(Math.PI*Math.pow(Mt,w))*L/2,rt=(Mt,xt)=>z(xt*st(Mt),Mt*H,-H*.22*Mt*Mt-(xt?0:L*.16)*Math.sin(Math.PI*Mt)).applyMatrix4(Y);for(let Mt=0;Mt<j;Mt++){let xt=Mt/j,Bt=(Mt+1)/j;for(let Ft of[-1,1]){let ne=[.94,.97,1].map(He=>He*G*(Ft>0?1.07:.93)*(.86+.18*(xt+Bt)/2));Mt<j-1&&C(ne,rt(xt,0),rt(Bt,0),rt(Bt,Ft)),Mt>0&&Mt<j&&C(ne,rt(xt,0),rt(Bt,Ft),rt(xt,Ft)),j-1}}}if(g){let[W,B]=g;for(let q of[0,120,240]){let D=U=>z(Math.sin(U*_t)*W,0,Math.cos(U*_t)*W-.01);C([.62,.5,.4],D(q),D(q+120),z(0,B,-.02))}}let Z=new gn;return Z.setAttribute("position",new Pe(b,3)),Z.setAttribute("color",new Pe(P,3)),Z.computeVertexNormals(),Z},au={beech:[ga([[0,.02,-.02,-78,8,.27,.17,.8,.72],[0,.02,-.02,74,6,.26,.165,.86,.72],[0,.07,0,-34,-4,.3,.185,.96,.72],[0,.08,.01,30,-8,.29,.18,1.04,.72],[0,.05,.035,-2,14,.25,.165,1.14,.72]]),ga([[0,.02,-.02,-62,4,.28,.175,.84,.72],[0,.02,-.02,86,10,.25,.16,.78,.72],[0,.07,0,-12,-6,.31,.19,1,.72],[0,.06,.03,46,12,.27,.175,1.12,.72]])],cedar:[ga([[0,.02,0,-64,2,.21,.085,.8,.8],[0,.03,0,62,2,.21,.085,.86,.8],[0,.12,0,-48,0,.2,.082,.94,.8],[0,.13,0,46,0,.2,.082,1,.8],[0,.22,0,-32,0,.18,.078,1.04,.8],[0,.23,0,30,0,.18,.078,1.1,.8],[0,.28,.005,0,0,.18,.08,1.16,.8]],[.016,.34])],willow:[ga([[0,.04,0,-46,8,.23,.075,.82,.8],[0,.1,0,42,4,.24,.078,.9,.8],[0,.2,0,-38,6,.24,.076,.98,.8],[0,.28,0,36,2,.23,.074,1.04,.8],[0,.38,0,-32,4,.22,.072,1.08,.8],[0,.45,0,26,2,.2,.068,1.12,.8],[0,.5,0,-4,0,.19,.066,1.14,.8]],[.013,.56])]},_a=M(new Hn({vertexColors:!0,roughness:.85,side:Si}),{a:.1,b:.1,leaf:1});{let _=_a.onBeforeCompile,g=_a.customProgramCacheKey;_a.customProgramCacheKey=()=>g()+"leaf",_a.onBeforeCompile=b=>{_(b),b.vertexShader=`attribute vec3 aN;
`+b.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 {vec3 fn=normalize(mat3(instanceMatrix)*normal); fn*=dot(fn,aN)<0.?-1.:1.; transformedNormal=normalMatrix*normalize(fn*.62+aN*.55);}`),b.fragmentShader=b.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}let Uf={beech:{n:330,h:.36,gap:.105,s:[.86,1.18],pal:["#446b3b","#698a42","#8ea34c"],warm:"#97a246",cool:"#3f8466",odd:["#c4b04a"]},cedar:{n:440,h:.44,gap:.09,s:[.8,1.15],pal:["#33684f","#58885a","#8aa65a"],warm:"#8fa244",cool:"#2f7a80",odd:["#a3a650"]},willow:{n:500,h:.66,gap:.066,s:[.78,1.12],pal:["#5c7d40","#889b49","#adb75c"],warm:"#b9b554",cool:"#5a9c6e",odd:["#d8cc70"]}},Ec={},mr=M(new Hn({roughness:.95,alphaMap:R,alphaTest:.5}),{a:0,b:.05}),wc=new ir({depthPacking:uc,alphaMap:R,alphaTest:.5});mr.shadowSide=Si;{let _=`attribute vec3 aN; attribute vec3 aD; attribute vec4 aS; varying vec3 vBn;
`,g=`#include <begin_vertex>
  {vec3 cr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 g=vec2(dot(aD,cr),dot(aD,cu));float gl=length(g);g=gl>.04?g/gl:vec2(0.,1.);
   vec2 o=vec2(position.x*aS.x,(position.y+aS.z)*aS.y*mix(.62,1.,gl)),k=vec2(g.y*o.x+g.x*o.y,g.y*o.y-g.x*o.x);transformed=cr*k.x+cu*k.y;}`,b=`
 vAlphaMapUv=vec2((uv.x+mod(aS.w,4.))*.25,1.-(floor(aS.w/4.)+1.-uv.y)*.5);`,P=mr.onBeforeCompile,C=mr.customProgramCacheKey;mr.customProgramCacheKey=()=>C()+"bunch",mr.onBeforeCompile=z=>{P(z),z.vertexShader=_+z.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+b).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN; vBn=aN;`).replace("#include <begin_vertex>",g).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+aN*.30+vec3(-.12,.16,.10),1.);
#endif`),z.fragmentShader=`varying vec3 vBn;
`+z.fragmentShader.replace("#include <alphamap_fragment>","vec3 dabT=texture2D(alphaMap,vAlphaMapUv).rgb; diffuseColor.a*=dabT.g;").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  {vec3 c=diffuseColor.rgb;float t=(dabT.r-.5)*2.,far=smoothstep(.030,.075,fwidth(vWp.x)+fwidth(vWp.y));t*=mix(1.,.7,far);c*=t<0.?mix(vec3(1.),vec3(.34,.50,.60),-t*1.15):mix(vec3(1.),vec3(1.62,1.50,1.02),t*1.10);
   c=mix(c,vec3(.62,.36,.16)*(.7+.6*dabT.r),dabT.b*step(.5,dabT.b)*step(.80,fract(vWp.x*1.7+vWp.y*2.3+vWp.z*1.1))*.55);diffuseColor.rgb=c;}`)},wc.onBeforeCompile=z=>{z.vertexShader=_+z.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+b).replace("#include <begin_vertex>",g)},wc.customProgramCacheKey=()=>"bunchdepth"}let cu=new nr(1,1),Ff={beech:{sh:"#234f4b",lo:"#3c6a48",mi:"#6f9047",hi:"#a6b355"},cedar:{sh:"#1d474a",lo:"#2c5a4b",mi:"#487247",hi:"#738f4f"},willow:{sh:"#33594a",lo:"#557a48",mi:"#86994c",hi:"#b9bb60"}},Tc={},Bf=(_,g,b)=>Lt(()=>{let P=Of(g),C=P.p.length/3,z=cu.clone(),Z=new Ts(z,mr,C),W=new Float32Array(C*3),B=new Float32Array(C*3),q=new Float32Array(P.s),D=new X,U=new De,H=new ye,L=b.scale.x;b.updateMatrix();for(let G=0;G<C;G++)D.fromArray(P.p,G*3).applyMatrix4(b.matrix),Z.setMatrixAt(G,U.makeTranslation(D.x,D.y,D.z)),D.fromArray(P.n,G*3).applyQuaternion(b.quaternion).toArray(W,G*3),D.fromArray(P.d,G*3).applyQuaternion(b.quaternion).toArray(B,G*3),q[G*4]*=L,q[G*4+1]*=L,Z.setColorAt(G,H.fromArray(P.c,G*3));return z.setAttribute("aN",new yi(W,3)),z.setAttribute("aD",new yi(B,3)),z.setAttribute("aS",new yi(q,4)),Z.customDepthMaterial=wc,Z.castShadow=Z.receiveShadow=!0,Z.frustumCulled=!1,Z.name=g,nn[_-1].add(Z),b}),hu=M(new Hn({vertexColors:!0,roughness:.92}),{kind:2}),Ac=(_,g,b,P,C,z,Z)=>{let W;return zt(_,ou(g),hu,B=>{B.position.set(b,P,C),B.scale.setScalar(z),B.rotation.y=Z*_t,B.name=g,W=B,B.geometry.setDrawRange(window.TREES[g].leaf*3,1/0)}),Bf(_,g,W),W},gr=M(new Hn({roughness:.95,alphaMap:m,alphaTest:.5}),{a:0,b:.05}),Cc=new ir({depthPacking:uc,alphaMap:m,alphaTest:.5});gr.shadowSide=Si;{let _=`attribute vec3 aN; attribute vec4 aS; varying float vHy; varying vec2 vHb;
`,g=`#include <begin_vertex>
  {vec3 cr=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])),cu=normalize(mix(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),vec3(0.,1.,0.),.62));
   transformed=cr*(position.x*aS.x+aS.z*(position.y+.5)*aS.y)+cu*(position.y+.5)*aS.y;}`,b=`
 {float fl=aS.w<0.?1.:0.,ce=abs(aS.w)-1.;vAlphaMapUv=vec2((mix(uv.x,1.-uv.x,fl)*.985+.0075+mod(ce,4.))*.25,.5-(floor(ce/4.)+1.-uv.y*.99-.005)/6.);}`,P=gr.onBeforeCompile,C=gr.customProgramCacheKey;gr.customProgramCacheKey=()=>C()+"herb",gr.onBeforeCompile=z=>{P(z),z.uniforms.uLw2={value:v},z.vertexShader=_+z.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+b).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN;`).replace("#include <begin_vertex>",g+`
 vHy=(position.y+.5)*aS.y; vHb=instanceMatrix[3].xz+transformed.xz*.8;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+vec3(0.,aS.y*mix(.45,.85,position.y+.5),0.)+aN*.10,1.);
#endif`),z.fragmentShader=`uniform sampler2D uLw2; varying float vHy; varying vec2 vHb;
`+z.fragmentShader.replace("#include <alphamap_fragment>",`float hbA=texture2D(alphaMap,vAlphaMapUv).g,far=smoothstep(.006,.022,fwidth(vHb.x)+fwidth(vHb.y)+fwidth(vHy)); diffuseColor.a*=hbA*mix(1.,1.35,far);
   {vec3 k=pow(texture2D(alphaMap,vAlphaMapUv+vec2(0.,.5)).rgb,vec3(2.2)); k*=diffuseColor.rgb; vec3 g=textureLod(uLw2,vHb/9.4+.5,3.).rgb; g=mix(g,vec3(g.g*.80,g.g,g.g*.42),.85*smoothstep(.92,1.04,g.r/max(g.g,.001))); float nb=n2(vec2((vHb.x+vHb.y)*38.,(vHb.x-vHb.y)*9.)),up_=smoothstep(.0,.105,vHy-.055*nb); diffuseColor.a*=step(.030*nb,vHy); diffuseColor.rgb=mix(g*1.02,k*mix(vec3(.70,.80,.80),vec3(1.),smoothstep(.04,.20,vHy)),up_);}`)},Cc.onBeforeCompile=z=>{z.vertexShader=_+z.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+b).replace("#include <begin_vertex>",g+`
 {float ce_=abs(aS.w)-1.;if(ce_<1.5||abs(ce_-3.)<.5)transformed*=0.;}`)},Cc.customProgramCacheKey=()=>"herbdepth"}let zf=Xt("#7a5a3c",{kind:7}),Hf=M(new Hn({color:"#4b2b22",roughness:.55}),{kind:8}),io=.78,so=.72,Zs=_=>{let g=_*_t;return-.15+.05*Math.sin(3*g+1)+.04*Math.sin(5*g+2.2)+.028*Math.sin(11*g+.5)+.016*Math.sin(23*g)},Xf=[[-.8,.22,4,.46],[-.5,.22,5,.56],[-.18,.3,4,.6],[.08,.42,5,.56],[.3,.34,4,.5],[.2,.6,10,.32],[.26,.6,6,.34],[.44,.15,8,.68],[.64,.17,8,.62],[.6,.42,6,.38],[.88,.2,4,.66],[1.18,.26,4,.56],[1,.5,11,.4],[1.42,.22,11,.54],[1.34,.48,10,.32],[1.62,.36,5,.56],[1.84,.34,4,.5],[1.7,.58,11,.36],[1.99,.24,5,.46],[2.2,.16,6,.36],[2.42,.14,10,.3],[-.44,.46,6,.32]],qf=M(new Hn({color:"#fff",roughness:.85}),{a:.16,b:.12,leaf:2});for(let _=0;_<2;_++)hi["pad"+_]=(()=>{let g=new us(1,1),b=g.attributes.position,P=[];for(let z=0;z<b.count;z+=3){let Z=[0,1,2].map(W=>[b.getX(z+W),b.getY(z+W),b.getZ(z+W)]);if(!(Z[0][1]+Z[1][1]+Z[2][1]<-.6))for(let[W,B,q]of Z){let D=1+.2*nt(W*1.6+_*7,B*1.6,q*1.6+3);P.push(W*D,B*D,q*D)}}let C=new gn;return C.setAttribute("position",new Pe(P,3)),C.computeVertexNormals(),C})();hi.rock=(()=>{let _=new us(1,1),g=_.attributes.position;for(let b=0;b<g.count;b++){let P=[g.getX(b),g.getY(b),g.getZ(b)],C=1+.22*nt(P[0]*1.7+3,P[1]*1.7,P[2]*1.7+8);g.setXYZ(b,...P.map(z=>z*C))}return _.computeVertexNormals(),_})(),hi.lf=fn(.13,.075,.008,.015,2,1),hi.pet=fn(.122,.1,.014,.016,4,1.7),hi.vine=ni(.017,.014,1,4),hi.ivy=(()=>{let _=[[0,.012],[.075,.055],[.128,.03],[.098,-.04],[.172,-.095],[.08,-.14],[0,-.275]],g=[..._,..._.slice(1,-1).reverse().map(([W,B])=>[-W,B])],b=[],P=[0,-.085,.04],C=[0,-.085,-.014],z=g.length;for(let W=0;W<z;W++){let B=[...g[W],0],q=[...g[(W+1)%z],0];b.push(...P,...q,...B,...C,...B,...q)}let Z=new gn;return Z.setAttribute("position",new Pe(b,3)),Z.computeVertexNormals(),Z})();let Zf=["#566f3a","#66803f","#758f4a","#4b6235"],Jf=["#93a955","#a2b562"];Object.assign(hi,(()=>{let _={};for(let b=0;b<3;b++){let P=new us(1,1),C=P.attributes.position;for(let z=0;z<C.count;z++){let Z=C.getX(z),W=C.getY(z),B=C.getZ(z),q=1+.26*nt(Z*1.9+b*9,W*1.9,B*1.9);C.setXYZ(z,Z*q,W*q,B*q)}P.computeVertexNormals(),_["moss"+b]=P}let g=new us(1,0);return _.crumb=g,_})(),{grass:fn(.34,.042,.012,-.1,4,.6),weed:fn(.22,.085,.012,-.05,4,1.2)});let $f=["#77853f","#87934a","#697739","#8f9850"],du=["#7d9440","#91a64c","#6a8138"],Qf=new ye("#a57f5a"),tp=Xt("#56643a",{a:.3,b:.55}),xa=M(new Hn({vertexColors:!0,roughness:.95}),{a:.24,b:.1,rock:1}),D1=M(new Hn({vertexColors:!0,roughness:.95,flatShading:!0}),{a:.42,b:.3}),Pc=!0,fu=["#d98b3a","#6b3d22"],pu=["#a08fcb","#e0b64a"],mu=["#efe8d6","#e0b64a"],Ic=(_,g)=>Dt(g,_),zi=new xi(28,1,.8,160),ui=new yc(zi,i.domElement);ui.enableDamping=!0,ui.enablePan=!1,ui.minDistance=8,ui.maxDistance=60,ui.maxPolarAngle=1.56;let _s=null,_u=(_,g,b)=>new X(_,g,b),ip={all:[-.22,.34,1],side:[0,.03,1],back:[.35,.5,-1],top:[0,1,.02]};ui.addEventListener("start",()=>{_s=null,document.body.classList.add("touched")}),ui.maxDistance=48,hr.addEventListener("keydown",_=>{let g={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[_.key];if(!g)return;_.preventDefault(),_s=null;let b=new Vs().setFromVector3(zi.position.clone().sub(ui.target));b.theta+=g[0],b.phi=Math.min(ui.maxPolarAngle,Math.max(.05,b.phi+g[1])),zi.position.setFromSpherical(b).add(ui.target),t=!0,document.body.classList.add("touched")}),new ResizeObserver(vu).observe(hr),vu(),gu(),xu("all",!0),Rf.textContent="",document.body.classList.add("ready"),window.ready=1,window.go=xu,window.S=ke,window.cam=zi,window.UJ=mt,window.view=(_,g)=>{_s=null,zi.position.set(..._),ui.target.set(...g),ui.maxPolarAngle=3,ui.update()},window.stat=()=>{let _=0,g=0;return n.traverse(b=>{b.isInstancedMesh?(_+=b.count,g+=b.count*b.geometry.attributes.position.count/3):b.isMesh&&(g+=(b.geometry.index?b.geometry.index.count:b.geometry.attributes.position.count)/3)}),{copies:_,kinds:Kt.size,tris:Math.round(g),calls:i.info.render.calls}},window.build=gu,window.all=()=>{let _=[];return n.traverse(g=>{g.isMesh&&g!==Se&&!g.geometry.attributes.color&&_.push(g.geometry)}),_};let yu=()=>(_s&&(ui.target.lerp(_s[0],.12),zi.position.lerp(_s[1],.12),zi.position.distanceTo(_s[1])<.02&&(_s=null),t=!0),ui.update());window.frame=()=>{yu(),i.render(n,zi),t=!1},(function _(){window.hold||((yu()||t)&&(i.render(n,zi),t=!1),requestAnimationFrame(_))})()}catch(i){Rf.textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u7ACB\u4F53\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",console.error(i)}
