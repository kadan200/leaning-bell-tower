var Vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},td=0,fh=1,ed=2;var Qo=1,nd=2,Zr=3,Ws=0,Si=1,bi=2,nr=0,Jr=1,ph=2,mh=3,gh=4,id=5;var ir=100,sd=101,rd=102,od=103,ad=104,ld=200,cd=201,hd=202,ud=203,_h=204,xh=205,dd=206,fd=207,pd=208,md=209,gd=210,_d=211,xd=212,vd=213,yd=214,qa=0,Ya=1,Za=2,Dr=3,Ja=4,Ka=5,$a=6,ja=7,vh=0,Md=1,Sd=2,hs=0,yh=1,Mh=2,Sh=3,bh=4,Eh=5,wh=6,ta=7;var Th=300,sr=301,Kr=302,$r=303,Tl=304,Nr=1e3,Gi=1001,Ur=1002,si=1003,bd=1004;var ea=1005;var ri=1006,Al=1007;var ts=1008;var Ti=1009,Ah=1010,Rh=1011,jr=1012,Rl=1013,es=1014,qi=1015,ns=1016,Cl=1017,Pl=1018,rr=1020,Ch=35902,Ph=35899,Ih=1021,Lh=1022,is=1023,Ss=1026,Ts=1027,Il=1028,Ll=1029,Xs=1030,Dl=1031;var Nl=1033,na=33776,ia=33777,sa=33778,ra=33779,Ul=35840,Fl=35841,Ol=35842,Bl=35843,zl=36196,Hl=37492,kl=37496,Vl=37488,Gl=37489,oa=37490,Wl=37491,Xl=37808,ql=37809,Yl=37810,Zl=37811,Jl=37812,Kl=37813,$l=37814,jl=37815,Ql=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,aa=36285,hc=36286;var Mo=2300,Qa=2301,Wa=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Ed=3200,uc=3201;var dc=0,wd=1,Yi="",ci="srgb",So="srgb-linear",bo="linear",Cn="srgb";var Xa=7680;var Td=519,Ad=512,Rd=513,Cd=514,Dh=515,Pd=516,Id=517,Nh=518,Uh=519,Ld=35044;var Fh="300 es",Wi=2e3,Fr=2001;function op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dd(){let i=Eo("canvas");return i.style.display="block",i}var Su={},Or=null;function Oh(...i){let t="THREE."+i.shift();Or?Or("log",t,...i):console.log(t,...i)}function Nd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Nd(i);let t="THREE."+i.shift();if(Or)Or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function je(...i){i=Nd(i);let t="THREE."+i.shift();if(Or)Or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function go(...i){let t=i.join(" ");t in Su||(Su[t]=!0,Ke(...i))}function Ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fd={[qa]:qa,[Za]:$a,[Ja]:Ja,[Dr]:Ka,[Ya]:Ya,[$a]:Za,[ja]:ja,[Ka]:Dr},Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,_o=Math.PI/180,Br=180/Math.PI;function or(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]).toLowerCase()}function hn(i,t,e){return Math.max(t,Math.min(e,i))}function Bh(i,t){return(i%t+t)%t}function lp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cp(i,t,e){return i!==t?(e-i)/(t-i):0}function xo(i,t,e){return(1-e)*i+e*t}function hp(i,t,e,n){return xo(i,t,1-Math.exp(-e*n))}function up(i,t=1){return t-Math.abs(Bh(i,t*2)-t)}function dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mp(i,t){return i+Math.random()*(t-i)}function gp(i){return i*(.5-Math.random())}function _p(i){i!==void 0&&(bu=i);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xp(i){return i*_o}function vp(i){return i*Br}function yp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*d,a*h,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(i,t){if(t.constructor===Float32Array)return i;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bd(i,t){if(t.constructor===Float32Array)return i;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fc={DEG2RAD:_o,RAD2DEG:Br,generateUUID:or,clamp:hn,euclideanModulo:Bh,mapLinear:lp,inverseLerp:cp,lerp:xo,damp:hp,pingpong:up,smoothstep:dp,smootherstep:fp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:_p,degToRad:xp,radToDeg:vp,isPowerOfTwo:yp,ceilPowerOfTwo:Mp,floorPowerOfTwo:zh,setQuaternionFromProperEuler:Sp,normalize:Bd,denormalize:Od},zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],v=r[o+2],R=r[o+3];if(f!==R||l!==u||c!==d||h!==v){let m=l*u+c*d+h*v+f*R;m<0&&(u=-u,d=-d,v=-v,R=-R,m=-m);let p=1-a;if(m<.9995){let E=Math.acos(m),P=Math.sin(E);p=Math.sin(p*E)/P,a=Math.sin(a*E)/P,l=l*p+u*a,c=c*p+d*a,h=h*p+v*a,f=f*p+R*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+v*a,f=f*p+R*a;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],v=r[o+3];return t[e]=a*v+h*f+l*d-c*u,t[e+1]=l*v+h*u+c*f-a*d,t[e+2]=c*v+h*d+a*u-l*f,t[e+3]=h*v-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"YXZ":this._x=u*h*f+c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"ZXY":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f-u*d*v;break;case"ZYX":this._x=u*h*f-c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f+u*d*v;break;case"YZX":this._x=u*h*f+c*d*v,this._y=c*d*f+u*h*v,this._z=c*h*v-u*d*f,this._w=c*h*f-u*d*v;break;case"XZY":this._x=u*h*f-c*d*v,this._y=c*d*f-u*h*v,this._z=c*h*v+u*d*f,this._w=c*h*f+u*d*v;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this.z=hn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this.z=hn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new W,Eu=new Zn,sn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],v=n[8],R=s[0],m=s[3],p=s[6],E=s[1],P=s[4],y=s[7],F=s[2],N=s[5],_=s[8];return r[0]=o*R+a*E+l*F,r[3]=o*m+a*P+l*N,r[6]=o*p+a*y+l*_,r[1]=c*R+h*E+f*F,r[4]=c*m+h*P+f*N,r[7]=c*p+h*y+f*_,r[2]=u*R+d*E+v*F,r[5]=u*m+d*P+v*N,r[8]=u*p+d*y+v*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,v=e*f+n*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/v;return t[0]=f*R,t[1]=(s*c-h*n)*R,t[2]=(a*n-s*o)*R,t[3]=u*R,t[4]=(h*e-s*l)*R,t[5]=(s*r-a*e)*R,t[6]=d*R,t[7]=(n*l-c*e)*R,t[8]=(o*e-n*r)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new sn,wu=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:So,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Cn&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Cn&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[So]:{primaries:t,whitePoint:n,transfer:bo,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:t,whitePoint:n,transfer:Cn,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),i}var xn=bp();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xr===void 0&&(xr=Eo("canvas")),xr.width=t.width,xr.height=t.height;let s=xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var wp=0,Fc=new W,hi=class i extends Qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=ri,o=ts,a=is,l=Ti,c=i.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=or(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case Ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case Ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Th;hi.DEFAULT_ANISOTROPY=1;var On=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],v=l[9],R=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-R)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+R)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,y=(d+1)/2,F=(p+1)/2,N=(h+u)/4,_=(f+R)/4,A=(v+m)/4;return P>y&&P>F?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=N/n,r=_/n):y>F?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=N/s,r=A/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=_/r,s=A/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-v)*(m-v)+(f-R)*(f-R)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-v)/E,this.y=(f-R)/E,this.z=(u-h)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=hn(this.x,t.x,e.x),this.y=hn(this.y,t.y,e.y),this.z=hn(this.z,t.z,e.z),this.w=hn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=hn(this.x,t,e),this.y=hn(this.y,t,e),this.z=hn(this.z,t,e),this.w=hn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new On(0,0,t,e),this.scissorTest=!1,this.viewport=new On(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wo=class extends hi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends hi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,v,R,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,v,R,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,v,R,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=v,p[11]=R,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),o=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,v=a*h,R=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+v*c,e[5]=u-R*c,e[9]=-a*l,e[2]=R-u*c,e[6]=v+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,v=c*h,R=c*f;e[0]=u+R*a,e[4]=v*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=R+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,v=c*h,R=c*f;e[0]=u-R*a,e[4]=-o*f,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=R-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,v=a*h,R=a*f;e[0]=l*h,e[4]=v*c-d,e[8]=u*c+R,e[1]=l*f,e[5]=R*c+u,e[9]=d*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,v=a*l,R=a*c;e[0]=l*h,e[4]=R-u*f,e[8]=v*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+v,e[10]=u-R*f}else if(t.order==="XZY"){let u=o*l,d=o*c,v=a*l,R=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+R,e[5]=o*h,e[9]=d*f-v,e[2]=v*f-d,e[6]=a*h,e[10]=R*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tp,t,Ap)}lookAt(t,e,n){let s=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Rs.crossVectors(n,Ii),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Rs.crossVectors(n,Ii)),Rs.normalize(),Ma.crossVectors(Ii,Rs),s[0]=Rs.x,s[4]=Ma.x,s[8]=Ii.x,s[1]=Rs.y,s[5]=Ma.y,s[9]=Ii.y,s[2]=Rs.z,s[6]=Ma.z,s[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],v=n[2],R=n[6],m=n[10],p=n[14],E=n[3],P=n[7],y=n[11],F=n[15],N=s[0],_=s[4],A=s[8],j=s[12],G=s[1],Q=s[5],it=s[9],gt=s[13],$=s[2],dt=s[6],vt=s[10],ft=s[14],Ft=s[3],pt=s[7],Ct=s[11],It=s[15];return r[0]=o*N+a*G+l*$+c*Ft,r[4]=o*_+a*Q+l*dt+c*pt,r[8]=o*A+a*it+l*vt+c*Ct,r[12]=o*j+a*gt+l*ft+c*It,r[1]=h*N+f*G+u*$+d*Ft,r[5]=h*_+f*Q+u*dt+d*pt,r[9]=h*A+f*it+u*vt+d*Ct,r[13]=h*j+f*gt+u*ft+d*It,r[2]=v*N+R*G+m*$+p*Ft,r[6]=v*_+R*Q+m*dt+p*pt,r[10]=v*A+R*it+m*vt+p*Ct,r[14]=v*j+R*gt+m*ft+p*It,r[3]=E*N+P*G+y*$+F*Ft,r[7]=E*_+P*Q+y*dt+F*pt,r[11]=E*A+P*it+y*vt+F*Ct,r[15]=E*j+P*gt+y*ft+F*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],v=t[3],R=t[7],m=t[11],p=t[15],E=l*d-c*u,P=a*d-c*f,y=a*u-l*f,F=o*d-c*h,N=o*u-l*h,_=o*f-a*h;return e*(R*E-m*P+p*y)-n*(v*E-m*F+p*N)+s*(v*P-R*F+p*_)-r*(v*y-R*N+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],v=t[12],R=t[13],m=t[14],p=t[15],E=e*a-n*o,P=e*l-s*o,y=e*c-r*o,F=n*l-s*a,N=n*c-r*a,_=s*c-r*l,A=h*R-f*v,j=h*m-u*v,G=h*p-d*v,Q=f*m-u*R,it=f*p-d*R,gt=u*p-d*m,$=E*gt-P*it+y*Q+F*G-N*j+_*A;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let dt=1/$;return t[0]=(a*gt-l*it+c*Q)*dt,t[1]=(s*it-n*gt-r*Q)*dt,t[2]=(R*_-m*N+p*F)*dt,t[3]=(u*N-f*_-d*F)*dt,t[4]=(l*G-o*gt-c*j)*dt,t[5]=(e*gt-s*G+r*j)*dt,t[6]=(m*y-v*_-p*P)*dt,t[7]=(h*_-u*y+d*P)*dt,t[8]=(o*it-a*G+c*A)*dt,t[9]=(n*G-e*it-r*A)*dt,t[10]=(v*N-R*y+p*E)*dt,t[11]=(f*y-h*N-d*E)*dt,t[12]=(a*j-o*Q-l*A)*dt,t[13]=(e*Q-n*j+s*A)*dt,t[14]=(R*P-v*F-m*E)*dt,t[15]=(h*F-f*P+u*E)*dt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,v=r*f,R=o*h,m=o*f,p=a*f,E=l*c,P=l*h,y=l*f,F=n.x,N=n.y,_=n.z;return s[0]=(1-(R+p))*F,s[1]=(d+y)*F,s[2]=(v-P)*F,s[3]=0,s[4]=(d-y)*N,s[5]=(1-(u+p))*N,s[6]=(m+E)*N,s[7]=0,s[8]=(v+P)*_,s[9]=(m-E)*_,s[10]=(1-(u+R))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ki.copy(this);let c=1/o,h=1/a,f=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=f,Ki.elements[9]*=f,Ki.elements[10]*=f,e.setFromRotationMatrix(Ki),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Wi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),v,R;if(l)v=r/(o-r),R=o*r/(o-r);else if(a===Wi)v=-(o+r)/(o-r),R=-2*o*r/(o-r);else if(a===Fr)v=-o/(o-r),R=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=R,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),v,R;if(l)v=1/(o-r),R=o/(o-r);else if(a===Wi)v=-2/(o-r),R=-(o+r)/(o-r);else if(a===Fr)v=-1/(o-r),R=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=R,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vr=new W,Ki=new Ne,Tp=new W(0,0,0),Ap=new W(1,1,1),Rs=new W,Ma=new W,Ii=new W,Au=new Ne,Ru=new Zn,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rp=0,Cu=new W,yr=new Zn,gs=new Ne,Sa=new W,lo=new W,Cp=new W,Pp=new Zn,Pu=new W(1,0,0),Iu=new W(0,1,0),Lu=new W(0,0,1),Du={type:"added"},Ip={type:"removed"},Mr={type:"childadded",child:null},Oc={type:"childremoved",child:null},pi=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Ui,n=new Zn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new sn}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Pu,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Lu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pu,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sa.copy(t):Sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(lo,Sa,this.up):gs.lookAt(Sa,lo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(gs),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(je("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Du),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Du),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pi.DEFAULT_UP=new W(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lp={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let R of t.hand.values()){let m=e.getJointPose(R,n),p=this._getHandJoint(c,R);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xn.workingColorSpace){if(t=Bh(t,1),e=hn(e,0,1),n=hn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bc(o,r,t+1/3),this.g=Bc(o,r,t),this.b=Bc(o,r,t-1/3)}return xn.colorSpaceToWorking(this,s),this}setStyle(t,e=ci){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ci){let n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ci){return xn.workingToColorSpace(fi.copy(this),t),Math.round(hn(fi.r*255,0,255))*65536+Math.round(hn(fi.g*255,0,255))*256+Math.round(hn(fi.b*255,0,255))}getHexString(t=ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.workingToColorSpace(fi.copy(this),e);let n=fi.r,s=fi.g,r=fi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xn.workingColorSpace){return xn.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=ci){xn.workingToColorSpace(fi.copy(this),t);let e=fi.r,n=fi.g,s=fi.b;return t!==ci?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(ba);let n=xo(Cs.h,ba.h,e),s=xo(Cs.s,ba.s,e),r=xo(Cs.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new xe;xe.NAMES=zd;var Ao=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new W,_s=new W,zc=new W,xs=new W,Sr=new W,br=new W,Nu=new W,Hc=new W,kc=new W,Vc=new W,Gc=new On,Wc=new On,Xc=new On,Ds=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$i.subVectors(s,e),_s.subVectors(n,e),zc.subVectors(t,e);let o=$i.dot($i),a=$i.dot(_s),l=$i.dot(zc),c=_s.dot(_s),h=_s.dot(zc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,v=(o*h-a*l)*u;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Gc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(t,e,n,s){return $i.subVectors(n,e),_s.subVectors(t,e),$i.cross(_s).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),$i.cross(_s).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,n),br.subVectors(r,n),Hc.subVectors(t,n);let l=Sr.dot(Hc),c=br.dot(Hc);if(l<=0&&c<=0)return e.copy(n);kc.subVectors(t,s);let h=Sr.dot(kc),f=br.dot(kc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Sr,o);Vc.subVectors(t,r);let d=Sr.dot(Vc),v=br.dot(Vc);if(v>=0&&d<=v)return e.copy(r);let R=d*c-l*v;if(R<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(br,a);let m=h*v-d*f;if(m<=0&&f-h>=0&&d-v>=0)return Nu.subVectors(r,s),a=(f-h)/(f-h+(d-v)),e.copy(s).addScaledVector(Nu,a);let p=1/(m+R+u);return o=R*p,a=u*p,e.copy(n).addScaledVector(Sr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),wa.subVectors(this.max,co),Er.subVectors(t.a,co),wr.subVectors(t.b,co),Tr.subVectors(t.c,co),Ps.subVectors(wr,Er),Is.subVectors(Tr,wr),Ys.subVectors(Er,Tr);let e=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-Ys.z,Ys.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,Ys.z,0,-Ys.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-Ys.y,Ys.x,0];return!qc(e,Er,wr,Tr,wa)||(e=[1,0,0,0,1,0,0,0,1],!qc(e,Er,wr,Tr,wa))?!1:(Ta.crossVectors(Ps,Is),e=[Ta.x,Ta.y,Ta.z],qc(e,Er,wr,Tr,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vs=[new W,new W,new W,new W,new W,new W,new W,new W],ji=new W,Ea=new Xi,Er=new W,wr=new W,Tr=new W,Ps=new W,Is=new W,Ys=new W,co=new W,wa=new W,Ta=new W,Zs=new W;function qc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $n=new W,Aa=new zt,Dp=0,Yn=class extends Qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ld,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix3(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Od(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bd(t,this.array)}};var Ro=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Co=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ie=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Np=new Xi,ho=new W,Yc=new W,Ns=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);let e=ho.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Yc)),this.expandByPoint(ho.copy(t.center).sub(Yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Up=0,Vi=new Ne,Zc=new pi,Ar=new W,Li=new Xi,uo=new Xi,ii=new W,mn=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?Co:Ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,n){return Vi.makeTranslation(t,e,n),this.applyMatrix4(Vi),this}scale(t,e,n){return Vi.makeScale(t,e,n),this.applyMatrix4(Vi),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(ii.addVectors(Li.min,uo.min),Li.expandByPoint(ii),ii.addVectors(Li.max,uo.max),Li.expandByPoint(ii)):(Li.expandByPoint(uo.min),Li.expandByPoint(uo.max))}Li.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ii.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(t,c),ii.add(Ar)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let j=0;j<n.count;j++)a[j]=new W,l[j]=new W;let h=new W,f=new W,u=new W,d=new zt,v=new zt,R=new zt,m=new W,p=new W;function E(j,G,Q){c[j]=c[G]=c[Q]=1,h.fromBufferAttribute(n,j),f.fromBufferAttribute(n,G),u.fromBufferAttribute(n,Q),d.fromBufferAttribute(r,j),v.fromBufferAttribute(r,G),R.fromBufferAttribute(r,Q),f.sub(h),u.sub(h),v.sub(d),R.sub(d);let it=1/(v.x*R.y-R.x*v.y);isFinite(it)&&(m.copy(f).multiplyScalar(R.y).addScaledVector(u,-v.y).multiplyScalar(it),p.copy(u).multiplyScalar(v.x).addScaledVector(f,-R.x).multiplyScalar(it),a[j].add(m),a[G].add(m),a[Q].add(m),l[j].add(p),l[G].add(p),l[Q].add(p))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let j=0,G=P.length;j<G;++j){let Q=P[j],it=Q.start,gt=Q.count;for(let $=it,dt=it+gt;$<dt;$+=3)E(t.getX($+0),t.getX($+1),t.getX($+2))}let y=new W,F=new W,N=new W,_=new W;function A(j){N.fromBufferAttribute(s,j),_.copy(N);let G=a[j];y.copy(G),y.sub(N.multiplyScalar(N.dot(G))).normalize(),F.crossVectors(_,G);let it=F.dot(l[j])<0?-1:1;o.setXYZW(j,y.x,y.y,y.z,it)}for(let j=0,G=n.count;j<G;++j)c[j]&&A(j);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),R=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,R),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,v=0;for(let R=0,m=l.length;R<m;R++){a.isInterleavedBufferAttribute?d=l[R]*a.data.stride+a.offset:d=l[R]*h;for(let p=0;p<h;p++)u[v++]=c[d++]}return new Yn(u,h,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new W,Fp=new W,Op=new sn,Di=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Op.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bp=0,bs=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Jr,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=xh,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ys=new W,Kc=new W,Ra=new W,Ca=new W,kr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-o*o),f,u,d,v;if(h>0)if(f=o*l-a,u=o*a-l,v=r*h,f>=0)if(u>=-v)if(u<=v){let R=1/h;f*=R,u*=R,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kc).addScaledVector(Ra,u),d}intersectSphere(t,e){if(t.radius<0)return null;ys.subVectors(t.center,this.origin);let n=ys.dot(this.direction),s=ys.dot(ys)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,v=e.x-o.x,R=e.y-o.y,m=e.z-o.z,p=n.x-o.x,E=n.y-o.y,P=n.z-o.z,y=Math.abs(l),F=Math.abs(c),N=Math.abs(h),_,A,j,G,Q,it,gt,$,dt,vt,ft,Ft;if(y>=F&&y>=N?(j=l,it=f,dt=v,Ft=p,l>=0?(_=c,A=h,G=u,Q=d,gt=R,$=m,vt=E,ft=P):(_=h,A=c,G=d,Q=u,gt=m,$=R,vt=P,ft=E)):F>=N?(j=c,it=u,dt=R,Ft=E,c>=0?(_=h,A=l,G=d,Q=f,gt=m,$=v,vt=P,ft=p):(_=l,A=h,G=f,Q=d,gt=v,$=m,vt=p,ft=P)):(j=h,it=d,dt=m,Ft=P,h>=0?(_=l,A=c,G=f,Q=u,gt=v,$=R,vt=p,ft=E):(_=c,A=l,G=u,Q=f,gt=R,$=v,vt=E,ft=p)),j===0)return null;let pt=_/j,Ct=A/j,It=1/j,Se=G-pt*it,Oe=Q-Ct*it,Et=gt-pt*dt,he=$-Ct*dt,Ae=vt-pt*Ft,Ue=ft-Ct*Ft,le=Ae*he-Ue*Et,Ee=Se*Ue-Oe*Ae,In=Et*Oe-he*Se;if(s){if(le<0||Ee<0||In<0)return null}else if((le<0||Ee<0||In<0)&&(le>0||Ee>0||In>0))return null;let We=le+Ee+In;if(We===0)return null;let Qe=It*(le*it+Ee*dt+In*Ft);return(We>0?Qe<0:Qe>0)?null:this.at(Qe/We,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},il=class extends bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uu=new Ne,Js=new kr,Pa=new Ns,Fu=new W,Ia=new W,La=new W,Da=new W,$c=new W,Na=new W,Ou=new W,Ua=new W,yi=class extends pi{constructor(t=new mn,e=new il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&($c.fromBufferAttribute(f,t),o?Na.addScaledVector($c,h):Na.addScaledVector($c.sub(e),h))}e.add(Na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Pa.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Pa,Fu)===null||Js.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),Js.copy(t.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,R=u.length;v<R;v++){let m=u[v],p=o[m.materialIndex],E=Math.max(m.start,d.start),P=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,F=P;y<F;y+=3){let N=a.getX(y),_=a.getX(y+1),A=a.getX(y+2);s=Fa(this,p,t,n,c,h,f,N,_,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),R=Math.min(a.count,d.start+d.count);for(let m=v,p=R;m<p;m+=3){let E=a.getX(m),P=a.getX(m+1),y=a.getX(m+2);s=Fa(this,o,t,n,c,h,f,E,P,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,R=u.length;v<R;v++){let m=u[v],p=o[m.materialIndex],E=Math.max(m.start,d.start),P=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,F=P;y<F;y+=3){let N=y,_=y+1,A=y+2;s=Fa(this,p,t,n,c,h,f,N,_,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),R=Math.min(l.count,d.start+d.count);for(let m=v,p=R;m<p;m+=3){let E=m,P=m+1,y=m+2;s=Fa(this,o,t,n,c,h,f,E,P,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zp(i,t,e,n,s,r,o,a){let l;if(t.side===Si?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ws,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let h=zp(i,t,e,n,Ia,La,Da,Ou);if(h){let f=new W;Ds.getBarycoord(Ou,Ia,La,Da,f),s&&(h.uv=Ds.getInterpolatedAttribute(s,a,l,c,f,new zt)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,a,l,c,f,new zt)),o&&(h.normal=Ds.getInterpolatedAttribute(o,a,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};Ds.getNormal(Ia,La,Da,u.normal),h.face=u,h.barycoord=f}return h}var Us=class extends hi{constructor(t=null,e=1,n=1,s,r,o,a,l,c=si,h=si,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Ne,Bu=new Ne,Oa=[],zu=new Xi,Hp=new Ne,fo=new yi,po=new Ns,Es=class extends yi{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),zu.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),po.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Bu.multiplyMatrices(n,Rr),fo.matrixWorld=Bu,fo.raycast(t,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=r,l.object=this,e.push(l)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(s*this.count),s,this.count,Il,qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new Ns,kp=new zt(.5,.5),Ba=new W,Fs=class{constructor(t=new Di,e=new Di,n=new Di,s=new Di,r=new Di,o=new Di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],v=r[8],R=r[9],m=r[10],p=r[11],E=r[12],P=r[13],y=r[14],F=r[15];if(s[0].setComponents(c-o,d-h,p-v,F-E).normalize(),s[1].setComponents(c+o,d+h,p+v,F+E).normalize(),s[2].setComponents(c+a,d+f,p+R,F+P).normalize(),s[3].setComponents(c-a,d-f,p-R,F-P).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,p-m,F-y).normalize();else if(s[4].setComponents(c-l,d-u,p-m,F-y).normalize(),e===Wi)s[5].setComponents(c+l,d+u,p+m,F+y).normalize();else if(e===Fr)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=kp.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hu=new Ne,sl=class i{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(Hu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Po=class extends hi{constructor(t=[],e=sr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vr=class extends hi{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends hi{constructor(t,e,n=es,s,r,o,a=si,l=si,c,h=Ss,f=1){if(h!==Ss&&h!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Io=class extends ws{constructor(t,e=es,n=sr,s,r,o=si,a=si,l,c=Ss){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lo=class extends hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Os=class i extends mn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2));function v(R,m,p,E,P,y,F,N,_,A,j){let G=y/_,Q=F/A,it=y/2,gt=F/2,$=N/2,dt=_+1,vt=A+1,ft=0,Ft=0,pt=new W;for(let Ct=0;Ct<vt;Ct++){let It=Ct*Q-gt;for(let Se=0;Se<dt;Se++){let Oe=Se*G-it;pt[R]=Oe*E,pt[m]=It*P,pt[p]=$,c.push(pt.x,pt.y,pt.z),pt[R]=0,pt[m]=0,pt[p]=N>0?1:-1,h.push(pt.x,pt.y,pt.z),f.push(Se/_),f.push(1-Ct/A),ft+=1}}for(let Ct=0;Ct<A;Ct++)for(let It=0;It<_;It++){let Se=u+It+dt*Ct,Oe=u+It+dt*(Ct+1),Et=u+(It+1)+dt*(Ct+1),he=u+(It+1)+dt*Ct;l.push(Se,Oe,he),l.push(Oe,Et,he),Ft+=6}a.addGroup(d,Ft,j),d+=Ft,u+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Do=class i extends mn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,v=n*2+r,R=s+1,m=new W,p=new W;for(let E=0;E<=v;E++){let P=0,y=0,F=0,N=0;if(E<=n){let j=E/n,G=j*Math.PI/2;y=-h-t*Math.cos(G),F=t*Math.sin(G),N=-t*Math.cos(G),P=j*f}else if(E<=n+r){let j=(E-n)/r;y=-h+j*e,F=t,N=0,P=f+j*u}else{let j=(E-n-r)/n,G=j*Math.PI/2;y=h+t*Math.sin(G),F=t*Math.cos(G),N=t*Math.sin(G),P=f+u+j*f}let _=Math.max(0,Math.min(1,P/d)),A=0;E===0?A=.5/s:E===v&&(A=-.5/s);for(let j=0;j<=s;j++){let G=j/s,Q=G*Math.PI*2,it=Math.sin(Q),gt=Math.cos(Q);p.x=-F*gt,p.y=y,p.z=F*it,a.push(p.x,p.y,p.z),m.set(-F*gt,N,F*it),m.normalize(),l.push(m.x,m.y,m.z),c.push(G+A,_)}if(E>0){let j=(E-1)*R;for(let G=0;G<s;G++){let Q=j+G,it=j+G+1,gt=E*R+G,$=E*R+G+1;o.push(Q,it,gt),o.push(it,$,gt)}}}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},No=class i extends mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},as=class i extends mn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],v=0,R=[],m=n/2,p=0;E(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(d,2));function E(){let y=new W,F=new W,N=0,_=(e-t)/n;for(let A=0;A<=r;A++){let j=[],G=A/r,Q=G*(e-t)+t;for(let it=0;it<=s;it++){let gt=it/s,$=gt*l+a,dt=Math.sin($),vt=Math.cos($);F.x=Q*dt,F.y=-G*n+m,F.z=Q*vt,f.push(F.x,F.y,F.z),y.set(dt,_,vt).normalize(),u.push(y.x,y.y,y.z),d.push(gt,1-G),j.push(v++)}R.push(j)}for(let A=0;A<s;A++)for(let j=0;j<r;j++){let G=R[j][A],Q=R[j+1][A],it=R[j+1][A+1],gt=R[j][A+1];(t>0||j!==0)&&(h.push(G,Q,gt),N+=3),(e>0||j!==r-1)&&(h.push(Q,it,gt),N+=3)}c.addGroup(p,N,0),p+=N}function P(y){let F=v,N=new zt,_=new W,A=0,j=y===!0?t:e,G=y===!0?1:-1;for(let it=1;it<=s;it++)f.push(0,m*G,0),u.push(0,G,0),d.push(.5,.5),v++;let Q=v;for(let it=0;it<=s;it++){let $=it/s*l+a,dt=Math.cos($),vt=Math.sin($);_.x=j*vt,_.y=m*G,_.z=j*dt,f.push(_.x,_.y,_.z),u.push(0,G,0),N.x=dt*.5+.5,N.y=vt*.5*G+.5,d.push(N.x,N.y),v++}for(let it=0;it<s;it++){let gt=F+it,$=Q+it;y===!0?h.push($,$+1,gt):h.push($+1,$,gt),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rl=class i extends mn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let P=new W,y=new W,F=new W;for(let N=0;N<e.length;N+=3)d(e[N+0],P),d(e[N+1],y),d(e[N+2],F),l(P,y,F,E)}function l(E,P,y,F){let N=F+1,_=[];for(let A=0;A<=N;A++){_[A]=[];let j=E.clone().lerp(y,A/N),G=P.clone().lerp(y,A/N),Q=N-A;for(let it=0;it<=Q;it++)it===0&&A===N?_[A][it]=j:_[A][it]=j.clone().lerp(G,it/Q)}for(let A=0;A<N;A++)for(let j=0;j<2*(N-A)-1;j++){let G=Math.floor(j/2);j%2===0?(u(_[A][G+1]),u(_[A+1][G]),u(_[A][G])):(u(_[A][G+1]),u(_[A+1][G+1]),u(_[A+1][G]))}}function c(E){let P=new W;for(let y=0;y<r.length;y+=3)P.x=r[y+0],P.y=r[y+1],P.z=r[y+2],P.normalize().multiplyScalar(E),r[y+0]=P.x,r[y+1]=P.y,r[y+2]=P.z}function h(){let E=new W;for(let P=0;P<r.length;P+=3){E.x=r[P+0],E.y=r[P+1],E.z=r[P+2];let y=m(E)/2/Math.PI+.5,F=p(E)/Math.PI+.5;o.push(y,1-F)}v(),f()}function f(){for(let E=0;E<o.length;E+=6){let P=o[E+0],y=o[E+2],F=o[E+4],N=Math.max(P,y,F),_=Math.min(P,y,F);N>.9&&_<.1&&(P<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),F<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function d(E,P){let y=E*3;P.x=t[y+0],P.y=t[y+1],P.z=t[y+2]}function v(){let E=new W,P=new W,y=new W,F=new W,N=new zt,_=new zt,A=new zt;for(let j=0,G=0;j<r.length;j+=9,G+=6){E.set(r[j+0],r[j+1],r[j+2]),P.set(r[j+3],r[j+4],r[j+5]),y.set(r[j+6],r[j+7],r[j+8]),N.set(o[G+0],o[G+1]),_.set(o[G+2],o[G+3]),A.set(o[G+4],o[G+5]),F.copy(E).add(P).add(y).divideScalar(3);let Q=m(F);R(N,G+0,E,Q),R(_,G+2,P,Q),R(A,G+4,y,Q)}}function R(E,P,y,F){F<0&&E.x===1&&(o[P]=E.x-1),y.x===0&&y.z===0&&(o[P]=F/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new Ne;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(hn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(hn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends Fi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Gr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ku=new W,Vu=new W,jc=new kh,Qc=new kh,th=new kh,al=class extends Fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vu.subVectors(s[0],s[1]).add(s[0]),c=Vu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ku),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),d),R=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);R<1e-4&&(R=1),v<1e-4&&(v=R),m<1e-4&&(m=R),jc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,R,m),Qc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,R,m),th.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,R,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Qc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),th.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(jc.calc(l),Qc.calc(l),th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Vp(i,t){let e=1-i;return e*e*t}function Gp(i,t){return 2*(1-i)*i*t}function Wp(i,t){return i*i*t}function vo(i,t,e,n){return Vp(i,t)+Gp(i,e)+Wp(i,n)}function Xp(i,t){let e=1-i;return e*e*e*t}function qp(i,t){let e=1-i;return 3*e*e*i*t}function Yp(i,t){return 3*(1-i)*i*i*t}function Zp(i,t){return i*i*i*t}function yo(i,t,e,n,s){return Xp(i,t)+qp(i,e)+Yp(i,n)+Zp(i,s)}var Uo=class extends Fi{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(t,s.x,r.x,o.x,a.x),yo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends Fi{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(t,s.x,r.x,o.x,a.x),yo(t,s.y,r.y,o.y,a.y),yo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends Fi{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Fi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Fi{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Fi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y),vo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Gu(a,l.x,c.x,h.x,f.x),Gu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},oh=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:al,CubicBezierCurve:Uo,CubicBezierCurve3:ll,EllipseCurve:Gr,LineCurve:Fo,LineCurve3:cl,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:hl,SplineCurve:Bo}),ul=class extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new oh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zo=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fo(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Oo(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Uo(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Bo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Gr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wr=class extends zo{constructor(t){super(t),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zo().fromJSON(s))}return this}};function Jp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Hd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=tm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],v=i[u+1];d<a&&(a=d),v<l&&(l=v),d>h&&(h=d),v>f&&(f=v)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ho(r,o,e,a,l,c,0),o}function Hd(i,t,e,n,s){let r;if(s===um(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Wu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Wu(o/n|0,i[o],i[o+1],r);return r&&Xr(r,r.next)&&(Vo(r),r=r.next),r}function js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||qn(e.prev,e,e.next)===0)){if(Vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ho(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$p(i,n,s,r):Kp(i)){t.push(l.i,i.i,c.i),Vo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jp(js(i),t),Ho(i,t,e,n,s,r,2)):o===2&&Qp(i,t,e,n,s,r):Ho(js(i),t,e,n,s,r,1);break}}}function Kp(i){let t=i.prev,e=i,n=i.next;if(qn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=u&&v.y>=f&&v.y<=d&&mo(s,a,r,l,o,c,v.x,v.y)&&qn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function $p(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),v=Math.min(h,f,u),R=Math.max(a,l,c),m=Math.max(h,f,u),p=ah(d,v,t,e,n),E=ah(R,m,t,e,n),P=i.prevZ,y=i.nextZ;for(;P&&P.z>=p&&y&&y.z<=E;){if(P.x>=d&&P.x<=R&&P.y>=v&&P.y<=m&&P!==s&&P!==o&&mo(a,h,l,f,c,u,P.x,P.y)&&qn(P.prev,P,P.next)>=0||(P=P.prevZ,y.x>=d&&y.x<=R&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&mo(a,h,l,f,c,u,y.x,y.y)&&qn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;P&&P.z>=p;){if(P.x>=d&&P.x<=R&&P.y>=v&&P.y<=m&&P!==s&&P!==o&&mo(a,h,l,f,c,u,P.x,P.y)&&qn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;y&&y.z<=E;){if(y.x>=d&&y.x<=R&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&mo(a,h,l,f,c,u,y.x,y.y)&&qn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xr(n,s)&&Vd(n,e,e.next,s)&&ko(n,s)&&ko(s,n)&&(t.push(n.i,e.i,s.i),Vo(e),Vo(e.next),e=i=s),e=e.next}while(e!==i);return js(e)}function Qp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lm(o,a)){let l=Gd(o,a);o=js(o,o.next),l=js(l,l.next),Ho(o,t,e,n,s,r,0),Ho(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Hd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(am(c))}s.sort(em);for(let r=0;r<s.length;r++)e=nm(s[r],e);return e}function em(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function nm(i,t){let e=im(i,t);if(!e)return t;let n=Gd(e,i);return js(n,n.next),js(e,e.next)}function im(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ko(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&sm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function sm(i,t){return qn(i.prev,i,t.prev)<0&&qn(t.next,i,i.next)<0}function rm(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,om(s)}function om(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function am(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&kd(i,t,e,n,s,r,o,a)}function lm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cm(i,t)&&(ko(i,t)&&ko(t,i)&&hm(i,t)&&(qn(i.prev,i,t.prev)||qn(i,t.prev,t))||Xr(i,t)&&qn(i.prev,i,i.next)>0&&qn(t.prev,t,t.next)>0)}function qn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function Vd(i,t,e,n){let s=Ha(qn(i,t,e)),r=Ha(qn(i,t,n)),o=Ha(qn(e,n,i)),a=Ha(qn(e,n,t));return!!(s!==r&&o!==a||s===0&&za(i,e,t)||r===0&&za(i,n,t)||o===0&&za(e,i,n)||a===0&&za(e,t,n))}function za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ha(i){return i>0?1:i<0?-1:0}function cm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Vd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ko(i,t){return qn(i.prev,i,i.next)<0?qn(i,t,i.next)>=0&&qn(i,i.prev,t)>=0:qn(i,t,i.prev)<0||qn(i,i.next,t)<0}function hm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gd(i,t){let e=lh(i.i,i.x,i.y),n=lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wu(i,t,e,n){let s=lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function um(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ch=class{static triangulate(t,e,n=2){return Jp(t,e,n)}},$s=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xu(t),qu(n,t);let o=t.length;e.forEach(Xu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,qu(n,e[l]);let a=ch.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Go=class i extends mn{constructor(t=new Wr([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,R=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:dm,P,y=!1,F,N,_,A;if(p){P=p.getSpacedPoints(h),y=!0,u=!1;let Lt=p.isCatmullRomCurve3?p.closed:!1;F=p.computeFrenetFrames(h,Lt),N=new W,_=new W,A=new W}u||(m=0,d=0,v=0,R=0);let j=a.extractPoints(c),G=j.shape,Q=j.holes;if(!$s.isClockWise(G)){G=G.reverse();for(let Lt=0,$t=Q.length;Lt<$t;Lt++){let ie=Q[Lt];$s.isClockWise(ie)&&(Q[Lt]=ie.reverse())}}function gt(Lt){let ie=10000000000000001e-36,be=Lt[0];for(let Qt=1;Qt<=Lt.length;Qt++){let en=Qt%Lt.length,De=Lt[en],pn=De.x-be.x,un=De.y-be.y,Mn=pn*pn+un*un,et=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(be.x),Math.abs(be.y)),Vn=ie*et*et;if(Mn<=Vn){Lt.splice(en,1),Qt--;continue}be=De}}gt(G),Q.forEach(gt);let $=Q.length,dt=G;for(let Lt=0;Lt<$;Lt++){let $t=Q[Lt];G=G.concat($t)}function vt(Lt,$t,ie){return $t||je("ExtrudeGeometry: vec does not exist"),Lt.clone().addScaledVector($t,ie)}let ft=G.length;function Ft(Lt,$t,ie){let be,Qt,en,De=Lt.x-$t.x,pn=Lt.y-$t.y,un=ie.x-Lt.x,Mn=ie.y-Lt.y,et=De*De+pn*pn,Vn=De*Mn-pn*un;if(Math.abs(Vn)>Number.EPSILON){let lt=Math.sqrt(et),Bt=Math.sqrt(un*un+Mn*Mn),St=$t.x-pn/lt,Ln=$t.y+De/lt,Ge=ie.x-Mn/Bt,Ht=ie.y+un/Bt,B=((Ge-St)*Mn-(Ht-Ln)*un)/(De*Mn-pn*un);be=St+De*B-Lt.x,Qt=Ln+pn*B-Lt.y;let M=be*be+Qt*Qt;if(M<=2)return new zt(be,Qt);en=Math.sqrt(M/2)}else{let lt=!1;De>Number.EPSILON?un>Number.EPSILON&&(lt=!0):De<-Number.EPSILON?un<-Number.EPSILON&&(lt=!0):Math.sign(pn)===Math.sign(Mn)&&(lt=!0),lt?(be=-pn,Qt=De,en=Math.sqrt(et)):(be=De,Qt=pn,en=Math.sqrt(et/2))}return new zt(be/en,Qt/en)}let pt=[];for(let Lt=0,$t=dt.length,ie=$t-1,be=Lt+1;Lt<$t;Lt++,ie++,be++)ie===$t&&(ie=0),be===$t&&(be=0),pt[Lt]=Ft(dt[Lt],dt[ie],dt[be]);let Ct=[],It,Se=pt.concat();for(let Lt=0,$t=$;Lt<$t;Lt++){let ie=Q[Lt];It=[];for(let be=0,Qt=ie.length,en=Qt-1,De=be+1;be<Qt;be++,en++,De++)en===Qt&&(en=0),De===Qt&&(De=0),It[be]=Ft(ie[be],ie[en],ie[De]);Ct.push(It),Se=Se.concat(It)}let Oe;if(m===0)Oe=$s.triangulateShape(dt,Q);else{let Lt=[],$t=[];for(let ie=0;ie<m;ie++){let be=ie/m,Qt=d*Math.cos(be*Math.PI/2),en=v*Math.sin(be*Math.PI/2)+R;for(let De=0,pn=dt.length;De<pn;De++){let un=vt(dt[De],pt[De],en);Ee(un.x,un.y,-Qt),be===0&&Lt.push(un)}for(let De=0,pn=$;De<pn;De++){let un=Q[De];It=Ct[De];let Mn=[];for(let et=0,Vn=un.length;et<Vn;et++){let lt=vt(un[et],It[et],en);Ee(lt.x,lt.y,-Qt),be===0&&Mn.push(lt)}be===0&&$t.push(Mn)}}Oe=$s.triangulateShape(Lt,$t)}let Et=Oe.length,he=v+R;for(let Lt=0;Lt<ft;Lt++){let $t=u?vt(G[Lt],Se[Lt],he):G[Lt];y?(_.copy(F.normals[0]).multiplyScalar($t.x),N.copy(F.binormals[0]).multiplyScalar($t.y),A.copy(P[0]).add(_).add(N),Ee(A.x,A.y,A.z)):Ee($t.x,$t.y,0)}for(let Lt=1;Lt<=h;Lt++)for(let $t=0;$t<ft;$t++){let ie=u?vt(G[$t],Se[$t],he):G[$t];y?(_.copy(F.normals[Lt]).multiplyScalar(ie.x),N.copy(F.binormals[Lt]).multiplyScalar(ie.y),A.copy(P[Lt]).add(_).add(N),Ee(A.x,A.y,A.z)):Ee(ie.x,ie.y,f/h*Lt)}for(let Lt=m-1;Lt>=0;Lt--){let $t=Lt/m,ie=d*Math.cos($t*Math.PI/2),be=v*Math.sin($t*Math.PI/2)+R;for(let Qt=0,en=dt.length;Qt<en;Qt++){let De=vt(dt[Qt],pt[Qt],be);Ee(De.x,De.y,f+ie)}for(let Qt=0,en=Q.length;Qt<en;Qt++){let De=Q[Qt];It=Ct[Qt];for(let pn=0,un=De.length;pn<un;pn++){let Mn=vt(De[pn],It[pn],be);y?Ee(Mn.x,Mn.y+P[h-1].y,P[h-1].x+ie):Ee(Mn.x,Mn.y,f+ie)}}}Ae(),Ue();function Ae(){let Lt=s.length/3;if(u){let $t=0,ie=ft*$t;for(let be=0;be<Et;be++){let Qt=Oe[be];In(Qt[2]+ie,Qt[1]+ie,Qt[0]+ie)}$t=h+m*2,ie=ft*$t;for(let be=0;be<Et;be++){let Qt=Oe[be];In(Qt[0]+ie,Qt[1]+ie,Qt[2]+ie)}}else{for(let $t=0;$t<Et;$t++){let ie=Oe[$t];In(ie[2],ie[1],ie[0])}for(let $t=0;$t<Et;$t++){let ie=Oe[$t];In(ie[0]+ft*h,ie[1]+ft*h,ie[2]+ft*h)}}n.addGroup(Lt,s.length/3-Lt,0)}function Ue(){let Lt=s.length/3,$t=0;le(dt,$t),$t+=dt.length;for(let ie=0,be=Q.length;ie<be;ie++){let Qt=Q[ie];le(Qt,$t),$t+=Qt.length}n.addGroup(Lt,s.length/3-Lt,1)}function le(Lt,$t){let ie=Lt.length;for(;--ie>=0;){let be=ie,Qt=ie-1;Qt<0&&(Qt=Lt.length-1);for(let en=0,De=h+m*2;en<De;en++){let pn=ft*en,un=ft*(en+1),Mn=$t+be+pn,et=$t+Qt+pn,Vn=$t+Qt+un,lt=$t+be+un;We(Mn,et,Vn,lt)}}}function Ee(Lt,$t,ie){l.push(Lt),l.push($t),l.push(ie)}function In(Lt,$t,ie){Qe(Lt),Qe($t),Qe(ie);let be=s.length/3,Qt=E.generateTopUV(n,s,be-3,be-2,be-1);ln(Qt[0]),ln(Qt[1]),ln(Qt[2])}function We(Lt,$t,ie,be){Qe(Lt),Qe($t),Qe(be),Qe($t),Qe(ie),Qe(be);let Qt=s.length/3,en=E.generateSideWallUV(n,s,Qt-6,Qt-3,Qt-2,Qt-1);ln(en[0]),ln(en[1]),ln(en[3]),ln(en[1]),ln(en[2]),ln(en[3])}function Qe(Lt){s.push(l[Lt*3+0]),s.push(l[Lt*3+1]),s.push(l[Lt*3+2])}function ln(Lt){r.push(Lt.x),r.push(Lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oh[s.type]().fromJSON(s)),new i(n,t.options)}},dm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new zt(r,o),new zt(a,l),new zt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],v=t[s*3+2],R=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new zt(o,1-l),new zt(c,1-f),new zt(u,1-v),new zt(R,1-p)]:[new zt(a,1-l),new zt(h,1-f),new zt(d,1-v),new zt(m,1-p)]}};function fm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ls=class i extends rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Qs=class i extends mn{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=hn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new W,u=new zt,d=new W,v=new W,R=new W,m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,R.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:R.normalize(),l.push(R.x,R.y,R.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.x+=R.x,d.y+=R.y,d.z+=R.z,d.normalize(),l.push(d.x,d.y,d.z),R.copy(v)}for(let E=0;E<=e;E++){let P=n+E*h*s,y=Math.sin(P),F=Math.cos(P);for(let N=0;N<=t.length-1;N++){f.x=t[N].x*y,f.y=t[N].y,f.z=t[N].x*F,o.push(f.x,f.y,f.z),u.x=E/e,u.y=N/(t.length-1),a.push(u.x,u.y);let _=l[3*N+0]*y,A=l[3*N+1],j=l[3*N+0]*F;c.push(_,A,j)}}for(let E=0;E<e;E++)for(let P=0;P<t.length-1;P++){let y=P+E*t.length,F=y,N=y+t.length,_=y+t.length+1,A=y+1;r.push(F,N,A),r.push(_,A,N)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var tr=class i extends mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],v=[],R=[],m=[];for(let p=0;p<h;p++){let E=p*u-o;for(let P=0;P<c;P++){let y=P*f-r;v.push(y,-E,0),R.push(0,0,1),m.push(P/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let P=E+c*p,y=E+c*(p+1),F=E+1+c*(p+1),N=E+1+c*p;d.push(P,y,N),d.push(y,F,N)}this.setIndex(d),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(R,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wo=class i extends mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,u=new W,d=[],v=[],R=[],m=[];for(let p=0;p<=n;p++){let E=[],P=p/n,y=o+P*a,F=t*Math.cos(y),N=Math.sqrt(t*t-F*F),_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let j=A/e,G=s+j*r;f.x=-N*Math.cos(G),f.y=F,f.z=N*Math.sin(G),v.push(f.x,f.y,f.z),u.copy(f).normalize(),R.push(u.x,u.y,u.z),m.push(j+_,1-P),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let P=h[p][E+1],y=h[p][E],F=h[p+1][E],N=h[p+1][E+1];(p!==0||o>0)&&d.push(P,y,N),(p!==n-1||l<Math.PI)&&d.push(y,F,N)}this.setIndex(d),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(R,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xo=class i extends mn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new W,d=new W,v=new W;for(let R=0;R<=n;R++){let m=o+R/n*a;for(let p=0;p<=s;p++){let E=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(E),d.y=(t+e*Math.cos(m))*Math.sin(E),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),v.subVectors(d,u).normalize(),h.push(v.x,v.y,v.z),f.push(p/s),f.push(R/n)}}for(let R=1;R<=n;R++)for(let m=1;m<=s;m++){let p=(s+1)*R+m-1,E=(s+1)*(R-1)+m-1,P=(s+1)*(R-1)+m,y=(s+1)*R+m;l.push(p,E,y),l.push(E,P,y)}this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var qo=class extends bs{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new xe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yu(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mi(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function Yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}var Wd={clone:ar,merge:mi},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cs=class extends bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new On().fromArray(s.value);break;case"m3":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends cs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kn=class extends bs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var er=class extends bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),R=v*v,m=R*v,p=-u*m+2*u*R-u*v,E=(1+u)*m+(-1.5-2*u)*R+(-.5+u)*v+1,P=(-1-d)*m+(1.5+d)*R+.5*v,y=d*m-d*R;for(let F=0;F!==a;++F)r[F]=p*o[h+F]+E*o[c+F]+P*o[l+F]+y*o[f+F];return r}},ml=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},gl=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends Bs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-e)/(s-e),R=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*R+o[l+m]*v;return r}let u=a*2,d=t-1;for(let v=0;v!==a;++v){let R=o[c+v],m=o[l+v],p=d*u+v*2,E=f[p],P=f[p+1],y=t*u+v*2,F=h[y],N=h[y+1],_=xm(n,e,E,F,s);r[v]=Xd(_,R,P,N,m)}return r}};function Xd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _m(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Xd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=_m(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ka(t.settings)&&(n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ka(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ka(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ap(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let v=0;v!==n;++v){let R=e[f+v];if(R!==e[u+v]||R!==e[d+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Qa;var zs=class extends Oi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Mo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="color";var vl=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="number";var yl=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Oi{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Mo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],v=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qd=new Sl,bl=class{constructor(t){this.manager=t!==void 0?t:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zo=class extends pi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jo=class extends Zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new Ne,Ku=new W,$u=new W,El=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new On(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ku),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Va=new W,Ga=new Zn,os=new W,Ko=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Ga,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ga,os.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Va,Ga,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ga,os.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ls=new W,ju=new zt,Qu=new zt,vi=class extends Ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,ju,Qu),e.subVectors(Qu,ju)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $o=class extends Ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hh=class extends El{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Pr=-90,Ir=1,Yr=class extends pi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vi(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new vi(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let o=new vi(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let a=new vi(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let l=new vi(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new vi(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=R,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},wl=class extends vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",vm=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",ym="[^"+Gh.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Sm=/(WCOD+)?/.source.replace("WCOD",ym),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),wm=new RegExp("^"+Mm+Sm+bm+Em+"$"),Tm=["material","materials","bones","map"],uh=class{constructor(t,e,n){let s=n||Hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Hn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(t){let e=wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Hn.Composite=uh;Hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Hn.prototype.GetterByBindingType=[Hn.prototype._getValue_direct,Hn.prototype._getValue_array,Hn.prototype._getValue_arrayElement,Hn.prototype._getValue_toArray];Hn.prototype.SetterByBindingTypeAndVersioning=[[Hn.prototype._setValue_direct,Hn.prototype._setValue_direct_setNeedsUpdate,Hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Hn.prototype._setValue_array,Hn.prototype._setValue_array_setNeedsUpdate,Hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Hn.prototype._setValue_arrayElement,Hn.prototype._setValue_arrayElement_setNeedsUpdate,Hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Hn.prototype._setValue_fromArray,Hn.prototype._setValue_fromArray_setNeedsUpdate,Hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);var ks=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=hn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(hn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var jo=class extends Qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Xh(i,t,e,n){let s=Am(n);switch(e){case Ih:return i*t;case Il:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case Lh:return i*t*3/s.components*s.byteLength;case is:return i*t*4/s.components*s.byteLength;case Nl:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case zl:case Hl:case Vl:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:case oa:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rc:case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Am(i){switch(i){case Ti:case Ah:return{byteLength:1,components:1};case jr:case Rh:case ns:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case es:case Rl:case qi:return{byteLength:4,components:1};case Ch:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<f.length;d++){let v=f[u],R=f[d];R.start<=v.start+v.count+1?v.count=Math.max(v.count,R.start+R.count-v.start):(++u,f[u]=R)}f.length=u+1;for(let d=0,v=f.length;d<v;d++){let R=f[d];i.bufferSubData(c,R.start*h.BYTES_PER_ELEMENT,h,R.start,R.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,L0=`uniform sampler2D dfgLUT;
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
}`,D0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,a_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,fn={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:Hm,aomap_fragment:km,aomap_pars_fragment:Vm,batching_pars_vertex:Gm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:t0,color_pars_fragment:e0,color_pars_vertex:n0,color_vertex:i0,common:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:o0,displacementmap_vertex:a0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:h0,colorspace_pars_fragment:u0,envmap_fragment:d0,envmap_common_pars_fragment:f0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:T0,envmap_vertex:g0,fog_vertex:_0,fog_pars_vertex:x0,fog_fragment:v0,fog_pars_fragment:y0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:S0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:E0,lights_pars_begin:w0,lights_toon_fragment:A0,lights_toon_pars_fragment:R0,lights_phong_fragment:C0,lights_phong_pars_fragment:P0,lights_physical_fragment:I0,lights_physical_pars_fragment:L0,lights_fragment_begin:D0,lights_fragment_maps:N0,lights_fragment_end:U0,lightprobes_pars_fragment:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:H0,map_fragment:k0,map_pars_fragment:V0,map_particle_fragment:G0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:K0,morphtarget_vertex:$0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:_g,shadowmap_vertex:xg,shadowmask_pars_fragment:vg,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:bg,specularmap_fragment:Eg,specularmap_pars_fragment:wg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:zg,depth_vert:Hg,depth_frag:kg,distance_vert:Vg,distance_frag:Gg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:Kg,meshlambert_frag:$g,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_},ge={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},ds={basic:{uniforms:mi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:fn.meshbasic_vert,fragmentShader:fn.meshbasic_frag},lambert:{uniforms:mi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:fn.meshlambert_vert,fragmentShader:fn.meshlambert_frag},phong:{uniforms:mi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fn.meshphong_vert,fragmentShader:fn.meshphong_frag},standard:{uniforms:mi([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag},toon:{uniforms:mi([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new xe(0)}}]),vertexShader:fn.meshtoon_vert,fragmentShader:fn.meshtoon_frag},matcap:{uniforms:mi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:fn.meshmatcap_vert,fragmentShader:fn.meshmatcap_frag},points:{uniforms:mi([ge.points,ge.fog]),vertexShader:fn.points_vert,fragmentShader:fn.points_frag},dashed:{uniforms:mi([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fn.linedashed_vert,fragmentShader:fn.linedashed_frag},depth:{uniforms:mi([ge.common,ge.displacementmap]),vertexShader:fn.depth_vert,fragmentShader:fn.depth_frag},normal:{uniforms:mi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:fn.meshnormal_vert,fragmentShader:fn.meshnormal_frag},sprite:{uniforms:mi([ge.sprite,ge.fog]),vertexShader:fn.sprite_vert,fragmentShader:fn.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fn.background_vert,fragmentShader:fn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:fn.backgroundCube_vert,fragmentShader:fn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fn.cube_vert,fragmentShader:fn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fn.equirect_vert,fragmentShader:fn.equirect_frag},distance:{uniforms:mi([ge.common,ge.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fn.distance_vert,fragmentShader:fn.distance_frag},shadow:{uniforms:mi([ge.lights,ge.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:fn.shadow_vert,fragmentShader:fn.shadow_frag}};ds.physical={uniforms:mi([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:fn.meshphysical_vert,fragmentShader:fn.meshphysical_frag};var pc={r:0,b:0,g:0},p_=new Ne,gf=new sn;gf.set(-1,0,0,0,1,0,0,0,1);function m_(i,t,e,n,s,r){let o=new xe(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(E){let P=E.isScene===!0?E.background:null;if(P&&P.isTexture){let y=E.backgroundBlurriness>0;P=t.get(P,y)}return P}function v(E){let P=!1,y=d(E);y===null?m(o,a):y&&y.isColor&&(m(y,1),P=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?e.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(E,P){let y=d(P);y&&y.isCubeTexture?(c===void 0&&(c=new yi(new Os(1,1,1),new cs({name:"BackgroundCubeMaterial",uniforms:ar(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(F,N,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(P.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gf),c.material.toneMapped=xn.getTransfer(y.colorSpace)!==Cn,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new yi(new tr(2,2),new cs({name:"BackgroundMaterial",uniforms:ar(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=xn.getTransfer(y.colorSpace)!==Cn,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,P){E.getRGB(pc,Vh(i)),e.buffers.color.setClear(pc.r,pc.g,pc.b,P,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,P=1){o.set(E),a=P,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,m(o,a)},render:v,addToRenderList:R,dispose:p}}function g_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(Q,it,gt,$,dt){let vt=!1,ft=f(Q,$,gt,it);r!==ft&&(r=ft,c(r.object)),vt=d(Q,$,gt,dt),vt&&v(Q,$,gt,dt),dt!==null&&t.update(dt,i.ELEMENT_ARRAY_BUFFER),(vt||o)&&(o=!1,y(Q,it,gt,$),dt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(dt).buffer))}function l(){return i.createVertexArray()}function c(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function f(Q,it,gt,$){let dt=$.wireframe===!0,vt=n[it.id];vt===void 0&&(vt={},n[it.id]=vt);let ft=Q.isInstancedMesh===!0?Q.id:0,Ft=vt[ft];Ft===void 0&&(Ft={},vt[ft]=Ft);let pt=Ft[gt.id];pt===void 0&&(pt={},Ft[gt.id]=pt);let Ct=pt[dt];return Ct===void 0&&(Ct=u(l()),pt[dt]=Ct),Ct}function u(Q){let it=[],gt=[],$=[];for(let dt=0;dt<e;dt++)it[dt]=0,gt[dt]=0,$[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:it,enabledAttributes:gt,attributeDivisors:$,object:Q,attributes:{},index:null}}function d(Q,it,gt,$){let dt=r.attributes,vt=it.attributes,ft=0,Ft=gt.getAttributes();for(let pt in Ft)if(Ft[pt].location>=0){let It=dt[pt],Se=vt[pt];if(Se===void 0&&(pt==="instanceMatrix"&&Q.instanceMatrix&&(Se=Q.instanceMatrix),pt==="instanceColor"&&Q.instanceColor&&(Se=Q.instanceColor)),It===void 0||It.attribute!==Se||Se&&It.data!==Se.data)return!0;ft++}return r.attributesNum!==ft||r.index!==$}function v(Q,it,gt,$){let dt={},vt=it.attributes,ft=0,Ft=gt.getAttributes();for(let pt in Ft)if(Ft[pt].location>=0){let It=vt[pt];It===void 0&&(pt==="instanceMatrix"&&Q.instanceMatrix&&(It=Q.instanceMatrix),pt==="instanceColor"&&Q.instanceColor&&(It=Q.instanceColor));let Se={};Se.attribute=It,It&&It.data&&(Se.data=It.data),dt[pt]=Se,ft++}r.attributes=dt,r.attributesNum=ft,r.index=$}function R(){let Q=r.newAttributes;for(let it=0,gt=Q.length;it<gt;it++)Q[it]=0}function m(Q){p(Q,0)}function p(Q,it){let gt=r.newAttributes,$=r.enabledAttributes,dt=r.attributeDivisors;gt[Q]=1,$[Q]===0&&(i.enableVertexAttribArray(Q),$[Q]=1),dt[Q]!==it&&(i.vertexAttribDivisor(Q,it),dt[Q]=it)}function E(){let Q=r.newAttributes,it=r.enabledAttributes;for(let gt=0,$=it.length;gt<$;gt++)it[gt]!==Q[gt]&&(i.disableVertexAttribArray(gt),it[gt]=0)}function P(Q,it,gt,$,dt,vt,ft){ft===!0?i.vertexAttribIPointer(Q,it,gt,dt,vt):i.vertexAttribPointer(Q,it,gt,$,dt,vt)}function y(Q,it,gt,$){R();let dt=$.attributes,vt=gt.getAttributes(),ft=it.defaultAttributeValues;for(let Ft in vt){let pt=vt[Ft];if(pt.location>=0){let Ct=dt[Ft];if(Ct===void 0&&(Ft==="instanceMatrix"&&Q.instanceMatrix&&(Ct=Q.instanceMatrix),Ft==="instanceColor"&&Q.instanceColor&&(Ct=Q.instanceColor)),Ct!==void 0){let It=Ct.normalized,Se=Ct.itemSize,Oe=t.get(Ct);if(Oe===void 0)continue;let Et=Oe.buffer,he=Oe.type,Ae=Oe.bytesPerElement,Ue=he===i.INT||he===i.UNSIGNED_INT||Ct.gpuType===Rl;if(Ct.isInterleavedBufferAttribute){let le=Ct.data,Ee=le.isInterleavedBuffer===!0?le.stride:le.itemSize,In=Ct.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let We=0;We<pt.locationSize;We++)p(pt.location+We,le.meshPerAttribute);Q.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let We=0;We<pt.locationSize;We++)m(pt.location+We);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let We=0;We<pt.locationSize;We++)P(pt.location+We,Se/pt.locationSize,he,It,Ee*Ae,(In+Se/pt.locationSize*We)*Ae,Ue)}else{if(Ct.isInstancedBufferAttribute){for(let le=0;le<pt.locationSize;le++)p(pt.location+le,Ct.meshPerAttribute);Q.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let le=0;le<pt.locationSize;le++)m(pt.location+le);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let le=0;le<pt.locationSize;le++)P(pt.location+le,Se/pt.locationSize,he,It,Se*Ae,Se/pt.locationSize*le*Ae,Ue)}}else if(ft!==void 0){let It=ft[Ft];if(It!==void 0)switch(It.length){case 2:i.vertexAttrib2fv(pt.location,It);break;case 3:i.vertexAttrib3fv(pt.location,It);break;case 4:i.vertexAttrib4fv(pt.location,It);break;default:i.vertexAttrib1fv(pt.location,It)}}}}E()}function F(){j();for(let Q in n){let it=n[Q];for(let gt in it){let $=it[gt];for(let dt in $){let vt=$[dt];for(let ft in vt)h(vt[ft].object),delete vt[ft];delete $[dt]}}delete n[Q]}}function N(Q){if(n[Q.id]===void 0)return;let it=n[Q.id];for(let gt in it){let $=it[gt];for(let dt in $){let vt=$[dt];for(let ft in vt)h(vt[ft].object),delete vt[ft];delete $[dt]}}delete n[Q.id]}function _(Q){for(let it in n){let gt=n[it];for(let $ in gt){let dt=gt[$];if(dt[Q.id]===void 0)continue;let vt=dt[Q.id];for(let ft in vt)h(vt[ft].object),delete vt[ft];delete dt[Q.id]}}}function A(Q){for(let it in n){let gt=n[it],$=Q.isInstancedMesh===!0?Q.id:0,dt=gt[$];if(dt!==void 0){for(let vt in dt){let ft=dt[vt];for(let Ft in ft)h(ft[Ft].object),delete ft[Ft];delete dt[vt]}delete gt[$],Object.keys(gt).length===0&&delete n[it]}}}function j(){G(),o=!0,r!==s&&(r=s,c(r.object))}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:j,resetDefaultState:G,dispose:F,releaseStatesOfGeometry:N,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:R,enableAttribute:m,disableUnusedAttributes:E}}function __(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function x_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==is&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ti&&_!==qi&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:R,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:P,maxFragmentUniforms:y,maxSamples:F,samples:N}}function v_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Di,a=new sn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let v=f.clippingPlanes,R=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,P=E*4,y=p.clippingState||null;l.value=y,y=h(v,u,P,d);for(let F=0;F!==P;++F)y[F]=e[F];p.clippingState=y,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,v){let R=f!==null?f.length:0,m=null;if(R!==0){if(m=l.value,v!==!0||m===null){let p=d+R*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let P=0,y=d;P!==R;++P,y+=4)o.copy(f[P]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,m}}var ha=class extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Os(5,5,5),r=new cs({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Si,blending:nr});r.uniforms.tEquirect.value=e;let o=new yi(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=ri),new Yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yd=256,y_=3,M_=20,_f=256,xf=16,S_=3,b_=new W,E_=new xe,to=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new yi(new Os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=b_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,R=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,R===null&&(t.background=l.getClearColor(E_));let m=new Yr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,t.background=R,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yd,zh(t))}_fromTexture(t,e){t.mapping===sr||t.mapping===Kr?this._setSize(t.image.length===0?Yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zd(t,!1,!1),n=Math.log2(t)-y_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===sr||t.mapping===Kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w_(),this._integrationMaterial=T_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-S_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(_f*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Zd(i,t,e){return new ha(i,{minFilter:ts,generateMipmaps:t,type:ns,colorSpace:So,depthBuffer:e})}function ua(i,t,e){return new cs({name:i,uniforms:t,vertexShader:fn.cube_vert,fragmentShader:e,side:Si,blending:nr,depthTest:!1,depthWrite:!1})}function w_(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_f}u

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
	`)}function T_(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xf}},`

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
	`)}function A_(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M_}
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
	`)}function Jd(){return ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kd(){return ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function R_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$r||d===Tl)if(t.has(u)){let v=t.get(u).texture;return a(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let R=new ha(v.height);return R.fromEquirectangularTexture(i,u),t.set(u,R),u.addEventListener("dispose",c),a(R.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===$r||d===Tl,R=d===sr||d===Kr;if(v||R){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new to(i)),m=v?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let E=u.image;return v&&E&&E.height>0||R&&E&&l(E)?(n===null&&(n=new to(i)),m=v?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===$r?u.mapping=sr:d===Tl&&(u.mapping=Kr),u}function l(u){let d=0,v=6;for(let R=0;R<v;R++)u[R]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function C_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&go("WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let R=r.get(v);R&&(t.remove(R),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,R){return s[R.id]!==void 0||(R.addEventListener("dispose",a),s[R.id]=new WeakRef(R),o.register(R,R.id,R),e.memory.geometries++),R}function h(v){let R=v.attributes;for(let m in R)t.update(R[m],i.ARRAY_BUFFER)}function f(v){let R=v.index,m=v.attributes.position,p=0;if(m===void 0)return;let E=R!==null?R.array.length:m.array.length/3-1,P=m.count>=65535?Co:Ro,y=new P(Math.ceil(E/3)*6,1),F=y.array;if(R!==null){let _=R.array;p=R.version;for(let A=0,j=0;A<E;A+=3){let G=_[A+0],Q=_[A+1],it=_[A+2];F[j++]=G,F[j++]=Q,F[j++]=Q,F[j++]=it,F[j++]=it,F[j++]=G}}else{p=m.version;for(let _=0,A=0;_<E;_+=3){let j=_+0,G=_+1,Q=_+2;F[A++]=j,F[A++]=G,F[A++]=G,F[A++]=Q,F[A++]=Q,F[A++]=j}}y.version=p;let N=r.get(v);N&&t.remove(N),r.set(v,y)}function u(v){let R=r.get(v);if(R){let m=v.index;m!==null&&R.version<m.version&&f(v)}else f(v);return r.get(v)}function d(){for(let v in s){let R=s[v].deref();R!==void 0&&l(R)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function I_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let R=0;for(let m=0;m<d;m++)R+=u[m];e.update(R,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function L_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D_(i,t,e){let n=new WeakMap,s=new On;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let j=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",j)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,R=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],P=0;d===!0&&(P=1),v===!0&&(P=2),R===!0&&(P=3);let y=a.attributes.position.count*P,F=1;y>t.maxTextureSize&&(F=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let N=new Float32Array(y*F*4*f),_=new wo(N,y,F,f);_.type=qi,_.needsUpdate=!0;let A=P*4;for(let G=0;G<f;G++){let Q=m[G],it=p[G],gt=E[G],$=y*F*4*G;for(let dt=0;dt<Q.count;dt++){let vt=dt*A;d===!0&&(s.fromBufferAttribute(Q,dt),N[$+vt+0]=s.x,N[$+vt+1]=s.y,N[$+vt+2]=s.z,N[$+vt+3]=0),v===!0&&(s.fromBufferAttribute(it,dt),N[$+vt+4]=s.x,N[$+vt+5]=s.y,N[$+vt+6]=s.z,N[$+vt+7]=0),R===!0&&(s.fromBufferAttribute(gt,dt),N[$+vt+8]=s.x,N[$+vt+9]=s.y,N[$+vt+10]=s.z,N[$+vt+11]=gt.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new zt(y,F)},n.set(a,u),a.addEventListener("dispose",j)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let R=0;R<c.length;R++)d+=c[R];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function N_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var U_={[yh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[ta]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function F_(i,t,e,n,s,r){let o=new Ni(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new mn;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let f=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yi(h,f),d=new $o(-1,1,1,-1,0,1),v=null,R=null,m=!1,p,E=null,P=[],y=!1;this.setSize=function(F,N){o.setSize(F,N),a!==null&&a.setSize(F,N),l!==null&&l.setSize(F,N);for(let _=0;_<P.length;_++){let A=P[_];A.setSize&&A.setSize(F,N)}},this.setEffects=function(F){P=F,y=P.length>0&&P[0].isRenderPass===!0;let N=o.width,_=o.height;P.length>0&&a===null&&(a=new Ni(N,_,{type:ns,depthBuffer:!1,stencilBuffer:!1}),l=new Ni(N,_,{type:ns,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&P.some(j=>j.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new ws(N,_),r===!0&&(c.format=Ts,c.type=rr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let j=0;j<P.length;j++){let G=P[j];G.setSize&&G.setSize(N,_),A&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(F,N){if(m||F.toneMapping===hs&&P.length===0)return!1;if(E=N,N!==null){let _=N.width,A=N.height;(o.width!==_||o.height!==A)&&this.setSize(_,A)}return y===!1&&F.setRenderTarget(o),p=F.toneMapping,F.toneMapping=hs,!0},this.hasRenderPass=function(){return y},this.end=function(F,N){F.toneMapping=p,m=!0;let _=o,A=a;for(let j=0;j<P.length;j++){let G=P[j];G.enabled!==!1&&(G.render(F,A,_,N),G.needsSwap!==!1&&(_=A,A=A===a?l:a))}if(v!==F.outputColorSpace||R!==F.toneMapping){v=F.outputColorSpace,R=F.toneMapping,f.defines={},xn.getTransfer(v)===Cn&&(f.defines.SRGB_TRANSFER="");let j=U_[R];j&&(f.defines[j]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,F.setRenderTarget(E),F.render(u,d),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var vf=new hi,yf=new ws(1,1),Mf=new Io(1),Sf=new wo,bf=new nl,Ef=new Po,$d=[],jd=[],Qd=new Float32Array(16),tf=new Float32Array(9),ef=new Float32Array(4);function eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$d[s];if(r===void 0&&(r=new Float32Array(s),$d[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function jn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _c(i,t){let e=jd[t];e===void 0&&(e=new Int32Array(t),jd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(jn(e,t))return;i.uniform2fv(this.addr,t),Qn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(jn(e,t))return;i.uniform3fv(this.addr,t),Qn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(jn(e,t))return;i.uniform4fv(this.addr,t),Qn(e,t)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(jn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qn(e,t)}else{if(jn(e,n))return;ef.set(n),i.uniformMatrix2fv(this.addr,!1,ef),Qn(e,n)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(jn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qn(e,t)}else{if(jn(e,n))return;tf.set(n),i.uniformMatrix3fv(this.addr,!1,tf),Qn(e,n)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(jn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qn(e,t)}else{if(jn(e,n))return;Qd.set(n),i.uniformMatrix4fv(this.addr,!1,Qd),Qn(e,n)}}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(jn(e,t))return;i.uniform2iv(this.addr,t),Qn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(jn(e,t))return;i.uniform3iv(this.addr,t),Qn(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(jn(e,t))return;i.uniform4iv(this.addr,t),Qn(e,t)}}function Z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(jn(e,t))return;i.uniform2uiv(this.addr,t),Qn(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(jn(e,t))return;i.uniform3uiv(this.addr,t),Qn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(jn(e,t))return;i.uniform4uiv(this.addr,t),Qn(e,t)}}function xc(i){return i.version===0&&(i.compareFunction=Uh,i.needsUpdate=!0),i}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xc(yf):r=vf,e.setTexture2D(t||r,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bf,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xc(Mf):r=Ef,e.setTextureCube(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sf,s)}function nx(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return z_;case 35666:return H_;case 35674:return k_;case 35675:return V_;case 35676:return G_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return K_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}function ix(i,t){i.uniform1fv(this.addr,t)}function sx(i,t){let e=eo(t,this.size,2);i.uniform2fv(this.addr,e)}function rx(i,t){let e=eo(t,this.size,3);i.uniform3fv(this.addr,e)}function ox(i,t){let e=eo(t,this.size,4);i.uniform4fv(this.addr,e)}function ax(i,t){let e=eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lx(i,t){let e=eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cx(i,t){let e=eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hx(i,t){i.uniform1iv(this.addr,t)}function ux(i,t){i.uniform2iv(this.addr,t)}function dx(i,t){i.uniform3iv(this.addr,t)}function fx(i,t){i.uniform4iv(this.addr,t)}function px(i,t){i.uniform1uiv(this.addr,t)}function mx(i,t){i.uniform2uiv(this.addr,t)}function gx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function xx(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);jn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xc(yf):o=vf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function vx(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);jn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bf,r[o])}function yx(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);jn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xc(Mf):o=Ef;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Mx(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);jn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sf,r[o])}function Sx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Mx}}var Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nx(e.type)}},Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function nf(i,t){i.seq.push(t),i.map[t.id]=t}function bx(i,t,e){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nf(e,c===void 0?new Zh(a,i,t):new Jh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Kh(a),nf(e,f)),e=f}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);bx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ex=37297,wx=0;function Tx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var rf=new sn;function Ax(i){xn._getMatrix(rf,xn.workingColorSpace,i);let t=`mat3( ${rf.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(i)){case bo:return[t,"LinearTransferOETF"];case Cn:return[t,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function of(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Tx(i.getShaderSource(t),a)}else return r}function Rx(i,t){let e=Ax(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[yh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[bh]:"ACESFilmic",[wh]:"AgX",[ta]:"Neutral",[Eh]:"Custom"};function Px(i,t){let e=Cx[t];return e===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new W;function Ix(){xn.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ca(i){return i!==""}function af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(Ux,Fx)}function Fx(i,t){let e=fn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(Ox,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var zx={[Qo]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function Hx(i){return zx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kx={[Kr]:"ENVMAP_MODE_REFRACTION"};function Vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gx={[vh]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[Sd]:"ENVMAP_BLENDING_ADD"};function Wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gx[i.combine]||"ENVMAP_BLENDING_NONE"}function Xx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Hx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vx(e),f=Wx(e),u=Lx(e),d=Dx(r),v=s.createProgram(),R,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),R.length>0&&(R+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),m.length>0&&(m+=`
`)):(R=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),m=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?fn.tonemapping_pars_fragment:"",e.toneMapping!==hs?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fn.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=$h(o),o=af(o,e),o=lf(o,e),a=$h(a),a=af(a,e),a=lf(a,e),o=cf(o),a=cf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,R=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,m=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=p+R+o,P=p+m+a,y=sf(s,s.VERTEX_SHADER,E),F=sf(s,s.FRAGMENT_SHADER,P);s.attachShader(v,y),s.attachShader(v,F),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function N(G){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(v)||"",it=s.getShaderInfoLog(y)||"",gt=s.getShaderInfoLog(F)||"",$=Q.trim(),dt=it.trim(),vt=gt.trim(),ft=!0,Ft=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ft=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,F);else{let pt=of(s,y,"vertex"),Ct=of(s,F,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+$+`
`+pt+`
`+Ct)}else $!==""?Ke("WebGLProgram: Program Info Log:",$):(dt===""||vt==="")&&(Ft=!1);Ft&&(G.diagnostics={runnable:ft,programLog:$,vertexShader:{log:dt,prefix:R},fragmentShader:{log:vt,prefix:m}})}s.deleteShader(y),s.deleteShader(F),_=new Qr(s,v),A=Nx(s,v)}let _;this.getUniforms=function(){return _===void 0&&N(this),_};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(v,Ex)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=F,this}var qx=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qh(t),e.set(t,n)),n}},Qh=class{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}};function Yx(i){return i===Xs||i===oa||i===aa}function Zx(i,t,e,n,s,r){let o=new To,a=new jh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,A,j,G,Q,it){let gt=G.fog,$=Q.geometry,dt=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?G.environment:null,vt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ft=t.get(_.envMap||dt,vt),Ft=u[_.type],pt=n.precision;_.precision!==null&&(pt=n.getMaxPrecision(_.precision),pt!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",pt,"instead."));let Ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,It=Ct!==void 0?Ct.length:0,Se=0;$.morphAttributes.position!==void 0&&(Se=1),$.morphAttributes.normal!==void 0&&(Se=2),$.morphAttributes.color!==void 0&&(Se=3);let Oe,Et,he,Ae;if(Ft){let b=ds[Ft];Oe=b.vertexShader,Et=b.fragmentShader}else{Oe=_.vertexShader,Et=_.fragmentShader;let b=a.getVertexShaderStage(_),Fe=a.getFragmentShaderStage(_);a.update(_,b,Fe),he=b.id,Ae=Fe.id}let Ue=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Ee=Q.isInstancedMesh===!0,In=Q.isBatchedMesh===!0,We=!!_.map,Qe=!!_.matcap,ln=!!ft,Lt=ln&&ft.isPMREMTexture===!0,$t=!!_.aoMap,ie=!!_.lightMap,be=!!_.bumpMap&&_.wireframe===!1,Qt=!!_.normalMap,en=!!_.displacementMap,De=!!_.emissiveMap,pn=!!_.metalnessMap,un=!!_.roughnessMap,Mn=_.anisotropy>0,et=_.clearcoat>0,Vn=_.diffuseRoughness>0,lt=_.dispersion>0,Bt=_.retroreflectivity>0,St=_.iridescence>0,Ln=_.sheen>0,Ge=_.transmission>0,Ht=Mn&&!!_.anisotropyMap,B=et&&!!_.clearcoatMap,M=et&&!!_.clearcoatNormalMap,at=et&&!!_.clearcoatRoughnessMap,Vt=Vn&&!!_.diffuseRoughnessMap,Pt=St&&!!_.iridescenceMap,Zt=St&&!!_.iridescenceThicknessMap,re=Ln&&!!_.sheenColorMap,Tt=Ln&&!!_.sheenRoughnessMap,Rt=!!_.specularMap,Jt=!!_.specularColorMap,K=!!_.specularIntensityMap,At=Ge&&!!_.transmissionMap,Mt=Ge&&!!_.thicknessMap,te=!!_.gradientMap,Xt=!!_.alphaMap,se=_.alphaTest>0,Le=!!_.alphaHash,rn=!!_.extensions,kt=hs;_.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(kt=i.toneMapping);let ue=Lt?ft.isCompressedCubeTexture?ft.image[0].mipmaps:ft.mipmaps:null,ye={shaderID:Ft,shaderType:_.type,shaderName:_.name,vertexShader:Oe,fragmentShader:Et,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:Ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:pt,batching:In,batchingColor:In&&Q._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&Q.instanceColor!==null,instancingMorph:Ee&&Q.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:xn.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:We,matcap:Qe,envMap:ln,envMapMode:ln&&ft.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?ue.length-1:null,envMapSize:Lt?ue[0].width:null,aoMap:$t,lightMap:ie,bumpMap:be,normalMap:Qt,displacementMap:en,emissiveMap:De,normalMapObjectSpace:Qt&&_.normalMapType===wd,normalMapTangentSpace:Qt&&_.normalMapType===dc,packedNormalMap:Qt&&_.normalMapType===dc&&Yx(_.normalMap.format),metalnessMap:pn,roughnessMap:un,anisotropy:Mn,anisotropyMap:Ht,clearcoat:et,clearcoatMap:B,clearcoatNormalMap:M,clearcoatRoughnessMap:at,diffuseRoughness:Vn,diffuseRoughnessMap:Vt,dispersion:lt,retroreflection:Bt,iridescence:St,iridescenceMap:Pt,iridescenceThicknessMap:Zt,sheen:Ln,sheenColorMap:re,sheenRoughnessMap:Tt,specularMap:Rt,specularColorMap:Jt,specularIntensityMap:K,transmission:Ge,transmissionMap:At,thicknessMap:Mt,gradientMap:te,opaque:_.transparent===!1&&_.blending===Jr&&_.alphaToCoverage===!1,alphaMap:Xt,alphaTest:se,alphaHash:Le,combine:_.combine,mapUv:We&&d(_.map.channel),aoMapUv:$t&&d(_.aoMap.channel),lightMapUv:ie&&d(_.lightMap.channel),bumpMapUv:be&&d(_.bumpMap.channel),normalMapUv:Qt&&d(_.normalMap.channel),displacementMapUv:en&&d(_.displacementMap.channel),emissiveMapUv:De&&d(_.emissiveMap.channel),metalnessMapUv:pn&&d(_.metalnessMap.channel),roughnessMapUv:un&&d(_.roughnessMap.channel),anisotropyMapUv:Ht&&d(_.anisotropyMap.channel),clearcoatMapUv:B&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Vt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Pt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:re&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&d(_.sheenRoughnessMap.channel),specularMapUv:Rt&&d(_.specularMap.channel),specularColorMapUv:Jt&&d(_.specularColorMap.channel),specularIntensityMapUv:K&&d(_.specularIntensityMap.channel),transmissionMapUv:At&&d(_.transmissionMap.channel),thicknessMapUv:Mt&&d(_.thicknessMap.channel),alphaMapUv:Xt&&d(_.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Qt||Mn),vertexNormals:!!$.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!$.attributes.uv&&(We||Xt),fog:!!gt,useFog:_.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||$.attributes.normal===void 0&&Qt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Se,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:it.filter(b=>b.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:We&&_.map.isVideoTexture===!0&&xn.getTransfer(_.map.colorSpace)===Cn,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&xn.getTransfer(_.emissiveMap.colorSpace)===Cn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===bi,flipSided:_.side===Si,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rn&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rn&&_.extensions.multiDraw===!0||In)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function R(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let j in _.defines)A.push(j),A.push(_.defines[j]);return _.isRawShaderMaterial===!1&&(m(A,_),p(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function p(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function E(_){let A=u[_.type],j;if(A){let G=ds[A];j=Wd.clone(G.uniforms)}else j=_.uniforms;return j}function P(_,A){let j=h.get(A);return j!==void 0?++j.usedTimes:(j=new Xx(i,A,_,s),c.push(j),h.set(A,j)),j}function y(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function F(_){a.remove(_)}function N(){a.dispose()}return{getParameters:v,getProgramCacheKey:R,getUniforms:E,acquireProgram:P,releaseProgram:y,releaseShaderCache:F,programs:c,dispose:N}}function Jx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function df(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,v,R,m,p){let E=i[t];return E===void 0?(E={id:u.id,object:u,geometry:d,material:v,materialVariant:o(u),groupOrder:R,renderOrder:u.renderOrder,z:m,group:p},i[t]=E):(E.id=u.id,E.object=u,E.geometry=d,E.material=v,E.materialVariant=o(u),E.groupOrder=R,E.renderOrder=u.renderOrder,E.z=m,E.group=p),t++,E}function l(u,d,v,R,m,p,E){E.reversedDepth===!0&&(m=-m);let P=a(u,d,v,R,m,p);v.transmission>0?n.push(P):v.transparent===!0?s.push(P):e.push(P)}function c(u,d,v,R,m,p){let E=a(u,d,v,R,m,p);v.transmission>0?n.unshift(E):v.transparent===!0?s.unshift(E):e.unshift(E)}function h(u,d){e.length>1&&e.sort(u||Kx),n.length>1&&n.sort(d||uf),s.length>1&&s.sort(d||uf)}function f(){for(let u=t,d=i.length;u<d;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function $x(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new df,i.set(n,[o])):s>=r.length?(o=new df,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new xe};break;case"SpotLight":e={position:new W,direction:new W,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var t1=0;function e1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function n1(i){let t=new jx,e=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new Ne,o=new Ne;function a(c){let h=0,f=0,u=0;for(let it=0;it<9;it++)n.probe[it].set(0,0,0);let d=0,v=0,R=0,m=0,p=0,E=0,P=0,y=0,F=0,N=0,_=0,A=0,j=0,G=0;c.sort(e1);for(let it=0,gt=c.length;it<gt;it++){let $=c[it],dt=$.color,vt=$.intensity,ft=$.distance,Ft=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===Xs?Ft=$.shadow.map.texture:Ft=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)h+=dt.r*vt,f+=dt.g*vt,u+=dt.b*vt;else if($.isLightProbe){for(let pt=0;pt<9;pt++)n.probe[pt].addScaledVector($.sh.coefficients[pt],vt);G++}else if($.isSunLight){let pt=t.get($);if(pt.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let Ct=$.shadow,It=e.get($);It.shadowIntensity=Ct.intensity,It.shadowBias=Ct.bias,It.shadowNormalBias=Ct.normalBias,It.shadowRadius=Ct.radius,It.shadowMapSize.copy(Ct.mapSize).multiply(Ct.getFrameExtents()),n.sunShadow[v]=It,n.sunShadowMap[v]=Ft;let Se=Ct.getViewportCount();for(let Oe=0;Oe<Se;Oe++)n.sunShadowMatrix[R+Oe]=Ct.getMatrix(Oe),n.sunShadowCascade[R+Oe]=Ct._cascadeData[Oe];R+=Se,v++}n.sun[d]=pt,d++}else if($.isDirectionalLight){let pt=t.get($);if(pt.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let Ct=$.shadow,It=e.get($);It.shadowIntensity=Ct.intensity,It.shadowBias=Ct.bias,It.shadowNormalBias=Ct.normalBias,It.shadowRadius=Ct.radius,It.shadowMapSize=Ct.mapSize,n.directionalShadow[m]=It,n.directionalShadowMap[m]=Ft,n.directionalShadowMatrix[m]=$.shadow.matrix,F++}n.directional[m]=pt,m++}else if($.isSpotLight){let pt=t.get($);pt.position.setFromMatrixPosition($.matrixWorld),pt.color.copy(dt).multiplyScalar(vt),pt.distance=ft,pt.coneCos=Math.cos($.angle),pt.penumbraCos=Math.cos($.angle*(1-$.penumbra)),pt.decay=$.decay,n.spot[E]=pt;let Ct=$.shadow;if($.map&&(n.spotLightMap[A]=$.map,A++,Ct.updateMatrices($),$.castShadow&&j++),n.spotLightMatrix[E]=Ct.matrix,$.castShadow){let It=e.get($);It.shadowIntensity=Ct.intensity,It.shadowBias=Ct.bias,It.shadowNormalBias=Ct.normalBias,It.shadowRadius=Ct.radius,It.shadowMapSize=Ct.mapSize,n.spotShadow[E]=It,n.spotShadowMap[E]=Ft,_++}E++}else if($.isRectAreaLight){let pt=t.get($);pt.color.copy(dt).multiplyScalar(vt),pt.halfWidth.set($.width*.5,0,0),pt.halfHeight.set(0,$.height*.5,0),n.rectArea[P]=pt,P++}else if($.isPointLight){let pt=t.get($);if(pt.color.copy($.color).multiplyScalar($.intensity),pt.distance=$.distance,pt.decay=$.decay,$.castShadow){let Ct=$.shadow,It=e.get($);It.shadowIntensity=Ct.intensity,It.shadowBias=Ct.bias,It.shadowNormalBias=Ct.normalBias,It.shadowRadius=Ct.radius,It.shadowMapSize=Ct.mapSize,It.shadowCameraNear=Ct.camera.near,It.shadowCameraFar=Ct.camera.far,n.pointShadow[p]=It,n.pointShadowMap[p]=Ft,n.pointShadowMatrix[p]=$.shadow.matrix,N++}n.point[p]=pt,p++}else if($.isHemisphereLight){let pt=t.get($);pt.skyColor.copy($.color).multiplyScalar(vt),pt.groundColor.copy($.groundColor).multiplyScalar(vt),n.hemi[y]=pt,y++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let Q=n.hash;(Q.sunLength!==d||Q.directionalLength!==m||Q.pointLength!==p||Q.spotLength!==E||Q.rectAreaLength!==P||Q.hemiLength!==y||Q.numSunShadows!==v||Q.numDirectionalShadows!==F||Q.numPointShadows!==N||Q.numSpotShadows!==_||Q.numSpotMaps!==A||Q.numLightProbes!==G)&&(n.sun.length=d,n.directional.length=m,n.spot.length=E,n.rectArea.length=P,n.point.length=p,n.hemi.length=y,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=N,n.pointShadowMap.length=N,n.pointShadowMatrix.length=N,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-j,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=j,n.numLightProbes=G,Q.sunLength=d,Q.directionalLength=m,Q.pointLength=p,Q.spotLength=E,Q.rectAreaLength=P,Q.hemiLength=y,Q.numSunShadows=v,Q.numDirectionalShadows=F,Q.numPointShadows=N,Q.numSpotShadows=_,Q.numSpotMaps=A,Q.numLightProbes=G,n.version=t1++)}function l(c,h){let f=0,u=0,d=0,v=0,R=0,m=0,p=h.matrixWorldInverse;for(let E=0,P=c.length;E<P;E++){let y=c[E];if(y.isSunLight){let F=n.sun[f];F.direction.setFromMatrixPosition(y.matrixWorld),F.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let F=n.directional[u];F.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(p),u++}else if(y.isSpotLight){let F=n.spot[v];F.position.setFromMatrixPosition(y.matrixWorld),F.position.applyMatrix4(p),F.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(p),v++}else if(y.isRectAreaLight){let F=n.rectArea[R];F.position.setFromMatrixPosition(y.matrixWorld),F.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),F.halfWidth.set(y.width*.5,0,0),F.halfHeight.set(0,y.height*.5,0),F.halfWidth.applyMatrix4(o),F.halfHeight.applyMatrix4(o),R++}else if(y.isPointLight){let F=n.point[d];F.position.setFromMatrixPosition(y.matrixWorld),F.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let F=n.hemi[m];F.direction.setFromMatrixPosition(y.matrixWorld),F.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function ff(i){let t=new n1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function i1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ff(i),t.set(s,[a])):r>=o.length?(a=new ff(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var s1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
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
}`,o1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],a1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],pf=new Ne,la=new W,Yh=new W;function l1(i,t,e){let n=new Fs,s=new zt,r=new zt,o=new On,a=new er,l=new fl,c={},h=e.maxTextureSize,f={[Ws]:Si,[Si]:Ws,[bi]:bi},u=new cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:s1,fragmentShader:r1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new mn;v.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new yi(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qo;let p=this.type;this.render=function(N,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||N.length===0)return;this.type===nd&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qo);let j=i.getRenderTarget(),G=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),it=i.state;it.setBlending(nr),it.buffers.depth.getReversed()===!0?it.buffers.color.setClear(0,0,0,0):it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let gt=p!==this.type;gt&&_.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(dt=>dt.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,dt=N.length;$<dt;$++){let vt=N[$],ft=vt.shadow;if(ft===void 0){Ke("WebGLShadowMap:",vt,"has no shadow.");continue}if(ft.autoUpdate===!1&&ft.needsUpdate===!1)continue;s.copy(ft.mapSize);let Ft=ft.getFrameExtents();s.multiply(Ft),r.copy(ft.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ft.x),s.x=r.x*Ft.x,ft.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ft.y),s.y=r.y*Ft.y,ft.mapSize.y=r.y));let pt=i.state.buffers.depth.getReversed();if(ft.camera._reversedDepth=pt,ft.map===null||gt===!0){if(ft.map!==null&&(ft.map.depthTexture!==null&&(ft.map.depthTexture.dispose(),ft.map.depthTexture=null),ft.map.dispose()),this.type===Zr){if(vt.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ft.map=new Ni(s.x,s.y,{format:Xs,type:ns,minFilter:ri,magFilter:ri,generateMipmaps:!1}),ft.map.texture.name=vt.name+".shadowMap",ft.map.depthTexture=new ws(s.x,s.y,qi),ft.map.depthTexture.name=vt.name+".shadowMapDepth",ft.map.depthTexture.format=Ss,ft.map.depthTexture.compareFunction=null,ft.map.depthTexture.minFilter=si,ft.map.depthTexture.magFilter=si}else vt.isPointLight?(ft.map=new ha(s.x),ft.map.depthTexture=new Io(s.x,es)):(ft.map=new Ni(s.x,s.y),ft.map.depthTexture=new ws(s.x,s.y,es)),ft.map.depthTexture.name=vt.name+".shadowMap",ft.map.depthTexture.format=Ss,this.type===Qo?(ft.map.depthTexture.compareFunction=pt?Nh:Dh,ft.map.depthTexture.minFilter=ri,ft.map.depthTexture.magFilter=ri):(ft.map.depthTexture.compareFunction=null,ft.map.depthTexture.minFilter=si,ft.map.depthTexture.magFilter=si);ft.camera.updateProjectionMatrix()}ft.map.isWebGLCubeRenderTarget!==!0&&(ft.map.width!==s.x||ft.map.height!==s.y)&&ft.map.setSize(s.x,s.y);let Ct=ft.map.isWebGLCubeRenderTarget?6:ft.getViewportCount();vt.isPointLight!==!0&&ft.updateMatrices(vt,A);let It=(ft.camera.layers.mask&4294967294)!==0?ft.camera.layers:A.layers;for(let Se=0;Se<Ct;Se++){let Oe=ft.getCamera(Se);if(vt.isPointLight){let Et=ft.camera,he=ft.matrix,Ae=vt.distance||Et.far;Ae!==Et.far&&(Et.far=Ae,Et.updateProjectionMatrix()),la.setFromMatrixPosition(vt.matrixWorld),Et.position.copy(la),Yh.copy(Et.position),Yh.add(o1[Se]),Et.up.copy(a1[Se]),Et.lookAt(Yh),Et.updateMatrixWorld(),he.makeTranslation(-la.x,-la.y,-la.z),pf.multiplyMatrices(Et.projectionMatrix,Et.matrixWorldInverse),ft._frustum.setFromProjectionMatrix(pf,Et.coordinateSystem,Et.reversedDepth)}if(ft.map.isWebGLCubeRenderTarget)i.setRenderTarget(ft.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(ft.map),i.clear());let Et=ft.getViewport(Se);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),it.viewport(o)}n=ft.getFrustum(Se),y(_,A,Oe,vt,It,this.type)}ft.isPointLightShadow!==!0&&this.type===Zr&&E(ft,A),ft.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(j,G,Q)};function E(N,_){let A=t.update(R);u.defines.VSM_SAMPLES!==N.blurSamples&&(u.defines.VSM_SAMPLES=N.blurSamples,d.defines.VSM_SAMPLES=N.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),N.mapPass===null?N.mapPass=new Ni(s.x,s.y,{format:Xs,type:ns}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),u.uniforms.shadow_pass.value=N.map.depthTexture,u.uniforms.resolution.value.set(N.map.width,N.map.height),u.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(_,null,A,u,R,null),d.uniforms.shadow_pass.value=N.mapPass.texture,d.uniforms.resolution.value.set(N.map.width,N.map.height),d.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(_,null,A,d,R,null)}function P(N,_,A,j){let G=null,Q=A.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(Q!==void 0)G=Q;else if(G=A.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let it=G.uuid,gt=_.uuid,$=c[it];$===void 0&&($={},c[it]=$);let dt=$[gt];dt===void 0&&(dt=G.clone(),$[gt]=dt,_.addEventListener("dispose",F)),G=dt}if(G.visible=_.visible,G.wireframe=_.wireframe,j===Zr?G.side=_.shadowSide!==null?_.shadowSide:_.side:G.side=_.shadowSide!==null?_.shadowSide:f[_.side],G.alphaMap=_.alphaMap,G.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,G.map=_.map,G.clipShadows=_.clipShadows,G.clippingPlanes=_.clippingPlanes,G.clipIntersection=_.clipIntersection,G.displacementMap=_.displacementMap,G.displacementScale=_.displacementScale,G.displacementBias=_.displacementBias,G.wireframeLinewidth=_.wireframeLinewidth,G.linewidth=_.linewidth,A.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let it=i.properties.get(G);it.light=A}return G}function y(N,_,A,j,G,Q){if(N.visible===!1)return;if(N.layers.test(G)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&Q===Zr)&&(!N.frustumCulled||N.intersectsFrustum(n))){N.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,N.matrixWorld);let $=t.update(N),dt=N.material;if(Array.isArray(dt)){let vt=$.groups;for(let ft=0,Ft=vt.length;ft<Ft;ft++){let pt=vt[ft],Ct=dt[pt.materialIndex];if(Ct&&Ct.visible){let It=P(N,Ct,j,Q);N.onBeforeShadow(i,N,_,A,$,It,pt),i.renderBufferDirect(A,null,$,It,N,pt),N.onAfterShadow(i,N,_,A,$,It,pt)}}}else if(dt.visible){let vt=P(N,dt,j,Q);N.onBeforeShadow(i,N,_,A,$,vt,null),i.renderBufferDirect(A,null,$,vt,N,null),N.onAfterShadow(i,N,_,A,$,vt,null)}}let gt=N.children;for(let $=0,dt=gt.length;$<dt;$++)y(gt[$],_,A,j,G,Q)}function F(N){N.target.removeEventListener("dispose",F);for(let A in c){let j=c[A],G=N.target.uuid;G in j&&(j[G].dispose(),delete j[G])}}}function c1(i,t){function e(){let K=!1,At=new On,Mt=null,te=new On(0,0,0,0);return{setMask:function(Xt){Mt!==Xt&&!K&&(i.colorMask(Xt,Xt,Xt,Xt),Mt=Xt)},setLocked:function(Xt){K=Xt},setClear:function(Xt,se,Le,rn,kt){kt===!0&&(Xt*=rn,se*=rn,Le*=rn),At.set(Xt,se,Le,rn),te.equals(At)===!1&&(i.clearColor(Xt,se,Le,rn),te.copy(At))},reset:function(){K=!1,Mt=null,te.set(-1,0,0,0)}}}function n(){let K=!1,At=!1,Mt=null,te=null,Xt=null;return{setReversed:function(se){if(At!==se){let Le=t.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),At=se;let rn=Xt;Xt=null,this.setClear(rn)}},getReversed:function(){return At},setTest:function(se){se?le(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(se){Mt!==se&&!K&&(i.depthMask(se),Mt=se)},setFunc:function(se){if(At&&(se=Fd[se]),te!==se){switch(se){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=se}},setLocked:function(se){K=se},setClear:function(se){Xt!==se&&(Xt=se,At&&(se=1-se),i.clearDepth(se))},reset:function(){K=!1,Mt=null,te=null,Xt=null,At=!1}}}function s(){let K=!1,At=null,Mt=null,te=null,Xt=null,se=null,Le=null,rn=null,kt=null;return{setTest:function(ue){K||(ue?le(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(ue){At!==ue&&!K&&(i.stencilMask(ue),At=ue)},setFunc:function(ue,ye,b){(Mt!==ue||te!==ye||Xt!==b)&&(i.stencilFunc(ue,ye,b),Mt=ue,te=ye,Xt=b)},setOp:function(ue,ye,b){(se!==ue||Le!==ye||rn!==b)&&(i.stencilOp(ue,ye,b),se=ue,Le=ye,rn=b)},setLocked:function(ue){K=ue},setClear:function(ue){kt!==ue&&(i.clearStencil(ue),kt=ue)},reset:function(){K=!1,At=null,Mt=null,te=null,Xt=null,se=null,Le=null,rn=null,kt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,v=[],R=null,m=!1,p=null,E=null,P=null,y=null,F=null,N=null,_=null,A=new xe(0,0,0),j=0,G=!1,Q=null,it=null,gt=null,$=null,dt=null,vt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ft=!1,Ft=0,pt=i.getParameter(i.VERSION);pt.indexOf("WebGL")!==-1?(Ft=parseFloat(/^WebGL (\d)/.exec(pt)[1]),ft=Ft>=1):pt.indexOf("OpenGL ES")!==-1&&(Ft=parseFloat(/^OpenGL ES (\d)/.exec(pt)[1]),ft=Ft>=2);let Ct=null,It={},Se=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Et=new On().fromArray(Se),he=new On().fromArray(Oe);function Ae(K,At,Mt,te){let Xt=new Uint8Array(4),se=i.createTexture();i.bindTexture(K,se),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Mt;Le++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(At+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return se}let Ue={};Ue[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(Dr),be(!1),Qt(fh),le(i.CULL_FACE),$t(nr);function le(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function Ee(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function In(K,At){return u[K]!==At?(i.bindFramebuffer(K,At),u[K]=At,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function We(K,At){let Mt=v,te=!1;if(K){Mt=d.get(At),Mt===void 0&&(Mt=[],d.set(At,Mt));let Xt=K.textures;if(Mt.length!==Xt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Le=Xt.length;se<Le;se++)Mt[se]=i.COLOR_ATTACHMENT0+se;Mt.length=Xt.length,te=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,te=!0);te&&i.drawBuffers(Mt)}function Qe(K){return R!==K?(i.useProgram(K),R=K,!0):!1}let ln={[ir]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};ln[od]=i.MIN,ln[ad]=i.MAX;let Lt={[ld]:i.ZERO,[cd]:i.ONE,[hd]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[xh]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(K,At,Mt,te,Xt,se,Le,rn,kt,ue){if(K===nr){m===!0&&(Ee(i.BLEND),m=!1);return}if(m===!1&&(le(i.BLEND),m=!0),K!==id){if(K!==p||ue!==G){if((E!==ir||F!==ir)&&(i.blendEquation(i.FUNC_ADD),E=ir,F=ir),ue)switch(K){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",K);break}else switch(K){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",K);break}P=null,y=null,N=null,_=null,A.set(0,0,0),j=0,p=K,G=ue}return}Xt=Xt||At,se=se||Mt,Le=Le||te,(At!==E||Xt!==F)&&(i.blendEquationSeparate(ln[At],ln[Xt]),E=At,F=Xt),(Mt!==P||te!==y||se!==N||Le!==_)&&(i.blendFuncSeparate(Lt[Mt],Lt[te],Lt[se],Lt[Le]),P=Mt,y=te,N=se,_=Le),(rn.equals(A)===!1||kt!==j)&&(i.blendColor(rn.r,rn.g,rn.b,kt),A.copy(rn),j=kt),p=K,G=!1}function ie(K,At){K.side===bi?Ee(i.CULL_FACE):le(i.CULL_FACE);let Mt=K.side===Si;At&&(Mt=!Mt),be(Mt),K.blending===Jr&&K.transparent===!1?$t(nr):$t(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let te=K.stencilWrite;a.setTest(te),te&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),De(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(K){Q!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),Q=K)}function Qt(K){K!==td?(le(i.CULL_FACE),K!==it&&(K===fh?i.cullFace(i.BACK):K===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),it=K}function en(K){K!==gt&&(ft&&i.lineWidth(K),gt=K)}function De(K,At,Mt){K?(le(i.POLYGON_OFFSET_FILL),($!==At||dt!==Mt)&&($=At,dt=Mt,o.getReversed()&&(At=-At,Mt=-Mt),i.polygonOffset(At,Mt))):Ee(i.POLYGON_OFFSET_FILL)}function pn(K){K?le(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function un(K){K===void 0&&(K=i.TEXTURE0+vt-1),Ct!==K&&(i.activeTexture(K),Ct=K)}function Mn(K,At,Mt){Mt===void 0&&(Ct===null?Mt=i.TEXTURE0+vt-1:Mt=Ct);let te=It[Mt];te===void 0&&(te={type:void 0,texture:void 0},It[Mt]=te),(te.type!==K||te.texture!==At)&&(Ct!==Mt&&(i.activeTexture(Mt),Ct=Mt),i.bindTexture(K,At||Ue[K]),te.type=K,te.texture=At)}function et(){let K=It[Ct];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Vn(){try{i.compressedTexImage2D(...arguments)}catch(K){je("WebGLState:",K)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(K){je("WebGLState:",K)}}function Bt(){try{i.texSubImage2D(...arguments)}catch(K){je("WebGLState:",K)}}function St(){try{i.texSubImage3D(...arguments)}catch(K){je("WebGLState:",K)}}function Ln(){try{i.compressedTexSubImage2D(...arguments)}catch(K){je("WebGLState:",K)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(K){je("WebGLState:",K)}}function Ht(){try{i.texStorage2D(...arguments)}catch(K){je("WebGLState:",K)}}function B(){try{i.texStorage3D(...arguments)}catch(K){je("WebGLState:",K)}}function M(){try{i.texImage2D(...arguments)}catch(K){je("WebGLState:",K)}}function at(){try{i.texImage3D(...arguments)}catch(K){je("WebGLState:",K)}}function Vt(K){return f[K]!==void 0?f[K]:i.getParameter(K)}function Pt(K,At){f[K]!==At&&(i.pixelStorei(K,At),f[K]=At)}function Zt(K){Et.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),Et.copy(K))}function re(K){he.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),he.copy(K))}function Tt(K,At){let Mt=c.get(At);Mt===void 0&&(Mt=new WeakMap,c.set(At,Mt));let te=Mt.get(K);te===void 0&&(te=i.getUniformBlockIndex(At,K.name),i.uniformBlockBinding(At,te,te),Mt.set(K,te))}function Rt(K,At,Mt){let Xt=c.get(At).get(K);l[Xt]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Xt,Mt),l[Xt]=Mt)}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Ct=null,It={},u={},l={},d=new WeakMap,v=[],R=null,m=!1,p=null,E=null,P=null,y=null,F=null,N=null,_=null,A=new xe(0,0,0),j=0,G=!1,Q=null,it=null,gt=null,$=null,dt=null,Et.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Ee,bindFramebuffer:In,drawBuffers:We,useProgram:Qe,setBlending:$t,setMaterial:ie,setFlipSided:be,setCullFace:Qt,setLineWidth:en,setPolygonOffset:De,setScissorTest:pn,activeTexture:un,bindTexture:Mn,unbindTexture:et,compressedTexImage2D:Vn,compressedTexImage3D:lt,texImage2D:M,texImage3D:at,pixelStorei:Pt,getParameter:Vt,updateUBOMapping:Tt,uniformBlockBinding:Rt,texStorage2D:Ht,texStorage3D:B,texSubImage2D:Bt,texSubImage3D:St,compressedTexSubImage2D:Ln,compressedTexSubImage3D:Ge,scissor:Zt,viewport:re,reset:Jt}}function h1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,f=new Set,u,d=new WeakMap,v=new Set,R=new FinalizationRegistry(B=>v.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(B,M){return m?new OffscreenCanvas(B,M):Eo("canvas")}function E(B,M,at){let Vt=1,Pt=Ht(B);if((Pt.width>at||Pt.height>at)&&(Vt=at/Math.max(Pt.width,Pt.height)),Vt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Zt=Math.floor(Vt*Pt.width),re=Math.floor(Vt*Pt.height);u===void 0&&(u=p(Zt,re));let Tt=M?p(Zt,re):u;return Tt.width=Zt,Tt.height=re,Tt.getContext("2d").drawImage(B,0,0,Zt,re),Ke("WebGLRenderer: Texture has been resized from ("+Pt.width+"x"+Pt.height+") to ("+Zt+"x"+re+")."),Tt}else return"data"in B&&Ke("WebGLRenderer: Image in DataTexture is too big ("+Pt.width+"x"+Pt.height+")."),B;return B}function P(B){return B.generateMipmaps}function y(B){i.generateMipmap(B)}function F(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(B,M,at,Vt,Pt,Zt=!1){if(B!==null){if(i[B]!==void 0)return i[B];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let re;Vt&&(re=t.get("EXT_texture_norm16"),re||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Tt=M;if(M===i.RED&&(at===i.FLOAT&&(Tt=i.R32F),at===i.HALF_FLOAT&&(Tt=i.R16F),at===i.UNSIGNED_BYTE&&(Tt=i.R8),at===i.UNSIGNED_SHORT&&re&&(Tt=re.R16_EXT),at===i.SHORT&&re&&(Tt=re.R16_SNORM_EXT)),M===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(Tt=i.R8UI),at===i.UNSIGNED_SHORT&&(Tt=i.R16UI),at===i.UNSIGNED_INT&&(Tt=i.R32UI),at===i.BYTE&&(Tt=i.R8I),at===i.SHORT&&(Tt=i.R16I),at===i.INT&&(Tt=i.R32I)),M===i.RG&&(at===i.FLOAT&&(Tt=i.RG32F),at===i.HALF_FLOAT&&(Tt=i.RG16F),at===i.UNSIGNED_BYTE&&(Tt=i.RG8),at===i.UNSIGNED_SHORT&&re&&(Tt=re.RG16_EXT),at===i.SHORT&&re&&(Tt=re.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(Tt=i.RG8UI),at===i.UNSIGNED_SHORT&&(Tt=i.RG16UI),at===i.UNSIGNED_INT&&(Tt=i.RG32UI),at===i.BYTE&&(Tt=i.RG8I),at===i.SHORT&&(Tt=i.RG16I),at===i.INT&&(Tt=i.RG32I)),M===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(Tt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(Tt=i.RGB16UI),at===i.UNSIGNED_INT&&(Tt=i.RGB32UI),at===i.BYTE&&(Tt=i.RGB8I),at===i.SHORT&&(Tt=i.RGB16I),at===i.INT&&(Tt=i.RGB32I)),M===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(Tt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(Tt=i.RGBA16UI),at===i.UNSIGNED_INT&&(Tt=i.RGBA32UI),at===i.BYTE&&(Tt=i.RGBA8I),at===i.SHORT&&(Tt=i.RGBA16I),at===i.INT&&(Tt=i.RGBA32I)),M===i.RGB&&(at===i.UNSIGNED_SHORT&&re&&(Tt=re.RGB16_EXT),at===i.SHORT&&re&&(Tt=re.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(Tt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(Tt=i.R11F_G11F_B10F)),M===i.RGBA){let Rt=Zt?bo:xn.getTransfer(Pt);at===i.FLOAT&&(Tt=i.RGBA32F),at===i.HALF_FLOAT&&(Tt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(Tt=Rt===Cn?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&re&&(Tt=re.RGBA16_EXT),at===i.SHORT&&re&&(Tt=re.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(Tt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(Tt=i.RGB5_A1)}return(Tt===i.R16F||Tt===i.R32F||Tt===i.RG16F||Tt===i.RG32F||Tt===i.RGBA16F||Tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}function _(B,M){let at;return B?M===null||M===es||M===rr?at=i.DEPTH24_STENCIL8:M===qi?at=i.DEPTH32F_STENCIL8:M===jr&&(at=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===es||M===rr?at=i.DEPTH_COMPONENT24:M===qi?at=i.DEPTH_COMPONENT32F:M===jr&&(at=i.DEPTH_COMPONENT16),at}function A(B,M){return P(B)===!0||B.isFramebufferTexture&&B.minFilter!==si&&B.minFilter!==ri?Math.log2(Math.max(M.width,M.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?M.mipmaps.length:1}function j(B){let M=new WeakRef(B);n.get(B).__ref=M,v.add(M),R.register(B,M,M)}function G(B){let M=n.get(B).__ref;M!==void 0&&(v.delete(M),R.unregister(M))}function Q(B){gt(B.target)}function it(B){$(B.target)}function gt(B){B.removeEventListener("dispose",Q),G(B),vt(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&f.delete(B)}function $(B){B.removeEventListener("dispose",it),G(B),Ft(B)}function dt(){for(let B of v){let M=B.deref();M!==void 0&&(M.isRenderTarget===!0?$(M):gt(M))}v.clear(),f.clear()}function vt(B){let M=n.get(B);if(M.__webglInit===void 0)return;let at=B.source,Vt=d.get(at);if(Vt){let Pt=Vt[M.__cacheKey];Pt.usedTimes--,Pt.usedTimes===0&&ft(B),Object.keys(Vt).length===0&&d.delete(at)}n.remove(B)}function ft(B){let M=n.get(B);i.deleteTexture(M.__webglTexture);let at=B.source,Vt=d.get(at);delete Vt[M.__cacheKey],o.memory.textures--}function Ft(B){let M=n.get(B);M.__depthDisposeCallback&&M.__depthDisposeCallback();let at=B.depthTexture;if(at&&at.renderTarget===B&&gt(at),B.isWebGLCubeRenderTarget)for(let Pt=0;Pt<6;Pt++){if(Array.isArray(M.__webglFramebuffer[Pt]))for(let Zt=0;Zt<M.__webglFramebuffer[Pt].length;Zt++)i.deleteFramebuffer(M.__webglFramebuffer[Pt][Zt]);else i.deleteFramebuffer(M.__webglFramebuffer[Pt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Pt])}else{if(Array.isArray(M.__webglFramebuffer))for(let Pt=0;Pt<M.__webglFramebuffer.length;Pt++)i.deleteFramebuffer(M.__webglFramebuffer[Pt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Pt=0;Pt<M.__webglColorRenderbuffer.length;Pt++)M.__webglColorRenderbuffer[Pt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Pt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Vt=B.textures;for(let Pt=0,Zt=Vt.length;Pt<Zt;Pt++){let re=n.get(Vt[Pt]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(Vt[Pt])}n.remove(B)}let pt=0;function Ct(){pt=0}function It(){return pt}function Se(B){pt=B}function Oe(){let B=pt;return B>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),pt+=1,B}function Et(B){let M=[];return M.push(B.wrapS),M.push(B.wrapT),M.push(B.wrapR||0),M.push(B.magFilter),M.push(B.minFilter),M.push(B.anisotropy),M.push(B.internalFormat),M.push(B.format),M.push(B.type),M.push(B.generateMipmaps),M.push(B.mipmapsAutoUpdate),M.push(B.premultiplyAlpha),M.push(B.flipY),M.push(B.unpackAlignment),M.push(B.colorSpace),M.join()}function he(B,M){let at=n.get(B);if(B.isVideoTexture&&Ln(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&at.__version!==B.version){let Vt=B.image;if(Vt===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Vt.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(at,B,M);return}}else B.isExternalTexture&&(at.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+M)}function Ae(B,M){let at=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&at.__version!==B.version){ie(at,B,M);return}else B.isExternalTexture&&(at.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+M)}function Ue(B,M){let at=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&at.__version!==B.version){ie(at,B,M);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+M)}function le(B,M){let at=n.get(B);if(B.version>0&&at.__version!==B.version){be(at,B,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+M)}let Ee={[Nr]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},In={[si]:i.NEAREST,[bd]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[Al]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},We={[Ad]:i.NEVER,[Uh]:i.ALWAYS,[Rd]:i.LESS,[Dh]:i.LEQUAL,[Cd]:i.EQUAL,[Nh]:i.GEQUAL,[Pd]:i.GREATER,[Id]:i.NOTEQUAL};function Qe(B,M){if(M.type===qi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ri||M.magFilter===Al||M.magFilter===ea||M.magFilter===ts||M.minFilter===ri||M.minFilter===Al||M.minFilter===ea||M.minFilter===ts)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Ee[M.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Ee[M.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Ee[M.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,In[M.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,In[M.minFilter]),M.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,We[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===si||M.minFilter!==ea&&M.minFilter!==ts||M.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ln(B,M){let at=!1;B.__webglInit===void 0&&(B.__webglInit=!0,M.addEventListener("dispose",Q),j(M));let Vt=M.source,Pt=d.get(Vt);Pt===void 0&&(Pt={},d.set(Vt,Pt));let Zt=Et(M);if(Zt!==B.__cacheKey){Pt[Zt]===void 0&&(Pt[Zt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),Pt[Zt].usedTimes++;let re=Pt[B.__cacheKey];re!==void 0&&(Pt[B.__cacheKey].usedTimes--,re.usedTimes===0&&ft(M)),B.__cacheKey=Zt,B.__webglTexture=Pt[Zt].texture}return at}function Lt(B,M,at){return Math.floor(Math.floor(B/at)/M)}function $t(B,M,at,Vt){let Zt=B.updateRanges;if(Zt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,at,Vt,M.data);else{Zt.sort((K,At)=>K.start-At.start);let re=0;for(let K=1;K<Zt.length;K++){let At=Zt[re],Mt=Zt[K],te=At.start+At.count,Xt=Lt(Mt.start,M.width,4),se=Lt(At.start,M.width,4);Mt.start<=te+1&&Xt===se&&Lt(Mt.start+Mt.count-1,M.width,4)===Xt?At.count=Math.max(At.count,Mt.start+Mt.count-At.start):(++re,Zt[re]=Mt)}Zt.length=re+1;let Tt=e.getParameter(i.UNPACK_ROW_LENGTH),Rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Jt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let K=0,At=Zt.length;K<At;K++){let Mt=Zt[K],te=Math.floor(Mt.start/4),Xt=Math.ceil(Mt.count/4),se=te%M.width,Le=Math.floor(te/M.width),rn=Xt,kt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,Le),e.texSubImage2D(i.TEXTURE_2D,0,se,Le,rn,kt,at,Vt,M.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt)}}function ie(B,M,at){let Vt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Vt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Vt=i.TEXTURE_3D);let Pt=ln(B,M),Zt=M.source;e.bindTexture(Vt,B.__webglTexture,i.TEXTURE0+at);let re=n.get(Zt);if(Zt.version!==re.__version||Pt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let kt=xn.getPrimaries(xn.workingColorSpace),ue=M.colorSpace===Yi?null:xn.getPrimaries(M.colorSpace),ye=M.colorSpace===Yi||kt===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Rt=E(M.image,!1,s.maxTextureSize);Rt=Ge(M,Rt);let Jt=r.convert(M.format,M.colorSpace),K=r.convert(M.type),At=N(M.internalFormat,Jt,K,M.normalized,M.colorSpace,M.isVideoTexture);Qe(Vt,M);let Mt,te=M.mipmaps,Xt=M.isVideoTexture!==!0,se=re.__version===void 0||Pt===!0,Le=Zt.dataReady,rn=A(M,Rt);if(M.isDepthTexture)At=_(M.format===Ts,M.type),se&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,At,Rt.width,Rt.height):e.texImage2D(i.TEXTURE_2D,0,At,Rt.width,Rt.height,0,Jt,K,null));else if(M.isDataTexture)if(te.length>0){Xt&&se&&e.texStorage2D(i.TEXTURE_2D,rn,At,te[0].width,te[0].height);for(let kt=0,ue=te.length;kt<ue;kt++)Mt=te[kt],Xt?Le&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,Mt.width,Mt.height,Jt,K,Mt.data):e.texImage2D(i.TEXTURE_2D,kt,At,Mt.width,Mt.height,0,Jt,K,Mt.data);M.generateMipmaps=!1}else Xt?(se&&e.texStorage2D(i.TEXTURE_2D,rn,At,Rt.width,Rt.height),Le&&$t(M,Rt,Jt,K)):e.texImage2D(i.TEXTURE_2D,0,At,Rt.width,Rt.height,0,Jt,K,Rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Xt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rn,At,te[0].width,te[0].height,Rt.depth);for(let kt=0,ue=te.length;kt<ue;kt++)if(Mt=te[kt],M.format!==is)if(Jt!==null)if(Xt){if(Le)if(M.layerUpdates.size>0){let ye=Xh(Mt.width,Mt.height,M.format,M.type);for(let b of M.layerUpdates){let Fe=Mt.data.subarray(b*ye/Mt.data.BYTES_PER_ELEMENT,(b+1)*ye/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,b,Mt.width,Mt.height,1,Jt,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,Mt.width,Mt.height,Rt.depth,Jt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,kt,At,Mt.width,Mt.height,Rt.depth,0,Mt.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?Le&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,Mt.width,Mt.height,Rt.depth,Jt,K,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,kt,At,Mt.width,Mt.height,Rt.depth,0,Jt,K,Mt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Xt&&se&&e.texStorage2D(i.TEXTURE_2D,rn,At,te[0].width,te[0].height);for(let kt=0,ue=te.length;kt<ue;kt++)Mt=te[kt],M.format!==is?Jt!==null?Xt?Le&&e.compressedTexSubImage2D(i.TEXTURE_2D,kt,0,0,Mt.width,Mt.height,Jt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,kt,At,Mt.width,Mt.height,0,Mt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?Le&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,Mt.width,Mt.height,Jt,K,Mt.data):e.texImage2D(i.TEXTURE_2D,kt,At,Mt.width,Mt.height,0,Jt,K,Mt.data)}else if(M.isDataArrayTexture)if(Xt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rn,At,Rt.width,Rt.height,Rt.depth),Le)if(M.layerUpdates.size>0){let kt=Xh(Rt.width,Rt.height,M.format,M.type);for(let ue of M.layerUpdates){let ye=Rt.data.subarray(ue*kt/Rt.data.BYTES_PER_ELEMENT,(ue+1)*kt/Rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,Rt.width,Rt.height,1,Jt,K,ye)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Jt,K,Rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,Rt.width,Rt.height,Rt.depth,0,Jt,K,Rt.data);else if(M.isData3DTexture)Xt?(se&&e.texStorage3D(i.TEXTURE_3D,rn,At,Rt.width,Rt.height,Rt.depth),Le&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Jt,K,Rt.data)):e.texImage3D(i.TEXTURE_3D,0,At,Rt.width,Rt.height,Rt.depth,0,Jt,K,Rt.data);else if(M.isFramebufferTexture){if(se)if(Xt)e.texStorage2D(i.TEXTURE_2D,rn,At,Rt.width,Rt.height);else{let kt=Rt.width,ue=Rt.height;for(let ye=0;ye<rn;ye++)e.texImage2D(i.TEXTURE_2D,ye,At,kt,ue,0,Jt,K,null),kt>>=1,ue>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let kt=i.canvas;if(kt.hasAttribute("layoutsubtree")||kt.setAttribute("layoutsubtree","true"),Rt.parentNode!==kt){kt.appendChild(Rt),f.add(M),kt.onpaint=ue=>{let ye=ue.changedElements;for(let b of f)ye.includes(b.image)&&(b.needsUpdate=!0)},kt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Rt);else{let ye=i.RGBA,b=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,b,Fe,Rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(Xt&&se){let kt=Ht(te[0]);e.texStorage2D(i.TEXTURE_2D,rn,At,kt.width,kt.height)}for(let kt=0,ue=te.length;kt<ue;kt++)Mt=te[kt],Xt?Le&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,Jt,K,Mt):e.texImage2D(i.TEXTURE_2D,kt,At,Jt,K,Mt);M.generateMipmaps=!1}else if(Xt){if(se){let kt=Ht(Rt);e.texStorage2D(i.TEXTURE_2D,rn,At,kt.width,kt.height)}Le&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Jt,K,Rt)}else e.texImage2D(i.TEXTURE_2D,0,At,Jt,K,Rt);P(M)&&M.mipmapsAutoUpdate===!0&&y(Vt),re.__version=Zt.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function be(B,M,at){if(M.image.length!==6)return;let Vt=ln(B,M),Pt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+at);let Zt=n.get(Pt);if(Pt.version!==Zt.__version||Vt===!0){e.activeTexture(i.TEXTURE0+at);let re=xn.getPrimaries(xn.workingColorSpace),Tt=M.colorSpace===Yi?null:xn.getPrimaries(M.colorSpace),Rt=M.colorSpace===Yi||re===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Jt=M.isCompressedTexture||M.image[0].isCompressedTexture,K=M.image[0]&&M.image[0].isDataTexture,At=[];for(let b=0;b<6;b++)!Jt&&!K?At[b]=E(M.image[b],!0,s.maxCubemapSize):At[b]=K?M.image[b].image:M.image[b],At[b]=Ge(M,At[b]);let Mt=At[0],te=r.convert(M.format,M.colorSpace),Xt=r.convert(M.type),se=N(M.internalFormat,te,Xt,M.normalized,M.colorSpace),Le=M.isVideoTexture!==!0,rn=Zt.__version===void 0||Vt===!0,kt=Pt.dataReady,ue=A(M,Mt);Qe(i.TEXTURE_CUBE_MAP,M);let ye;if(M.isDepthTexture){if(se=_(M.format===Ts,M.type),rn)if(Le)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,Mt.width,Mt.height);else for(let b=0;b<6;b++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,se,Mt.width,Mt.height,0,te,Xt,null)}else if(Jt){Le&&rn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,se,Mt.width,Mt.height);for(let b=0;b<6;b++){ye=At[b].mipmaps;for(let Fe=0;Fe<ye.length;Fe++){let Kn=ye[Fe];M.format!==is?te!==null?Le?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,Fe,0,0,Kn.width,Kn.height,te,Kn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,Fe,se,Kn.width,Kn.height,0,Kn.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,Fe,0,0,Kn.width,Kn.height,te,Xt,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,Fe,se,Kn.width,Kn.height,0,te,Xt,Kn.data)}}}else{if(ye=M.mipmaps,Le&&rn){ye.length>0&&ue++;let b=Ht(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,se,b.width,b.height)}for(let b=0;b<6;b++)if(K){Le?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,0,0,At[b].width,At[b].height,te,Xt,At[b].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,se,At[b].width,At[b].height,0,te,Xt,At[b].data);for(let Fe=0;Fe<ye.length;Fe++){let Bi=ye[Fe].image[b].image;Le?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,Fe+1,0,0,Bi.width,Bi.height,te,Xt,Bi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,Fe+1,se,Bi.width,Bi.height,0,te,Xt,Bi.data)}}else{Le?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,0,0,te,Xt,At[b]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,se,te,Xt,At[b]);for(let Fe=0;Fe<ye.length;Fe++){let Kn=ye[Fe];Le?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,Fe+1,0,0,te,Xt,Kn.image[b]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+b,Fe+1,se,te,Xt,Kn.image[b])}}}P(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Zt.__version=Pt.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version}function Qt(B,M,at,Vt,Pt,Zt){let re=r.convert(at.format,at.colorSpace),Tt=r.convert(at.type),Rt=N(at.internalFormat,re,Tt,at.normalized,at.colorSpace),Jt=n.get(M),K=n.get(at);if(K.__renderTarget=M,!Jt.__hasExternalTextures){let At=Math.max(1,M.width>>Zt),Mt=Math.max(1,M.height>>Zt);Pt===i.TEXTURE_3D||Pt===i.TEXTURE_2D_ARRAY?e.texImage3D(Pt,Zt,Rt,At,Mt,M.depth,0,re,Tt,null):e.texImage2D(Pt,Zt,Rt,At,Mt,0,re,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),St(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,Pt,K.__webglTexture,0,Bt(M)):(Pt===i.TEXTURE_2D||Pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Vt,Pt,K.__webglTexture,Zt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(B,M,at){if(i.bindRenderbuffer(i.RENDERBUFFER,B),M.depthBuffer){let Vt=M.depthTexture,Pt=Vt&&Vt.isDepthTexture?Vt.type:null,Zt=_(M.stencilBuffer,Pt),re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(M),Zt,M.width,M.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(M),Zt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Zt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,B)}else{let Vt=M.textures;for(let Pt=0;Pt<Vt.length;Pt++){let Zt=Vt[Pt],re=r.convert(Zt.format,Zt.colorSpace),Tt=r.convert(Zt.type),Rt=N(Zt.internalFormat,re,Tt,Zt.normalized,Zt.colorSpace);St(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(M),Rt,M.width,M.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(M),Rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(B,M,at){let Vt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Pt=n.get(M.depthTexture);Pt.__renderTarget=M;let Zt=Vt?M.depthTexture.image[0]:M.depthTexture.image;(!Pt.__webglTexture||Zt.width!==M.width||Zt.height!==M.height)&&(Zt.width=M.width,Zt.height=M.height,M.depthTexture.needsUpdate=!0),Vt?le(M.depthTexture,0):he(M.depthTexture,0);let re=Pt.__webglTexture,Tt=Bt(M),Rt=Vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Jt=M.depthTexture.format===Ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ss)St(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Jt,Rt,re,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,Jt,Rt,re,0);else if(M.depthTexture.format===Ts)St(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Jt,Rt,re,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,Jt,Rt,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pn(B){let M=n.get(B),at=B.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==B.depthTexture){let Vt=B.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Vt){let Pt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Vt.removeEventListener("dispose",Pt)};Vt.addEventListener("dispose",Pt),M.__depthDisposeCallback=Pt}M.__boundDepthTexture=Vt}if(B.depthTexture&&!M.__autoAllocateDepthBuffer)if(at)for(let Vt=0;Vt<6;Vt++)De(M.__webglFramebuffer[Vt],B,Vt);else B.texture.mipmaps.length>0?De(M.__webglFramebuffer[0],B,0):De(M.__webglFramebuffer,B,0);else if(at){M.__webglDepthbuffer=[];for(let Vt=0;Vt<6;Vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Vt]),M.__webglDepthbuffer[Vt]===void 0)M.__webglDepthbuffer[Vt]=i.createRenderbuffer(),en(M.__webglDepthbuffer[Vt],B,!1);else{let Pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=M.__webglDepthbuffer[Vt];i.bindRenderbuffer(i.RENDERBUFFER,Zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Zt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),en(M.__webglDepthbuffer,B,!1);else{let Pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Zt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function un(B,M,at){let Vt=n.get(B);M!==void 0&&Qt(Vt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&pn(B)}function Mn(B){let M=B.texture,at=n.get(B),Vt=n.get(M);B.addEventListener("dispose",it),j(B);let Pt=B.textures,Zt=B.isWebGLCubeRenderTarget===!0,re=Pt.length>1;if(re||(Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture()),Vt.__version=M.version,o.memory.textures++),Zt){at.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(M.mipmaps.length>0){at.__webglFramebuffer[Tt]=[];for(let Rt=0;Rt<M.mipmaps.length;Rt++)at.__webglFramebuffer[Tt][Rt]=i.createFramebuffer()}else at.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){at.__webglFramebuffer=[];for(let Tt=0;Tt<M.mipmaps.length;Tt++)at.__webglFramebuffer[Tt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(re)for(let Tt=0,Rt=Pt.length;Tt<Rt;Tt++){let Jt=n.get(Pt[Tt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&St(B)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Tt=0;Tt<Pt.length;Tt++){let Rt=Pt[Tt];at.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[Tt]);let Jt=r.convert(Rt.format,Rt.colorSpace),K=r.convert(Rt.type),At=N(Rt.internalFormat,Jt,K,Rt.normalized,Rt.colorSpace,B.isXRRenderTarget===!0),Mt=Bt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,At,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,at.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),en(at.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Zt){e.bindTexture(i.TEXTURE_CUBE_MAP,Vt.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,M);for(let Tt=0;Tt<6;Tt++)if(M.mipmaps.length>0)for(let Rt=0;Rt<M.mipmaps.length;Rt++)Qt(at.__webglFramebuffer[Tt][Rt],B,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Rt);else Qt(at.__webglFramebuffer[Tt],B,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);P(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(re){for(let Tt=0,Rt=Pt.length;Tt<Rt;Tt++){let Jt=Pt[Tt],K=n.get(Jt),At=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(At=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,K.__webglTexture),Qe(At,Jt),Qt(at.__webglFramebuffer,B,Jt,i.COLOR_ATTACHMENT0+Tt,At,0),P(Jt)&&y(At)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Tt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Vt.__webglTexture),Qe(Tt,M),M.mipmaps.length>0)for(let Rt=0;Rt<M.mipmaps.length;Rt++)Qt(at.__webglFramebuffer[Rt],B,M,i.COLOR_ATTACHMENT0,Tt,Rt);else Qt(at.__webglFramebuffer,B,M,i.COLOR_ATTACHMENT0,Tt,0);P(M)?y(Tt):M.mipmaps.length>0&&i.texParameteri(Tt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&pn(B)}function et(B){let M=B.textures;for(let at=0,Vt=M.length;at<Vt;at++){let Pt=M[at];if(P(Pt)&&Pt.mipmapsAutoUpdate===!0){let Zt=F(B),re=n.get(Pt).__webglTexture;e.bindTexture(Zt,re),y(Zt),e.unbindTexture()}}}let Vn=[];function lt(B){if(B.samples>0){if(St(B)===!1){let M=B.textures,at=B.width,Vt=B.height,Pt=i.COLOR_BUFFER_BIT,Zt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(B),Tt=M.length>1;if(Tt)for(let Jt=0;Jt<M.length;Jt++)e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Jt=0;Jt<M.length;Jt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Pt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Pt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[Jt]);let K=n.get(M[Jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,at,Vt,0,0,at,Vt,Pt,i.NEAREST),l===!0&&(Vn.length=0,Vn.push(i.COLOR_ATTACHMENT0+Jt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Vn.push(Zt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Jt=0;Jt<M.length;Jt++){e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,re.__webglColorRenderbuffer[Jt]);let K=n.get(M[Jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let M=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Bt(B){return Math.min(s.maxSamples,B.samples)}function St(B){let M=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ln(B){let M=o.render.frame;h.get(B)!==M&&(h.set(B,M),B.update())}function Ge(B,M){let at=B.colorSpace,Vt=B.format,Pt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||at!==So&&at!==Yi&&(xn.getTransfer(at)===Cn?(Vt!==is||Pt!==Ti)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",at)),M}function Ht(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=Ct,this.getTextureUnits=It,this.setTextureUnits=Se,this.setTexture2D=he,this.setTexture2DArray=Ae,this.setTexture3D=Ue,this.setTextureCube=le,this.rebindTextures=un,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=pn,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=St,this.dispose=dt}function u1(i,t){function e(n,s=Yi){let r,o=xn.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Rh)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===qi)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Lh)return i.RGB;if(n===is)return i.RGBA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Hl||n===kl||n===Vl||n===Gl||n===oa||n===Wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===Hl)return o===Cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===Cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===aa||n===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f1=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cs({vertexShader:d1,fragmentShader:f1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yi(new tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,v=null,R=typeof XRWebGLBinding<"u",m=new tu,p={},E=e.getContextAttributes(),P=null,y=null,F=[],N=[],_=new zt,A=null,j=null,G=new vi;G.viewport=new On;let Q=new vi;Q.viewport=new On;let it=[G,Q],gt=new wl,$=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Et){let he=F[Et];return he===void 0&&(he=new Hr,F[Et]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Et){let he=F[Et];return he===void 0&&(he=new Hr,F[Et]=he),he.getGripSpace()},this.getHand=function(Et){let he=F[Et];return he===void 0&&(he=new Hr,F[Et]=he),he.getHandSpace()};function vt(Et){let he=N.indexOf(Et.inputSource);if(he===-1)return;let Ae=F[he];Ae!==void 0&&(Ae.update(Et.inputSource,Et.frame,c||o),Ae.dispatchEvent({type:Et.type,data:Et.inputSource}))}function ft(){s.removeEventListener("select",vt),s.removeEventListener("selectstart",vt),s.removeEventListener("selectend",vt),s.removeEventListener("squeeze",vt),s.removeEventListener("squeezestart",vt),s.removeEventListener("squeezeend",vt),s.removeEventListener("end",ft),s.removeEventListener("inputsourceschange",Ft);for(let Et=0;Et<F.length;Et++){let he=N[Et];he!==null&&(N[Et]=null,F[Et].disconnect(he))}$=null,dt=null,m.reset();for(let Et in p)delete p[Et];if(t.setRenderTarget(P),d=null,u=null,f=null,s=null,y=null,Oe.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(_.width,_.height,!1),j!==null){let Et=j.camera;Et.fov=j.fov,Et.zoom=j.zoom,Et.updateProjectionMatrix(),j=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Et){r=Et,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Et){a=Et,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Et){c=Et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&R&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Et){if(s=Et,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",vt),s.addEventListener("selectstart",vt),s.addEventListener("selectend",vt),s.addEventListener("squeeze",vt),s.addEventListener("squeezestart",vt),s.addEventListener("squeezeend",vt),s.addEventListener("end",ft),s.addEventListener("inputsourceschange",Ft),E.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(_),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ue=null,le=null;E.depth&&(le=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ae=E.stencil?Ts:Ss,Ue=E.stencil?rr:es);let Ee={colorFormat:e.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ee),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Ni(u.textureWidth,u.textureHeight,{format:is,type:Ti,depthTexture:new ws(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ae),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ni(d.framebufferWidth,d.framebufferHeight,{format:is,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Ft(Et){for(let he=0;he<Et.removed.length;he++){let Ae=Et.removed[he],Ue=N.indexOf(Ae);Ue>=0&&(N[Ue]=null,F[Ue].disconnect(Ae))}for(let he=0;he<Et.added.length;he++){let Ae=Et.added[he],Ue=N.indexOf(Ae);if(Ue===-1){for(let Ee=0;Ee<F.length;Ee++)if(Ee>=N.length){N.push(Ae),Ue=Ee;break}else if(N[Ee]===null){N[Ee]=Ae,Ue=Ee;break}if(Ue===-1)break}let le=F[Ue];le&&le.connect(Ae)}}function pt(Et,he){he===null?Et.matrixWorld.copy(Et.matrix):Et.matrixWorld.multiplyMatrices(he.matrixWorld,Et.matrix),Et.matrixWorldInverse.copy(Et.matrixWorld).invert()}this.updateCamera=function(Et){if(s===null)return;let he=Et.near,Ae=Et.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),gt.near=Q.near=G.near=he,gt.far=Q.far=G.far=Ae,($!==gt.near||dt!==gt.far)&&(s.updateRenderState({depthNear:gt.near,depthFar:gt.far}),$=gt.near,dt=gt.far),gt.layers.mask=Et.layers.mask|6,G.layers.mask=gt.layers.mask&-5,Q.layers.mask=gt.layers.mask&-3;let Ue=Et.parent,le=gt.cameras;pt(gt,Ue);for(let Ee=0;Ee<le.length;Ee++)pt(le[Ee],Ue);gt.projectionMatrix.copy(G.projectionMatrix),gt.projectionMatrixInverse.copy(G.projectionMatrixInverse),j===null&&Et.isPerspectiveCamera&&(j={camera:Et,fov:Et.fov,zoom:Et.zoom}),Ct(Et,gt,Ue)};function Ct(Et,he,Ae){Ae===null?Et.matrix.copy(he.matrixWorld):(Et.matrix.copy(Ae.matrixWorld),Et.matrix.invert(),Et.matrix.multiply(he.matrixWorld)),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.updateMatrixWorld(!0),Et.projectionMatrix.copy(he.projectionMatrix),Et.projectionMatrixInverse.copy(he.projectionMatrixInverse),Et.isPerspectiveCamera&&(Et.fov=Br*2*Math.atan(1/Et.projectionMatrix.elements[5]),Et.zoom=1)}this.getCamera=function(){return gt},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Et){l=Et,u!==null&&(u.fixedFoveation=Et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(gt)},this.getCameraTexture=function(Et){return p[Et]};let It=null;function Se(Et,he){if(h=he.getViewerPose(c||o),v=he,h!==null){let Ae=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ue=!1;Ae.length!==gt.cameras.length&&(gt.cameras.length=0,Ue=!0);for(let We=0;We<Ae.length;We++){let Qe=Ae[We],ln=null;if(d!==null)ln=d.getViewport(Qe);else{let $t=f.getViewSubImage(u,Qe);ln=$t.viewport,We===0&&(t.setRenderTargetTextures(y,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(y))}let Lt=it[We];Lt===void 0&&(Lt=new vi,Lt.layers.enable(We),Lt.viewport=new On,it[We]=Lt),Lt.matrix.fromArray(Qe.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Qe.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(ln.x,ln.y,ln.width,ln.height),We===0&&(gt.matrix.copy(Lt.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale)),Ue===!0&&gt.cameras.push(Lt)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){f=n.getBinding();let We=f.getDepthInformation(Ae[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(le&&le.includes("camera-access")&&R){t.state.unbindTexture(),f=n.getBinding();for(let We=0;We<Ae.length;We++){let Qe=Ae[We].camera;if(Qe){let ln=p[Qe];ln||(ln=new Lo,p[Qe]=ln);let Lt=f.getCameraImage(Qe);ln.sourceTexture=Lt}}}}for(let Ae=0;Ae<F.length;Ae++){let Ue=N[Ae],le=F[Ae];Ue!==null&&le!==void 0&&le.update(Ue,he,c||o)}It&&It(Et,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),v=null}let Oe=new mf;Oe.setAnimationLoop(Se),this.setAnimationLoop=function(Et){It=Et},this.dispose=function(){}}},p1=new Ne,wf=new sn;wf.set(-1,0,0,0,1,0,0,0,1);function m1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,P,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),R(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,P):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Si&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Si&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),P=E.envMap,y=E.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(y)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,P){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=P*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Si&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function R(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g1(i,t,e,n){let s={},r={};function o(E,P){let y=P.program;n.uniformBlockBinding(E,y,s[E.id])}function a(E,P){let y=s[E.id];y===void 0&&(v(E),y=l(E),s[E.id]=y,E.addEventListener("dispose",m));let F=P.program;n.updateUBOMapping(E,F);let N=t.render.frame;r[E.id]!==N&&(c(E),r[E.id]=N)}function l(E){let P=i.createBuffer(),y=E.__size,F=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,y,F),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(E){let P=s[E.id],y=E.uniforms,F=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let N=0,_=y.length;N<_;N++){let A=y[N];if(Array.isArray(A))for(let j=0,G=A.length;j<G;j++)h(A[j],N,j,F);else h(A,N,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,P,y,F){if(u(E,P,y,F)===!0){let N=E.__offset,_=E.value;if(Array.isArray(_)){let A=0;for(let j=0;j<_.length;j++){let G=_[j],Q=R(G,!0);f(G,E.__data,A),A+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}function f(E,P,y){typeof E=="number"||typeof E=="boolean"?P[y]=E:E.isMatrix3?(P[y]=E.elements[0],P[y+1]=E.elements[1],P[y+2]=E.elements[2],P[y+3]=0,P[y+4]=E.elements[3],P[y+5]=E.elements[4],P[y+6]=E.elements[5],P[y+7]=0,P[y+8]=E.elements[6],P[y+9]=E.elements[7],P[y+10]=E.elements[8],P[y+11]=0):ArrayBuffer.isView(E)?P.set(E.subarray(0,P.length-y),y):E.toArray(P,y)}function u(E,P,y,F){let N=E.value,_=P+"_"+y;if(Array.isArray(N)){F[_]===void 0&&(F[_]=[]);let A=F[_],j=!1;for(let G=0;G<N.length;G++)d(N[G],A,G)===!0&&(j=!0);return j}return d(N,F,_)}function d(E,P,y){if(P[y]===void 0)return typeof E=="number"||typeof E=="boolean"?P[y]=E:ArrayBuffer.isView(E)?P[y]=E.slice():P[y]=E.clone(),!0;{let F=P[y];if(typeof E=="number"||typeof E=="boolean"){if(F!==E)return P[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(F.equals(E)===!1)return F.copy(E),!0}}return!1}function v(E){let P=E.uniforms,y=0,F=16;for(let _=0,A=P.length;_<A;_++){let j=Array.isArray(P[_])?P[_]:[P[_]];for(let G=0,Q=j.length;G<Q;G++){let it=j[G],gt=Array.isArray(it.value)?it.value:[it.value],$=Array.isArray(P[_])||Array.isArray(it.value),dt=y;for(let ft=0,Ft=gt.length;ft<Ft;ft++){let pt=gt[ft],Ct=R(pt,$),It=y%F,Se=It%Ct.boundary,Oe=It+Se;y+=Se,Oe!==0&&F-Oe<Ct.storage&&(y+=F-Oe),ft===0&&(dt=y),y+=Ct.storage}let vt=it.type==="int"?Int32Array:it.type==="uint"?Uint32Array:Float32Array;it.__data=new vt((y-dt)/Float32Array.BYTES_PER_ELEMENT),it.__offset=dt}}let N=y%F;return N>0&&(y+=F-N),E.__size=y,E.__cache={},this}function R(E,P){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=16,y.storage=48):E.isMatrix4?(y.boundary=16,y.storage=64):E.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",E),P===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(E){let P=E.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:p}}var _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function x1(){return us===null&&(us=new Us(_1,16,16,Xs,ns),us.name="DFG_LUT",us.minFilter=ri,us.magFilter=ri,us.wrapS=Gi,us.wrapT=Gi,us.generateMipmaps=!1,us.needsUpdate=!0),us}var gc=class{constructor(t={}){let{canvas:e=Dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ti}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let R=d,m=new Set([Nl,Dl,Ll]),p=new Set([Ti,es,jr,rr,Cl,Pl]),E=new Uint32Array(4),P=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},F=null,N=null,_=[],A=[],j=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let G=this,Q=!1,it=null,gt=null,$=null,dt=null;this._outputColorSpace=ci;let vt=0,ft=0,Ft=null,pt=-1,Ct=null,It=new On,Se=new On,Oe=null,Et=new xe(0),he=0,Ae=e.width,Ue=e.height,le=1,Ee=null,In=null,We=new On(0,0,Ae,Ue),Qe=new On(0,0,Ae,Ue),ln=!1,Lt=new Fs,$t=new sl,ie=!1,be=!1,Qt=new Ne,en=new W,De=new On,pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function Mn(){return Ft===null?le:1}let et=n;function Vn(w,J){return e.getContext(w,J)}let lt,Bt,St,Ln,Ge,Ht,B,M,at,Vt,Pt,Zt,re,Tt,Rt,Jt,K,At,Mt,te,Xt,se,Le;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",b,!1),et===null){let J="webgl2";if(et=Vn(J,w),et===null)throw Vn(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rn()}catch(w){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",b,!1),je("WebGLRenderer: "+w.message),w}function rn(){lt=new C_(et),lt.init(),Xt=new u1(et,lt),Bt=new x_(et,lt,t,Xt),St=new c1(et,lt),Bt.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),gt=et.createFramebuffer(),$=et.createFramebuffer(),dt=et.createFramebuffer(),Ln=new L_(et),Ge=new Jx,Ht=new h1(et,lt,St,Ge,Bt,Xt,Ln),B=new R_(G),M=new Nm(et),se=new g_(et,M),at=new P_(et,M,Ln,se),Vt=new N_(et,at,M,se,Ln),At=new D_(et,Bt,Ht),Rt=new v_(Ge),Pt=new Zx(G,B,lt,Bt,se,Rt),Zt=new m1(G,Ge),re=new $x,Tt=new i1(lt),K=new m_(G,B,St,Vt,v,l),Jt=new l1(G,Vt,Bt),Le=new g1(et,Ln,Bt,St),Mt=new __(et,lt,Ln),te=new I_(et,lt,Ln),Ln.programs=Pt.programs,G.capabilities=Bt,G.extensions=lt,G.properties=Ge,G.renderLists=re,G.shadowMap=Jt,G.state=St,G.info=Ln}R!==Ti&&(j=new F_(R,e.width,e.height,a,s,r));let kt=new eu(G,et);this.xr=kt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let w=lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(w){w!==void 0&&(le=w,this.setSize(Ae,Ue,!1))},this.getSize=function(w){return w.set(Ae,Ue)},this.setSize=function(w,J,xt=!0){if(kt.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=w,Ue=J,e.width=Math.floor(w*le),e.height=Math.floor(J*le),xt===!0&&(e.style.width=w+"px",e.style.height=J+"px"),j!==null&&j.setSize(e.width,e.height),this.setViewport(0,0,w,J)},this.getDrawingBufferSize=function(w){return w.set(Ae*le,Ue*le).floor()},this.setDrawingBufferSize=function(w,J,xt){Ae=w,Ue=J,le=xt,e.width=Math.floor(w*xt),e.height=Math.floor(J*xt),this.setViewport(0,0,w,J)},this.setEffects=function(w){if(R===Ti){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let J=0;J<w.length;J++)if(w[J].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(It)},this.getViewport=function(w){return w.copy(We)},this.setViewport=function(w,J,xt,nt){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,J,xt,nt),St.viewport(It.copy(We).multiplyScalar(Mn()).round())},this.getScissor=function(w){return w.copy(Qe)},this.setScissor=function(w,J,xt,nt){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,J,xt,nt),St.scissor(Se.copy(Qe).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return ln},this.setScissorTest=function(w){St.setScissorTest(ln=w)},this.setOpaqueSort=function(w){Ee=w},this.setTransparentSort=function(w){In=w},this.getClearColor=function(w){return w.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(w=!0,J=!0,xt=!0){let nt=0;if(w){let ut=!1;if(Ft!==null){let Wt=Ft.texture.format;ut=m.has(Wt)}if(ut){let Wt=Ft.texture.type,me=p.has(Wt),ee=K.getClearColor(),oe=K.getClearAlpha(),Re=ee.r,nn=ee.g,dn=ee.b;me?(E[0]=Re,E[1]=nn,E[2]=dn,E[3]=oe,et.clearBufferuiv(et.COLOR,0,E)):(P[0]=Re,P[1]=nn,P[2]=dn,P[3]=oe,et.clearBufferiv(et.COLOR,0,P))}else nt|=et.COLOR_BUFFER_BIT}J&&(nt|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(nt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&et.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),it=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",b,!1),K.dispose(),re.dispose(),Tt.dispose(),Ht.dispose(),Ge.dispose(),B.dispose(),Vt.dispose(),at.dispose(),se.dispose(),Le.dispose(),Pt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",io),kt.removeEventListener("sessionend",fa),ss.stop()};function ue(w){w.preventDefault(),Oh("WebGLRenderer: Context Lost."),Q=!0}function ye(){Oh("WebGLRenderer: Context Restored."),Q=!1;let w=Ln.autoReset,J=Jt.enabled,xt=Jt.autoUpdate,nt=Jt.needsUpdate,ut=Jt.type;rn(),Ln.autoReset=w,Jt.enabled=J,Jt.autoUpdate=xt,Jt.needsUpdate=nt,Jt.type=ut}function b(w){je("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Fe(w){let J=w.target;J.removeEventListener("dispose",Fe),Kn(J)}function Kn(w){Bi(w),Ge.remove(w)}function Bi(w){let J=Ge.get(w).programs;J!==void 0&&(J.forEach(function(xt){Pt.releaseProgram(xt)}),w.isShaderMaterial&&Pt.releaseShaderCache(w))}this.renderBufferDirect=function(w,J,xt,nt,ut,Wt){J===null&&(J=pn);let me=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,ee=dr(w,J,xt,nt,ut);St.setMaterial(nt,me);let oe=xt.index,Re=1;if(nt.wireframe===!0){if(oe=at.getWireframeAttribute(xt),oe===void 0)return;Re=2}let nn=xt.drawRange,dn=xt.attributes.position,we=nn.start*Re,an=(nn.start+nn.count)*Re;Wt!==null&&(we=Math.max(we,Wt.start*Re),an=Math.min(an,(Wt.start+Wt.count)*Re)),oe!==null?(we=Math.max(we,0),an=Math.min(an,oe.count)):dn!=null&&(we=Math.max(we,0),an=Math.min(an,dn.count));let Gn=an-we;if(Gn<0||Gn===1/0)return;se.setup(ut,nt,ee,xt,oe);let Dn,Sn=Mt;if(oe!==null&&(Dn=M.get(oe),Sn=te,Sn.setIndex(Dn)),ut.isMesh)nt.wireframe===!0?(St.setLineWidth(nt.wireframeLinewidth*Mn()),Sn.setMode(et.LINES)):Sn.setMode(et.TRIANGLES);else if(ut.isLine){let ei=nt.linewidth;ei===void 0&&(ei=1),St.setLineWidth(ei*Mn()),ut.isLineSegments?Sn.setMode(et.LINES):ut.isLineLoop?Sn.setMode(et.LINE_LOOP):Sn.setMode(et.LINE_STRIP)}else ut.isPoints?Sn.setMode(et.POINTS):ut.isSprite&&Sn.setMode(et.TRIANGLES);if(ut.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Sn.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let ei=ut._multiDrawStarts,Pe=ut._multiDrawCounts,oi=ut._multiDrawCount,yn=oe?M.get(oe).bytesPerElement:1,ui=Ge.get(nt).currentProgram.getUniforms();for(let Bn=0;Bn<oi;Bn++)ui.setValue(et,"_gl_DrawID",Bn),Sn.render(ei[Bn]/yn,Pe[Bn])}else if(ut.isInstancedMesh)Sn.renderInstances(we,Gn,ut.count);else if(xt.isInstancedBufferGeometry){let ei=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,Pe=Math.min(xt.instanceCount,ei);Sn.renderInstances(we,Gn,Pe)}else Sn.render(we,Gn)};function da(w,J,xt,nt){it!==null&&w.isNodeMaterial&&it.setObject(nt,w),ie===!0&&Rt.setState(w,xt,!1),w.transparent===!0&&w.side===bi&&w.forceSinglePass===!1?(w.side=Si,w.needsUpdate=!0,fs(w,J,nt),w.side=Ws,w.needsUpdate=!0,fs(w,J,nt),w.side=bi):fs(w,J,nt)}this.compile=function(w,J,xt=null){xt===null&&(xt=w),it!==null&&it.renderStart(w,J,xt),N=Tt.get(xt),N.init(J),A.push(N),xt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(J.layers)&&(N.pushLight(ut),ut.castShadow&&N.pushShadow(ut))}),w!==xt&&w.traverseVisible(function(ut){ut.isLight&&ut.layers.test(J.layers)&&(N.pushLight(ut),ut.castShadow&&N.pushShadow(ut))}),N.setupLights(),it!==null&&it.updateLights(N.state.lightsArray),be=this.localClippingEnabled,ie=Rt.init(this.clippingPlanes,be),ie===!0&&Rt.setGlobalState(this.clippingPlanes,J),it!==null&&Jt.render(N.state.shadowsArray,xt,J);let nt=new Set;return w.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Wt=ut.material;if(Wt)if(Array.isArray(Wt))for(let me=0;me<Wt.length;me++){let ee=Wt[me];da(ee,xt,J,ut),nt.add(ee)}else da(Wt,xt,J,ut),nt.add(Wt)}),N=A.pop(),it!==null&&it.renderEnd(),nt},this.compileAsync=function(w,J,xt=null){let nt=this.compile(w,J,xt);return new Promise(ut=>{function Wt(){if(nt.forEach(function(me){let oe=Ge.get(me).currentProgram;(oe===void 0||oe.isReady())&&nt.delete(me)}),nt.size===0){ut(w);return}setTimeout(Wt,10)}lt.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let no=null;function gi(w){no&&no(w)}function io(){ss.stop()}function fa(){ss.start()}let ss=new mf;ss.setAnimationLoop(gi),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(w){no=w,kt.setAnimationLoop(w),w===null?ss.stop():ss.start()},kt.addEventListener("sessionstart",io),kt.addEventListener("sessionend",fa),this.render=function(w,J){if(J!==void 0&&J.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;it!==null&&it.renderStart(w,J);let xt=kt.enabled===!0&&kt.isPresenting===!0,nt=j!==null&&(Ft===null||xt)&&j.begin(G,Ft);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(J),J=kt.getCamera()),w.isScene===!0&&w.onBeforeRender(G,w,J,Ft),N=Tt.get(w,A.length),N.init(J),N.state.textureUnits=Ht.getTextureUnits(),A.push(N),Qt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?$t.setFromArrayCamera(J):Lt.setFromProjectionMatrix(Qt,Wi,J.reversedDepth),be=this.localClippingEnabled,ie=Rt.init(this.clippingPlanes,be),F=re.get(w,_.length),F.init(),_.push(F),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let me=G.xr.getDepthSensingMesh();me!==null&&so(me,J,-1/0,G.sortObjects)}so(w,J,0,G.sortObjects),F.finish(),it!==null&&it.updateLights(N.state.lightsArray),G.sortObjects===!0&&F.sort(Ee,In),un=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,un&&K.addToRenderList(F,w),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Rt.beginShadows();let ut=N.state.shadowsArray;if(Jt.render(ut,w,J),ie===!0&&Rt.endShadows(),(nt&&j.hasRenderPass())===!1){let me=F.opaque,ee=F.transmissive;if(N.setupLights(),J.isArrayCamera){let oe=J.cameras;if(ee.length>0)for(let Re=0,nn=oe.length;Re<nn;Re++){let dn=oe[Re];cr(me,ee,w,dn)}un&&K.render(w);for(let Re=0,nn=oe.length;Re<nn;Re++){let dn=oe[Re];zi(F,w,dn,dn.viewport)}}else ee.length>0&&cr(me,ee,w,J),un&&K.render(w),zi(F,w,J)}Ft!==null&&ft===0&&(Ht.updateMultisampleRenderTarget(Ft),Ht.updateRenderTargetMipmap(Ft)),nt&&j.end(G),w.isScene===!0&&w.onAfterRender(G,w,J),se.resetDefaultState(),pt=-1,Ct=null,A.pop(),A.length>0?(N=A[A.length-1],Ht.setTextureUnits(N.state.textureUnits),ie===!0&&Rt.setGlobalState(G.clippingPlanes,N.state.camera)):N=null,_.pop(),_.length>0?F=_[_.length-1]:F=null,it!==null&&it.renderEnd()};function so(w,J,xt,nt){if(w.visible===!1)return;if(w.layers.test(J.layers)){if(w.isGroup)xt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(J);else if(w.isLight)N.pushLight(w),w.castShadow&&N.pushShadow(w);else if(w.isSprite){let me=J.isArrayCamera?$t:Lt;if(!w.frustumCulled||w.intersectsFrustum(me)){nt&&De.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Qt);let ee=Vt.update(w),oe=w.material;oe.visible&&F.push(w,ee,oe,xt,De.z,null,J)}}else if(w.isMesh||w.isLine||w.isPoints){let me=J.isArrayCamera?$t:Lt;if(!w.frustumCulled||w.intersectsFrustum(me)){let ee=Vt.update(w),oe=w.material;if(nt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),De.copy(w.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),De.copy(ee.boundingSphere.center)),De.applyMatrix4(w.matrixWorld).applyMatrix4(Qt)),Array.isArray(oe)){let Re=ee.groups;for(let nn=0,dn=Re.length;nn<dn;nn++){let we=Re[nn],an=oe[we.materialIndex];an&&an.visible&&F.push(w,ee,an,xt,De.z,we,J)}}else oe.visible&&F.push(w,ee,oe,xt,De.z,null,J)}}}let Wt=w.children;for(let me=0,ee=Wt.length;me<ee;me++)so(Wt[me],J,xt,nt)}function zi(w,J,xt,nt){let{opaque:ut,transmissive:Wt,transparent:me}=w;N.setupLightsView(xt),ie===!0&&Rt.setGlobalState(G.clippingPlanes,xt),nt&&St.viewport(It.copy(nt)),ut.length>0&&hr(ut,J,xt),Wt.length>0&&hr(Wt,J,xt),me.length>0&&hr(me,J,xt),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function cr(w,J,xt,nt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[nt.id]===void 0){let we=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[nt.id]=new Ni(1,1,{generateMipmaps:!0,type:we?ns:Ti,minFilter:ts,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xn.workingColorSpace})}let Wt=N.state.transmissionRenderTarget[nt.id],me=nt.viewport||It;Wt.setSize(me.z*G.transmissionResolutionScale,me.w*G.transmissionResolutionScale);let ee=G.getRenderTarget(),oe=G.getActiveCubeFace(),Re=G.getActiveMipmapLevel();G.setRenderTarget(Wt),G.getClearColor(Et),he=G.getClearAlpha(),he<1&&G.setClearColor(16777215,.5),G.clear(),un&&K.render(xt);let nn=G.toneMapping;G.toneMapping=hs;let dn=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),N.setupLightsView(nt),ie===!0&&Rt.setGlobalState(G.clippingPlanes,nt),hr(w,xt,nt),Ht.updateMultisampleRenderTarget(Wt),Ht.updateRenderTargetMipmap(Wt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let an=0,Gn=J.length;an<Gn;an++){let Dn=J[an],{object:Sn,geometry:ei,material:Pe,group:oi}=Dn;if(Pe.side===bi&&Sn.layers.test(nt.layers)){let yn=Pe.side;Pe.side=Si,Pe.needsUpdate=!0,As(Sn,xt,nt,ei,Pe,oi),Pe.side=yn,Pe.needsUpdate=!0,we=!0}}we===!0&&(Ht.updateMultisampleRenderTarget(Wt),Ht.updateRenderTargetMipmap(Wt))}G.setRenderTarget(ee,oe,Re),G.setClearColor(Et,he),dn!==void 0&&(nt.viewport=dn),G.toneMapping=nn}function hr(w,J,xt){let nt=J.isScene===!0?J.overrideMaterial:null;for(let ut=0,Wt=w.length;ut<Wt;ut++){let me=w[ut],{object:ee,geometry:oe,group:Re}=me,nn=me.material;nn.allowOverride===!0&&nt!==null&&(nn=nt),ee.layers.test(xt.layers)&&As(ee,J,xt,oe,nn,Re)}}function As(w,J,xt,nt,ut,Wt){it!==null&&ut.isNodeMaterial&&it.setObject(w,ut),w.onBeforeRender(G,J,xt,nt,ut,Wt),w.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ut.onBeforeRender(G,J,xt,nt,w,Wt),ut.transparent===!0&&ut.side===bi&&ut.forceSinglePass===!1?(ut.side=Si,ut.needsUpdate=!0,G.renderBufferDirect(xt,J,nt,ut,w,Wt),ut.side=Ws,ut.needsUpdate=!0,G.renderBufferDirect(xt,J,nt,ut,w,Wt),ut.side=bi):G.renderBufferDirect(xt,J,nt,ut,w,Wt),w.onAfterRender(G,J,xt,nt,ut,Wt)}function _i(w){let J=0;for(let xt of w)xt.texture!==null&&J++;return J}function fs(w,J,xt){J.isScene!==!0&&(J=pn);let nt=Ge.get(w),ut=N.state.lights,Wt=N.state.shadowsArray,me=ut.state.version,ee=Pt.getParameters(w,ut.state,Wt,J,xt,N.state.lightProbeGridArray),oe=Pt.getProgramCacheKey(ee),Re=nt.programs;nt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?J.environment:null,nt.fog=J.fog;let nn=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;nt.envMap=B.get(w.envMap||nt.environment,nn),nt.envMapRotation=nt.environment!==null&&w.envMap===null?J.environmentRotation:w.envMapRotation,Re===void 0&&(w.addEventListener("dispose",Fe),Re=new Map,nt.programs=Re,nt.programVariants=new Map);let dn=Re.get(oe);if(dn!==void 0){if(nt.currentProgram===dn&&nt.lightsStateVersion===me)return pa(w,ee),dn}else ee.uniforms=Pt.getUniforms(w),it!==null&&w.isNodeMaterial&&it.build(w,xt,ee),w.onBeforeCompile(ee,G),dn=Pt.acquireProgram(ee,oe),Re.set(oe,dn),nt.uniforms=ee.uniforms;let we=nt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=Rt.uniform),pa(w,ee),nt.needsLights=fr(w),nt.lightsStateVersion=me,nt.needsLights&&(we.ambientLightColor.value=ut.state.ambient,we.lightProbe.value=ut.state.probe,we.sunLights.value=ut.state.sun,we.sunLightShadows.value=ut.state.sunShadow,we.directionalLights.value=ut.state.directional,we.directionalLightShadows.value=ut.state.directionalShadow,we.spotLights.value=ut.state.spot,we.spotLightShadows.value=ut.state.spotShadow,we.rectAreaLights.value=ut.state.rectArea,we.ltc_1.value=ut.state.rectAreaLTC1,we.ltc_2.value=ut.state.rectAreaLTC2,we.pointLights.value=ut.state.point,we.pointLightShadows.value=ut.state.pointShadow,we.hemisphereLights.value=ut.state.hemi,we.sunShadowMatrix.value=ut.state.sunShadowMatrix,we.sunShadowCascade.value=ut.state.sunShadowCascade,we.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,we.spotLightMatrix.value=ut.state.spotLightMatrix,we.spotLightMap.value=ut.state.spotLightMap,we.pointShadowMatrix.value=ut.state.pointShadowMatrix),nt.numLightProbeGrids=_i(N.state.lightProbeGridArray),nt.currentProgram=dn,nt.uniformsList=null,dn}function ur(w,J,xt,nt,ut){let Wt=Ge.get(w),me=Wt.currentProgram.id+","+nt+","+ut,ee=Wt.programVariants.get(me);return ee===void 0?(ee=fs(w,J,xt),Wt.programVariants.set(me,ee)):(Wt.currentProgram=ee,Wt.uniformsList=null,Wt.outputColorSpace=nt,Wt.toneMapping=ut),ee}function ro(w){if(w.uniformsList===null){let J=w.currentProgram.getUniforms();w.uniformsList=Qr.seqWithValue(J.seq,w.uniforms)}return w.uniformsList}function pa(w,J){let xt=Ge.get(w);xt.outputColorSpace=J.outputColorSpace,xt.batching=J.batching,xt.batchingColor=J.batchingColor,xt.instancing=J.instancing,xt.instancingColor=J.instancingColor,xt.instancingMorph=J.instancingMorph,xt.skinning=J.skinning,xt.morphTargets=J.morphTargets,xt.morphNormals=J.morphNormals,xt.morphColors=J.morphColors,xt.morphTargetsCount=J.morphTargetsCount,xt.numClippingPlanes=J.numClippingPlanes,xt.numIntersection=J.numClipIntersection,xt.vertexAlphas=J.vertexAlphas,xt.vertexTangents=J.vertexTangents,xt.toneMapping=J.toneMapping}function dr(w,J,xt,nt,ut){J.isScene!==!0&&(J=pn),Ht.resetTextureUnits();let Wt=J.fog,me=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?J.environment:null,ee=Ft===null?G.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:xn.workingColorSpace,oe=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Re=B.get(nt.envMap||me,oe),nn=nt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,dn=!!xt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),we=!!xt.morphAttributes.position,an=!!xt.morphAttributes.normal,Gn=!!xt.morphAttributes.color,Dn=hs;nt.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(Dn=G.toneMapping);let Sn=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,ei=Sn!==void 0?Sn.length:0,Pe=Ge.get(nt),oi=N.state.lights;if(ie===!0&&(be===!0||w!==Ct)){let Un=w===Ct&&nt.id===pt;Rt.setState(nt,w,Un)}let yn=!1,ui=!1;nt.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==oi.state.version||ut.isBatchedMesh&&Pe.batching===!1||!ut.isBatchedMesh&&Pe.batching===!0||ut.isBatchedMesh&&Pe.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Pe.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Pe.instancing===!1||!ut.isInstancedMesh&&Pe.instancing===!0||ut.isSkinnedMesh&&Pe.skinning===!1||!ut.isSkinnedMesh&&Pe.skinning===!0||ut.isInstancedMesh&&Pe.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Pe.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Pe.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Pe.instancingMorph===!1&&ut.morphTexture!==null||Pe.envMap!==Re||nt.fog===!0&&Pe.fog!==Wt||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Rt.numPlanes||Pe.numIntersection!==Rt.numIntersection)||Pe.vertexAlphas!==nn||Pe.vertexTangents!==dn||Pe.morphTargets!==we||Pe.morphNormals!==an||Pe.morphColors!==Gn||Pe.morphTargetsCount!==ei||Pe.numLightProbeGrids!==_i(N.state.lightProbeGridArray)?yn=!0:(Pe.outputColorSpace!==ee||Pe.toneMapping!==Dn)&&(ui=!0):(yn=!0,Pe.__version=nt.version);let Bn=Pe.currentProgram;(yn===!0||ui===!0)&&(Bn=ui===!0?ur(nt,J,ut,ee,Dn):fs(nt,J,ut),it&&nt.isNodeMaterial&&it.onUpdateProgram(nt,Bn,Pe));let rs=!1,ce=!1,ps=!1,gn=Bn.getUniforms(),Jn=Pe.uniforms;if(St.useProgram(Bn.program)&&(rs=!0,ce=!0,ps=!0),nt.id!==pt&&(pt=nt.id,ce=!0),rs||Ct!==w){St.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),gn.setValue(et,"projectionMatrix",w.projectionMatrix),gn.setValue(et,"viewMatrix",w.matrixWorldInverse);let Tn=gn.map.cameraPosition;Tn!==void 0&&Tn.setValue(et,en.setFromMatrixPosition(w.matrixWorld)),Bt.logarithmicDepthBuffer&&gn.setValue(et,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&gn.setValue(et,"isOrthographic",w.isOrthographicCamera===!0),Ct!==w&&(Ct=w,ce=!0,ps=!0)}if(Pe.needsLights&&(oi.state.sunShadowMap.length>0&&gn.setValue(et,"sunShadowMap",oi.state.sunShadowMap,Ht),oi.state.directionalShadowMap.length>0&&gn.setValue(et,"directionalShadowMap",oi.state.directionalShadowMap,Ht),oi.state.spotShadowMap.length>0&&gn.setValue(et,"spotShadowMap",oi.state.spotShadowMap,Ht),oi.state.pointShadowMap.length>0&&gn.setValue(et,"pointShadowMap",oi.state.pointShadowMap,Ht)),ut.isSkinnedMesh){gn.setOptional(et,ut,"bindMatrix"),gn.setOptional(et,ut,"bindMatrixInverse");let Un=ut.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),gn.setValue(et,"boneTexture",Un.boneTexture,Ht))}ut.isBatchedMesh&&(gn.setOptional(et,ut,"batchingTexture"),gn.setValue(et,"batchingTexture",ut._matricesTexture,Ht),gn.setOptional(et,ut,"batchingIdTexture"),gn.setValue(et,"batchingIdTexture",ut._indirectTexture,Ht),gn.setOptional(et,ut,"batchingColorTexture"),ut._colorsTexture!==null&&gn.setValue(et,"batchingColorTexture",ut._colorsTexture,Ht));let $e=xt.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&At.update(ut,xt,Bn),(ce||Pe.receiveShadow!==ut.receiveShadow)&&(Pe.receiveShadow=ut.receiveShadow,gn.setValue(et,"receiveShadow",ut.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&J.environment!==null&&(Jn.envMapIntensity.value=J.environmentIntensity),Jn.dfgLUT!==void 0&&(Jn.dfgLUT.value=x1()),ce){if(gn.setValue(et,"toneMappingExposure",G.toneMappingExposure),Pe.needsLights&&xi(Jn,ps),Wt&&nt.fog===!0&&Zt.refreshFogUniforms(Jn,Wt),Zt.refreshMaterialUniforms(Jn,nt,le,Ue,N.state.transmissionRenderTarget[w.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Un=y,Tn=0;for(let ni of N.state.lightProbeGridArray)ni.texture!==null&&(Un.textures[Tn]=ni.texture,Un.min[Tn]=ni.boundingBox.min,Un.max[Tn]=ni.boundingBox.max,Un.resolution[Tn]=ni.resolution,Tn++);for(let ni in Un)Un[ni].length=Tn;Jn.probesSH.value=Un.textures,Jn.probesMin.value=Un.min,Jn.probesMax.value=Un.max,Jn.probesResolution.value=Un.resolution}Qr.upload(et,ro(Pe),Jn,Ht)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Qr.upload(et,ro(Pe),Jn,Ht),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&gn.setValue(et,"center",ut.center),gn.setValue(et,"modelViewMatrix",ut.modelViewMatrix),gn.setValue(et,"normalMatrix",ut.normalMatrix),gn.setValue(et,"modelMatrix",ut.matrixWorld),nt.uniformsGroups!==void 0){let Un=nt.uniformsGroups;for(let Tn=0,ni=Un.length;Tn<ni;Tn++){let pr=Un[Tn];Le.update(pr,Bn),Le.bind(pr,Bn)}}return Bn}function xi(w,J){w.ambientLightColor.needsUpdate=J,w.lightProbe.needsUpdate=J,w.sunLights.needsUpdate=J,w.sunLightShadows.needsUpdate=J,w.directionalLights.needsUpdate=J,w.directionalLightShadows.needsUpdate=J,w.pointLights.needsUpdate=J,w.pointLightShadows.needsUpdate=J,w.spotLights.needsUpdate=J,w.spotLightShadows.needsUpdate=J,w.rectAreaLights.needsUpdate=J,w.hemisphereLights.needsUpdate=J}function fr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return vt},this.getActiveMipmapLevel=function(){return ft},this.getRenderTarget=function(){return Ft},this.setRenderTargetTextures=function(w,J,xt){let nt=Ge.get(w);nt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Ge.get(w.texture).__webglTexture=J,Ge.get(w.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:xt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,J){let xt=Ge.get(w);xt.__webglFramebuffer=J,xt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(w,J=0,xt=0){Ft=w,vt=J,ft=xt;let nt=null,ut=!1,Wt=!1;if(w){let ee=Ge.get(w);if(ee.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(et.FRAMEBUFFER,ee.__webglFramebuffer),It.copy(w.viewport),Se.copy(w.scissor),Oe=w.scissorTest,St.viewport(It),St.scissor(Se),St.setScissorTest(Oe),pt=-1;return}else if(ee.__webglFramebuffer===void 0)Ht.setupRenderTarget(w);else if(ee.__hasExternalTextures)Ht.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let nn=w.depthTexture;if(ee.__boundDepthTexture!==nn){if(nn!==null&&Ge.has(nn)&&(w.width!==nn.image.width||w.height!==nn.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(w)}}let oe=w.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Wt=!0);let Re=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Re[J])?nt=Re[J][xt]:nt=Re[J],ut=!0):w.samples>0&&Ht.useMultisampledRTT(w)===!1?nt=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(Re)?nt=Re[xt]:nt=Re,It.copy(w.viewport),Se.copy(w.scissor),Oe=w.scissorTest}else It.copy(We).multiplyScalar(le).floor(),Se.copy(Qe).multiplyScalar(le).floor(),Oe=ln;if(xt!==0&&(nt=gt),St.bindFramebuffer(et.FRAMEBUFFER,nt)&&St.drawBuffers(w,nt),St.viewport(It),St.scissor(Se),St.setScissorTest(Oe),ut){let ee=Ge.get(w.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee.__webglTexture,xt)}else if(Wt){let ee=J;for(let oe=0;oe<w.textures.length;oe++){let Re=Ge.get(w.textures[oe]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+oe,Re.__webglTexture,xt,ee)}}else if(w!==null&&xt!==0){let ee=Ge.get(w.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,ee.__webglTexture,xt)}pt=-1};function Ji(w){let J=Ge.get(w);return(J.__readFormat!==w.format||J.__readType!==w.type)&&(J.__readFormat=w.format,J.__readType=w.type,J.__formatReadable=Bt.textureFormatReadable(w.format),J.__typeReadable=Bt.textureTypeReadable(w.type)),J}this.readRenderTargetPixels=function(w,J,xt,nt,ut,Wt,me,ee=0){if(!(w&&w.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(oe=oe[me],Array.isArray(oe)&&(oe=oe[0])),oe){St.bindFramebuffer(et.FRAMEBUFFER,oe);try{let Re=w.textures[ee],nn=Re.format,dn=Re.type;w.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ee);let we=Ji(Re);if(we.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=w.width-nt&&xt>=0&&xt<=w.height-ut&&et.readPixels(J,xt,nt,ut,Xt.convert(nn),Xt.convert(dn),Wt)}finally{let Re=Ft!==null?Ge.get(Ft).__webglFramebuffer:null;St.bindFramebuffer(et.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,J,xt,nt,ut,Wt,me,ee=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(oe=oe[me],Array.isArray(oe)&&(oe=oe[0])),oe)if(J>=0&&J<=w.width-nt&&xt>=0&&xt<=w.height-ut){St.bindFramebuffer(et.FRAMEBUFFER,oe);let Re=w.textures[ee],nn=Re.format,dn=Re.type;w.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ee);let we=Ji(Re);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,an),et.bufferData(et.PIXEL_PACK_BUFFER,Wt.byteLength,et.STREAM_READ),et.readPixels(J,xt,nt,ut,Xt.convert(nn),Xt.convert(dn),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);let Gn=Ft!==null?Ge.get(Ft).__webglFramebuffer:null;St.bindFramebuffer(et.FRAMEBUFFER,Gn);let Dn=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Ud(et,Dn,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,an),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Wt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(an),et.deleteSync(Dn),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,J=null,xt=0){let nt=Math.pow(2,-xt),ut=Math.floor(w.image.width*nt),Wt=Math.floor(w.image.height*nt),me=J!==null?J.x:0,ee=J!==null?J.y:0;Ht.setTexture2D(w,0),et.copyTexSubImage2D(et.TEXTURE_2D,xt,0,0,me,ee,ut,Wt),St.unbindTexture()},this.copyTextureToTexture=function(w,J,xt=null,nt=null,ut=0,Wt=0){let me,ee,oe,Re,nn,dn,we,an,Gn,Dn=w.isCompressedTexture?w.mipmaps[Wt]:w.image;if(xt!==null)me=xt.max.x-xt.min.x,ee=xt.max.y-xt.min.y,oe=xt.isBox3?xt.max.z-xt.min.z:1,Re=xt.min.x,nn=xt.min.y,dn=xt.isBox3?xt.min.z:0;else{let gn=Math.pow(2,-ut);me=Math.floor(Dn.width*gn),ee=Math.floor(Dn.height*gn),w.isDataArrayTexture?oe=Dn.depth:w.isData3DTexture?oe=Math.floor(Dn.depth*gn):oe=1,Re=0,nn=0,dn=0}nt!==null?(we=nt.x,an=nt.y,Gn=nt.z):(we=0,an=0,Gn=0);let Sn=Xt.convert(J.format),ei=Xt.convert(J.type),Pe;J.isData3DTexture?(Ht.setTexture3D(J,0),Pe=et.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ht.setTexture2DArray(J,0),Pe=et.TEXTURE_2D_ARRAY):(Ht.setTexture2D(J,0),Pe=et.TEXTURE_2D),St.activeTexture(et.TEXTURE0),St.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,J.flipY),St.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),St.pixelStorei(et.UNPACK_ALIGNMENT,J.unpackAlignment);let oi=St.getParameter(et.UNPACK_ROW_LENGTH),yn=St.getParameter(et.UNPACK_IMAGE_HEIGHT),ui=St.getParameter(et.UNPACK_SKIP_PIXELS),Bn=St.getParameter(et.UNPACK_SKIP_ROWS),rs=St.getParameter(et.UNPACK_SKIP_IMAGES);St.pixelStorei(et.UNPACK_ROW_LENGTH,Dn.width),St.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Dn.height),St.pixelStorei(et.UNPACK_SKIP_PIXELS,Re),St.pixelStorei(et.UNPACK_SKIP_ROWS,nn),St.pixelStorei(et.UNPACK_SKIP_IMAGES,dn);let ce=w.isDataArrayTexture||w.isData3DTexture,ps=J.isDataArrayTexture||J.isData3DTexture;if(w.isDepthTexture){let gn=Ge.get(w),Jn=Ge.get(J),$e=Ge.get(gn.__renderTarget),Un=Ge.get(Jn.__renderTarget);St.bindFramebuffer(et.READ_FRAMEBUFFER,$e.__webglFramebuffer),St.bindFramebuffer(et.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let Tn=0;Tn<oe;Tn++)ce&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,ut,dn+Tn),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ge.get(J).__webglTexture,Wt,Gn+Tn)),et.blitFramebuffer(Re,nn,Re+me,nn+ee,we,an,we+me,an+ee,et.DEPTH_BUFFER_BIT,et.NEAREST);St.bindFramebuffer(et.READ_FRAMEBUFFER,null),St.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ut!==0||w.isRenderTargetTexture||Ge.has(w)){let gn=Ge.get(w),Jn=Ge.get(J);St.bindFramebuffer(et.READ_FRAMEBUFFER,$),St.bindFramebuffer(et.DRAW_FRAMEBUFFER,dt);for(let $e=0;$e<oe;$e++)ce?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,gn.__webglTexture,ut,dn+$e):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,gn.__webglTexture,ut),ps?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Jn.__webglTexture,Wt,Gn+$e):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Jn.__webglTexture,Wt),ut!==0?et.blitFramebuffer(Re,nn,Re+me,nn+ee,we,an,we+me,an+ee,et.COLOR_BUFFER_BIT,et.NEAREST):ps?et.copyTexSubImage3D(Pe,Wt,we,an,Gn+$e,Re,nn,me,ee):et.copyTexSubImage2D(Pe,Wt,we,an,Re,nn,me,ee);St.bindFramebuffer(et.READ_FRAMEBUFFER,null),St.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else ps?w.isDataTexture||w.isData3DTexture?et.texSubImage3D(Pe,Wt,we,an,Gn,me,ee,oe,Sn,ei,Dn.data):J.isCompressedArrayTexture?et.compressedTexSubImage3D(Pe,Wt,we,an,Gn,me,ee,oe,Sn,Dn.data):et.texSubImage3D(Pe,Wt,we,an,Gn,me,ee,oe,Sn,ei,Dn):w.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Wt,we,an,me,ee,Sn,ei,Dn.data):w.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Wt,we,an,Dn.width,Dn.height,Sn,Dn.data):et.texSubImage2D(et.TEXTURE_2D,Wt,we,an,me,ee,Sn,ei,Dn);St.pixelStorei(et.UNPACK_ROW_LENGTH,oi),St.pixelStorei(et.UNPACK_IMAGE_HEIGHT,yn),St.pixelStorei(et.UNPACK_SKIP_PIXELS,ui),St.pixelStorei(et.UNPACK_SKIP_ROWS,Bn),St.pixelStorei(et.UNPACK_SKIP_IMAGES,rs),Wt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&et.generateMipmap(Pe),St.unbindTexture()},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&Ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ht.setTextureCube(w,0):w.isData3DTexture?Ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ht.setTexture2DArray(w,0):Ht.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){vt=0,ft=0,Ft=null,St.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xn._getDrawingBufferColorSpace(t),e.unpackColorSpace=xn._getUnpackColorSpace()}};var Tf={type:"change"},iu={type:"start"},Rf={type:"end"},vc=new kr,Af=new Di,y1=Math.cos(70*fc.DEG2RAD),ti=new W,Ai=2*Math.PI,wn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nu=1e-6,yc=class extends jo{constructor(t,e=null){super(t,e),this.state=wn.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Gs.ROTATE,TWO:Gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Zn,this._lastTargetPosition=new W,this._quat=new Zn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ks,this._sphericalDelta=new ks,this._scale=1,this._panOffset=new W,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new W,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=S1.bind(this),this._onPointerDown=M1.bind(this),this._onPointerUp=b1.bind(this),this._onContextMenu=P1.bind(this),this._onMouseWheel=T1.bind(this),this._onKeyDown=A1.bind(this),this._onTouchStart=R1.bind(this),this._onTouchMove=C1.bind(this),this._onMouseDown=E1.bind(this),this._onMouseMove=w1.bind(this),this._interceptControlDown=I1.bind(this),this._interceptControlUp=L1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=wn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tf),this.update(),this.state=wn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ti.copy(e).sub(this.target),ti.applyQuaternion(this._quat),this._spherical.setFromVector3(ti),this.autoRotate&&this.state===wn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ai:n>Math.PI&&(n-=Ai),s<-Math.PI?s+=Ai:s>Math.PI&&(s-=Ai),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ti.setFromSpherical(this._spherical),ti.applyQuaternion(this._quatInverse),e.copy(this.target).add(ti),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ti.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new W(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ti.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vc.origin.copy(this.object.position),vc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vc.direction))<y1?this.object.lookAt(this.target):(Af.setFromNormalAndCoplanarPoint(this.object.up,this.target),vc.intersectPlane(Af,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nu||this._lastTargetPosition.distanceToSquared(this.target)>nu?(this.dispatchEvent(Tf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ai/60*this.autoRotateSpeed*t:Ai/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ti.setFromMatrixColumn(e,0),ti.multiplyScalar(-t),this._panOffset.add(ti)}_panUp(t,e){this.screenSpacePanning===!0?ti.setFromMatrixColumn(e,1):(ti.setFromMatrixColumn(e,0),ti.crossVectors(this.object.up,ti)),ti.multiplyScalar(t),this._panOffset.add(ti)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ti.copy(s).sub(this.target);let r=ti.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function M1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function S1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function b1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rf),this.state=wn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function E1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wn.DOLLY;break;case Vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wn.ROTATE}break;case Vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wn.PAN}break;default:this.state=wn.NONE}this.state!==wn.NONE&&this.dispatchEvent(iu)}function w1(i){switch(this.state){case wn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function T1(i){this.enabled===!1||this.enableZoom===!1||this.state!==wn.NONE||(i.preventDefault(),this.dispatchEvent(iu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rf))}function A1(i){this.enabled!==!1&&this._handleKeyDown(i)}function R1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Gs.ROTATE:if(this.enableRotate===!1){this.state=wn.NONE;break}this._handleTouchStartRotate(i),this.state=wn.TOUCH_ROTATE;break;case Gs.PAN:if(this.enablePan===!1){this.state=wn.NONE;break}this._handleTouchStartPan(i),this.state=wn.TOUCH_PAN;break;default:this.state=wn.NONE}break;case 2:switch(this.touches.TWO){case Gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wn.TOUCH_DOLLY_PAN;break;case Gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wn.TOUCH_DOLLY_ROTATE;break;default:this.state=wn.NONE}break;default:this.state=wn.NONE}this.state!==wn.NONE&&this.dispatchEvent(iu)}function C1(i){switch(this._trackPointer(i),this.state){case wn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wn.NONE}}function P1(i){this.enabled!==!1&&i.preventDefault()}function I1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function L1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zi(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let y=0;y<s;y++)r[3*y+0]=n.getX(y),r[3*y+1]=n.getY(y),r[3*y+2]=n.getZ(y)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let y=0;y<l;y++){let F=9*y,N=r[F+0],_=r[F+1],A=r[F+2],j=r[F+3],G=r[F+4],Q=r[F+5],it=r[F+6],gt=r[F+7],$=r[F+8],dt=it-j,vt=gt-G,ft=$-Q,Ft=N-j,pt=_-G,Ct=A-Q,It=vt*Ct-ft*pt,Se=ft*Ft-dt*Ct,Oe=dt*pt-vt*Ft,Et=1/(Math.sqrt(It*It+Se*Se+Oe*Oe)||1);c[3*y+0]=It*Et,c[3*y+1]=Se*Et,c[3*y+2]=Oe*Et}let h=new Int32Array(s),f=new Float64Array(s*3),u=1;for(;u<s*2;)u<<=1;let d=u-1,v=new Int32Array(u),R=0;for(let y=0;y<s;y++){let F=3*y,N=Math.trunc(r[F+0]*a),_=Math.trunc(r[F+1]*a),A=Math.trunc(r[F+2]*a),j=(Math.imul(N,73856093)^Math.imul(_,19349663)^Math.imul(A,83492791))&d;for(;;){let G=v[j];if(G===0){let it=3*R;f[it+0]=N,f[it+1]=_,f[it+2]=A,v[j]=R+1,h[y]=R++;break}let Q=3*(G-1);if(f[Q+0]===N&&f[Q+1]===_&&f[Q+2]===A){h[y]=G-1;break}j=j+1&d}}let m=new Int32Array(R+1);for(let y=0;y<s;y++)m[h[y]+1]++;for(let y=0;y<R;y++)m[y+1]+=m[y];let p=new Int32Array(s),E=m.slice(0,R);for(let y=0;y<l;y++){let F=3*y;p[E[h[F+0]]++]=y,p[E[h[F+1]]++]=y,p[E[h[F+2]]++]=y}let P=new Float32Array(s*3);for(let y=0;y<l;y++){let F=3*y,N=c[F+0],_=c[F+1],A=c[F+2];for(let j=0;j<3;j++){let G=F+j,Q=h[G],it=0,gt=0,$=0;for(let vt=m[Q],ft=m[Q+1];vt<ft;vt++){let Ft=3*p[vt],pt=c[Ft+0],Ct=c[Ft+1],It=c[Ft+2];N*pt+_*Ct+A*It>o&&(it+=pt,gt+=Ct,$+=It)}let dt=1/(Math.sqrt(it*it+gt*gt+$*$)||1);P[3*G+0]=it*dt,P[3*G+1]=gt*dt,P[3*G+2]=$*dt}}return e.setAttribute("normal",new Yn(P,3,!1)),e}var lr=document.getElementById("stage"),Cf=document.getElementById("msg"),Pf={r0:["\u4E0B\u306E\u5E83\u3055",3.2,2.4,4],rw:["\u304F\u3073\u308C\u306E\u7D30\u3055",2.8,1.8,3.6],hw:["\u304F\u3073\u308C\u306E\u9AD8\u3055",.7,.3,3],rt:["\u4E0A\u306E\u5E83\u3055",3.8,2.6,5],f1:["1.5\u968E\u306E\u9AD8\u3055",2.2,1.4,3.2],f2:["2\u968E\u306E\u9AD8\u3055",4.2,2.4,5.5],h:["\u88CF\u30C6\u30E9\u30B9\u306E\u9AD8\u3055",5.2,3.2,7],sw:["\u968E\u6BB5\u306E\u5E83\u3055",.9,.4,1.2,.02],sd:["\u968E\u6BB5\u306E\u5965\u884C\u304D",.31,.17,.39,.02],rp:["\u5186\u3044\u53F0\u306E\u5E83\u3055",1.7,1,2],ht:["\u9418\u697C\u306E\u9AD8\u3055",6.6,3.5,7.5]},ke={},D1=()=>{for(let i in Pf)ke[i]=Pf[i][1]};D1();try{let Ct=function(g,x,S,I,C,z){let Z=x.elements,X=Math.floor(J(Z[12]*7.3,Z[13]*5.1,Z[14]*9.7)*64),O=g[0]==="w",q=dt[O?"wood":g](X).map((D,U)=>U<2?D+(U&&O?.003:0)+.0015:D-(U===3&&O?.008:.003));return O?(q[0]=J(Z[14],Z[12],3),q[2]=Math.max(S,I,C)/3.4):g==="stone"&&X%2&&(q[0]+=q[2],q[2]*=-1),z&&(q[1]+=q[3],q[3]*=-1),[q,g==="slate"?1:g==="wood"?2:g==="woodx"?3:0]},Ln=function(g,x,S,I,C,z=0,Z=0){let X=S-x>=360,O=Math.max(2,Math.ceil((S-x)/4)),q=[I,...g===St&&ke.hw>I+.01&&ke.hw<C-.01?[ke.hw]:[],C],D=[],U=(...T)=>{for(let k of T)D.push(...k)},H=T=>[z,T,Z],L=(T,k)=>{let[Y,tt]=Bt(g(T),x+(S-x)*k/O);return[z+Y,T,Z+tt]};for(let T=0;T<O;T++){for(let k=0;k<q.length-1;k++){let[Y,tt]=[q[k],q[k+1]];U(L(Y,T),L(Y,T+1),L(tt,T+1),L(Y,T),L(tt,T+1),L(tt,T))}U(H(C),L(C,T),L(C,T+1)),U(H(I),L(I,T+1),L(I,T))}if(!X)for(let T=0;T<q.length-1;T++){let[k,Y]=[q[T],q[T+1]];U(H(k),L(k,0),L(Y,0),H(k),L(Y,0),H(Y)),U(H(k),L(Y,O),L(k,O),H(k),H(Y),L(Y,O))}let V=new mn;return V.setAttribute("position",new Ie(D,3)),V.computeVertexNormals(),Zi(V,.35)},Ge=function(g,x,S,I,C,z=96){let Z=[],X=(q,D)=>{let U=q%z*360/z,[H,L]=Bt(g(U),U);return[x+H,D,S+L]};for(let q=0;q<z;q++){let D=X(q,I),U=X(q+1,I),H=X(q+1,C),L=X(q,C);Z.push(...D,...U,...H,...D,...H,...L,x,C,S,...L,...H,x,I,S,...U,...D)}let O=new mn;return O.setAttribute("position",new Ie(Z,3)),O.computeVertexNormals(),Zi(O,.35)},Vt=function(g,x,S,I,C,z){let Z=new as(1,1,1,4,1),X=Z.attributes.position,O=at(1,1,1),q=O.attributes.position;for(let D=0;D<q.count;D++){let U=q.getY(D)>0;q.setXYZ(D,q.getX(D)*(U?S:g),U?z:C,q.getZ(D)*(U?I:x))}return Z.dispose(),O.computeVertexNormals(),O},Pt=function(g,x,S,I){let C=[-g/2,S,x/2],z=[g/2,S,x/2],Z=[0,S+I,x/2],X=[-g/2,S,-x/2],O=[g/2,S,-x/2],q=[0,S+I,-x/2],D=[C,z,Z,O,X,q,C,Z,q,C,q,X,z,O,q,z,q,Z,C,X,O,C,O,z].flat(),U=new mn;return U.setAttribute("position",new Ie(D,3)),U.computeVertexNormals(),U},Tt=function(g,x,S,I,C,z,Z,X,O=0,q=0){for(let D of Z.r)Ht(g,re(new Xo(S,D[1],6,X*Math.max(3,Math.ceil((C-I)/X/4)),(C-I)*lt),X,U=>[S+I,D[0]*9+g,U*3.7+1]),x===Qt?en:x,U=>{U.rotation.set(-Math.PI/2,0,(I-90)*lt),U.position.set(O,z+D[0],q)});for(let D=0;D<=X;D++){let U=I+(C-I)*D/X,[H,L]=Bt(S,U);Rt(g,O+H,z,q+L,U,Z)}},Xt=function(g,x,S,I,C){let z=Math.max(3,Math.ceil((I-S)/2.5)),Z=g.length,X=[],O=(U,H)=>{let L=S+(I-S)*U/z,[V,T]=g[H%Z],k=.005*nt(L*.35+H*3,T*9,x),[Y,tt]=Bt(x+V+k,L);return[Y,C+T+k,tt]},q=U=>{let[H,L]=Bt(x,S+(I-S)*U/z);return[H,C+g.reduce((V,T)=>V+T[1],0)/Z,L]};for(let U=0;U<Z;U++){for(let H=0;H<z;H++)X.push(...O(H,U),...O(H+1,U),...O(H+1,U+1),...O(H,U),...O(H+1,U+1),...O(H,U+1));X.push(...q(0),...O(0,U),...O(0,U+1),...q(z),...O(z,U+1),...O(z,U))}let D=new mn;return D.setAttribute("position",new Ie(X,3)),D.computeVertexNormals(),Zi(D,.45)},se=function(g,x,S,I,C){let z=x*(I-S)*lt,Z=Math.max(2,Math.round(z/1.28)),X=(I-S)/Z,O=Math.SQRT2,q=T=>{let k=M(T.map(([Y,tt])=>[Y*O,tt]),4);return k.rotateY(Math.PI/4),k},D=(T,k)=>{let Y=new Es(T,te,k.length);k.forEach((tt,st)=>Y.setMatrixAt(st,tt)),Y.castShadow=Y.receiveShadow=!0,Y.userData.kit=1,Y.frustumCulled=!1,et[g-1].add(Y)},U=(T,k=1)=>{let[Y,tt]=Bt(x,T);return ce([Y,C,tt],[0,T*lt]).multiply(new Ne().makeScale(k,1,k))},H=[],L=[],V=.09/x/lt;for(let T=0;T<=Z;T++)H.push(U(S+X*T));for(let T=0;T<Z;T++){let k=S+X*T+V,Y=S+X*(T+1)-V,tt=Math.max(2,Math.round(x*(Y-k)*lt/.235));Ht(g,Xt([[-.105,-.02],[.105,-.02],[.105,.08],[.082,.11],[-.082,.11],[-.105,.08]],x,k,Y,C),te),Ht(g,Xt([[-.078,.52],[.078,.52],[.082,.55],[.112,.565],[.112,.605],[.088,.63],[-.088,.63],[-.112,.605],[-.112,.565],[-.082,.55]],x,k,Y,C),te);for(let st=0;st<tt;st++){let rt=k+(Y-k)*(st+.5)/tt;L.push(U(rt,1+.05*(J(rt,T,st)-.5)))}}D(q([[0,-.02],[.128,-.02],[.128,.1],[.104,.125],[.104,.6],[.118,.615],[.118,.638],[.142,.655],[.142,.705],[.118,.73],[0,.742]]),H),D(B([[0,.1],[.06,.1],[.06,.135],[.04,.148],[.036,.162],[.052,.19],[.069,.235],[.067,.285],[.048,.345],[.032,.395],[.03,.43],[.045,.442],[.045,.458],[.033,.468],[.058,.485],[.058,.53],[0,.53]],14),L),D(B([[0,.72],[.062,.72],[.062,.745],[.036,.758],[.036,.772],...[...Array(9)].map((T,k)=>{let Y=(-62+152*k/8)*lt;return[Math.max(0,.096*Math.cos(Y)),.858+.096*Math.sin(Y)]})],18),[H[0],H[Z]])},Kn=function(g,x,S){let I=Math.min(.03,Math.min(g,x,S)*.24),C=g/2,z=x/2,Z=S/2,X=[],O=(T,k,Y,tt)=>[[T*(tt===0?C:C-I),k*(tt===1?z:z-I),Y*(tt===2?Z:Z-I)]][0],q=(...T)=>{let k=new W(...T[1]).sub(new W(...T[0])).cross(new W(...T[2]).sub(new W(...T[0]))),Y=[0,1,2].map(tt=>T[0][tt]+T[1][tt]+T[2][tt]);k.x*Y[0]+k.y*Y[1]+k.z*Y[2]<0&&([T[1],T[2]]=[T[2],T[1]]),X.push(...T.flat())},D=(T,k,Y,tt)=>{q(T,k,Y),q(T,Y,tt)};for(let T of[1,-1]){D(O(T,-1,-1,0),O(T,1,-1,0),O(T,1,1,0),O(T,-1,1,0)),D(O(-1,T,-1,1),O(1,T,-1,1),O(1,T,1,1),O(-1,T,1,1)),D(O(-1,-1,T,2),O(1,-1,T,2),O(1,1,T,2),O(-1,1,T,2));for(let k of[1,-1]){D(O(T,k,-1,0),O(T,k,1,0),O(T,k,1,1),O(T,k,-1,1)),D(O(T,-1,k,0),O(T,1,k,0),O(T,1,k,2),O(T,-1,k,2)),D(O(-1,T,k,1),O(1,T,k,1),O(1,T,k,2),O(-1,T,k,2));for(let Y of[1,-1])q(O(T,k,Y,0),O(T,k,Y,1),O(T,k,Y,2))}}let U=[],H=Math.min(g,x,S)>.09?.013:.005,L=g*7+x*13+S*3;for(let T=0;T<X.length;T+=9){let k=[0,3,6].map(rt=>X.slice(T+rt,T+rt+3)),Y=new W(...k[1]).sub(new W(...k[0])).cross(new W(...k[2]).sub(new W(...k[0]))),tt=[Math.abs(Y.x),Math.abs(Y.y),Math.abs(Y.z)],st=tt.indexOf(Math.max(...tt));for(let rt of k){let bt=rt[0]/g+.5,yt=rt[1]/x+.5,Ot=rt[2]/S+.5;U.push(...st===2?[bt,yt]:st===0?[Ot,yt]:[bt,Ot])}}for(let T=0;T<X.length;T+=3){let[k,Y,tt]=X.slice(T,T+3);for(let st=0;st<3;st++)X[T+st]+=H*nt(k*3.1+L+st*5,Y*3.1+st*3,tt*3.1+L)}let V=new mn;return V.setAttribute("position",new Ie(X,3)),V.setAttribute("uv",new Ie(U,2)),V.computeVertexNormals(),V},gi=function(g,x,S,I,C,z,Z,X){if(At){b(),b();return}let O=Bi(x,.12),q=Bi(S,.05),D=Bi(I,.12),U=[O,q,D].map(rt=>rt.toFixed(2)).join("_"),H=g+"|"+U;Le.has(U)||Le.set(U,Kn(O,q,D)),kt.has(H)||kt.set(H,{l:g,key:U,m:[],c:[],t:[],k:[]});let L=new Ne().compose(new W(...C),no.setFromEuler(da.set(z[0],z[1],z[2]||0,"YXZ")),new W(x/O,S/q,I/D));X&&L.premultiply(X);let V=kt.get(H),[T,k]=Ct(vt,L,x,S,I,ft);V.t.push(...T),V.k.push(K||k),V.m.push(L);let Y=b(-.03,.03),tt=b(-.035,.035),st=L.elements;V.c.push(vt[0]==="w"?fs(As||ur[Z]||"beam",st[12],st[13],st[14]).offsetHSL(0,Y*.6,tt*.6):new xe(Z).offsetHSL(0,Y,tt))},dr=function(g,x,S,I,C,z,Z=1){let X=x.map(st=>new W(...st)),O=new W(...C),q=X.length,D=X.map((st,rt)=>{let bt=X[Math.min(q-1,rt+1)].clone().sub(X[Math.max(0,rt-1)]).normalize(),yt=new W().crossVectors(O,bt).normalize(),Ot=new W().crossVectors(bt,yt).normalize(),Nt=(1+.05*Math.sin(rt*2.1+S*40))*(1+(Z-1)*rt/(q-1)),ne=1+(Z-1)*rt/(q-1);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([He,_e])=>st.clone().addScaledVector(yt,He*S/2*Nt).addScaledVector(Ot,_e*I/2*ne))}),U=[],H=[],L=(st,rt,bt,yt,Ot,Nt)=>{for(let ne of[st,rt,bt,st,bt,yt])U.push(ne.x,ne.y,ne.z);H.push(0,Ot,1,Ot,1,Nt,0,Ot,1,Nt,0,Nt)};for(let st=0;st<q-1;st++)for(let rt=0;rt<4;rt++){let bt=(rt+1)%4;L(D[st][rt],D[st][bt],D[st+1][bt],D[st+1][rt],st/(q-1),(st+1)/(q-1))}L(D[0][3],D[0][2],D[0][1],D[0][0],0,.05),L(D[q-1][0],D[q-1][1],D[q-1][2],D[q-1][3],0,.05);let V=new mn,T=U.length/3,k=X.slice(1).reduce((st,rt,bt)=>st+rt.distanceTo(X[bt]),0),Y=Math.floor(J(x[0][0]*3,x[0][1],x[0][2]*5)*4),tt=new Float32Array(T*4);for(let st=0;st<T;st++)tt.set([J(x[0][0],x[0][1],x[0][2]),1-(.375+.0625*(Y+1))+.004,k/3.4,.0545],st*4);return V.setAttribute("position",new Ie(U,3)),V.setAttribute("uv",new Ie(H,2)),V.setAttribute("aT",new Yn(tt,4)),V.setAttribute("aK",new Yn(new Float32Array(T).fill(2),1)),V.computeVertexNormals(),Ht(g,V,pa(!z||ur[z]?"#"+fs(z?z==="#7a4a2c"?"beam":ur[z]:"brace",x[0][0],x[0][1],x[0][2]).getHexString():z))},fr=function(g,x,S,I,C,z,{cx:Z=0,cz:X=0,red:O=.17,ch:q=ke.f1/7,hide:D,n0:U}={}){let H=typeof z=="function"?z:()=>z,L=typeof z=="function"?ke.h:z,V=U||Math.max(1,Math.round((L-C)/q)),T=(L-C)/V;for(let k=0;k<V;k++){let Y=C+k*T,tt=x(Y+T/2),st=tt*(I-S)*lt,rt=[],bt=0;for(I-S<359;bt<st-.22;){let Nt=Fe(cr);rt.push(Nt),bt+=Nt}let yt=st/bt,Ot=0;for(let Nt of rt){let ne=Nt*yt,He=S+(Ot+ne/2)/tt/lt;Ot+=ne;let _e=Math.min(T,H(He)-Y);if(_e<.07||D&&D(He,Y,_e))continue;let Be=Y+_e/2,qe=x(Be),An=(x(Y+_e)-x(Y))/_e,Ut=b(-.012,.028),[de,Xe]=Bt(qe-.055+Ut,He);gi(g,ne-.022,_e-.02,.19,[Z+de,Be,X+Xe],[Math.atan(An)+b(-.014,.014),He*lt+b(-.016,.016),b(-.01,.01)],zi(O))}}},Ji=function(g,x,S,I,C,z,Z,X,{cx:O=0,cz:q=0,red:D=.14,hide:U}={}){let H=Math.max(1,Math.round(x*(I-S)*lt/X));for(let L=0;L<H;L++){let V=S+(I-S)*(L+.5)/H,[T,k]=Bt(x-Z/2,V);U&&U(O+T,q+k)||gi(g,2*x*Math.tan((I-S)*lt/H/2)*.985-.016,z,Z+b(-.02,.03),[O+T*(1+b(-.004,.006)),C+z/2+b(-.006,.008),q+k],[b(-.012,.012),V*lt+b(-.012,.012),b(-.01,.01)],zi(D))}},ut=function(g){let I=[],C=q=>{for(let D=0;D<g.length-1;D++)if(q<=g[D+1][1]+1e-6){let[U,H]=[g[D],g[D+1]];return U[0]+(H[0]-U[0])*(q-U[1])/(H[1]-U[1])}return g.at(-1)[0]},z=g[0][1],Z=g.at(-1)[1],X=(q,D)=>{D%=96;let U=z+(Z-z)*q/30,H=D/96*Math.PI*2,L=Math.cos(H),V=Math.sin(H),T=q===30?.2:1,k=C(U),[Y,tt,st]=ee(k*L,U,k*V),rt=k+T*(.1*nt(L*1.4+5,U*1.1,V*1.4)+(.17+.22*st)*oe(0,.52,tt)-.12+.03*nt(k*L*4,U*4,k*V*4));return[rt*L,U,rt*V]};for(let q=0;q<96;q++){for(let D=0;D<30;D++){let U=X(D,q),H=X(D,q+1),L=X(D+1,q+1),V=X(D+1,q);I.push(...U,...L,...H,...U,...V,...L)}I.push(0,z,0,...X(0,q),...X(0,q+1),0,Z,0,...X(30,q+1),...X(30,q))}let O=new mn;return O.setAttribute("position",new Ie(I,3)),O.computeVertexNormals(),Zi(O,.4)},nn=function(g){let x=ke.h/5.2,S=I=>{if(I=(I%360+360)%360,I<Re[0][0]||I>Re.at(-1)[0])return-1;for(let C=0;C<Re.length-1;C++)if(I<=Re[C+1][0]){let[z,Z]=[Re[C],Re[C+1]];return z[1]+(Z[1]-z[1])*xt((I-z[0])/(Z[0]-z[0]))}return-1};Wt=(I,C)=>{let z=Math.sin(I*lt)*3,Z=Math.cos(I*lt)*3;return Math.min(S(I)*x,g(I)-.42)-C+.42*nt(z*.95+4,C*1.25,Z*.95)+.2*nt(z*2.6,C*2.4+3,Z*2.6)},me=(I,C)=>{let z=Wt(I,C);if(z<-.16)return 0;let Z=Math.sin(I*lt)*3.2,X=Math.cos(I*lt)*3.2,O=oe(-.05,.42,z),[q,D,U]=ee(Z,C,X);return Math.max(0,O*(-.02+(.14+.24*U)*oe(0,.34,D)+.08*nt(Z*.8+5,C*.9,X*.8)+.035*nt(Z*4,C*4,X*4)))}},dn=function(g,x,S=0,I=360){let C=I-S>=360,z=Math.round((I-S)/2.1),Z=Math.max(4,Math.round((x-g)/.13)),X=[],O=(D,U)=>{let H=g+(x-g)*U/Z,L=S+(I-S)*(C?D%z:D)/z,V=Wt(L,H),T=oe(-.1,.4,V),[k,Y]=Bt(St(H)-.24*(1-T)+me(L,H)+.035*T,L);return[k,H,Y]};for(let D=0;D<z;D++){for(let U=0;U<Z;U++){let H=O(D,U),L=O(D+1,U),V=O(D+1,U+1),T=O(D,U+1);U%2?X.push(...H,...L,...V,...H,...V,...T):X.push(...H,...L,...T,...L,...V,...T)}X.push(0,x,0,...O(D,Z),...O(D+1,Z),0,g,0,...O(D+1,0),...O(D,0))}if(!C)for(let[D,U]of[[0,1],[z,-1]])for(let H=0;H<Z;H++){let L=g+(x-g)*H/Z,V=g+(x-g)*(H+1)/Z,T=[0,L,0],k=[0,V,0],Y=O(D,H),tt=O(D,H+1);U>0?X.push(...T,...Y,...tt,...T,...tt,...k):X.push(...T,...tt,...Y,...T,...k,...tt)}let q=new mn;return q.setAttribute("position",new Ie(X,3)),q.computeVertexNormals(),Zi(q,.4)},Gn=function(g,x,S,I,C,z,Z,X){let O=an[g]||(an[g]={v:[],u:[],c:[],t:[]}),q=new xe(X).offsetHSL(0,b(-.03,.03),b(-.035,.035)),D=Math.max(1,Math.ceil((S-x)/5)),U=.011,H=dt.stone(Math.floor(J(x,I,z)*64)).map((Y,tt)=>tt<2?Y+.0015:Y-.003),L=(I+C)/2,V=[[I+U,0,0],[C-U,0,0],[C-U,Z-.03,0],[C-U-.03,Z,.03],[I+U+.03,Z,.03],[I+U,Z-.03,0]],T=(Y,tt,st=0)=>{let[rt,bt,yt]=V[tt],Ot=(U+yt)/rt/lt,Nt=x+Ot+(S-x-2*Ot)*Y/D,[ne,He]=Bt(rt,Nt);return[ne,z-Z+bt,He,st===2?(rt-I)/(C-I):Y/D,st?bt/Z:(rt-I)/(C-I)]},k=(...Y)=>{for(let[tt,st,rt,bt,yt]of Y)O.v.push(tt,st,rt),O.u.push(bt,yt),O.c.push(q.r,q.g,q.b),O.t.push(...H)};for(let Y=0;Y<D;Y++)for(let tt=0;tt<6;tt++){let st=(tt+1)%6,rt=tt===3?0:1;k(T(Y,tt,rt),T(Y+1,tt,rt),T(Y+1,st,rt),T(Y,tt,rt),T(Y+1,st,rt),T(Y,st,rt))}for(let Y=1;Y<5;Y++)k(T(0,0,2),T(0,Y,2),T(0,Y+1,2)),k(T(D,0,2),T(D,Y+1,2),T(D,Y,2))},Dn=function(){for(let g in an){let x=an[g],S=new mn,I=x.v.length/3;S.setAttribute("position",new Ie(x.v,3)),S.setAttribute("uv",new Ie(x.u,2)),S.setAttribute("color",new Ie(x.c,3)),S.setAttribute("aT",new Ie(x.t,4)),S.setAttribute("aK",new Ie(new Float32Array(I),1)),S.computeVertexNormals(),Ht(+g,S,we)}an={}},ei=function(g,x,S,I){Sn=[];let C=.52,z=[];for(let q=-9;q<10;q++)for(let D=-9;D<10;D++)z.push([(q+(D&1)*.5+b(-.26,.26))*C,(D*.87+b(-.24,.24))*C]);let Z=[],X=[];for(let q of z){if(Math.hypot(...q)>x+.4)continue;let D=[...Array(26)].map((Y,tt)=>Bt(x,tt*360/26));for(let Y of z){let tt=Y[0]-q[0],st=Y[1]-q[1],rt=Math.hypot(tt,st);if(!rt||rt>1.7)continue;let bt=tt/rt,yt=st/rt,Ot=(q[0]+Y[0])/2*bt+(q[1]+Y[1])/2*yt-.02,Nt=[];for(let ne=0;ne<D.length;ne++){let He=D[ne],_e=D[(ne+1)%D.length],Be=He[0]*bt+He[1]*yt-Ot,qe=_e[0]*bt+_e[1]*yt-Ot;if(Be<=0&&Nt.push(He),Be*qe<0){let An=Be/(Be-qe);Nt.push([He[0]+(_e[0]-He[0])*An,He[1]+(_e[1]-He[1])*An])}}if(D=Nt,D.length<3)break}if(D.length<3)continue;let U=[D.reduce((Y,tt)=>Y+tt[0],0)/D.length,D.reduce((Y,tt)=>Y+tt[1],0)/D.length];if(!I(...U))continue;for(let Y=0;Y<D.length;Y++){let tt=D[Y],st=D[(Y+1)%D.length],rt=Math.hypot(st[0]-tt[0],st[1]-tt[1]);if(rt<.02)continue;let bt=(st[1]-tt[1])/rt,yt=-(st[0]-tt[0])/rt,Ot=(tt[0]+st[0])/2,Nt=(tt[1]+st[1])/2,ne=(Ot-U[0])*bt+(Nt-U[1])*yt<0?-1:1,He=Math.hypot(Ot,Nt)>x-.03?-.012:.02,_e=[tt[0]+bt*ne*He,tt[1]+yt*ne*He],Be=[st[0]+bt*ne*He,st[1]+yt*ne*He],qe=[(_e[0]+Be[0])/2,(_e[1]+Be[1])/2];Sn.some(An=>Math.hypot(An.M[0]-qe[0],An.M[1]-qe[1])<.035)||Sn.push({A:_e,B:Be,M:qe,L:rt})}let H=S+.045+b(-.012,.012),L=Y=>{V.multiplyScalar(1.32),Y(),V.multiplyScalar(1/1.32)},V=new xe(Fe(io)).offsetHSL(0,0,b(-.03,.03)),T=(...Y)=>{for(let tt of Y)Z.push(...tt),X.push(V.r,V.g,V.b)},k=(Y,tt)=>[U[0]+(Y[0]-U[0])*tt,U[1]+(Y[1]-U[1])*tt];for(let Y=0;Y<D.length;Y++){let tt=D[Y],st=D[(Y+1)%D.length],rt=k(tt,.93),bt=k(st,.93);Math.hypot(tt[0]-st[0],tt[1]-st[1])<1e-4||(T([U[0],H,U[1]],[rt[0],H,rt[1]],[bt[0],H,bt[1]]),L(()=>{T([rt[0],H,rt[1]],[tt[0],H-.02,tt[1]],[st[0],H-.02,st[1]]),T([rt[0],H,rt[1]],[st[0],H-.02,st[1]],[bt[0],H,bt[1]])}),T([tt[0],H-.02,tt[1]],[tt[0],S-.05,tt[1]],[st[0],S-.05,st[1]]),T([tt[0],H-.02,tt[1]],[st[0],S-.05,st[1]],[st[0],H-.02,st[1]]))}}let O=new mn;O.setAttribute("position",new Ie(Z,3)),O.setAttribute("color",new Ie(X,3)),O.computeVertexNormals(),Ht(g,O,Pe)},oi=function(){for(let g of kt.values()){let x=Le.get(g.key),S=new mn;for(let C in x.attributes)S.setAttribute(C,x.attributes[C].clone());S.setAttribute("aT",new Mi(new Float32Array(g.t),4)),S.setAttribute("aK",new Mi(new Float32Array(g.k),1));let I=new Es(S,rn,g.m.length);g.m.forEach((C,z)=>{I.setMatrixAt(z,C),I.setColorAt(z,g.c[z])}),I.castShadow=I.receiveShadow=!0,I.userData.kit=1,I.frustumCulled=!1,et[g.l-1].add(I)}},ui=function(g,x,S,I,C=5,z=.72){let Z=[],X=q=>{let D=q/C,U=Math.sin(Math.PI*Math.min(1,Math.pow(D,z)))*x/2*(D<1?1:0),H=g*D,L=I*D*D;return q===0||q===C?[[0,L,H]]:[[-U,L+S*.35,H],[0,L,H],[U,L+S*.35,H],[0,L-S,H]]};for(let q=0;q<C;q++){let D=X(q),U=X(q+1);for(let H=0;H<4;H++){let L=(H+1)%4;D.length===1?Z.push(...D[0],...U[H],...U[L]):U.length===1?Z.push(...D[L],...D[H],...U[0]):Z.push(...D[H],...U[H],...U[L],...D[H],...U[L],...D[L])}}let O=new mn;return O.setAttribute("position",new Ie(Z,3)),O.computeVertexNormals(),O},bc=function(g,x,S,I,C,z,Z){let X=new wi;X.position.set(x,S,I),X.scale.setScalar(C),et[g-1].add(X),Ht(X,M(Lf,24),If),Ht(X,M([[0,.34],[.268,.34],[.268,.375],[.15,.4],[0,.41]],24),ma),Z(g,ce([x,S,I],[0,z*lt],C).multiply(ce([0,.39,0],[0,0]))),Df(g,x,S,I,.24*C,.24*C,z)},ru=function(g,x,S,I,C,z,Z){let X=new wi;X.position.set(x,S,I),X.rotation.y=z*lt,et[g-1].add(X);let O=ce([x,S,I],[0,z*lt]);Ht(X,at(C-.02,.36,.5),Sc,H=>H.position.y=.18);for(let H of[-1,1])Ht(X,at(C+.08,.1,.07),Sc,L=>L.position.set(0,.37,H*.255)),Ht(X,at(.07,.1,.44),Sc,L=>L.position.set(H*(C/2+.005),.37,0));Ht(X,at(C-.1,.05,.42),ma,H=>H.position.y=.375);let q=Math.max(3,Math.round(C/.27));for(let H of[-1,1])for(let L=0;L<q;L++)$e(g,"leaf",O.clone().multiply(ce([(L-(q-1)/2)*(C-.22)/(q-1),.42,H*.12],[0,H>0?0:Math.PI])).multiply(ce([0,0,0],[-16*lt,0],.72)),Un[0]);let D=.19,U=Math.floor((C-.12)/D);for(let[H,L]of[[-1,0],[0,1],[1,0]]){let V=U-L;for(let T=0;T<V;T++){let k=(T-(V-1)/2)*D,Y=H*.15,tt=.62-.35*(k/C)**2-1.2*Y*Y;$e(g,"stem",O.clone().multiply(ce([k,.4,Y],[0,0],[.8,tt-.4,.8])),"#6f8a35");let st=Z[(Math.abs(2*T-(V-1))/2|0)%2^(H!==0?1:0)];pr(g,O.clone().multiply(ce([k,tt,Y],[H*.42,0,-k*.7])),st[0],st[1])}}},au=function(g){if(Ec[g])return Ec[g];let x=window.TREES[g],S=new Int16Array(ou(x.v)),I=new Uint16Array(ou(x.f)),C=new mn,z=new Float32Array(S.length);for(let k=0;k<S.length;k++)z[k]=S[k]*3.4/32767;C.setAttribute("position",new Yn(z,3)),C.setIndex(new Yn(I,1)),C.computeVertexNormals();let Z=C.toNonIndexed(),X=Z.attributes.position,O=Z.attributes.normal,q=new Float32Array(X.count*3),[D,U,H]=Nf[g].map(k=>new xe(k)),L=new xe("#6a523d"),V=new xe("#9b7e5c"),T=new xe;for(let k=0;k<X.count;k++){let Y=X.getX(k),tt=X.getY(k),st=X.getZ(k),rt=O.getY(k),bt=nt(Y*2.3+4,tt*2.3,st*2.3)*.18;if(k<x.leaf*3){let yt=Math.max(0,Math.min(1,.5+.42*rt+bt+(tt/x.h-.6)*.35));T.copy(D).multiplyScalar(.5).lerp(U,Math.max(0,yt-.35)*(g==="willow"?.3:.45));let Ot=Uf[g];X.setXYZ(k,Y-O.getX(k)*Ot,tt-rt*Ot,st-O.getZ(k)*Ot)}else T.copy(L).lerp(V,Math.max(0,Math.min(1,.45+.3*rt+bt*1.6)));T.toArray(q,k*3)}return Z.setAttribute("color",new Yn(q,3)),Z.userData.keep=1,C.dispose(),Ec[g]=Z},cu=function(g){if(wc[g])return wc[g];let x=Ff[g],S=au(g),I=S.attributes.position,C=window.TREES[g].leaf,z=new W,Z=new W,X=new W,O=new Float32Array(C),q=window.TREES[g].h,D=new Xi,U=0,H=new W,L=yt=>{z.fromBufferAttribute(I,yt*3),Z.fromBufferAttribute(I,yt*3+1),X.fromBufferAttribute(I,yt*3+2),H.crossVectors(Z.clone().sub(z),X.clone().sub(z))};for(let yt=0;yt<C;yt++)L(yt),U+=H.length(),O[yt]=U,D.expandByPoint(z);let V=yt=>(yt.y-D.min.y)/(D.max.y-D.min.y),T=D.getCenter(new W),k=lu[g].map(()=>({m:[],c:[],n:[]})),[Y,tt,st]=x.pal.map(yt=>new xe(yt)),rt=[],bt=(...yt)=>new W(...yt);ue=g.length*977+31;for(let yt=0,Ot=0;Ot<x.n&&yt<x.n*30;yt++){let Nt=b()*U,ne=0,He=C-1;for(;ne<He;){let ht=ne+He>>1;O[ht]<Nt?ne=ht+1:He=ht}if(L(ne),H.normalize(),g!=="willow"&&H.y<-.55&&b()<.75||g==="cedar"&&H.y<-.1&&b()<.7||g==="willow"&&H.y<.45&&Ot>120&&b()<.35||g==="willow"&&Ot<=120&&(H.y<.35||V(z)<.72))continue;let _e=b(),Be=b();_e+Be>1&&(_e=1-_e,Be=1-Be);let qe=z.clone().multiplyScalar(1-_e-Be).addScaledVector(Z,_e).addScaledVector(X,Be),An=x.gap;if(rt.some(ht=>ht.distanceToSquared(qe)<An*An))continue;rt.push(qe.clone()),Ot++;let Ut=g==="willow"?bt(qe.x,0,qe.z).normalize():qe.clone().sub(bt(T.x,g==="cedar"?qe.y-.25:T.y-.25,T.z)).normalize(),de=bt(b(-1,1),b(-1,1),b(-1,1)),Xe=g==="cedar"?bt(Ut.x*.35,1,Ut.z*.35).addScaledVector(de,.38).normalize():H.clone().addScaledVector(Ut,.7).addScaledVector(de,g==="willow"?.3:.62).normalize(),wt=g==="willow"?bt(0,-1,0).addScaledVector(H,Math.max(0,H.y)*.95).addScaledVector(Ut,.12+.5*Math.max(0,H.y)).addScaledVector(de,.1+.12*Math.max(0,H.y)):g==="cedar"?bt(Ut.x,-.16,Ut.z).addScaledVector(de,.45):bt(Ut.x*.7+de.y,-.45+de.x*.75,Ut.z*.7+de.z);wt.addScaledVector(Xe,-wt.dot(Xe)).normalize();let ae=bt().crossVectors(wt,Xe),Kt=b(...x.s),Te=qe.y/q,ct=qe.clone().addScaledVector(H,g==="beech"?.05:.02).addScaledVector(wt,-x.h*Kt*(g==="willow"?.22:.38));if(g==="willow"&&ct.y-x.h*Kt<.42)continue;let qt=H.clone().multiplyScalar(g==="cedar"?.3:.42).addScaledVector(Ut,g==="cedar"?.45:.8).add(bt(0,g==="cedar"?.65:g==="willow"?.35:.1,0)).normalize(),fe=Math.max(0,Math.min(1,.42+.34*qt.y+.74*nt(qe.x*1.9+7,qe.y*1.9,qe.z*1.9)+(Te-.65)*.7+b(-.16,.16)*.45)),Ce=fe<.5?Y.clone().lerp(tt,fe*2):tt.clone().lerp(st,fe*2-1),Gt=nt(qe.x*1.5+13,qe.y*1.5+3,qe.z*1.5)*1.7+b(-.5,.5)*.3;Ce.lerp(new xe(Gt>0?x.warm:x.cool),Math.min(.66,Math.abs(Gt)*.78)),b()<.05&&Ce.lerp(new xe(Fe(x.odd)),.28);let ot=k[Ot%k.length];ot.m.push(new Ne().makeBasis(ae,wt,Xe).scale(bt(Kt,Kt,Kt)).setPosition(ct)),ot.c.push(Ce.multiplyScalar(1.06)),ot.n.push(qt.x,qt.y,qt.z)}return wc[g]=k.map((yt,Ot)=>{let Nt=lu[g][Ot];return Nt.setAttribute("aN",new Mi(new Float32Array(yt.n),3)),{g:Nt,q:yt}})},Bf=function(g){if(Ac[g])return Ac[g];let x=(O,q,D)=>new W(O,q,D),S=Of[g],I=["sh","lo","mi","hi"].map(O=>new xe(S[O])),C={p:[],n:[],d:[],s:[],c:[],wood:[]},z=O=>{O=Math.max(0,Math.min(2.999,O*3));let q=Math.floor(O);return I[q].clone().lerp(I[q+1],O-q)},Z=(O,q,D,U,H,L,V,T)=>{C.p.push(O.x,O.y,O.z),C.n.push(q.x,q.y,q.z),C.d.push(D.x,D.y,D.z),C.s.push(U,H,L,V);let k=z(T);C.c.push(k.r,k.g,k.b)},X=x(-9,12,8).normalize();if(g==="beech"){ue=8101;let O=[[-.12,2.16,.02,.5],[.36,2.02,.22,.4],[-.62,1.92,.18,.42],[.1,1.86,.52,.4],[-.3,1.72,-.48,.42],[.42,1.76,-.36,.4],[-.98,1.56,-.1,.36],[-.62,1.5,.52,.34],[.76,1.6,-.02,.34],[.44,1.44,.56,.32],[-.16,1.42,.7,.3],[-.78,1.38,-.48,.31],[.12,1.36,-.62,.33],[.88,1.3,.3,.25],[-1.16,1.3,.26,.24],[.7,1.26,-.42,.27],[-.12,2.5,-.1,.27],[.2,2.42,.18,.24]],q=x(-.1,1.62,0);for(let[D,U,H,L]of O){let V=x(D,U,H),T=V.clone().sub(q).normalize(),k=Math.round(13+L*26),Y=b(-.07,.07);for(let tt=0;tt<k;tt++){let st=1-2*(tt+.5)/k,rt=tt*2.39996+b(-.4,.4),bt=Math.sqrt(1-st*st),yt=x(Math.cos(rt)*bt,st,Math.sin(rt)*bt);if(yt.dot(T)<-.45)continue;let Ot=V.clone().addScaledVector(yt,L*b(.52,.8)),Nt=yt.clone().multiplyScalar(.8).addScaledVector(T,.45).normalize(),ne=L*b(1.05,1.45),He=.4+.3*Nt.dot(X)+.16*Nt.y+.2*(U-1.7)+Y+b(-.06,.06),_e=b()<.13;Z(Ot,Nt,x(b(-1,1),b(-1,1),b(-1,1)).normalize(),ne,ne,0,_e?3:Math.floor(b(0,3)),He)}if(D===O[0][0])for(let[tt,st,rt]of[[-.1,1.24,.02],[.14,1.3,.14],[-.34,1.3,-.06],[.02,1.34,-.26],[.3,1.3,-.1]])Z(x(tt,st,rt),x(0,-.8,.3).normalize(),x(b(-1,1),b(-1,1),b(-1,1)).normalize(),.44,.44,0,Math.floor(b(0,3)),.03);for(let tt=0;tt<5;tt++)Z(V.clone().addScaledVector(x(b(-1,1),b(-1,1),b(-1,1)),L*.3).addScaledVector(T,-L*.35),T.clone().multiplyScalar(.6).add(x(0,-.6,0)).normalize(),x(b(-1,1),b(-1,1),b(-1,1)).normalize(),L*1.55,L*1.55,0,Math.floor(b(0,3)),b(-.05,.1))}}else{let O=cu(g),q=window.TREES[g].h,D=g==="cedar",U=x(),H=x(),L=x(),V=x(),T=x(),k=[];D&&(O.forEach(({q:Y})=>Y.m.forEach(tt=>{V.setFromMatrixPosition(tt),V.y>q*.86&&k.push(V.clone())})),k.forEach(Y=>T.add(Y)),T.multiplyScalar(1/Math.max(1,k.length))),ue=8200+g.length,O.forEach(({q:Y})=>Y.m.forEach((tt,st)=>{if(b()<(D?.22:.4))return;tt.extractBasis(U,H,L),V.setFromMatrixPosition(tt);let rt=H.clone().normalize();D||(rt.x*=.22,rt.z*=.22,rt.y=-1,rt.normalize());let bt=x(Y.n[st*3],Y.n[st*3+1],Y.n[st*3+2]);if(D){let yt=Math.max(0,Math.min(1,(q*.97-V.y)/(q*.46)));if(V.y>q*.9)return;let Ot=.3+.7*yt,Nt=1-yt;V.x=T.x*Nt+(V.x-T.x*Nt)*Ot,V.z=T.z*Nt+(V.z-T.z*Nt)*Ot,rt.y+=.1+.75*(1-yt)*(1-yt),rt.normalize();let ne=b(.5,.72)*(1.14-.42*V.y/q)*(.44+.56*yt),He=.36+.3*bt.dot(X)+.16*bt.y+.24*(V.y/q-.6)+.16*nt(V.x*2+3,V.y*2.4,V.z*2)+b(-.05,.05);Z(V.clone().addScaledVector(rt,-.1),bt,rt,ne*.92,ne,.5,4+Math.floor(b(0,2)),He)}else{let yt=Math.atan2(V.x-.08,V.z),Ot=V.y/q,Nt=Math.sin(yt*4+.6)*.55+Math.sin(yt*7+2.1)*.45+.35*nt(V.x*2,1,V.z*2);if(Nt<-.12&&Ot<.8||b()<.3)return;let ne=Math.min(b(.62,.95)*(Nt>.2?1.12:.82),V.y-(Nt>.35?.42:.72));if(ne<.3)return;let He=.34+.16*Nt+.26*bt.dot(X)+.12*bt.y+.18*(V.y/q-.55)+.24*nt(V.x*2.2+3,V.y*1.1,V.z*2.2)+b(-.05,.05);Z(V,bt,rt,b(.42,.56),ne,.5,6+Math.floor(b(0,2)),He)}}))}if(g==="cedar"){let O=window.TREES[g].h,q=0,D=0,U=0;cu(g).forEach(({q:H})=>H.m.forEach(L=>{let V=L.elements;V[13]>O*.86&&(q+=V[12],D+=V[14],U++)})),q/=U||1,D/=U||1;for(let[H,L,V,T,k]of[[O*.8,.1,7,.42,.35],[O*.88,.07,6,.34,.55],[O*.945,.045,5,.26,.85],[O*1,.025,4,.17,1.5]])for(let Y=0;Y<V;Y++){let tt=Y*6.283/V+H*3,st=x(Math.sin(tt)*.8,.45,Math.cos(tt)*.8).normalize(),rt=x(Math.sin(tt),k,Math.cos(tt)).normalize();Z(x(q+Math.sin(tt)*L,H,D+Math.cos(tt)*L),st,rt,T*.72,T,.5,4+Y%2,.46+.3*st.dot(X)+b(-.05,.05))}for(let[H,L,V]of[[O*.9,.48,.22],[O*1,.46,.14]])for(let T of[.5,2.6,4.7])Z(x(q,H,D),x(Math.sin(T)*.8,.5,Math.cos(T)*.8).normalize(),x(Math.sin(T)*.05,1,Math.cos(T)*.05).normalize(),V,L,.5,5,.62)}if(g!=="beech"){let O=window.TREES[g].h;for(let q=0;q<(g==="cedar"?46:30);q++){let D=(q+.5)/(g==="cedar"?46:30),U=q*2.4,H=g==="cedar"?1.05+D*(O-1.45):1.95+D*.75,L=g==="cedar"?.5*(1-D)+.02:.22*Math.sin(Math.PI*(.25+.6*D)),V=g==="cedar"?x(Math.sin(U),-.25,Math.cos(U)).normalize():x(0,-1,0);Z(x(Math.sin(U)*L,H,Math.cos(U)*L),x(Math.sin(U)*.7,-.6,Math.cos(U)*.7).normalize(),V,g==="cedar"?.62*(1-.62*D):.46,g==="cedar"?.62*(1-.55*D):.55,.3,g==="cedar"?4+q%2:6+q%2,b(-.03,.1))}}return Ac[g]=C},Cc=function(g,x,S,I,C,z,Z,X,O){pt(()=>{ue=O;let q=[],D=[],U=new xe("#66503b"),H=new xe("#947757"),L=(k,Y,tt)=>new W(k,Y,tt),V=L(0,1,0);for(let k=0;k<Z;k++){let Y=(360*k/Z+b(-16,16))*lt,tt=b(-.35,.35),st=z*b(.78,1.12),rt=C*b(.34,.46),bt=6,yt=_e=>{let Be=_e/bt,qe=C*.55+(st-C*.55)*Be,An=Y+tt*Be*Be;return L(x+Math.sin(An)*qe,S+C*.95*Math.pow(1-Be,2.1)-.03*Be*Be+.012*Math.sin(Be*9+k),I+Math.cos(An)*qe)},Ot=[];for(let _e=0;_e<=bt;_e++){let Be=yt(_e),qe=yt(Math.min(bt,_e+1)).sub(yt(Math.max(0,_e-1))).normalize(),An=L().crossVectors(qe,V).normalize(),Ut=L().crossVectors(An,qe),de=rt*(1-.8*_e/bt);Ot.push([...Array(6)].map((Xe,wt)=>{let ae=wt*Math.PI/3;return Be.clone().addScaledVector(An,Math.cos(ae)*de).addScaledVector(Ut,Math.sin(ae)*de*.8)}))}let Nt=(..._e)=>{for(let Be of _e){q.push(Be.x,Be.y,Be.z);let qe=U.clone().lerp(H,Math.max(0,Math.min(1,(Be.y-S)/(C*1.2)+.35)));D.push(qe.r,qe.g,qe.b)}};for(let _e=0;_e<bt;_e++)for(let Be=0;Be<6;Be++){let qe=(Be+1)%6;Nt(Ot[_e][Be],Ot[_e+1][Be],Ot[_e+1][qe]),Nt(Ot[_e][Be],Ot[_e+1][qe],Ot[_e][qe])}let ne=yt(0),He=yt(bt);for(let _e=0;_e<6;_e++){let Be=(_e+1)%6;Nt(ne,Ot[0][_e],Ot[0][Be]),Nt(He,Ot[bt][Be],Ot[bt][_e])}}let T=new mn;T.setAttribute("position",new Ie(q,3)),T.setAttribute("color",new Ie(D,3)),T.computeVertexNormals(),Ht(g,Zi(T,.7),uu);for(let k=0;k<46;k++){let Y=b(0,360)*lt,tt=C*.7+(z*1.05-C*.7)*Math.pow(b(),.8),st=x+Math.sin(Y)*tt,rt=I+Math.cos(Y)*tt,bt=b(.026,.052);nt(st*3+5,1,rt*3)<-.12||$e(g,"pad"+Math.floor(b(0,2)),new Ne().compose(L(st,S+.004,rt),new Zn().setFromAxisAngle(V,b(0,6)),L(bt,bt*.55,bt*1.2)),Fe(["#77853f","#5f7638","#8f9b4c","#6a7f3c"]))}for(let k=0;k<9;k++){let Y=(k*40+b(-15,15))*lt,tt=C+(z-C)*b(.15,.9),st=x+Math.sin(Y)*tt,rt=I+Math.cos(Y)*tt;for(let bt=0,yt=4+Math.floor(b(0,3)),Ot=b(0,360);bt<yt;bt++)$e(g,"grass",new Ne().makeTranslation(st,S-.01,rt).multiply(ce([0,0,0],[0,(Ot+bt*360/yt+b(-16,16))*lt])).multiply(ce([0,0,.01],[-b(48,80)*lt,0],b(.38,.72))),Fe(["#6f9440","#88a84c","#5c8440"]))}for(let k=0;k<10;k++){let Y=b(0,360)*lt,tt=C+(z*1.5-C)*b();$e(g,"lf",new Ne().makeTranslation(x+Math.sin(Y)*tt,S+.022,I+Math.cos(Y)*tt).multiply(ce([0,0,0],[b(-.25,.25),b(0,6),b(-.2,.2)],b(.45,.75))),Fe(X))}})},Vf=function(g){let S=[],I=(T,k,Y)=>{let[tt,st]=Bt(T,k);return[tt,Y,st]},C=T=>T%288*360/288,z=T=>.075+.055*Math.max(0,nt(T*.16,3,0)*1.6)+.085*J(Math.round(T/1.25)%288,2,5),Z=[[-.16,0],[-.045,-.004],[.012,-.024],[.034,-.055]];for(let T=0;T<288;T++){let k=C(T),Y=C(T+1),tt=(st,rt)=>st<4?I(g+qs(rt)+Z[st][0],rt,Z[st][1]):st===4?I(g+qs(rt)+.022,rt,-z(rt)):I(g+qs(rt)-.1,rt,-z(rt)+.02);S.push(0,0,0,...tt(0,k),...tt(0,Y));for(let st=0;st<5;st++)S.push(...tt(st,k),...tt(st+1,k),...tt(st+1,Y),...tt(st,k),...tt(st+1,Y),...tt(st,Y));S.push(0,-.05,0,...tt(5,Y),...tt(5,k))}let X=new mn;X.setAttribute("position",new Ie(S,3)),X.computeVertexNormals(),Ht(1,Zi(X,.8),un);let O=20,q=[],D=(T,k)=>{let Y=C(T),tt=xi(Y),st=tt*lt,rt=.03+(oo-.02)*k/O,bt=.045*Math.sin(3*st+1)+.03*Math.sin(7*st+2)+.016*Math.sin(13*st),yt=(tt>14+rt*14&&tt<57-rt*12?.115:0)-(tt>-118-rt*12&&tt<-70+rt*12?.1:0),Ot=rt+bt+yt,[Nt,ne]=Bt(4.4,Y),He=Ot<.15?-.035:Ot<.335?-.01:Ot<.43?.03:Ot<.61?-.02:.05;return I(g+qs(Y)-.055+He+.03*nt(Nt*2.4,rt*7,ne*2.4)+.022*nt(Nt*6,rt*12,ne*6)+.05*k/O,Y,-rt)};for(let T=0;T<288;T++){for(let k=0;k<O;k++){let Y=D(T,k),tt=D(T+1,k),st=D(T+1,k+1),rt=D(T,k+1);q.push(...Y,...rt,...st,...Y,...st,...tt)}q.push(0,-.03,0,...D(T,0),...D(T+1,0),0,-oo-.01,0,...D(T+1,O),...D(T,O))}X=new mn,X.setAttribute("position",new Ie(q,3)),X.computeVertexNormals(),Ht(1,Zi(X,.55),Hf);let U=g+.2,H=.44,L=.3,V=[[0,0],[U-.05,0],[U-.035,-.004],[U-.022,-.028],[U-.004,-.03],[U+.01,-.012]];for(let T=1;T<=12;T++){let k=T/12*Math.PI/2;V.push([U+.01+(H-.01)*Math.sin(k),-.012-(L-.012)*(1-Math.cos(k))])}V.push([U+H-.004,-L-.022],[U+H+.03,-L-.034],[U+H+.042,-L-.052],[U+H+.042,-ao+.035],[U+H+.028,-ao+.01],[U+H+.004,-ao],[0,-ao]),Ht(1,Zi(new Qs(V.slice().reverse().map(T=>new zt(...T)),144),.42),kf,T=>T.position.y=-oo),_.value=g-.05,Ue.position.y=-oo-ao,G.value=4.65/(U+H+.04),e()},Gf=function(g){pt(()=>{ue=7719;for(let x=0;x<34;x++){let S=x*360/34+b(-5,5),I=-b(.2,.7),C=b(.035,.085)*(I<-.5?1.35:1),[z,Z]=Bt(g+qs(S)-.055,S);$e(1,"rock",new Ne().compose(new W(z,I,Z),new Zn().setFromEuler(new Ui(b(-.4,.4),S*lt+b(-.4,.4),b(-.5,.5))),new W(C*1.5,C*.85,C*.95)),Fe(["#a79a83","#8c8576","#b9a888","#7b756b"]))}for(let x=0;x<46;x++){let S=b(0,360)+20*Math.sin(x),[I,C]=Bt(g+qs(S)+b(0,.16),S),z=b(.012,.034);$e(1,x%5?"crumb":"rock",new Ne().compose(new W(I,-oo+z*.35,C),new Zn().setFromAxisAngle(new W(0,1,0),b(0,6)),new W(z*1.3,z*.8,z)),Fe(["#5c422d","#7a5a3c","#8c8576","#4a3424"]))}})},Wf=function({Rs:g}){pt(()=>{ue=62011;let x=Math.max(ke.r0,St(.45))+.03,S=Math.max(g,Math.min(ke.rt,4.4))+.5,I=[],C=(L,V,T)=>new W(L,V,T),z=L=>L>-71&&L<11.5,Z=L=>z(L)?g+.06:x+me(L,.05),X=S-.24,O=(L,V,T,k,Y,tt=1,st=0)=>{let[rt,bt]=Bt(V,L);I.push({x:rt,z:bt,cell:T,w:k,hh:Y,tint:tt,lean:st,n:C(rt/V*.42,1,bt/V*.42).normalize()})},q=[[60,.62,.36],[29,.5,.3],[-113,.6,.34],[-138,.62,.62],[128,.62,.68]].map(([L,V,T])=>[...Bt(Math.max(ke.r0,St(.45))+.02+V,L),T]),D=[...Array(14)].map((L,V)=>{let T=V/13;return[...Bt(3.45+1.2*T,17+7*Math.sin(T*2.6)+3*T),.24-.03*T]}),U=(L,V,T=0)=>q.every(k=>Math.hypot(L-k[0],V-k[1])>k[2]+T)&&D.every(k=>Math.hypot(L-k[0],V-k[1])>k[2]+T*.4);for(let L=0;L<760;L++){let V=b(-180,180),T=Z(V),k=T+(X-T)*Math.pow(b(),.85),[Y,tt]=Bt(k,V),st=.55*nt(Y*1.25+4,1,tt*1.25)+.3*nt(Y*3.1,2,tt*3.1+7),rt=1-Math.min(1,(k-T)/.55),bt=Math.min(1,(X-k)/.4);if(st+.42*rt-.2*(1-bt)<.02||!U(Y,tt,.05))continue;let yt=(.24+.26*rt+.18*Math.max(0,st))*(.58+.42*bt)*b(.8,1.25),Ot=b(),Nt=nt(Y*.9+9,3,tt*.9);O(V,k,Ot<.42?Nt>0?1:0:Ot<.74?Nt>0?0:1:Ot<.88?2:3,yt*b(1.35,1.75),yt*(Ot>.74&&Ot<.88?1.45:1),1+b(-.09,.09))}let H=[[45,.3,5,.78,2,.4],[52,.66,10,.46,2,.24],[38,.74,7,.4,1,.05],[73,.28,11,.8,2,.32],[81,.6,6,.62,2,.3],[92,.34,4,.92,2,.4],[103,.7,10,.46,2,.24],[112,.28,8,1,2,.26],[148,.32,8,1.02,2,.3],[156,.7,6,.56,2,.28],[168,.34,5,.84,2,.4],[181,.62,7,.52,2,.3],[-168,.34,4,.94,2,.46],[-155,.66,11,.62,2,.28],[-124,.26,8,.98,1,.05],[-101,.36,6,.7,2,.32],[-91,.74,10,.46,2,.24],[-82,.34,4,.88,2,.36],[-74.5,.42,5,.62,1,.05],[-63,.15,11,.52,1,.04],[-50,.17,10,.4,1,.05],[-38,.16,3,.32,2,.16],[-27,.17,7,.42,1,.05],[-14,.15,3,.32,2,.16],[-4,.17,10,.42,1,.05],[66,.95,3,.3,2,.16],[120,.92,3,.32,2,.16],[-146,1,3,.32,2,.16],[88,.92,9,.3,1,.04],[-70.5,.34,9,.36,1,.03],[139,.34,9,.42,1,.05],[-106,.86,9,.3,1,.04],[23.5,.16,9,.34,1,.03],[56,.22,9,.4,1,.03]];for(let[L,V,T,k,Y,tt]of H)for(let st=0;st<Y;st++){let rt=L+(Y>1?(st-(Y-1)/2)*tt/3.8/lt*1.05:0)+b(-.4,.4),bt=Math.min(X-.05,Z(rt)+V+(Y>1?b(-.5,.5)*tt:0)),[yt,Ot]=Bt(bt,rt);if(!U(yt,Ot,T===4||T===5?.02:-.04))continue;let Nt=k*b(.84,1.12),ne={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98,3:1.5}[T]||1;if(O(rt,bt,T,Nt*ne,Nt,1+b(-.05,.05),b(-.1,.1)),T!==3)for(let He=0;He<3;He++){let _e=rt+b(-1,1)*3.2,Be=Math.min(X,bt+b(.02,.2));O(_e,Be,b()<.5?0:1,b(.34,.46),b(.2,.29),1+b(-.08,.08))}}if(ye&&Gf(S),ye)for(let L=-180;L<180;L+=b(1.5,2.9)){if(L>19&&L<29||nt(L*.09,1,4)<-.42)continue;let V=S+qs(L)-b(.03,.11),T=b(.1,.19)*(1+.5*Math.max(0,nt(L*.12,7,1)));O(L,V,b()<.12?3:b()<.6?0:1,T*b(1.4,1.9),T,1+b(-.08,.08))}du(I,1,.004)})},du=function(g,x,S){let I=g.length,C=hu.clone(),z=new Es(C,gr,I),Z=new Float32Array(I*3),X=new Float32Array(I*4),O=new Ne,q=new xe;g.forEach((D,U)=>{z.setMatrixAt(U,O.makeTranslation(D.x,S,D.z)),D.n.toArray(Z,U*3),X.set([D.w,D.hh,D.lean,(D.cell+1)*(b()<.5?-1:1)],U*4);let H=nt(D.x*.8+3,5,D.z*.8)*.5;z.setColorAt(U,q.setRGB(D.tint*(1.06+.1*H),D.tint*1.06,D.tint*(1.02-.1*H)))}),C.setAttribute("aN",new Mi(Z,3)),C.setAttribute("aS",new Mi(X,4)),z.customDepthMaterial=Pc,z.castShadow=z.receiveShadow=!0,z.frustumCulled=!1,z.name="meadow",et[x-1].add(z)},Xf=function({h:g}){pt(()=>{ue=5150;let x=new Ne().makeTranslation(-.47,ke.f1,-.4).multiply(new Ne().makeRotationZ(-8*lt)).multiply(new Ne().makeRotationY(-24*lt)),S=[],I=(D,U,H)=>new W(D,U,H),C=.89,z=.79,Z=(D,U)=>{let H=I(D,0,U).applyMatrix4(x),L=I(D,1,U).applyMatrix4(x);return H.lerp(L,(g+.015-H.y)/(L.y-H.y))},X=(D,U)=>D<0?Z(C+U,-z-D):D<2*C?Z(C-D,-z-U):Z(-C-U,-z+(D-2*C)),O=(D,U,H,L,V,T=0)=>{let k=X(D,U),Y=xi(Math.atan2(k.x,k.z)/lt),tt=Z(0,0),st=I(k.x-tt.x,0,k.z-tt.z).normalize();Y<108&&Y>-149||Math.hypot(k.x,k.z)>ke.rt-.62||ye&&H>3&&Mt.some(rt=>Math.hypot(k.x-rt[0],k.z-rt[1])<rt[2]*.3)||S.push({x:k.x,z:k.z,cell:H,w:L*V,hh:L,tint:1+b(-.05,.05),lean:T,n:I(st.x*.5,1,st.z*.5).normalize()})},q={4:1.12,5:1.16,6:.92,7:.95,8:.74,9:1.5,10:1,11:.98};for(let[D,U,H,L]of qf)if(O(D,U,H,L*b(.95,1.06),q[H],b(-.06,.06)),H<6||H===8)for(let V=0;V<2;V++)O(D+b(-.2,.2),U+b(.05,.12),b()<.5?0:1,b(.15,.22),1.6);for(let D=0;D<84;D++){let U=b(-1,2.6),H=Math.pow(b(),1.3)*.66;O(U,H+.03,b()<.16?3:b()<.22?2:b()<.55?0:1,(.27-.2*H)*b(.8,1.25),b(1.35,1.7))}S.length&&du(S,4,g+.012)})},Zf=function(){for(let g of rs.values()){let x=new Es(Bn[g.k],Yf,g.m.length);g.m.forEach((S,I)=>{x.setMatrixAt(I,S),x.setColorAt(I,g.c[I])}),x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,x.name="plants",et[g.l-1].add(x)}},_r=function(g,x,S,I,C){let Z=new Ne,X=U=>new W(...U),O=(U,H,L)=>{let T=X(g.at(U,H,L)),k=X(g.at(U+.02,H,L)).sub(T).normalize(),Y=X(g.at(U,H+.02,L)).sub(T).normalize(),tt=k.clone().cross(Y).normalize();return Y.copy(tt).cross(k),Z.clone().makeBasis(k,Y,tt).setPosition(T)},q=(U,H,L,V,T)=>{if(J(L*3.7+U.k,V*5.1,2)>(U.fl||.1))return;let k=ue,Y=1+Math.floor(J(L,V,5)*3);for(let tt=0;tt<Y;tt++){let st=J(L,V,tt+9)*360,rt=tt?.13:0,bt=L+Math.sin(st*lt)*rt,yt=V+Math.cos(st*lt)*rt;if(!U.ok(bt,yt))continue;let Ot=(tt?.92:1.18)*(1-.25*T),Nt=J(L*2,V*3,1)<.28,ne=O(bt,yt,.135).multiply(ce([0,0,0],[Math.PI/2-b(.05,.45),0,b(-.3,.3)])).multiply(ce([0,0,0],[0,b(0,6)],Ot));for(let He=0;He<5;He++)$e(H,"pet",ne.clone().multiply(ce([0,0,0],[0,He*72*lt])).multiply(ce([0,0,.012],[-.22,0])),Nt?"#f0e3cf":Fe(["#dfa0a2","#d78f95","#e6b1ae"]));$e(H,"crumb",ne.clone().multiply(ce([0,.016,0],[0,0],[.03,.02,.03])),"#e3b850")}if(T<.9){let tt=J(L,V,20)*360,st=L+Math.sin(tt*lt)*.17,rt=V+Math.abs(Math.cos(tt*lt))*.17;U.ok(st,rt)&&$e(H,"crumb",O(st,rt,.12).multiply(ce([0,0,0],[0,0],[.028,.04,.028])),"#c9808a")}ue=k},D=(U,H,L,V,T)=>{let k=X(g.at(U,H,0)),Y=b()<.5?-1:1,tt=Math.round(V/.105);for(let st=0;st<tt;st++){L+=b(-.34,.34)-L*.16;let rt=U+Math.sin(L)*.105,bt=H+Math.cos(L)*.105;if(!g.ok(rt,bt))break;let yt=X(g.at(rt,bt,0)),Ot=yt.clone().sub(k),Nt=Ot.length(),ne=st/tt,He=(T?.72:1.15)*(1-.5*ne),_e=g.l(bt);$e(_e,"vine",new Ne().compose(k,new Zn().setFromUnitVectors(new W(0,1,0),Ot.normalize()),new W(He,Nt*1.12,He)),"#6a4a30");let Be=.62+.75*nt(rt*1.1+g.k,bt*1.1,g.k)+(T?.12:0),qe=Be>.95||st>tt-3?2:Be>.3||st%2?1:0;for(let An=0;An<qe;An++){Y=-Y;let Ut=rt+Y*b(.03,.12),de=bt+b(-.03,.07);if(!g.ok(Ut,de))continue;let Xe=b(.72,1.12)*(1-.38*ne),wt=ne>.72&&b()<.6;$e(_e,"ivy",O(Ut,de,.036+b(0,.045)).multiply(ce([0,.05,0],[0,0,Y*b(.05,.75)])).multiply(ce([0,0,0],[-b(.1,.42),b(-.25,.25)],Xe)),Fe(wt?Kf:Jf))}qe&&bt>g.y0+.25&&q(g,_e,rt,bt,ne),T<2&&st>1&&b()<(T?.1:.2)&&D(rt,bt,L+(b()<.5?-1:1)*b(.7,1.25),(V-st*.105)*b(.35,.62)+.25,T+1),U=rt,H=bt,k=yt}};D(x,S,C??b(-.2,.2),I,0)},$f=function({f1:g,f2:x,h:S,Rs:I}){let C=ye?.085:.02,z=L=>{let V=xi(L);return V>-148&&V<-98?x+(S-x)*(Math.floor((-98-V)/50*8)+1)/9-.22:V>97||V<-98?S-.2:g-.2},Z=ke.rw,X={k:3,y0:0,fl:.11,l:L=>L<g?1:3,at:(L,V,T)=>{let k=L/Z/lt,[Y,tt]=Bt(St(V)+Math.max(C,me(k,V)+(Wt(k,V)>-.1?.07:0))+T,k);return[Y,V,tt]},ok:(L,V)=>{let T=L/Z/lt,k=xi(T);return V<z(T)&&V>.03&&(k>17||k<-101)}};for(let[L,V]of[[72,3],[47,2],[116,5.2],[150,3.4],[171,6],[201,4.4],[232,5]])_r(X,L*lt*Z,.05,V*(L>97?S/5.2:g/2.2));let O=L=>{let V=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70];for(let T=0;T<8;T++)if(L>=V[T+1])return Math.min(7,T+1)*g/7;return 0},q={k:11,y0:0,fl:.24,l:()=>2,at:(L,V,T)=>{let[k,Y]=Bt(I+(ye?.07:.02)+T,L/I/lt);return[k,V,Y]},ok:(L,V)=>{let T=L/I/lt;return T>-68.5&&T<4&&V<Math.min(O(T-1.5),O(T+1.5))-.2}};_r(q,-58*lt*I,.04,2.6),_r(q,-31*lt*I,.04,1.3);let[D,U]=Bt(1,97),H={k:23,y0:g,fl:.16,l:()=>3,at:(L,V,T)=>{let k=(ye?.155:.03)+T;return[D*L-U*k,V,U*L+D*k]},ok:(L,V)=>L>1.02&&L<St(V)-.1&&V>g&&V<S-.2};for(let[L,V]of[[1.22,3.3],[1.62,2.7],[2.3,2.4],[2.85,3]])_r(H,L,g+.06,V*(S-g)/3);pt(()=>{ue=2024;let L=ke.ht*.57,V=new Ne().makeTranslation(-.47,g,-.4).multiply(new Ne().makeRotationZ(-8*lt)).multiply(new Ne().makeRotationY(-24*lt)),T=V.clone().invert(),k=yt=>.82+.07*(yt+.3)/(L+.3),Y=(yt,Ot,Nt)=>Math.max(0,1-((yt-Ot)/Nt)**2),tt=yt=>-U*yt[0]+D*yt[2],st={k:31,y0:.1,fl:.045,l:()=>4,at:(yt,Ot,Nt)=>new W(k(Ot)+.018+Nt+.085*Math.max(Y(Ot,L*.54,.17),Y(Ot,.1,.2)),Ot,-yt).applyMatrix4(V).toArray(),ok:(yt,Ot)=>{if(yt<-.6||yt>.6||Ot<.12||Ot>L-.2)return!1;let Nt=st.at(yt,Ot,0);return tt(Nt)>(ye?.21:.08)||Nt[1]>S+.1}},rt={...H,k:29,fl:.07,ok:(yt,Ot)=>{if(yt>St(Ot)-.1||Ot<g+.05||Ot>S-.2)return!1;let Nt=new W(...H.at(yt,Ot,0)).applyMatrix4(T);return Nt.x>k(Nt.y)+.1||Nt.z<-.9}},bt=yt=>{let Ot=.58;for(;Ot>-.58&&!st.ok(Ot,yt);)Ot-=.02;return Ot-.05};for(let[yt,Ot,Nt,ne]of[[1.26,.1,2.3,-.7],[1.55,1.45,1.6,-1.35]])_r(rt,yt,g+Ot*(S-g)/3,Nt,ne);for(let[yt,Ot,Nt]of[[.3,3,-.25],[1.45,1.9,-1.05],[2.45,1,-.9]]){let ne=yt*L/3.76;_r(st,bt(ne),ne,Ot,Nt)}})},Qf=function({px:g,pz:x,ex:S,ez:I,f1:C,f2:z,h:Z,rp:X,Rs:O,SR:q,reach:D,n:U,ri:H}){let L=(wt,ae,Kt)=>new Ne().makeTranslation(wt,ae,Kt),V=(wt,ae,Kt,Te=5,ct=1)=>{gn=!0;let qt=new xe(Fe(jf));Kt*=1.15;for(let fe=0;fe<Te*4+4;fe++){let Ce=fe<4,Gt=b(0,360),ot=Kt*(Ce?fe?b(.25,.62):0:Math.sqrt(b(.12,.98))),ht=Kt*(Ce?b(.46,.62):b(.17,.3)*(1.3-.6*ot/Kt)),_t=Ce?0:Math.max(0,Kt*.12*(1-ot/Kt));$e(wt,Ce?"moss"+fe%3:"crumb",ae.clone().multiply(ce([Math.sin(Gt*lt)*ot*ct,_t,Math.cos(Gt*lt)*ot],[Ce?0:b(0,3),Gt*lt],Ce?[ht*1.2,ht*.46,ht]:ht)),qt.clone().offsetHSL(b(-.012,.012),0,b(-.035,.045)))}gn=!1},T=(wt,ae,Kt,Te,ct=1)=>{let qt=5+Math.floor(b(0,4));Tn(qt,b(0,360),fe=>$e(wt,"grass",L(ae,Kt-.01,Te).multiply(ce([0,0,0],[0,(fe+b(-14,14))*lt])).multiply(ce([0,0,.012],[-b(52,82)*lt,0],ct*b(.65,1.1))),Fe(fu)))},k=(wt,ae,Kt,Te,ct=1,qt)=>{let fe=L(ae,Kt,Te);if(Tn(7,b(0,360),Ce=>$e(wt,"weed",fe.clone().multiply(ce([0,0,0],[0,Ce*lt])).multiply(ce([0,.005,.015],[-b(16,34)*lt,0],ct*b(.8,1.1))),Fe(fu))),qt)for(let[Ce,Gt]of[[b(0,360),.26],[b(0,360),.19]].slice(0,qt)){let[ot,ht]=Bt(.05,Ce);$e(wt,"stem",fe.clone().multiply(ce([ot*ct,0,ht*ct],[0,0],[.7*ct,Gt*ct,.7*ct])),"#7d9440"),$e(wt,"bead",fe.clone().multiply(ce([ot*ct,(Gt+.01)*ct,ht*ct],[0,0],[.045*ct,.026*ct,.045*ct])),"#e0b23c"),$e(wt,"bead",fe.clone().multiply(ce([ot*ct,(Gt+.028)*ct,ht*ct],[0,0],[.026*ct,.018*ct,.026*ct])),"#ecc75a")}},Y=Math.max(ke.r0,St(.45))+.02,tt=Math.max(O,Math.min(ke.rt,4.4))+.5,st=[[60,.62],[29,.5],[-113,.6],[-138,.62],[128,.62]].map(([wt,ae])=>Bt(Y+ae,wt)),rt=(wt,ae,Kt,Te)=>Kt.every(ct=>Math.hypot(wt-ct[0],ae-ct[1])>Te);for(let wt=0;wt<46;wt++){let ae=b(-180,180),Kt=ae>-73&&ae<13,Te=wt%3!==0,ct=Kt?O+.1:Y+.1,qt=tt-.34,fe=Te?Math.min(qt,ct+b(0,.12)):ct+(qt-ct)*b();if(qt<ct||ae>4&&ae<21)continue;let[Ce,Gt]=Bt(Te&&!Kt?fe+me(ae,.05):fe,ae);rt(Ce,Gt,st,.55)&&(wt%5===1?k(1,Ce,0,Gt,b(.85,1.15),wt%2+1):T(1,Ce,0,Gt,b(.7,1.1)*(Te?1.1:.8)))}for(let wt of[-160,-128,-97,22,38,83,104,142,168]){let[ae,Kt]=Bt(Y+.03+me(wt,.05),wt);V(1,L(ae,.01,Kt).multiply(ce([0,0,0],[0,wt*lt])),b(.12,.19),6,1.5)}for(let wt of[-66,-44,-17]){let[ae,Kt]=Bt(O+.07,wt);V(2,L(ae,.01,Kt).multiply(ce([0,0,0],[0,wt*lt])),.11,5,1.5)}pt(()=>{for(let[wt,ae,Kt]of[[47,.1,.13],[76,.14,.2],[83,.3,.11],[101,.16,.17],[112,.12,.24],[118,.34,.12],[151,.14,.15],[178,.12,.2],[186,.32,.11],[200,.14,.25],[209,.36,.13],[238,.16,.18],[262,.2,.15],[-88,.3,.2],[-79,.55,.12]]){let[Te,ct]=Bt(Y+me(wt,.05)+ae,wt);rt(Te,ct,st,.4+Kt)&&$e(1,"rock",ce([Te,Kt*.22,ct],[b(-.2,.2),b(0,6)],[Kt*1.25,Kt*.72,Kt]),Fe(["#a99c7a","#9a8a68","#b3a684","#94704e"]))}}),pt(()=>{for(let[wt,ae,Kt]of[[-67.5,.1,.33],[-64,.36,.24],[-60.5,.06,.22],[-49,.08,.26],[-45.5,.02,.17],[-14,.06,.22],[-9.5,.02,.14]]){let[Te,ct]=Bt(O+.01,wt);$e(2,"rock",ce([Te,ae,ct],[b(-.3,.3),wt*lt+b(-.4,.4)],[Kt*1.2,Kt*.92,Kt*.62]),Fe(["#a99c7a","#9a8a68","#b3a684"]))}});let bt=ye?.055:0,yt=(wt,ae,Kt,Te=St(ae)+Math.max(bt,me(wt,ae)+.02),ct=ae<C?1:3)=>{let[qt,fe]=Bt(Te,wt);V(ct,L(qt,ae,fe).multiply(ce([0,0,0],[0,wt*lt])).multiply(ce([0,0,0],[Math.PI/2,0])),Kt*.62,6,3.4)},Ot=C/7;for(let[wt,ae,Kt]of[[33,2,.09],[58,3,.1],[88,1,.11],[108,3,.1],[134,2,.13],[141,5,.1],[162,1,.12],[183,3,.12],[190,6,.1],[214,2,.14],[222,4,.11],[243,2,.13],[250,5,.12],[256,3,.14]])yt(wt,Ot*ae,Kt);for(let[wt,ae]of[[-62,.45],[-48,.3],[-24,.22]])yt(wt,C*ae,.09,O+bt,2);let Nt=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],ne=ye?.012:0;for(let[wt,ae,Kt]of[[0,1,"m"],[1,0,"t"],[2,1,"m"],[3,0,"m"],[4,1,"t"],[5,0,"t"],[6,1,"m"],[7,0,"m"]]){let Te=C*Math.min(1,(wt+1)/7)+ne,ct=ae?Nt[wt+1]+1.6:Nt[wt+1]+2.2,qt=ae?O-.08:St(Te)+.12,[fe,Ce]=Bt(qt,ct);Kt==="m"?V(2,L(fe,Te,Ce),.1,5):T(2,fe,Te,Ce,.58)}let He=(wt,ae,Kt,Te,ct,qt,fe)=>{let[Ce,Gt]=Bt(Te,ct);V(wt,L(ae+Ce,qt,Kt+Gt).multiply(ce([0,0,0],[0,ct*lt])),fe,7,1.5);let[ot,ht]=Bt(Te+(wt===2?.1:.155),ct+b(-1,1));V(wt,L(ae+ot,qt-.1,Kt+ht).multiply(ce([0,0,0],[0,ct*lt])).multiply(ce([0,0,0],[Math.PI/2,0])),fe*.62,3,1.5)};for(let wt of[-41,-12,8,31,69])He(2,0,0,St(C)+.02,wt,C+(ye?.04:0),b(.1,.14));for(let wt of[100,133,147,176,204])He(3,0,0,ke.rt-.06,wt,Z+(ye?.045:0),b(.1,.15));for(let wt of[-120,-82,-20,14,38])He(3,g,x,X-.12,wt,z+(ye?.035:0),b(.1,.14));let _e=Bt(St(C)-.72,78),Be=C+(ye?.045:0),qe=(wt,ae)=>{let[Kt,Te]=Bt(1,97);return[Kt*wt-Te*ae,Te*wt+Kt*ae]};for(let[wt,ae,Kt]of[[1.05,.24,"t"],[1.95,.26,"b"],[2.55,.24,"t"]]){let[Te,ct]=qe(wt,ae);Math.hypot(Te-_e[0],ct-_e[1])>.42&&(Kt==="b"?k(2,Te,Be,ct,.75,1):T(2,Te,Be,ct,.75))}for(let wt of[1.4,2.75]){let[ae,Kt]=qe(wt,.2);V(2,L(ae,Be,Kt),.13,6,1.4)}for(let[wt,ae]of[[2.72,22],[2.7,44],[2.74,63],[1.75,58],[1.9,84],[2.3,33]]){let[Kt,Te]=Bt(wt*St(C)/3.13,ae);Math.hypot(Kt-S,Te-I)<q(0)+.12||Math.hypot(Kt-_e[0],Te-_e[1])<.5||(wt>2.6?T(2,Kt,Be,Te,.55):V(2,L(Kt,Be-.012,Te),.075,4,1.3))}pt(()=>{if(!ye)return;let[wt,ae]=Bt(1,97),Kt=new W(-9,12,8).normalize(),Te=(_t,Dt,pe)=>{if(Dt<Z&&_t*-ae+pe*wt>0==0*-ae+-1*wt>0&&Math.hypot(_t,pe)<St(Math.min(Dt,Z))||Math.hypot(_t+.42,pe+.4)<1&&Dt<ke.ht||Math.hypot(_t-g,pe-x)<X&&Dt>z-.9&&Dt<z)return 1;let Me=Math.hypot(_t-S,pe-I);for(let ve=0;ve<U;ve++)if(Dt<C+H*(ve+1)&&Me<q(ve))return 1;let ze=Math.hypot(_t-_e[0],pe-_e[1]);return Dt>C+.75&&Dt<Z&&ze<.95?.8:0},ct=[];for(let _t of[22,48])for(let Dt=0;Dt<360;Dt+=45)ct.push(new W(Math.sin(Dt*lt)*Math.cos(_t*lt),Math.sin(_t*lt),Math.cos(Dt*lt)*Math.cos(_t*lt)));let qt=(_t,Dt,pe)=>{let Me=0;for(let ze=.1;ze<4.6&&(Me=Math.max(Me,Te(_t+pe.x*ze,C+.05+pe.y*ze,Dt+pe.z*ze)),Me!==1);ze+=.14);return Me},fe=[],Ce=.046;for(let _t of Sn){let Dt=Math.max(1,Math.round(_t.L/Ce));for(let pe=0;pe<=Dt;pe++){let Me=pe/Dt,ze=_t.A[0]+(_t.B[0]-_t.A[0])*Me,ve=_t.A[1]+(_t.B[1]-_t.A[1])*Me,Je=(bn,zn)=>Math.pow(1-Math.min(1,Math.max(0,bn)/zn),1.4),Ve=.45*qt(ze,ve,Kt)+.55*ct.reduce((bn,zn)=>bn+qt(ze,ve,zn),0)/ct.length,tn=Math.abs(-ze*ae+ve*wt)-.2,on=Math.hypot(ze-_e[0],ve-_e[1]),Pn=Math.abs(Me-.5)*2,Nn=Math.max(Je(tn,.55),Je(Math.hypot(ze-S,ve-I)-q(0),.42),.85*Je(St(C)-.31-Math.hypot(ze,ve),.36),.9*Je(on-.4,.35),.55*Je(Math.abs(on-.95),.22))+.16*Pn**3;fe.push({x:ze,z:ve,dx:(_t.B[0]-_t.A[0])/_t.L,dz:(_t.B[1]-_t.A[1])/_t.L,v:.95*Ve+.8*Nn+.42*nt(ze*1.2+4,2,ve*1.2+8)+.22*nt(ze*3.6+1,5,ve*3.6)})}}let Gt=fe.map(_t=>_t.v).sort((_t,Dt)=>_t-Dt),ot=Gt[Math.floor(fe.length/3)],ht=Gt[Math.floor(fe.length*.96)];window.seam=[fe.length,fe.filter(_t=>_t.v>ot).length];for(let _t of fe){if(_t.v<=ot)continue;let Dt=Math.min(1,(_t.v-ot)/(ht-ot)),pe=Math.atan2(_t.dx,_t.dz),Me=new xe("#93a44c").lerp(new xe("#58753f"),Math.min(1,.15+.75*Dt+.35*nt(_t.x*1.6,1,_t.z*1.6))),ze=(Je,Ve,tn,on,Pn,Nn,bn)=>$e(2,Je,ce([_t.x+_t.dx*tn-_t.dz*Ve,Nn,_t.z+_t.dz*tn+_t.dx*Ve],[0,pe+b(-.35,.35)],[on,bn,Pn]),Me.clone().offsetHSL(b(-.012,.012),0,b(-.03,.035))),ve=.028+.052*Dt*Dt+.014*Dt;ze("pad"+Math.floor(b(0,2)),b(-.008,.008)*(1+2*Dt),0,ve*b(.8,1.22),.046*b(.95,1.3)+.018*Dt,C+.028+.012*Dt,.024+.03*Dt);for(let Je=0,Ve=Dt>.3?(Dt-.22)*3.1:0;Je<Ve;Je++){if(b()>.72)continue;let tn=b()<.5?-1:1,on=b()*b()*(.05+.17*Dt),Pn=(1-on*3.2)*(.62+.5*Dt);ze("pad"+Math.floor(b(0,2)),tn*(ve*.75+on),b(-.03,.03),b(.032,.054)*Pn,b(.038,.066)*Pn,C+.041,b(.02,.034)*Pn)}b()<.08+.16*Dt&&ze("crumb",(b()<.5?-1:1)*(ve+b(.01,.05+.1*Dt)),b(-.02,.02),b(.012,.02),b(.012,.02),C+.05,.012)}});for(let[wt,ae,Kt]of[[0,30,"t"],[0,78,"m"],[1,-6,"m"],[2,52,"t"],[2,12,"m"],[3,70,"m"],[3,24,"t"]]){if(wt>=U-1)continue;let Te=Kt==="t"?q(wt+1)+.09:q(wt)-.05;if(Te>D(ae)-.05)continue;let[ct,qt]=Bt(Te,ae),fe=C+H*(wt+1)+ne;Kt==="t"?T(3,S+ct,fe,I+qt,.52):V(3,L(S+ct,fe,I+qt).multiply(ce([0,0,0],[0,ae*lt])),.085,5,1.4)}let An=X/1.7,Ut=[[Bt(.92*An,-48),.34],[Bt(.9*An,-142),.6]].map(([wt,ae])=>[g+wt[0],x+wt[1],ae]).concat([[-1.69,-.58,.66],[-.4,-.4,1.25]]),de=(wt,ae)=>Ut.every(Kt=>Math.hypot(wt-Kt[0],ae-Kt[1])>Kt[2]);for(let[wt,ae,Kt]of[[1.22,-100,0],[1.25,-75,1],[1.2,-15,0],[1.25,8,0],[.55,-85,0],[1.2,62,0],[.62,25,1]]){let[Te,ct]=Bt(wt*An,ae);de(g+Te,x+ct)&&(Kt?k(3,g+Te,z+.01,x+ct,.85,2):T(3,g+Te,z+.01,x+ct,.8))}for(let[wt,ae]of[[0,"m"],[2,"t"],[4,"m"],[5,"t"],[7,"m"]]){let Kt=z+(Z-z)*(wt+1)/9+ne,Te=-98-50*(wt+1)/8+1.6,[ct,qt]=Bt(ae==="t"?1.55:St(Kt)-.32,Te);de(ct,qt)&&(ae==="t"?T(3,ct,Kt,qt,.5):V(3,L(ct,Kt,qt),.1,5,1.3))}let Xe=[121,155,189].map(wt=>Bt(St(Z)-.62,wt));for(let wt=0;wt<17;wt++){let ae=b(103,206),Kt=wt%2?St(Z)-b(.36,.46):b(1.75,St(Z)-.7),[Te,ct]=Bt(Kt,ae);!rt(Te,ct,Xe,.4)||!de(Te,ct)||(wt%5===2?k(3,Te,Z+.015,ct,.95,wt%3?1:2):T(3,Te,Z+.015,ct,b(.7,1)))}},va=function(g,x=0){let S=g.attributes.position,I=new Float32Array(S.count*3),C=new xe(x?"#c2b493":"#a0977a"),z=new xe("#7f8d40"),Z=new xe;if(x){let X=new xe("#8a6242"),O=new xe("#b08a60"),q=new Float32Array(S.count*3);for(let D=0;D<S.count;D++){let U=S.getX(D),H=S.getY(D),L=S.getZ(D),[V,T,k]=ee(U,H,L),Y=nt(U*.7+11,H*1.3,L*.7)+.3*nt(U*3,H*4,L*3),tt=nt(U*1.5+2,H*1.1,L*1.5+6)+.35*nt(U*5,H*5,L*5);Z.copy(C).offsetHSL(.02*(k-.5),.02,.12*(k-.45)).multiplyScalar(1.02),Z.toArray(I,D*3),q[D*3]=Math.max(0,Math.min(1,(tt+.1)*1.25)),q[D*3+1]=Math.max(0,Math.min(1,.42+Y*.95)),q[D*3+2]=oe(0,.36,T)}return g.setAttribute("aW",new Yn(q,3)),g.setAttribute("color",new Yn(I,3)),g}for(let X=0;X<S.count;X+=3){let O=(S.getX(X)+S.getX(X+1)+S.getX(X+2))/3,q=(S.getY(X)+S.getY(X+1)+S.getY(X+2))/3,D=(S.getZ(X)+S.getZ(X+1)+S.getZ(X+2))/3,U=nt(O*1.5+2,q*1.1,D*1.5+6)+.35*nt(O*5,q*5,D*5);if(Z.copy(C),x&&Z.lerp(tp,Math.max(0,Math.min(.8,(nt(O*.8+11,q*1.6,D*.8)+.4*nt(O*3,q*4,D*3)+.1)*1.7))),Z.lerp(z,Math.max(0,Math.min(x?.7:.85,(U-(x?.22:.12))*2.6))).offsetHSL(0,0,.03*nt(O*6,q*6,D*6)),x){let[H,L,V]=ee(O,q,D);Z.offsetHSL(.015*(V-.5),-.03*V,.1*(V-.45)),Z.multiplyScalar(.42+.72*oe(.02,.26,L))}for(let H=0;H<3;H++)Z.toArray(I,(X+H)*3)}return g.setAttribute("color",new Yn(I,3)),g},np=function({px:g,pz:x,ex:S,ez:I,f1:C,f2:z,h:Z,rp:X,Rs:O,SR:q,reach:D,n:U,ri:H}){pt(()=>{ue=4711;let L=(ot,ht,_t)=>new W(ot,ht,_t),V=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],T=C/7,k=X/1.7,Y=L(-9,12,8).normalize(),tt=Bt(St(C)-.72,78),st=Bt(.92*k,-48),rt=Bt(.9*k,-142),bt=8,yt=ot=>ot>-148&&ot<-98?z+(Z-z)*(Math.min(7,Math.floor((-98-ot)/50*8))+1)/9:ot>97||ot<-98?Z:C,Ot=ot=>{if(ot>=11||ot<=-70)return 0;for(let ht=0;ht<8;ht++)if(ot>=V[ht+1])return Math.min(7,ht+1)*T;return 0},Nt=Math.hypot,ne=(ot,ht,_t)=>{if(ht<0)return 1;let Dt=Nt(ot,_t),pe=xi(Math.atan2(ot,_t)/lt);if(ht<Z&&Dt<St(ht)-.03&&ht<yt(pe)||ht<C&&Dt<O-.03&&ht<Ot(pe))return 1;let Me=Nt(ot-g,_t-x);if(ht<z&&ht>C*.4&&Me<(ht>z-.42?X-.03:.55+(X-.7)*Math.max(0,(ht-C*.4)/(z-C*.4))))return 1;let ze=Nt(ot-S,_t-I);if(ht>C&&ht<z){for(let ve=0;ve<U;ve++)if(ht<C+H*(ve+1)&&ze<q(ve)-.03)return 1}if(ht>C&&ht<C+3.8&&Nt(ot+.47-.14*(ht-C),_t+.4)<.92||ht>C+6.4&&ht<C+7.6&&Nt(ot-.5,_t+.4)<1.25||ht>C&&ht<z+3.1&&Nt(ot+1.69,_t+.58)<(ht>z+1.8?.75:.46))return 1;if(Ic){let ve=Nt(ot-g-st[0],(ht-z-1.5)*1.1,_t-x-st[1]);if(ve<.92*k||(ve=Nt(ot-g-rt[0],_t-x-rt[1]),ht>z+1&&ht<z+2.9&&ve<.95*k*(z+3.1-ht)/2.1)||ht>C+.8&&ht<Z&&Nt(ot-tt[0],_t-tt[1])<.95)return .8}return 0},He=[];for(let[ot,ht]of[[20,5],[52,4]])for(let _t=0;_t<ht;_t++){let Dt=(_t+.4)*360/ht;He.push(L(Math.sin(Dt*lt)*Math.cos(ot*lt),Math.sin(ot*lt),Math.cos(Dt*lt)*Math.cos(ot*lt)))}let _e=(ot,ht)=>{let _t=0;for(let Dt=.12;Dt<4.4&&(_t=Math.max(_t,ne(ot.x+ht.x*Dt,ot.y+ht.y*Dt,ot.z+ht.z*Dt)),_t!==1);Dt+=.21);return _t},Be=(ot,ht)=>{let _t=ot.clone().addScaledVector(ht,.07),Dt=0,pe=0;for(let Me of He)ht.dot(Me)>.1&&(Dt+=_e(_t,Me),pe++);return .5*(ht.dot(Y)<=.02?1:_e(_t,Y))+.5*(pe?Dt/pe:1)},qe=(ot,ht)=>Math.pow(1-Math.min(1,Math.max(0,ot)/ht),1.4),An=L(0,1,0),Ut={},de=(ot,ht,_t,{w0:Dt=.026,w1:pe=.05,ln:Me=.048,flat:ze=1,pre:ve=0,lean:Je=0,spill:Ve=1,drape:tn=0}={})=>{let on=tn?.45:1;for(let Ye of ht)Ye.v=.62*Ye.wet+.4*on*nt(Ye.p.x*1.25+4,Ye.p.y*1.25+2,Ye.p.z*1.25+8)+.2*on*nt(Ye.p.x*3.7,Ye.p.y*3.7,Ye.p.z*3.7+5);if(ve){let Ye=ht.map(cn=>cn.v).sort((cn,mt)=>cn-mt)[Math.floor(ht.length*ve)];ht=ht.filter(cn=>cn.v>=Ye),_t/=1-ve}for(let Ye of ht)Ye.v+=1*Be(Ye.p,Ye.n);let Pn=ht.map(Ye=>Ye.v).sort((Ye,cn)=>Ye-cn),Nn=Pn[Math.floor(Pn.length*(1-_t))],bn=Pn[Math.floor(Pn.length*.985)],zn=0;for(let Ye of ht){if(Ye.v<=Nn)continue;zn++;let cn=Math.min(1,(Ye.v-Nn)/Math.max(.08,bn-Nn)),mt=Ye.n.clone().cross(Ye.d).normalize(),Yt=new xe("#93a44c").lerp(new xe("#58753f"),Math.max(0,Math.min(1,.12+.7*cn+.35*nt(Ye.p.x*1.6,Ye.p.y,Ye.p.z*1.6)))),jt=(Fn,Wn,Rn,Xn,vn,li,Ri,En=Ye.n,Ci=Ye.p)=>{let Hi=Ci.clone().addScaledVector(mt,Wn).addScaledVector(Ye.d,Rn).addScaledVector(En,li),ki=b(-.35,.35),Pi=Ye.d.clone().multiplyScalar(Math.cos(ki)).addScaledVector(mt,Math.sin(ki)),ya=En.clone().cross(Pi).normalize();$e(Ye.l,Fn,new Ne().makeBasis(ya.multiplyScalar(Xn),En.clone().multiplyScalar(Ri),Pi.multiplyScalar(vn)).setPosition(Hi),Yt.clone().offsetHSL(b(-.012,.012),0,b(-.03,.035)))},Ze=()=>"pad"+Math.floor(b(0,2)),_n=Dt+pe*cn*cn+.012*cn;jt(Ze(),Je*_n*.45+b(-.008,.008)*(1+2*cn),0,_n*b(.8,1.22),Me*b(.95,1.3)+.016*cn,0,(.02+.03*cn)*ze);for(let Fn=0,Wn=cn>.35?(cn-.25)*2.6*Ve:0;Fn<Wn;Fn++){if(b()>.7)continue;let Rn=Je||(b()<.5?-1:1),Xn=b()*b()*(.05+.16*cn),vn=(1-Xn*3.2)*(.62+.5*cn);jt(Ze(),Rn*(_n*.8+Xn),b(-.03,.03),b(.032,.054)*vn,b(.038,.066)*vn,-.002,b(.02,.034)*vn*ze)}if(b()<.06+.12*cn&&jt("crumb",(Je||(b()<.5?-1:1))*(_n+b(.01,.12)),b(-.02,.02),b(.012,.02),b(.012,.02),.004,.012),tn&&cn>.4&&b()<.55){let Fn=L(Ye.p.x-Ye.c[0],0,Ye.p.z-Ye.c[1]).normalize(),Wn=Ye.p.clone().addScaledVector(Fn,Ye.lip);for(let Rn=0;Rn<2;Rn++){let Xn=b(.03,.05+.1*cn);jt(Ze(),0,b(-.03,.03),b(.034,.052),b(.03,.05),.004,.024,Fn,Wn.clone().addScaledVector(An,-Xn))}}}Ut[ot]=[ht.length,zn]},Xe=.052,wt=(ot,ht,_t,Dt,pe,{cx:Me=0,cz:ze=0,N:ve,l:Je,step:Ve=Xe}={})=>{let tn=[],on=Math.max(1,Math.round((typeof ot=="function"?ot(ht):ot)*(_t-ht)*lt/Ve));for(let Pn=0;Pn<=on;Pn++){let Nn=ht+(_t-ht)*Pn/on,bn=typeof ot=="function"?ot(Nn):ot,[zn,Ye]=Bt(bn,Nn),cn=pe(Nn,Me+zn,ze+Ye);if(cn===null)continue;let mt=Bt(1,Nn);tn.push({p:L(Me+zn,typeof Dt=="function"?Dt(Nn):Dt,ze+Ye),d:L(mt[1],0,-mt[0]),n:ve==="out"?L(mt[0],0,mt[1]):An.clone(),wet:cn,l:Je,a:Nn})}return tn},ae=(ot,ht,_t,Dt,pe,Me)=>{let ze=[],ve=Bt(1,ot),Je=Math.max(1,Math.round((_t-ht)/Xe));if(_t<=ht)return ze;for(let Ve=0;Ve<=Je;Ve++){let tn=ht+(_t-ht)*Ve/Je,on=pe(tn,ve[0]*tn,ve[1]*tn);on!==null&&ze.push({p:L(ve[0]*tn,Dt,ve[1]*tn),d:L(ve[0],0,ve[1]),n:An.clone(),wet:on,l:Me,a:ot})}return ze},Kt=ye?.017:.004,Te=Math.max(ke.r0,St(.45))+.03;de("foot",wt(ot=>ot>-70&&ot<11?O+.055:Te+me(ot,.05),-180,179,.012,ot=>.75+.25*oe(0,.6,Wt(ot,.1)),{l:1,step:.07}),.5,{lean:0,w1:.075,ln:.062});let ct=[];for(let ot=0;ot<6;ot++){let ht=C*(ot+1)/7+Kt;ct.push(...ae(V[ot+1]+1.75,St(ht)+.07,O-.04,ht,_t=>.85+.15*qe(_t-St(ht),.4),2)),ct.push(...wt(St(ht)+.062,V[ot+1]+1.9,V[ot]-.5,ht,_t=>.8+.2*qe((_t-V[ot+1])*lt*St(ht),.3),{l:2}))}ct.push(...wt(O-.45,-69,-53,C+Kt,()=>.35,{l:2})),de("stair",ct,.6);let qt=(ot,ht)=>Nt(ot-g,ht-x)<X-.1||ht<I-.72;ct=[];for(let ot=0;ot<U-1;ot++)ct.push(...wt(q(ot+1)+.066,-180,180,C+H*(ot+1)+Kt,(ht,_t,Dt)=>qt(_t,Dt)||q(ot+1)+.1>D(ht)?null:.7+.3*qe(Nt(_t-g,Dt-x)-X+.05,.35),{cx:S,cz:I,l:3}));de("round",ct,.42,{w1:.04}),ct=[];for(let ot=0;ot<7;ot++){let ht=z+(Z-z)*(ot+1)/9+Kt,_t=-98-50*(ot+1)/8+2.1;ct.push(...ae(_t,.95,St(ht)-.24,ht,(Dt,pe,Me)=>Nt(pe+1.69,Me+.58)<.6||Nt(pe+.47-.3,Me+.4)<1?null:.7+.2*qe(Nt(pe+1.69,Me+.58)-.6,.4),3))}de("back",ct,.55),ct=[];let fe=(Z-C)/Math.round((Z-C)/T),Ce=(ot,ht,_t,Dt,pe)=>wt(Me=>St(ot)+.03,ht,_t,ot,Me=>Wt(Me,ot)>-.06||!pe(xi(Me))?null:.95*oe(1.5,0,ot)+.45*qe(yt(xi(Me))-.15-ot,.35)+.55*oe(-.55,-.06,Wt(Me,ot)),{N:"out",l:Dt,step:.1});for(let ot=1;ot<7;ot++)ct.push(...Ce(ot*T,13,290,1,ht=>ht>13||ht<-72));for(let ot=0;C+ot*fe<Z-.3;ot++)ct.push(...Ce(C+ot*fe,99,261,3,ht=>C+ot*fe<yt(ht)-.22));for(let ot=1;ot<7;ot++)ct.push(...wt(O+.03,-69,10,ot*T,ht=>ot*T>Ot(ht)-.2?null:.95*oe(1.5,0,ot*T)+.4*qe(Ot(ht)-.15-ot*T,.3),{N:"out",l:2,step:.1}));de("joint",ct,.15,{w0:.02,w1:.026,ln:.08,flat:.75,pre:.45,spill:.5});let Gt=(ot,ht,_t)=>ot.map(Dt=>({...Dt,c:ht,lip:_t}));if(de("copeA",Gt(wt(St(C)+.03,-50,96,C+.045,()=>.3,{l:2}),[0,0],.082),.2,{w0:.03,w1:.07,drape:1}),de("copeB",Gt(wt(ke.rt-.02,99,211,Z+.05,()=>.3,{l:3}),[0,0],.102),.3,{w0:.03,w1:.07,drape:1}),de("copeC",Gt(wt(X-.05,-178,180,z+.043,(ot,ht,_t)=>Nt(ht,_t)<St(z)+.05||Nt(ht-S,_t-I)<q(U-1)+.1?null:.3,{cx:g,cz:x,l:3}),[g,x],.1),.34,{w0:.03,w1:.07,drape:1}),Mt.length){let ot=Z+.017,ht=new xe("#8fa246"),_t=new xe("#577a3c"),Dt=(Me,ze,ve,Je,Ve,tn,on)=>$e(3,"pad"+Math.floor(b(0,2)),new Ne().compose(L(Me,ze,ve),new Zn().setFromAxisAngle(An,on),L(Je,tn,Ve)),ht.clone().lerp(_t,Math.max(0,Math.min(1,.35+.5*nt(Me*1.7,1,ve*1.7)+b(-.15,.15))))),pe=(Me,ze,ve)=>{for(let Je=0,Ve=4+Math.floor(b(0,3)),tn=b(0,360);Je<Ve;Je++)$e(3,"grass",new Ne().makeTranslation(Me,ot-.01,ze).multiply(ce([0,0,0],[0,(tn+Je*360/Ve+b(-16,16))*lt])).multiply(ce([0,0,.01],[-b(50,80)*lt,0],ve*b(.6,1.05))),Fe(["#6f9440","#88a84c","#5c8440"]))};Mt.forEach(([Me,ze,ve,Je,Ve],tn)=>{let on=Math.cos(Ve),Pn=Math.sin(Ve),Nn=(bn,zn)=>[Me+bn*on+zn*Pn,ze-bn*Pn+zn*on];for(let[bn,zn]of[[ve,(Ye,cn)=>[Ye,cn*(Je/2+.012)]],[Je,(Ye,cn)=>[cn*(ve/2+.012),Ye]]])for(let Ye of[-1,1])for(let cn=-bn/2;cn<=bn/2;cn+=.052){let[mt,Yt]=Nn(...zn(cn+b(-.012,.012),Ye)),jt=.5+.5*nt(mt*3.4+3,2,Yt*3.4)+b(-.1,.1);if(jt<.54)continue;let Ze=.62+1.5*(jt-.54);Dt(mt,ot,Yt,b(.032,.056)*Ze,b(.038,.064)*Ze,b(.02,.034)*Ze,Ve+(bn===ve?Math.PI/2:0)+b(-.4,.4))}if(b()<.52){let[bn,zn]=Nn((b()<.5?-1:1)*(ve/2+.03),(b()<.5?-1:1)*(Je/2+.02));pe(bn,zn,b(.42,.66))}})}window.mossLog=Ut})},ip=function(g){let{px:x,pz:S,f1:I,f2:C,h:z,rp:Z,Rs:X}=g;rs=new Map;let O=Z/1.7;{let[U,H]=Bt(.92*O,-48),L=Rc(3,"beech",x+U,C-.05,S+H,.9*Math.min(1.1,O),12);Cc(3,x+U,C+.012,S+H,.2,.46,7,["#b3a548","#9bb04c","#c08a3c","#7d9a42"],3301)}{let[U,H]=Bt(.9*O,-142),L=x+U,V=S+H,T=.44;Ht(3,M([[0,C-.05],[T-.05,C-.05],[T-.05,C+.27],[0,C+.27]],24),Qe,k=>k.position.set(L,0,V)),Ht(3,M([[0,C+.2],[T-.14,C+.2],[T-.14,C+.3],[0,C+.31]],20),ma,k=>k.position.set(L,0,V)),ye&&(Ji(3,T,0,360,C+.01,.155,.2,.32,{cx:L,cz:V}),Ji(3,T+.02,14,374,C+.165,.155,.24,.34,{cx:L,cz:V})),Rc(3,"cedar",L,C+.24,V,.86*Math.min(1.1,O),25),Cc(3,L,C+.3,V,.15,.29,6,["#58885a","#8aa65a","#6f7f45"],3302)}{let[U,H]=Bt(St(I)-.72,78),L=.4;ye&&Ji(2,L,0,360,I+.02,.15,.18,.3,{cx:U,cz:H}),Ht(2,M([[0,I-.03],[L-.08,I-.03],[L-.08,I+.12],[0,I+.14]],20),ma,V=>V.position.set(U,0,H)),Rc(2,"willow",U,I+.06,H,Math.max(.7,Math.min(1.25,(z-I+.12)/2.98)),-20),Cc(2,U,I+.128,H,.16,.31,6,["#c0c660","#d8cc70","#95a648"],3303)}let q=(U,H,L,V,T)=>{let[k,Y]=Lc(U,H);bc(1,k,0,Y,L,V,T)},D=Math.max(ke.r0,St(.45))+.02;q(60,D+.62,1.1,0,(U,H)=>{ni(U,H,"leaf",8,1,22),ni(U,H,"leaf",8,.85,48,22.5),Tn(3,60,L=>{let[V,T]=Bt(.13,L);Mc(U,H.clone().multiply(ce([V,0,T],[0,L*lt])).multiply(ce([0,0,0],[9*lt,0])),.92)}),Mc(U,H,1.08)}),q(29,D+.5,.78,0,(U,H)=>{ni(U,H,"leaf",8,.8,38);let L=(V,T,k,Y)=>{let[tt,st]=Bt(V,Y),rt=H.clone().multiply(ce([tt,T,st],[0,Y*lt])).multiply(ce([0,0,0],[k*lt,0],1.25));$e(U,"stem",H.clone().multiply(ce([tt*.4,0,st*.4],[0,Y*lt])).multiply(ce([0,0,0],[k*.6*lt,0],[1,T+.02,1])),"#6f8a35"),pr(U,rt,...pu)};L(0,.27,0,0),Tn(6,0,V=>L(.14,.2,34,V))}),q(-113,D+.6,.95,0,(U,H)=>{ni(U,H,"leaf",8,.85,32),ni(U,H,"leaf",8,.8,56,22.5),Mc(U,H,.95)});{let[U,H]=Lc(-138,D+.62);ru(1,U,0,H,1,-138,[mu,gu])}{let[U,H]=Lc(128,D+.62);ru(1,U,0,H,1.15,128,[pu,mu])}{let[U,H]=Bt(X-.34,-57);bc(2,U,I+.005,H,.86,0,(L,V)=>{ni(L,V,"blade",6,1,56),ni(L,V,"blade",6,.85,74,30),Tn(6,0,T=>{let[k,Y]=Bt(.05,T);su(L,V.clone().multiply(ce([k,0,Y],[0,T*lt])).multiply(ce([0,0,0],[15*lt,0])),.85,.46)}),Tn(3,30,T=>{su(L,V.clone().multiply(ce([0,0,0],[0,T*lt])).multiply(ce([0,0,.02],[5*lt,0])),.85,.62)})})}for(let U of[121,155,189]){let[H,L]=Bt(St(z)-.62,U);bc(3,H,z+.012,L,.82,U,(V,T)=>{ni(V,T,"leaf",8,.9,30);let k=(Y,tt,st,rt)=>{let[bt,yt]=Bt(Y,rt);$e(V,"stem",T.clone().multiply(ce([bt*.4,0,yt*.4],[0,rt*lt])).multiply(ce([0,0,0],[st*.6*lt,0],[1,tt+.02,1])),"#6f8a35"),pr(V,T.clone().multiply(ce([bt,tt,yt],[0,rt*lt])).multiply(ce([0,0,0],[st*lt,0],1.25)),...gu)};k(0,.3,0,0),Tn(6,0,Y=>k(.14,.22,34,Y))})}$f({f1:I,f2:C,h:z,Rs:X}),Jn=!0,Qf(g),Jn=!1,np(g),Wf(g),Xf(g),Zf()},_u=function(){ue=7,kt=new Map;let g=ye?"#8c8a72":null;In.color.set(g||"#c9b08c"),We.color.set(g||"#b7b58f"),Qe.color.set(g||"#a9b6ae"),ln.color.set(ye?"#f3e7c8":"#ecdfc2"),Mt.length=0;for(let Ut of et)Ut.traverse(de=>{de.isInstancedMesh?(de.dispose(),de.userData.kit&&de.geometry.dispose()):de.geometry&&!de.geometry.userData.keep&&de.geometry.dispose()}),Ut.clear();let{f1:x,f2:S,h:I,rp:C,ht:z}=ke,Z=ke.r0+.85,X=[11,4.2,-2.6,-21.4,-29.2,-37,-44.6,-52,-70],O=ye?.036:0;Ht(1,Ln(St,0,360,0,x),In);let q=Math.max(Z,Math.min(ke.rt,4.4))+.5;le.scale.set(q,1,q),le.position.y=-.275,le.material=Oe,le.visible=!ye,ye?Vf(q):(Ue.position.y=-.55,G.value=1);for(let Ut=0;Ut<8;Ut++)Ht(2,Ln(()=>Z,X[Ut+1],X[Ut],0,x*Math.min(1,(Ut+1)/7)+(Ut>5?-.004:0)-O),We);se(2,St(x)-.16,12,86,x+.03);let D=St(x)-.05,[U,H]=Bt(D,-83),L=5,V=(S-x)/(L+1);ye?(Ht(3,va(ut([[.55,x*.3],[.85,x*.8],[1,x+.2],[C-.25,S-.75],[C-.1,S-.4]]),1),xa,Ut=>Ut.position.set(U,0,H)),Ht(3,M([[0,S-.45],[C-.06,S-.45],[C-.06,S-.03],[0,S-.03]]),Qe,Ut=>Ut.position.set(U,0,H)),Ht(3,M([[0,S-.1],[C-.26,S-.1],[C-.26,S+.01],[0,S+.01]]),un,Ut=>Ut.position.set(U,0,H))):Ht(3,M([[0,x*.45],[.35,x*.45],[.7,x],[C-.06,S-.42],[C,S-.38],[C,S],[0,S]]),Qe,Ut=>Ut.position.set(U,0,H));let T=U*(1-C/D),k=H*(1-C/D)+.1;{let Ut=C-.15,de=Gt=>{let[ot,ht]=Bt(Ut,Gt);return[U+ot,H+ht]},Xe=-83,wt=-83;for(;Xe>-250;){let[Gt,ot]=de(Xe-2),ht=Math.atan2(Gt,ot)/lt;if((ht<-97||ht>90)&&Math.hypot(Gt,ot)<St(S)+.16)break;Xe-=2}for(;wt<90;){let[Gt,ot]=de(wt+2);if(Math.hypot(Gt-T,ot-k)<ke.sw+.38)break;wt+=2}let ae=Math.max(5,Math.round(Ut*(wt-Xe)*lt/.7)),Kt=3;Tt(3,Qt,Ut,Xe,wt-(wt-Xe)*Kt/ae,S+.02,Zt,ae-Kt,U,H);let[Te,ct]=de(Xe),qt=Math.atan2(Te,ct)/lt,fe=[[Te,S+.02,ct]],Ce=(Gt,ot,ht)=>{let[_t,Dt]=Bt(ot,Gt);return fe.push([_t,ht,Dt]),[_t,Dt]};for(let Gt=0;Gt<8;Gt++){let ot=-98-50*(Gt+.5)/8;if(ot>qt-5||Gt%2&&Gt<7||Gt===6)continue;let ht=S+(I-S)*(Gt+1)/9,[_t,Dt]=Ce(ot,St(ht)-.13,ht);Rt(3,_t,ht,Dt,ot,Zt)}Ce(206,ke.rt-.18,I);for(let Gt=1;Gt<fe.length;Gt++)for(let[ot,ht]of Zt.r){let _t=new W(...fe[Gt-1]),Dt=new W(...fe[Gt]);_t.y+=ot,Dt.y+=ot;let pe=Dt.clone().sub(_t),Me=pe.length();Ht(3,re((ze=>{let ve=ze.attributes.uv;for(let Je=0;Je<ve.count;Je++)ve.setX(Je,ve.getY(Je));return ze})(new as(ht,ht,Me,6,3)),1,()=>[Gt*2.3,ot*9,Gt*5.1+2]),en,ze=>{ze.position.copy(_t).add(Dt).multiplyScalar(.5),ze.quaternion.setFromUnitVectors(new W(0,1,0),pe.normalize())})}window.railA=[Xe,wt]}let Y=Ut=>ke.sw+ke.sd*(L-1-Ut),tt=St(x)-.04,st=Ut=>{let de=Math.sin(Ut*lt),Xe=Math.cos(Ut*lt),wt=T*de+k*Xe;return-wt+Math.sqrt(Math.max(0,wt*wt+tt*tt-T*T-k*k))};for(let Ut=0;Ut<L;Ut++)Ht(3,Ge(de=>Math.min(Y(Ut),st(de)),T,k,x-.05,x+V*(Ut+1)-O),Qe);for(let Ut=0;Ut<8;Ut++)Ht(3,Ln(St,-98-50*(Ut+1)/8,-98-50*Ut/8,x-.05,S+(I-S)*(Ut+1)/9-O),Qe);Ht(3,Ln(St,97,212,x-.05,I),Qe),Tt(3,Qt,ke.rt-.18,104,206,I,Zt,9);let[rt,bt]=[-1.69,-.58],yt=S+2.1;Ht(4,M([[0,x],[.46,x],[.42,S+1],[.46,yt],[0,yt]],10),be,Ut=>Ut.position.set(rt,0,bt)),ye||Ht(4,M([[0,yt-.06],[.7,yt-.06],[.36,yt+.55],[.15,yt+1.15],[0,yt+1.5]],10),De,Ut=>Ut.position.set(rt,0,bt));let Ot=new wi,Nt=new wi;Ot.position.set(-.47,x,-.4),Ot.rotation.z=-8*lt,Nt.rotation.y=-24*lt,Ot.add(Nt),et[3].add(Ot);let ne=z*.57;{let Ut=Vt(1.64,1.5,1.78,1.56,-.3,ne),de=Ut.attributes.uv;for(let Xe=0;Xe<de.count;Xe++)de.setX(Xe,de.getX(Xe)*.49+(Math.floor(Xe/4)===4||Math.floor(Xe/4)===1?.005:.505));Ht(Nt,Ut,ye?ie:ln)}Ht(Nt,at(1.96,.2,1.76),Qt,Ut=>Ut.position.y=ne);let He=2.62,_e=1.36;if(!ye){for(let Ut of[-1,1])for(let de of[-1,1])Ht(Nt,at(.24,z-ne,.24),Qt,Xe=>Xe.position.set(Ut*.8,(z+ne)/2,de*.68));Ht(Nt,at(1.94,.18,1.7),Qt,Ut=>Ut.position.y=z),Ht(Nt,Pt(1.78,1.5,z+.05,1.08),ln);for(let Ut of[-1,1]){let de=Math.hypot(He/2,_e*.98);Ht(Nt,at(de+.06,.13,2.25),De,Xe=>{Xe.position.set(Ut*He/4,z-.1+_e/2+.05,0),Xe.rotation.z=-Ut*Math.atan2(_e*.98,He/2)})}}let Be=(z-ne)*.42;Ht(Nt,B([[0,.6],[.29,.585],[.36,.3],[.5,.035],[.565,-.03],[.605,-.045],[.645,-.02],[.655,.02],[.64,.055],[.605,.085],[.575,.115],[.583,.128],[.583,.15],[.56,.165],[.515,.235],[.475,.33],[.448,.44],[.432,.54],[.44,.552],[.44,.585],[.428,.597],[.417,.67],[.424,.68],[.424,.7],[.412,.712],[.385,.8],[.335,.89],[.255,.955],[.15,.99],[0,1]],72),pn,Ut=>{Ut.scale.setScalar(Be),Ut.position.y=z-.16-Be}),Ht(Nt,new ls(.1,1),$t,Ut=>Ut.position.y=z-.2-Be*1.02),Ht(Nt,new as(.035,.035,.3,8),Qt,Ut=>Ut.position.y=z-.12);{let Ut=de=>{let Xe=xi(de);return Xe>-148&&Xe<-98?S+(I-S)*(Math.floor((-98-Xe)/50*8)+1)/9:Xe>97||Xe<-98?I:x};ye?(an={},nn(Ut),Ht(1,va(dn(0,x),1),xa),Ht(3,va(dn(x,I-.2,99,211),1),xa),Ht(3,va(dn(x,S,210,264),1),xa)):(Wt=()=>-9,me=()=>0)}if(ye){Ot.updateWorldMatrix(!0,!0);let Ut=Nt.matrixWorld.clone(),de=x/7,Xe=ct=>{if(ct=xi(ct),ct>X[0]||ct<-70)return 0;for(let qt=0;qt<8;qt++)if(ct>=X[qt+1])return Math.min(7,qt+1)*de;return 0};fr(1,St,0,360,0,x,{ch:de,hide:(ct,qt,fe)=>{let Ce=xi(ct),Gt=Math.min(Xe(Ce-3),Xe(Ce+3));return Wt(ct,qt+fe/2)>.24||qt+fe<=Gt+.01||Ce<-52&&Ce>-70}}),Ji(1,St(x)+.09,-52,97,x-.13,.16,.4,.62,{red:.08});for(let ct=0;ct<7;ct++)fr(2,()=>Z,-70,X[Math.max(0,ct)]-0,ct*de,qt=>Math.min((ct+1)*de,Xe(qt)-.14),{ch:de,n0:1,hide:(qt,fe,Ce)=>Xe(qt)-.14-fe<.05});for(let ct=0;ct<8;ct++){let qt=x*Math.min(1,(ct+1)/7),fe=(X[ct]+X[ct+1])/2,Ce=(X[ct]-X[ct+1])*lt,Gt=St(qt)-.05,ot=2,ht=(Z+.05-Gt)/ot;for(let _t=0;_t<ot;_t++){let Dt=Gt+ht*(_t+.5),pe=Ce*Dt>.95?2:1;for(let Me=0;Me<pe;Me++){let ze=(X[ct]-X[ct+1])/pe,ve=qt+.005+b(-.004,.006);b(),b(),Gn(2,X[ct+1]+ze*Me,X[ct+1]+ze*(Me+1)+(Me===pe-1?1.5:0),Gt+ht*_t,Gt+ht*(_t+1)+(_t===ot-1?.02:0),ve,.15,zi(.12))}}if(ct<7)for(let _t=0;_t<3;_t++){let Dt=(Z-Gt)/3,[pe,Me]=Bt(Gt+Dt*(_t+.5),X[ct]-.35);gi(2,.12,de-.17,Dt-.02,[pe,qt-.145-(de-.15)/2,Me],[0,X[ct]*lt,0],zi())}}for(let ct=0;ct<7;ct++){let qt=St(ct*de)-.05,fe=Z-qt,Ce=0;for(;Ce<fe-.1;){let Gt=Math.min(fe-Ce,Fe(cr)),[ot,ht]=Bt(qt+Ce+Gt/2,-70);gi(2,.16,de-.02-(ct===6?.14:0),Gt-.02,[ot+.03*Math.sin(-160*lt),(ct+.5)*de-(ct===6?.07:0),ht+.03*Math.cos(-160*lt)],[0,-70*lt,0],zi()),Ce+=Gt}}let wt=(I-x)/Math.round((I-x)/de),ae=ct=>{let qt=xi(ct);return qt>-148&&qt<-98?S+(I-S)*(Math.floor((-98-qt)/50*8)+1)/9:I};fr(3,St,97,262,x,ct=>ae(ct)-.13,{ch:wt,red:.09,hide:(ct,qt,fe)=>Wt(ct,qt+fe/2)>.24}),Ji(3,ke.rt+.06,97,212,I-.13,.17,.38,.6,{red:.08});for(let ct=0;ct<8;ct++){let qt=S+(I-S)*(ct+1)/9,fe=-98-50*(ct+1)/8,Ce=-98-50*ct/8,Gt=St(qt)+.05,ot=5,ht=(Gt-.75)/ot;for(let _t=0;_t<ot;_t++){let Dt=qt+.005+b(-.004,.006);b(),b(),Gn(3,fe,Ce+1.5,.75+ht*_t,.75+ht*(_t+1),Dt,.15,zi(.1))}}{let[ct,qt]=Bt(1,97),fe=ke.rt-.05;for(let Gt=0,ot=Math.round((I-x)/de);Gt<ot;Gt++){let ht=(I-.13-x)/ot,_t=x+(Gt+.5)*ht,Dt=St(_t)-.02,pe=.35;for(;pe<Dt-.08;){let Me=Math.min(Dt-pe,Fe(cr));gi(3,Me-.02,ht-.02,.17,[ct*(pe+Me/2)+.035*Math.sin(7*lt)*-1+-0,_t,qt*(pe+Me/2)+.045+b(-.008,.016)],[b(-.012,.012),7*lt,b(-.008,.008)],zi(.1)),pe+=Me}}let Ce=.4;for(;Ce<fe;){let Gt=Math.min(fe-Ce,.62);gi(3,Gt-.018,.17,.36,[ct*(Ce+Gt/2),I-.045,qt*(Ce+Gt/2)-.08],[0,7*lt,0],zi(.08)),Ce+=Gt}}Ht(3,Ln(ct=>ke.rt-.3,99,212.6,I-.05,I+.015),un),pt(()=>{ue=9127;let ct=Bt(1,212),qt=[-ct[1],ct[0]],fe=ke.rt/3.8,Ce=I+.015,Gt=(ot,ht,_t,Dt,pe,Me,ze=.12,ve=.034)=>{let Je=ct[0]*ot+qt[0]*ht,Ve=ct[1]*ot+qt[1]*ht;if(Math.hypot(Je,Ve)+_t*.4>ke.rt-.36||Math.hypot(Je+.05,Ve+.4)<1+_t*.5)return;let on=Math.atan2(-ct[1],ct[0])+pe;K=.7,gi(3,_t,ze,Dt,[Je,Ce+ve-ze/2+b(-.006,.008),Ve],[b(-.022,.022),on,b(-.022,.022)],Me||Fe(["#d8d3c0","#dccfae","#c4c7bc","#e2d9bf"])),K=0,Mt.push([Je,Ve,_t,Dt,on])};for(let ot=1.16;ot<ke.rt-.44;){let ht=Math.min(Fe([.4,.52,.64]),ke.rt-.4-ot);if(ht<.16)break;let _t=b(.22,.4);Gt(ot+ht/2,_t/2-.055,ht-.024,_t,b(-.025,.025),0,.14),ot+=ht}for(let[ot,ht,_t]of[[.47,.74,.05],[.74,.46,.09]])for(let Dt=1.22+ot*.55;Dt<ke.rt-.5;){let pe=Fe([.34,.44,.54]);b()<ht&&Gt(Dt+pe/2+b(-_t,_t),ot+b(-_t,_t),pe-.05,b(.19,.25),b(-_t,_t)*2.4),Dt+=pe+b(0,.1)}for(let[ot,ht,_t,Dt,pe,Me]of[[1.02,1.72,.44,.26,.24],[1.06,2.3,.4,.24,-.18],[1.42,1.98,.42,.26,.12,"#b8694c"],[1.8,1.78,.4,.25,-.36],[2.16,2.02,.38,.25,.22],[2.58,1.84,.34,.23,-.2],[3.02,1.98,.3,.21,.3]])Gt(ht*fe,ot*fe,_t,Dt,pe,Me,.12,.026)}),fr(3,()=>C-.03,0,360,S-.42,S-.14,{cx:U,cz:H,n0:1,red:.2}),Ji(3,C+.03,0,360,S-.14,.17,.36,.52,{cx:U,cz:H,red:.14});let Kt=(ct,qt)=>Math.hypot(ct-U,qt-H)<C-.25||qt<k-.75,Te=(ct,qt,fe,Ce,Gt,ot)=>{let ht=[],_t=null;for(let Dt=0;Dt<=240;Dt++){let pe=-180+Dt*1.5,[Me,ze]=Bt(ct(pe),pe),ve=[T+Me,k+ze];if(Kt(...ve)){_t=null;continue}_t||ht.push(_t=[]),_t.push(ve)}for(let Dt of ht){let pe=[0];for(let tn=1;tn<Dt.length;tn++)pe.push(pe[tn-1]+Math.hypot(Dt[tn][0]-Dt[tn-1][0],Dt[tn][1]-Dt[tn-1][1]));let Me=pe.at(-1);if(Me<.2)continue;let ze=tn=>{let on=1;for(;on<pe.length-1&&pe[on]<tn;)on++;let Pn=(tn-pe[on-1])/(pe[on]-pe[on-1]||1);return[Dt[on-1][0]+(Dt[on][0]-Dt[on-1][0])*Pn,Dt[on-1][1]+(Dt[on][1]-Dt[on-1][1])*Pn]},ve=Math.max(1,Math.round(Me/.46)),Je=Me/ve,Ve=ot?Je/2:0;for(let tn=0;tn<ve+(ot?1:0);tn++){let on=Math.max(0,tn*Je-Ve),Pn=Math.min(Me,(tn+1)*Je-Ve);if(Pn-on<.08)continue;let Nn=ze(on),bn=ze(Pn),zn=bn[0]-Nn[0],Ye=bn[1]-Nn[1],cn=Math.hypot(zn,Ye),mt=Math.min(.09,cn*cn/8/Math.max(.3,Math.hypot((Nn[0]+bn[0])/2-T,(Nn[1]+bn[1])/2-k))),Yt=Ye/cn,jt=-zn/cn,Ze=((Nn[0]+bn[0])/2-T)*Yt+((Nn[1]+bn[1])/2-k)*jt<0?-1:1,_n=Yt*Ze,Fn=jt*Ze;gi(3,cn-.018,fe,Ce,[(Nn[0]+bn[0])/2+_n*(Gt+mt-Ce/2),qt+fe/2+b(-.004,.005),(Nn[1]+bn[1])/2+Fn*(Gt+mt-Ce/2)],[b(-.008,.008),Math.atan2(_n,Fn)+b(-.008,.008),b(-.006,.006)],zi(.14))}}};for(let ct=0;ct<L;ct++){let qt=Y(ct),fe=x+V*(ct+1),Ce=Gt=>Math.min(qt,st(Gt));if(Te(Ce,fe-.15,.155,Math.min(.44,qt*.9),.04,ct%2),Te(Ce,fe-V+.005,V-.165,.17,.02,!(ct%2)),ct===L-1)for(let Gt=1;qt-Gt*.42>.12;Gt++)Te(ot=>Math.min(qt,st(ot))-Gt*.42,fe-.155,.155,.44,.03,Gt%2)}Ht(2,M([[0,x-.06],[St(x)-.29,x-.06],[St(x)-.29,x+.012],[0,x+.012]],72),ep),ei(2,St(x)-.3,x,(ct,qt)=>{let fe=xi(Math.atan2(ct,qt)/lt);return!(fe>97||fe<-98)&&Math.hypot(ct-T,qt-k)>Y(0)-.12&&Math.hypot(ct+.47,qt+.4)>.75&&!(Ic&&Math.hypot(ct-Bt(St(x)-.72,78)[0],qt-Bt(St(x)-.72,78)[1])<.36)}),pt(()=>{let Ce=z+_e+.1,Gt=mt=>.17*(mt/1.2)**2-.05,ot=mt=>Ce-1.62*(.46*mt+.54*(1-Math.pow(Math.max(0,1-mt),1.65))),ht=mt=>Math.atan2(ot(mt-.01)-ot(Math.min(1,mt+.01)),1.46*(Math.min(1,mt+.01)-mt+.01)),_t=(mt,Yt,jt,Ze,_n,Fn,Wn=9,Rn=[0,0,1])=>dr(Nt,[...Array(Wn+1)].map((Xn,vn)=>{let li=vn/Wn,Ri=Math.sin(Math.PI*li)*jt,En=Yt[0]-mt[0],Ci=Yt[1]-mt[1],Hi=Math.hypot(En,Ci)||1;return[mt[0]+En*li-Ci/Hi*Ri,mt[1]+Ci*li+En/Hi*Ri,mt[2]+(Yt[2]-mt[2])*li]}),Ze,_n,Rn,Fn),Dt="#a9793f";Ft("wood",()=>{for(let mt of[-1,1])for(let Yt of[-1,1])_i("low",()=>w(4,[mt*.86,-.05,Yt*.78],[mt*.92,ne-.05,Yt*.8],.25,.25,Ut)),_i("sunpost",()=>w(4,[mt*.83,ne+.05,Yt*.7],[mt*.79,z+.02,Yt*.68],.23,.23,Ut));for(let mt of[-1,1])_i("lowbeam",()=>{w(4,[-.9,.1,mt*.82],[.9,.1,mt*.82],.2,.15,Ut),w(4,[-1.1,ne-.02,mt*.9],[1.1,ne+.02,mt*.9],.26,.2,Ut)}),_i("sunbeam",()=>w(4,[-1.04,z+.03,mt*.74],[1.04,z-.01,mt*.74],.22,.2,Ut)),At=mt<0,_i("lowbrace",()=>w(4,[-.3,ne-.74,mt*.815],[.3,ne-.74,mt*.815],.1,.08,Ut)),At=!1;for(let mt of[-1,1])_i("lowbeam",()=>w(4,[mt*.98,ne,-.84],[mt*.98,ne,.84],.24,.2,Ut)),_i("sunbeam",()=>w(4,[mt*.9,z+.01,-.72],[mt*.9,z+.01,.72],.2,.18,Ut)),_i("lowbeam",()=>{w(4,[mt*.88,.1,-.7],[mt*.88,.1,.7],.18,.13,Ut),w(4,[mt*.905,ne*.54,-.7],[mt*.905,ne*.54,.7],.14,.1,Ut)});for(let mt=0;mt<6;mt++)gi(4,1.86,.05,.265,[0,ne+.1+.006*(mt%2),-.7+.28*mt],[0,.01*(mt%3-1),0],"#8a5633",Ut)});for(let mt of[-1,1])for(let Yt of[-1,1])_t([Yt*.82,ne-1.02,mt*.82],[Yt*.16,ne-.1,mt*.82],Yt*.12,.15,.11,"#7a5030"),_t([Yt*.76,z-.74,mt*.7],[Yt*.24,z-.06,mt*.7],Yt*.13,.13,.12),dr(Nt,[[.52,0],[.4,.02],[.27,.07],[.17,.15],[.11,.22]].map(([jt,Ze])=>[Yt*.88,ne-jt,mt*(.86+Ze)]),.16,.16,[1,0,0],"#7a5030");let pe=new Wr,Me=9;pe.moveTo(-.9,z);for(let mt=Me;mt>=-Me;mt--){let Yt=Math.abs(mt)/Me*.62;pe.lineTo(-Math.sign(mt)*1.46*Yt,Math.max(z+.02,ot(Yt)-.1))}pe.lineTo(.9,z),Ht(Nt,new Go(pe,{depth:1.44,bevelEnabled:!1}),ln,mt=>mt.position.z=-.72),Ft("wood",()=>{for(let mt of[-1,1]){_i("sunpost",()=>w(4,[0,z+.05,mt*.735],[0,Ce-.22,mt*.735],.15,.09,Ut));for(let Yt of[-1,1])w(4,[Yt*.62,z+.06,mt*.735],[Yt*.08,z+.62,mt*.735],.11,.08,Ut)}});let ze=[],ve=10,Je=8,Ve=(mt,Yt,jt,Ze)=>{let _n=Yt/ve,Fn=-1.2+2*1.2*jt/Je,Wn=ht(_n);return[mt*(1.46*_n+Math.sin(Wn)*Ze*(Yt?1:0)),ot(_n)+Gt(Fn)+Math.cos(Wn)*Ze,Fn]},tn=(mt,...Yt)=>{let[jt,Ze,_n,Fn]=mt?Yt:[Yt[0],Yt[3],Yt[2],Yt[1]];ze.push(...jt,...Ze,..._n,...jt,..._n,...Fn)};for(let mt of[-1,1]){let Yt=mt>0;for(let jt=0;jt<ve;jt++)for(let Ze=0;Ze<Je;Ze++)tn(Yt,Ve(mt,jt,Ze,.03),Ve(mt,jt,Ze+1,.03),Ve(mt,jt+1,Ze+1,.03),Ve(mt,jt+1,Ze,.03)),tn(Yt,Ve(mt,jt,Ze,-.07),Ve(mt,jt+1,Ze,-.07),Ve(mt,jt+1,Ze+1,-.07),Ve(mt,jt,Ze+1,-.07));for(let jt=0;jt<ve;jt++)tn(Yt,Ve(mt,jt,0,-.07),Ve(mt,jt,0,.03),Ve(mt,jt+1,0,.03),Ve(mt,jt+1,0,-.07)),tn(Yt,Ve(mt,jt,Je,.03),Ve(mt,jt,Je,-.07),Ve(mt,jt+1,Je,-.07),Ve(mt,jt+1,Je,.03));for(let jt=0;jt<Je;jt++)tn(Yt,Ve(mt,ve,jt,.03),Ve(mt,ve,jt+1,.03),Ve(mt,ve,jt+1,-.07),Ve(mt,ve,jt,-.07)),tn(Yt,Ve(mt,0,jt,.03),Ve(mt,0,jt,-.07),Ve(mt,0,jt+1,-.07),Ve(mt,0,jt+1,.03))}let on=new mn;on.setAttribute("position",new Ie(ze,3)),on.computeVertexNormals(),Ht(Nt,on,$t);let Pn=10,Nn=9;for(let mt of[-1,1])Ft("slate",()=>{for(let Yt=0;Yt<Pn;Yt++){let jt=-1.23,Ze=0;for(;jt<1.2-.02;){let _n=Math.min(1.23-jt,2.4/Nn*b(.72,1.28)),Fn=1.2+.03-jt-_n<.12?1.2+.03-jt:_n,Wn=jt+Fn/2;jt+=Fn;let Rn=Math.min(1,(Yt+.55+b(-.05,.09))/Pn),Xn=ht(Math.min(.97,Rn)),vn=.085+b(0,.03),li=1-Rn,Ri=Math.max(0,Math.min(.92,(li-.5)*1.6+b(-.35,.35)+.25*nt(Wn*1.6+mt,Yt*.5,4))),En=new xe(Fe(ss));b()<.16&&En.lerp(new xe("#8fc4bd"),.5),Ri>0&&En.lerp(new xe(Fe(["#a9b545","#8a9a3a","#c0c558"])),Ri),gi(4,.268+(Yt===Pn-1?.03:0),.052,Fn-.014,[mt*(1.46*Rn+Math.sin(Xn)*vn),ot(Rn)+Gt(Wn)+Math.cos(Xn)*vn,Wn],[b(-.03,.03),b(-.035,.035),-mt*(Xn-.1)+b(-.02,.02)],"#"+En.getHexString(),Ut)}}},mt<0?1:0);for(let mt=0;mt<9;mt++)Ft("stone",()=>{let Yt=-1.2+2.4*(mt+.5)/9,jt=(Gt(Yt+.13)-Gt(Yt-.13))/.26;gi(4,.3,.13,.285,[b(-.012,.012),Ce+Gt(Yt)+.105+b(-.01,.012),Yt],[-Math.atan(jt),b(-.04,.04),b(-.05,.05)],Fe(mt>2&&mt<7?["#a9b545","#b9c052","#93a23e"]:["#2f8a80","#46a091","#2b7086"]),Ut)});for(let mt of[-1,1])dr(Nt,[[-.05,.2],[.07,.09],[.19,.01],[.31,-.04],[.42,-.05]].map(([Yt,jt])=>[0,Ce+Gt(1.2)+Yt,mt*(1.2-jt)]),.23,.23,[1,0,0],"#3f9f8f",.38);Ft("wood",()=>{for(let mt of[-1,1])for(let Yt of[-1,1]){let jt=Ze=>[Yt*1.46*Ze*1.012,ot(Ze)+Gt(1.2)-.075,mt*(1.165+.004*Yt)];dr(Nt,[...Array(11)].map((Ze,_n)=>jt(_n/10*1.015)),.22,.11,[0,0,1],"#8a5a30");for(let Ze of[.3,.6,.88]){let _n=jt(Ze);w(4,[_n[0]-Yt*.05,_n[1]-.17,mt*(1.2-.42)],[_n[0]-Yt*.05,_n[1]-.17+.01,mt*(1.2+.05)],.13,.12,Ut,Dt)}}for(let mt of[-1,1])for(let Yt=0;Yt<6;Yt++){let jt=-.92+.368*Yt;w(4,[mt*1.46*.6,ot(.6)+Gt(jt)-.16,jt],[mt*1.46*.985,ot(.985)+Gt(jt)-.13,jt],.1,.11,Ut,Dt)}});let bn=(mt,Yt,jt,Ze=1,_n="#7a4a2c")=>{let Fn=.018+.036*Yt,Wn=(vn,li,Ri,En,Ci)=>{let Hi=vn.length>2,ki=En<.7?.05:.08*(Ze>1?1.7:1),Pi=Fn*En*(En<.7?1:Ze)-ki/2;_i(Ci==="#7a4a2c"?"frame":null,()=>w(4,[vn[0],vn[1],Pi],[li[0],li[1],Pi],Ri,ki,mt,Ci))},Rn=Yt/2,Xn=jt-Rn;Ht(et[3],at(1,1,1),Lt,vn=>{vn.matrixAutoUpdate=!1,vn.matrix.copy(mt.clone().multiply(new Ne().makeTranslation(0,(Xn+Rn*.4)/2,-.01)).multiply(new Ne().makeScale(Yt,Xn+Rn*.4,.03)))}),Ht(et[3],new as(Rn,Rn,.03,14).rotateX(Math.PI/2),Lt,vn=>{vn.matrixAutoUpdate=!1,vn.matrix.copy(mt.clone().multiply(new Ne().makeTranslation(0,Xn,-.01)))}),Ft("wood",()=>{let vn=Yt*.2;for(let En of[-1,1])Wn([En*(Rn+vn*.3),-.02],[En*(Rn+vn*.3),Xn+.02],vn,1,_n);let li=5;for(let En=0;En<li;En++){let Ci=180*En/li-4,Hi=180*(En+1)/li+4,ki=Pi=>[Math.cos(Pi*lt)*(Rn+vn*.3),Xn+Math.sin(Pi*lt)*(Rn+vn*.3)];Wn(ki(Ci),ki(Hi),vn*1.05,1.12,En===2?Dt:_n)}Wn([-Rn-vn*1.3,-vn*.4],[Rn+vn*1.3,-vn*.4],vn*1.1,1.7,_n);let Ri=Yt*.055;for(let En=-3;En<=3;En++)for(let Ci of[-1,1]){let Hi=[];for(let ki=0;ki<=24;ki++){let Pi=jt*ki/24,ya=Ci*(Pi-jt/2)*.62+En*Yt*.3,rp=Pi<Xn?Rn:Math.sqrt(Math.max(0,Rn*Rn-(Pi-Xn)**2));Math.abs(ya)<rp&&Hi.push([ya,Pi])}Hi.length>3&&Wn(Hi[0],Hi.at(-1),Ri,Ci>0?.5:.42,"#9a6a40")}})};bn(Ut.clone().multiply(ce([0,ne-1.92,.766],[.0074,0])),.5,.86,2.15),At=!0,bn(Ut.clone().multiply(ce([0,ne-1.92,-.766],[.0074,Math.PI])),.5,.86,2.15),bn(Ut.clone().multiply(ce([.87,ne-1.15,0],[.0172,Math.PI/2])),.42,.62),At=!1;{let mt;for(let Yt of[-18,162]){mt=ue;let[jt,Ze]=Bt(.405,Yt);bn(ce([rt+jt,S+1.16,bt+Ze],[.0346,Yt*lt]),.19,.42)}ue=ue+(ue-mt)|0}let zn=[[.86,yt-.1],[.6,yt+.16],[.4,yt+.56],[.25,yt+1.05],[.12,yt+1.55],[0,yt+2]],Ye=mt=>{for(let Yt=0;Yt<zn.length-1;Yt++)if(mt<=zn[Yt+1][1]){let[jt,Ze]=[zn[Yt],zn[Yt+1]];return jt[0]+(Ze[0]-jt[0])*(mt-jt[1])/(Ze[1]-jt[1])}return 0},cn=[15,14,12,11,9,8,7,5];Ht(4,M([[0,yt-.1],[.8,yt-.1],...zn.slice(1).map(([mt,Yt])=>[Math.max(0,mt-.03),Yt])],14),$t,mt=>mt.position.set(rt,0,bt)),Ft("slate",()=>cn.forEach((mt,Yt)=>{let jt=yt-.13+[0,.16,.35,.56,.78,1.02,1.26,1.48][Yt],Ze=.3,_n=Ye(jt),Fn=Ye(jt+Ze),Wn=(Fn-_n)/Ze,Rn=(_n+Fn)/2+.045;for(let Xn=0;Xn<mt;Xn++){let vn=360*(Xn+Yt%2*.5+b(-.06,.06))/mt,[li,Ri]=Bt(Rn+b(0,.016),vn),En=new xe(Fe(ss));b()<.16&&En.lerp(new xe("#8fc4bd"),.5),gi(4,2*(_n+.05)*Math.tan(Math.PI/mt)*b(.92,1.02),Ze*Math.hypot(1,Wn)*.98,.055,[rt+li,jt+Ze/2+b(-.025,.012),bt+Ri],[Math.atan(Wn)-.07,vn*lt,b(-.03,.03)],"#"+En.getHexString())}}),0),Ht(4,M([[0,yt+1.6],[.155,yt+1.6],[.17,yt+1.66],[.085,yt+1.8],[.04,yt+2.14],[.034,yt+2.18],[.062,yt+2.23],[.062,yt+2.28],[0,yt+2.33]],10),$t,mt=>mt.position.set(rt,0,bt)),Ft("wood",()=>{for(let mt=0;mt<8;mt++){let[Yt,jt]=Bt(.47,mt*45+15),[Ze,_n]=Bt(.66,mt*45+15);w(4,[rt+Yt,yt-.42,bt+jt],[rt+Ze,yt-.12,bt+_n],.09,.09,null,Dt)}}),Ji(4,.5,0,360,S,.17,.16,.3,{cx:rt,cz:bt}),Ji(4,.49,0,360,S+.17,.15,.14,.3,{cx:rt,cz:bt})})}for(let Ut=0;Ut<Q;Ut++)for(let de=0;de<Q;de++){let Xe=((de+.5)/Q-.5)*9,wt=((Ut+.5)/Q-.5)*9,ae=(()=>{let Kt=Math.hypot(Xe,wt),Te=xi(Math.atan2(Xe,wt)/lt);if(Kt<ke.rt){if(Te>97||Te<=-148)return I;if(Te<-98)return S+(I-S)*(Math.min(7,Math.floor((-98-Te)/50*8))+1)/9}if(Math.hypot(Xe-U,wt-H)<C)return S;let ct=Math.hypot(Xe-T,wt-k);for(let qt=L-1;qt>=0;qt--)if(ct<Y(qt)&&Kt<St(x))return x+V*(qt+1);return Kt<St(x)?x:0})();it[(Ut*Q+de)*4]=Math.round(ae/8*255),it[(Ut*Q+de)*4+3]=255}gt.value.needsUpdate=!0,Dn(),ue=1760306975,y.value=Math.max(ke.r0,St(.45)),F.value.set(ye?1:0,S),N.value=x,A.value.set(T,k,Y(0)+.07,ke.sd),j.value.set(x,V,S),Ic&&ip({px:U,pz:H,ex:T,ez:k,f1:x,f2:S,h:I,rp:C,Rs:Z,SR:Y,reach:st,n:L,ri:V}),oi(),e(),et.forEach((Ut,de)=>Ut.visible=de<Vn);let[qe,An]=Bt(ke.r0+.36,-12);Jt.position.set(qe,x*3/7,An),Vn<2&&Jt.position.set(...(([Ut,de])=>[Ut,x,de])(Bt(1.4,10)))},vu=function(g,x){let S=xu(0,g==="top"?ke.h:(ke.f1+ke.ht+1.2)*.46-.42,0),I=lr.clientWidth/lr.clientHeight,C=xu(...sp[g]).normalize().multiplyScalar(Math.max(29.4,28.2/I)*(ke.f1+ke.ht+4)/11.5),z=S.clone().add(C);x?(ai.target.copy(S),Ei.position.copy(z)):ms=[S,z]},yu=function(){let g=lr.clientWidth,x=lr.clientHeight;i.setSize(g,x),Ei.aspect=g/x,Ei.updateProjectionMatrix(),t=!0},i=new gc({antialias:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.autoUpdate=!1;let t=!0,e=()=>{i.shadowMap.needsUpdate=!0,t=!0};i.toneMapping=ta,i.toneMappingExposure=1.06,lr.prepend(i.domElement);let n=new Ao;{let g=document.createElement("canvas");g.width=g.height=256;let x=g.getContext("2d"),S=x.createRadialGradient(118,84,10,128,120,200);S.addColorStop(0,"#faf3dc"),S.addColorStop(.5,"#efe6cf"),S.addColorStop(1,"#d8ccb0"),x.fillStyle=S,x.fillRect(0,0,256,256);let I=new Vr(g);I.colorSpace=ci,n.background=I}n.add(new Jo("#9dbdff","#aeb8d6",2.35));for(let[g,x,S,I]of[[7,9,8,1.15],[-8,9,-6,1.35],[8,8,-8,1.5],[-1,15,2,.7]]){let C=new qr("#94b9fa",I);C.position.set(g,x,S),C.castShadow=!0,C.shadow.mapSize.set(1024,1024),Object.assign(C.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:1,far:34}),C.shadow.bias=-8e-4,C.shadow.normalBias=.05,C.shadow.radius=5,C.target.position.set(0,3.5,0),n.add(C,C.target)}let s=new qr("#ffcf86",5);s.position.set(-9,12,8),s.castShadow=!0,s.shadow.mapSize.set(4096,4096),s.shadow.radius=1.2,Object.assign(s.shadow.camera,{left:-10,right:10,top:11,bottom:-10,near:1,far:44}),s.shadow.bias=-4e-4,s.shadow.normalBias=.03,n.add(s);let r=g=>new Promise(x=>{let S=new Image;S.onload=()=>x(S),S.onerror=()=>x(null),S.src=g||""}),o=(g,x)=>{let S=g?new hi(g):new Us(new Uint8Array([200,200,200,255]),1,1);return S.colorSpace=ci,S.wrapS=x||Gi,S.generateMipmaps=!0,S.minFilter=ts,S.magFilter=ri,S.anisotropy=8,S.needsUpdate=!0,S},a=async g=>{window.progress&&progress(g),await new Promise(x=>setTimeout(x,40))},[l,c,h,f,u]=await Promise.all([r(window.PAINT&&PAINT.sheet),r(window.PAINT&&PAINT.plaster),r(window.GRASS),r(window.DAB),r(window.HERB)]),d=o(l,Nr),v=o(c),R=o(h,Ur);R.flipY=!1,R.anisotropy=8;let m=o(f);m.colorSpace=Yi;let p=o(u);p.colorSpace=Yi;let E=`varying vec3 vWp; uniform float uG; uniform vec2 uM;uniform vec3 uJ;uniform float uF;uniform float uB; uniform vec4 uE; uniform vec3 uEy;uniform sampler2D uGT;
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
float dab(vec2 p){vec2 i=floor(p);float b=.35;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=i+vec2(x,y);float r=h2(g);vec2 d=rot(p-g-vec2(h2(g+3.1),h2(g+7.7)),r*3.+.4)*vec2(1.,2.1);float m=smoothstep(.62,.50,length(d));b=mix(b,h2(g+1.7),m);}return b;}`,P=(g,{a:x=.22,b:S=.16,kind:I=0,mortar:C=0,age:z=0,rock:Z=0,leaf:X=0}={})=>(g.onBeforeCompile=O=>{O.uniforms.uG=y,O.uniforms.uM=F,O.uniforms.uJ=$,O.uniforms.uF=N,O.uniforms.uB=_,O.uniforms.uE=A,O.uniforms.uEy=j,O.uniforms.uGT=gt,I===1&&(O.uniforms.uLW={value:R}),O.vertexShader=`varying vec3 vWp;
`+(X?`varying vec3 vLf;
`:"")+(Z?`attribute vec3 aW; varying vec3 vW;
`:"")+(I>4?`varying vec3 vLo;
`:"")+O.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vec4 wq=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   wq=instanceMatrix*wq;
  #endif
  vWp=(modelMatrix*wq).xyz;`+(I>4?`
 vLo=position;`:"")+(Z?`
 vW=aW;`:"")+(X?`
#ifdef USE_INSTANCING
 vLf=vec3(position.xy,fract(dot(instanceMatrix[3].xyz,vec3(7.3,3.1,5.7))));
#else
 vLf=vec3(0.);
#endif`:"")),g.userData.cell&&(O.vertexShader=`attribute vec4 aT; attribute float aK; varying float vK; varying vec2 vU;
`+O.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vK=aK; vU=aK>.5&&aK<2.5?uv.yx:uv; vMapUv=aT.xy+(aK>.5&&aK<2.5?uv.yx:uv)*aT.zw;`)),O.fragmentShader=E+(X?`
varying vec3 vLf;
`:"")+(I===1?`
uniform sampler2D uLW;
`:"")+(Z?`
varying vec3 vW;
`:"")+(I>4?`
varying vec3 vLo;
`:"")+(g.userData.cell?`
varying float vK; varying vec2 vU;`:"")+`
`+O.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  {vec3 wn=inverseTransformDirection(normal,viewMatrix),w=abs(wn);vec2 q=w.y>max(w.x,w.z)?vWp.xz:(w.x>w.z?vWp.zy:vWp.xy);vec3 c=diffuseColor.rgb;
  float lo=n2(q*.9+5.);
  ${g.userData.cell?"float ky=floor((vWp.y-uEy.x-.012)/uEy.y),mk=1.-step(length(vWp.xz-uE.xy),uE.z-uE.w*max(ky,0.))*step(uEy.x+.05,vWp.y)*step(vWp.y,uEy.z+.03);":""}
  ${C?`if(uM.x>.5){c=${C===2?"mix(uJ,vec3(.755,.757,.745),step(.6,wn.y))":"vec3(.755,.757,.745)"}+.04*(n2(q*2.2+8.)-.5);c*=c;}`:""}
  ${I===1?"c=texture2D(uLW,vWp.xz/9.4+.5).rgb;c*=mix(.72,1.,smoothstep(.2,.8,wn.y));if(vWp.y<.2){float r=length(vWp.xz);c*=mix(vec3(.50,.55,.66),vec3(1.),smoothstep(uG-.1,uG+.55,r));}":I===2?`float leaf=step(c.r,c.g);float bw=q.x*15.+2.6*n2(q*vec2(2.2,1.3)+4.)+q.y*1.1;float b1=n2(vec2(bw,q.y*1.5)),b2=n2(vec2(bw*2.3+7.,q.y*2.6));float d=mix(b1*.72+b2*.28,dab(q*vec2(6.2,6.2)),leaf);if(leaf<.5){vec2 p=vec2((w.x>w.z?vWp.z:vWp.x)+.10*sin(vWp.y*3.1),vWp.y);float e=dab(p*vec2(9.,4.)),h_=vWp.y-gnd(vWp,wn)-.02; c*=.90+.20*e; c=mix(c,c*vec3(.44,.43,.48),dry(p,vec2(11.,1.7),.46,2.1)*.85); c=mix(c,c*vec3(1.62,1.46,1.18),dry(p,vec2(13.,2.),.34,7.3)*.80);
   float ug=clamp(1.-h_/(.30+.60*n3(vWp*3.+8.)),0.,1.); c=mix(c,vec3(.10,.070,.043),dry(p,vec2(10.,3.),.85*ug*ug,3.7)*.85); c=mix(c,mix(vec3(.14,.19,.05),vec3(.31,.38,.11),step(.5,e)),dry(p,vec2(9.,3.2),.80*ug*smoothstep(.36,.60,n3(vWp*2.6+31.)),9.4)*.92);}else c*=.58+.86*d;c=mix(c,c*vec3(1.20,1.06,.70),leaf*smoothstep(.62,.9,d));`:I===7?`float an=atan(vWp.x,vWp.z),s=an*4.4,y=-vWp.y,wv=.045*sin(3.*an+1.)+.030*sin(7.*an+2.)+.016*sin(13.*an);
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
  c=mix(c,vec3(.035,.022,.016),(1.-smoothstep(.006,.030,fl+(e-.5)*.012))*.92); c*=1.-.50*(1.-smoothstep(.02,.15,y)); c*=1.-.45*smoothstep(.66,.80,y);`:I===8?`vec3 P=vLo;float rd=length(P.xz),tp=step(rd,uB+.24)*step(.5,wn.y),v=P.y*1.3-rd;vec3 Q=mix(vec3(P.x*.55,v,P.z*.55),vec3(P.x*.9,P.z,3.),tp);float gr=n3(vec3(Q.x,Q.y*17.,Q.z)),g2=n3(vec3(Q.x*2.4+4.,Q.y*52.,Q.z*2.4)),bw=n3(vec3(Q.x*.5+7.,Q.y*4.5,Q.z*.5)),d=dab(vec2((Q.x+Q.z)*2.2,Q.y*13.));
  c*=.72+.40*gr+.22*bw; c*=mix(.62,1.,smoothstep(.30,.42,g2)); c=mix(c,c*vec3(1.34,1.22,1.10),smoothstep(.60,.68,gr)*.60); c=mix(c,c*vec3(1.10,.90,.84),smoothstep(.45,.62,bw)*.7); c*=.92+.16*d;
  float sh=smoothstep(.35,.62,wn.y)*(1.-smoothstep(.80,.97,wn.y)); c=mix(c,c*vec3(1.55,1.46,1.40)+vec3(.012,.010,.011),sh*dry(vec2(v*1.6,P.x+P.z),vec2(9.,1.1),.62,3.1)*.60);   // the shoulder catches the light in broad strokes
  c*=1.-.62*(1.-smoothstep(uB-.02,uB+.22,rd))*step(.9,wn.y); c*=mix(vec3(.62,.58,.62),vec3(1.),smoothstep(-.74,-.56,P.y));`:I===5||I===6?`vec3 P=vWp*${I===5?"1.":".92"};float y=${I===5?"vLo.y":"vWp.y"},d=dab(q*vec2(9.,6.)),e=dab(rot(q,.8)*17.+5.),up=max(wn.y,0.),hi=.32;
  float al=${I===5?"atan(vLo.z,vLo.x)*.27":"(w.x>w.z?P.z:P.x)"};vec2 pp=vec2(y,al); c*=.90+.26*d+.10*(e-.5); float hu=step(.5,d);c*=mix(${I===5?"vec3(1.10,.86,.74),vec3(.98,1.12,1.16)":"vec3(.86,1.06,.92),vec3(1.06,1.00,1.10)"},hu*.85+.08);
  // chalky bloom where water dries on the wall of the pot
  float ch=n3(P*vec3(4.,3.,4.)+13.); c=mix(c,${I===5?"vec3(.70,.55,.42)":"vec3(.36,.50,.45)"}*(.88+.24*d),dry(pp,vec2(15.,5.),(smoothstep(.38,.62,ch)*.52)*(1.-step(hi,y)),3.3)*.85);
  // chips along the rim and the corners
  float cp_=n3(P*19.+7.)*.65+n3(P*43.)*.35+.10*smoothstep(hi+.05,hi+.10,y),cw=max(.012,fwidth(cp_)*.8); c=mix(c,${I===5?"vec3(.74,.36,.19)":"vec3(.33,.21,.12)"}*(.8+.4*e),smoothstep(.79-cw,.79+cw,cp_)*.85);
  c*=1.-.28*smoothstep(hi-.075,hi-.005,y)*(1.-smoothstep(hi-.005,hi+.01,y));
  // soil washed over the rim, running down in tongues that thin out
  float tg=n3(vec3(P.x*8.,P.y*1.3,P.z*8.)+21.)*.78+n3(P*vec3(26.,6.,26.))*.22, dn=clamp((hi+.12-y)/(hi+.12),0.,1.), dr=tg-.34*dn+.06*up, dw=max(.014,fwidth(dr)*.8);
  vec3 mud=mix(vec3(.135,.085,.048),vec3(.27,.18,.105),clamp(.15+.7*d+.4*(e-.5),0.,1.)); c=mix(c,mud,smoothstep(.560-dw,.560+dw,dr)*.84); c=mix(c,mud*1.5,dry(pp.yx,vec2(15.,6.),.55*smoothstep(.38,.56,dr),5.5)*.80);
  // mud splashed up from the ground : solid at the foot, a ragged edge, then loose spots
  float sp=n3(P*8.+31.)*.55+n3(P*21.+3.)*.45, ed=y-(.030+.30*(sp-.36)), ew=max(.010,fwidth(ed)*.8); c=mix(c,mix(mud,c,.16),(1.-smoothstep(-ew,ew,ed))*.94);
  float dn_=1.-smoothstep(.05,.36,y); c=mix(c,mud,spat(pp*21.,.46*dn_)*.92); c=mix(c,mud,spat(pp*44.+3.,.42*dn_+.06)*.88);
  // a little green at the damp foot
  c=mix(c,mix(vec3(.13,.19,.05),vec3(.32,.39,.12),step(.5,e)),dry(pp.yx,vec2(16.,8.),.75*smoothstep(.40,.62,n3(P*5.+51.))*(1.-smoothstep(.02,.20,y)),9.1)*.9);
  c*=1.-.22*(1.-smoothstep(.0,.05,y));`:I===4?`vec3 P=vWp;float y=P.y-uF,d=dab(q*vec2(5.,3.2)),e=dab(rot(q,.6)*11.+3.),up=max(wn.y,0.),t=n2(q*2.1+7.),px=max(.010,fwidth(P.y)*1.2);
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
  c*=mix(vec3(.80,.80,.88),vec3(1.),smoothstep(-.55,.10,wn.y));`:I===3?"float t=n3(vec3(vWp.x*1.7,vWp.y*26.,vWp.z*1.7)),b=n3(vWp*vec3(1.4,2.,1.4)+6.);c*=mix(.76,1.18,smoothstep(.25,.75,t));c*=mix(vec3(1.12,.95,.80),vec3(.92,1.03,1.12),smoothstep(.3,.7,b));":`float st=mix(n2(rot(q,.5)*vec2(2.4,12.)),n2(rot(q,-1.)*vec2(2.6,10.)),smoothstep(.42,.58,n2(q*1.5+9.)));st=mix(st,floor(st*4.+.5)/4.,.6);c*=1.+(st-.5)*${x.toFixed(2)}+(lo-.5)*${S.toFixed(2)};c*=mix(vec3(1.03,1.,.94),vec3(.95,.99,1.07),lo);`}
  ${g.userData.tread?"if(wn.y>.5){vec2 p=rot(q,.35);float wetp=n3(vWp*1.9+23.),e=dab(q*vec2(8.,5.));c=mix(c,mix(vec3(.165,.225,.055),vec3(.30,.375,.095),step(.5,e)),dry(p,vec2(6.,2.6),smoothstep(.50,.72,wetp)*.55*mk,5.7)*(c.r>c.g*1.7?.80:.88));c=mix(c,vec3(.21,.27,.07),spat(q*15.,.14*smoothstep(.45,.65,wetp))*.85*mk);}":""}
  ${g.userData.cell?`if(vK<1.5&&!(${g.userData.tread?"true":"false"}&&wn.y>.5)){float up=smoothstep(.25,.95,wn.y),mm=n2(q*1.25+3.)*.62+n2(q*5.5+1.)*.38,wet=smoothstep(1.3,-.1,vWp.y),k=smoothstep(.55,.72,mm+.13*up+.17*wet-.06)*(.30+.62*up)*(vK>.5?.45:1.);float g=dab(q*9.);if(c.r>c.g*1.7)k=smoothstep(.30,.44,k)*.95;k*=mk;c=mix(c,mix(vec3(.23,.29,.07),vec3(.50,.56,.15),clamp(.25+.7*g*(.55+.45*up),0.,1.)),k*.82);}
  else{float al=vU.x,n=n2(q*1.3+4.),st=n2(vec2(al*3.+vWp.x+vWp.z,vU.y*7.+vWp.y*.0));float g=smoothstep(.0,.95,al+.45*(n-.5));c*=mix(vec3(.82,.75,.80),vec3(1.12,1.10,1.02),g);c*=mix(vec3(1.10,.95,.80),vec3(.93,1.03,1.10),smoothstep(.30,.72,n2(q*.9+11.)));c=mix(c,c*vec3(1.30,1.24,1.08),smoothstep(.56,.74,st)*.55);
  float L=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(1.22,1.08,.86)*L*1.12,max(wn.y,0.)*.42*smoothstep(.30,.65,n));}`:""}
  ${X===1?`{vec2 p=vLf.xy*vec2(1.5,1.)+vLf.z*vec2(9.,4.);float br=bris(p),lw=n2(p*vec2(13.,6.)+3.),k=(br-.5)*.95+(lw-.5)*.75,aa=max(.03,fwidth(k)*.6),tp=clamp(vLf.y/.40,0.,1.),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));
   float dk=smoothstep(-aa,aa,k+.20-.95*tp),lt=smoothstep(-aa,aa,-k-.62+.95*tp); dk=mix(dk,.25,far); lt=mix(lt,.22,far);
   c=mix(c,c*vec3(.56,.70,.76),dk*.80); c=mix(c,c*vec3(1.26,1.20,.96)+vec3(.012,.012,.0),lt*.80);}`:""}
  ${X===2?"{vec2 p=rot(q,.7);float k=(bris(p*1.2)-.5)*.95+(n2(p*9.+vLf.z*7.)-.5)*.8,aa=max(.03,fwidth(k)*.6),far=smoothstep(.020,.045,fwidth(vWp.x)+fwidth(vWp.y));c=mix(c,c*vec3(.70,.78,.84),mix(smoothstep(-aa,aa,k-.17),.2,far)*.75); c=mix(c,c*vec3(1.20,1.15,.98),mix(smoothstep(-aa,aa,-k-.17),.2,far)*.75);}":""}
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
  ${g.userData.cell?`if(vK>1.5){vec3 A=vWp;if(length(A.xz-vec2(-.35,-.40))<1.42){float h_=A.y-gnd(A,wn);if(h_<1.5){vec2 p=vec2(w.x>w.z?A.z:A.x,A.y);float n1=n3(A*vec3(3.,.8,3.)+15.),e=dab(p*vec2(10.,6.));
   c=mix(c,vec3(.085,.050,.030),dry(p,vec2(11.,2.6),.80*pow(clamp(1.-h_/(.40+.70*n1),0.,1.),1.2),2.2)*.80); c=mix(c,mix(vec3(.12,.165,.045),vec3(.29,.35,.11),step(.5,e)),dry(p,vec2(12.,3.6),.85*pow(clamp(1.-h_/(.22+.60*n1),0.,1.),1.2),6.4)*.92);
   float dn=clamp(1.-h_/1.1,0.,1.);c=mix(c,vec3(.075,.045,.027),spat(p*20.,.40*dn*smoothstep(.45,.65,n3(A*3.1+9.)))*.8);}}}`:""}
  c*=mix(vec3(.76,.86,1.04),vec3(1.),smoothstep(-1.,.25,wn.y)); c=mix(c,c*vec3(1.13,1.05,.86),max(wn.y,0.)*.6);
  c*=mix(vec3(.91,.94,1.0),vec3(1.04,1.03,1.02),smoothstep(-.4,4.2,vWp.y));
  diffuseColor.rgb=c;}`)},g.customProgramCacheKey=()=>"p"+x+"_"+S+"_"+I+"_"+C+"_"+z+"_"+Z+"_"+X+(g.userData.tread?"t":"")+(g.userData.cell?1:0),g),y={value:3.2},F={value:new zt(0,4.4)},N={value:2.2},_={value:4.55},A={value:new On(0,0,0,0)},j={value:new W(2.2,.3,4.4)},G={value:1},Q=128,it=new Uint8Array(Q*Q*4),gt={value:(()=>{let g=new Us(it,Q,Q);return g.magFilter=g.minFilter=ri,g})()},$={value:new W(.482,.494,.48)},dt={stone:g=>{let x=g%8;return[x%4*.25,1-(Math.floor(x/4)+1)*.125,.25,.125]},slate:g=>[g%8*.125,1-.375,.125,.125],wood:g=>[0,1-(.375+.0625*(g%4+1)),1,.0625]},vt="stone",ft=0,Ft=(g,x,S=0)=>{let I=vt,C=ft;vt=g,ft=S,x(),vt=I,ft=C},pt=g=>{let x=ue;g(),ue=x},It=(()=>{let g=document.createElement("canvas");g.width=1024,g.height=512;let x=g.getContext("2d"),S=x.createLinearGradient(0,0,0,512);for(let[X,O]of[[0,"#fff6dc"],[.24,"#d8caa4"],[.4,"#8f8062"],[.45,"#2c2318"],[.58,"#17130e"],[.64,"#4a3b22"],[.8,"#74603a"],[1,"#2e2415"]])S.addColorStop(X,O);x.fillStyle=S,x.fillRect(0,0,1024,512);let I=(X,O,q,D,U,H)=>{x.save(),x.translate(X*1024,O*512),x.scale(q,D);let L=x.createRadialGradient(0,0,0,0,0,1);L.addColorStop(0,U),L.addColorStop(.55,U),L.addColorStop(1,"rgba(255,240,200,0)"),x.globalAlpha=H,x.fillStyle=L,x.fillRect(-1,-1,2,2),x.restore()};for(let X of[-1,0,1]){I(.36+X,.3,70,130,"#ffffff",1),I(.36+X,.52,34,120,"#fff1c8",.9),I(.8+X,.34,90,60,"#cfe3ee",.9),I(.1+X,.36,30,110,"#fff3d4",.7);for(let O=0;O<9;O++)I(O/9+.03+X,.47,30+O%3*14,18+O%4*9,"#1d1810",.7)}let C=new Vr(g);C.mapping=$r,C.colorSpace=ci;let z=new to(i),Z=z.fromEquirectangular(C).texture;return C.dispose(),Z})(),Se=new kn({color:"#cdbca4",roughness:.92}),Oe=new kn({color:"#b9a68c",roughness:.95}),Et=new kn({color:"#2f5d57",roughness:.9}),he=(g,x)=>{let S=new yi(g,x);return S.castShadow=S.receiveShadow=!0,n.add(S),S},Ae=new qo({color:"#7aa2e0",opacity:.4});Ae.onBeforeCompile=g=>{g.uniforms.uFK=G,g.vertexShader=`varying vec2 vFl;
`+g.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vFl=(modelMatrix*vec4(position,1.)).xz;`),g.fragmentShader=`varying vec2 vFl; uniform float uFK;
`+g.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","max(opacity*(1.-getShadow(directionalShadowMap[4],directionalLightShadows[4].shadowMapSize,directionalLightShadows[4].shadowIntensity,directionalLightShadows[4].shadowBias,directionalLightShadows[4].shadowRadius,vDirectionalShadowCoord[4])),.34*pow(1.-smoothstep(4.2,6.6,length(vFl)*uFK),1.8))")};let Ue=he(new No(60,48),Ae);Ue.rotation.x=-Math.PI/2,Ue.position.y=-.55,Ue.castShadow=!1;let le=he(new as(1,1,.55,96),Oe);le.position.y=-.275;let Ee=(g,x)=>P(new kn({color:g,roughness:.92,flatShading:!1}),x),In=Ee("#c9b08c",{mortar:2}),We=Ee("#b7b58f",{mortar:2}),Qe=Ee("#a9b6ae",{mortar:1}),ln=Ee("#ecdfc2"),Lt=Ee("#231f28"),$t=Ee("#6b4630",{a:.34}),ie=P(new kn({map:v,roughness:.92}),{a:.06,age:1}),be=Ee("#ecdfc2",{age:2}),Qt=Ee("#6f4430",{a:.36,kind:3}),en=P(new kn({vertexColors:!0,roughness:.92}),{a:.2,kind:3}),De=Ee("#3f7f78"),pn=P(new kn({color:"#b9975a",roughness:.23,metalness:1,envMap:It,envMapIntensity:1.15}),{a:.3,b:.55}),un=Ee("#9aab5c",{kind:1}),Mn=P(new kn({color:"#8f876a",roughness:.95,flatShading:!0}),{a:.3}),et=[1,2,3,4].map(()=>{let g=new wi;return n.add(g),g}),Vn=4,lt=Math.PI/180,Bt=(g,x)=>[g*Math.sin(x*lt),g*Math.cos(x*lt)],St=g=>g<=ke.hw?ke.r0+(ke.rw-ke.r0)*g/ke.hw:ke.rw+(ke.rt-ke.rw)*(g-ke.hw)/Math.max(.1,ke.h-ke.hw),Ht=(g,x,S,I)=>{if(At)return;let C=new yi(x,S);return C.castShadow=C.receiveShadow=!0,I&&I(C),(g.isObject3D?g:et[g-1]).add(C),C},B=(g,x)=>{let S=new Qs(g.map(I=>new zt(...I)),x);return Zi(S,.75)},M=(g,x=48)=>Zi(new Qs(g.map(S=>new zt(...S)),x),.35),at=(g,x,S)=>new Os(g,x,S),Zt={r:[[.62,.045],[.34,.045]],p:.13,h:.8},re=(g,x,S)=>{g=g.toNonIndexed();let I=g.attributes.uv,C=new Float32Array(I.count*3);for(let z=0;z<I.count;z+=3){let Z=(I.getX(z)+I.getX(z+1)+I.getX(z+2))/3,X=Math.min(x-1,Math.floor(Z*x)),O=fs("fence",...S(X));for(let q=0;q<3;q++){let D=I.getX(z+q)*x-X,U=.8+.24*Math.pow(Math.sin(Math.PI*Math.max(0,Math.min(1,D))),.6);C.set([O.r*U,O.g*U*(.97+.03*U),O.b*U],(z+q)*3)}}return g.setAttribute("color",new Yn(C,3)),g},Rt=(g,x,S,I,C,z)=>pt(()=>Ft("wood",()=>_i("fence",()=>{let Z=J(x,S,I)-.5;w(g,[0,-.02,0],[Z*.03,z.h-.02+Z*.06,0],z.p*1.14,z.p*1.1,ce([x,S,I],[0,C*lt+Z*.2]))}))),Jt=new wi;for(let[g,x]of[[new Do(.42,.95,6,20),.9],[new Wo(.5,24,16),2.17]]){let S=he(g,Et);S.position.y=x,Jt.add(S)}n.add(Jt),Jt.visible=!1;let K=0,At=!1,Mt=[],te=P(new kn({color:"#efe7d2",roughness:.94}),{a:.16,b:.1,kind:4}),Le=new Map,rn=new kn({map:d,roughness:.88,flatShading:!0});rn.color.setRGB(1.62,1.6,1.55),rn.userData.cell=1,P(rn,{a:.05,b:.14});let kt,ue=7,ye=!0,b=(g=0,x=1)=>{ue=ue+1831565813|0;let S=Math.imul(ue^ue>>>15,1|ue);return S=S+Math.imul(S^S>>>7,61|S)^S,g+(x-g)*(((S^S>>>14)>>>0)/4294967296)},Fe=g=>g[Math.floor(b(0,g.length))],Bi=(g,x)=>Math.max(x,Math.round(g/x)*x),da=new Ui,no=new Zn,io=["#b4b7a8","#cdc09c","#a9b08c","#a5aaa0","#dacfac"],fa=["#a8553c","#b8694c","#93493a"],ss=["#1d6a63","#28857a","#36a088","#4bb39a","#256f78","#6cc4ae"],so=["#6b4027","#7a4a2c","#8a5633"],zi=(g=.17)=>b()<g*.62?Fe(fa):Fe(io),cr=[.44,.6,.78],hr={low:["#6f452a","#744a2d","#6b4028","#784d30"],lowbeam:["#75482b","#6e4228","#7b4d2f"],lowbrace:["#83522f","#7a4b2c","#8a5934"],sunpost:["#a3743a","#96683a","#ac7d40","#9c6f34"],sunbeam:["#ab7a3c","#9b6c36","#b58645","#a27238"],post:["#6e4a38","#83583a","#8d5f3c","#74503f"],beam:["#9a5731","#87482d","#a86b38","#8e5834"],brace:["#a9713a","#94602f","#b5813f","#8a5a38"],honey:["#b98842","#a4713a","#c4964e","#96683c"],fence:["#9a7850","#84664a","#a98a5c","#7a5a40","#8f6a44","#94805f"],board:["#a87242","#7a4e36","#bd8c54","#93603f","#a07a55"],bench:["#b98a4e","#a06a3c","#c49a62","#ab7c4a"],leg:["#75492f","#825638"],frame:["#7d3f2a","#8c4a2e","#74402f"],lat:["#b98d55","#a67844"]},As=null,_i=(g,x)=>{let S=As;As=g,x(),As=S},fs=(g,x,S,I)=>{let C=hr[g];return new xe(C[Math.floor(J(x*11.3+1,S*7.7+2,I*9.1+3)*C.length)%C.length]).offsetHSL((J(I*5+1,x*9,S*3)-.5)*.016,(J(S*9,I*4+2,x*7)-.5)*.08,(J(x*3+5,I*8,S*6)-.5)*.05)},ur={"#a9793f":"honey","#8a5633":"board","#8a5a30":"sunbeam","#7a5030":"lowbrace","#7a4a2c":"board","#9a6a40":"lat","#8f5f3a":"bench","#a06d44":"bench","#7a4e2e":"leg"},ro={},pa=g=>ro[g]||(ro[g]=(()=>{let x=new kn({map:d,roughness:.88,flatShading:!0});return x.color.set(g),x.color.r*=1.62,x.color.g*=1.6,x.color.b*=1.55,x.userData.cell=1,P(x,{a:.05,b:.14})})()),xi=g=>((g+180)%360+360)%360-180,w=(g,x,S,I,C,z,Z)=>{let X=new W(...x),O=new W(...S),q=O.clone().sub(X),D=q.length(),U=X.clone().add(O).multiplyScalar(.5),H=new Ne().compose(U,new Zn().setFromUnitVectors(new W(0,1,0),q.normalize()),new W(1,1,1));z&&H.premultiply(z);let L=Z||Fe(so),V=Math.abs(q.y);_i(As||(Z?ur[Z]:Math.max(I,C)<.13||V>.25&&V<.93?"brace":V>.8?"post":"beam"),()=>gi(g,I,D,C,[0,0,0],[0,0,0],L,H))},J=(g,x,S)=>{let I=Math.sin(g*127.1+x*311.7+S*74.7)*43758.5453;return I-Math.floor(I)},xt=g=>g*g*(3-2*g),nt=(g,x,S)=>{let I=Math.floor(g),C=Math.floor(x),z=Math.floor(S),Z=xt(g-I),X=xt(x-C),O=xt(S-z),q=(U,H,L)=>U+(H-U)*L,D=(U,H,L)=>J(I+U,C+H,z+L);return q(q(q(D(0,0,0),D(1,0,0),Z),q(D(0,1,0),D(1,1,0),Z),X),q(q(D(0,0,1),D(1,0,1),Z),q(D(0,1,1),D(1,1,1),Z),X),O)*2-1},Wt=()=>-9,me=()=>0,ee=(g,x,S)=>{g*=1.18,x*=1.18*1.25,S*=1.18,g+=.35*nt(g*1.3,x*1.3,S*1.3+2),x+=.3*nt(g*1.2+7,x*1.4,S*1.2);let C=Math.floor(g),z=Math.floor(x),Z=Math.floor(S),X=9,O=9,q=0,D=0;for(let U=-1;U<2;U++)for(let H=-1;H<2;H++)for(let L=-1;L<2;L++){let V=C+U,T=z+H,k=Z+L,Y=V+J(V,T,k)-g,tt=T+J(T+3,k,V)-x,st=k+J(k,V+5,T)-S,rt=Math.hypot(Y,tt,st);rt<X?(O=X,X=rt,q=J(V+2,T+8,k+4),D=-tt):rt<O&&(O=rt)}return[X,O-X,q,D]},oe=(g,x,S)=>{let I=Math.max(0,Math.min(1,(S-g)/(x-g)));return I*I*(3-2*I)},Re=[[14,-1],[24,-.5],[33,.45],[45,1.25],[57,1.65],[70,1.5],[81,1.05],[92,1.35],[104,2.1],[117,3.3],[130,3.9],[143,3.2],[155,2],[168,1.45],[180,1.9],[192,3.1],[206,4.1],[219,3.9],[231,2.9],[243,2.7],[254,3.4],[268,3.6],[279,2.4],[290,1.5],[300,-1]],we=new kn({map:d,vertexColors:!0,roughness:.88,flatShading:!0});we.color.setRGB(1.62,1.6,1.55),we.userData.cell=1,we.userData.tread=1,P(we,{a:.05,b:.14});let an={},Sn=[],Pe=P(new kn({vertexColors:!0,roughness:.9,flatShading:!0,side:bi}),{a:.26,b:.22}),yn=(g,x,S,I=6)=>new as(x,g,S,I).translate(0,S/2,0),Bn={leaf:ui(.36,.16,.018,.07),blade:ui(.44,.12,.018,.05),petal:ui(.108,.112,.016,.012,5,1.5),cup:ui(.25,.2,.03,-.1,5,.85),bead:new ls(1,1),stem:yn(.016,.013,1,5)},rs,ce=(g,x,S=1)=>new Ne().compose(new W(...g),new Zn().setFromEuler(new Ui(x[0],x[1],x[2]||0,"YXZ")),Array.isArray(S)?new W(...S):new W(S,S,S)),ps={leaf:1,blade:1,ivy:1,weed:1,grass:1},gn=!1,Jn=!1,$e=(g,x,S,I)=>{if(gn||g===1&&(x==="grass"||x==="weed"||x==="blade"&&Jn)){b();return}let C=g+"|"+x;rs.has(C)||rs.set(C,{l:g,k:x,m:[],c:[]});let z=rs.get(C);z.m.push(S);let Z=new xe(I).offsetHSL(0,0,b(-.02,.02));if(ps[x]){let X=S.elements,O=nt(X[12]*1.4+3,X[13]*1.4,X[14]*1.4+9)*.9+(J(X[12]*9,X[13]*7,X[14]*8)-.5)*1.1;Z.offsetHSL(Math.max(-.045,Math.min(.105,O*(O>0?.1:.05))),O>0?.02:.04,O>0?-.012:.018)}z.c.push(Z)},Un=["#6f8a35","#87a043","#5d7a35"],Tn=(g,x,S)=>{for(let I=0;I<g;I++)S(360*I/g+x,I)},ni=(g,x,S,I,C,z,Z=0,X)=>Tn(I,Z,O=>$e(g,S,x.clone().multiply(ce([0,0,0],[0,O*lt])).multiply(ce([0,0,.05*C],[-z*lt,0],C)),X||Un[I%3])),pr=(g,x,S,I)=>{Tn(5,0,C=>$e(g,"petal",x.clone().multiply(ce([0,0,0],[0,C*lt])).multiply(ce([0,0,.018],[-.1,0])),S)),$e(g,"bead",x.clone().multiply(ce([0,.016,0],[0,0],[.036,.022,.036])),I)},Mc=(g,x,S)=>{let I=x.clone().multiply(ce([0,0,0],[0,0],S));$e(g,"stem",I.clone().multiply(ce([0,0,0],[0,0],[1,.78,1])),"#6f8a35");for(let C=0;C<8;C++){let z=.082*(1-C/9.5),Z=.041*(1-C/14),X=.27+C*.066;Tn(C<6?7:5,C*26,O=>{let[q,D]=Bt(z,O);$e(g,"bead",I.clone().multiply(ce([q,X,D],[0,O*lt],[Z,Z*.95,Z*1.12])),C<2?"#8e79bd":C<6?"#9f8ccb":"#b7a8d8")})}$e(g,"bead",I.clone().multiply(ce([0,.8,0],[0,0],[.022,.034,.022])),"#c2b6de")},su=(g,x,S,I)=>{let C=x.clone().multiply(ce([0,0,0],[0,0],S));$e(g,"stem",C.clone().multiply(ce([0,0,0],[0,0],[1.2,I,1.2])),"#6f8a35");for(let[z,Z]of[[0,0],[60,.012]])Tn(3,z,X=>$e(g,"cup",C.clone().multiply(ce([0,I-.01,0],[0,X*lt])).multiply(ce([0,0,.03+Z],[-84*lt,0])),Z?"#c23f31":"#a9322b"));$e(g,"bead",C.clone().multiply(ce([0,I+.03,0],[0,0],[.05,.06,.05])),"#8b2a26")},If=Ee("#c06a42",{kind:5}),ma=Ee("#4f3a2a"),Sc=Ee("#2f6f69",{kind:6}),Lf=[[0,0],[.195,0],[.21,.015],[.275,.315],[.31,.315],[.325,.33],[.325,.415],[.31,.43],[.275,.43],[.265,.37],[0,.37]],Df=(g,x,S,I,C,z,Z)=>pt(()=>{ue=Math.floor(J(x*3,I*5,S)*9e6);let X=b(0,360);for(let O=0;O<9;O++){let q=(O<6?X+b(-48,48):b(0,360))*lt,D=1+b(.06,.62)*(O<6?1:.7),U=Math.sin(q)*C*D,H=Math.cos(q)*z*D,L=Math.cos(Z*lt),V=Math.sin(Z*lt),T=b(.012,.03);$e(g,"crumb",new Ne().compose(new W(x+U*L+H*V,S+(g>1?.004:.012),I-U*V+H*L),new Zn().setFromAxisAngle(new W(0,1,0),b(0,6)),new W(T*1.25,T*.62,T)),Fe(["#4a3424","#5c422d","#3d2b1e"]))}}),Nf={beech:["#3f5520","#758c33","#b3bd52"],cedar:["#29452f","#4c6e3e","#869b50"],willow:["#4a611f","#82962f","#bcc757"]},Ec={},ou=g=>Uint8Array.from(atob(g),x=>x.charCodeAt(0)).buffer,Uf={beech:.24,cedar:.05,willow:.1},ga=(g,x)=>{let S=[],I=[],C=(X,...O)=>{for(let q of O)S.push(q.x,q.y,q.z),I.push(...X)},z=(X,O,q)=>new W(X,O,q);for(let[X,O,q,D,U,H,L,V,T,k]of g){let Y=new Ne().makeTranslation(X,O,q).multiply(new Ne().makeRotationZ(-D*lt)).multiply(new Ne().makeRotationX(U*lt)).multiply(new Ne().makeRotationY((k||0)*lt)),tt=4,st=bt=>Math.sin(Math.PI*Math.pow(bt,T))*L/2,rt=(bt,yt)=>z(yt*st(bt),bt*H,-H*.22*bt*bt-(yt?0:L*.16)*Math.sin(Math.PI*bt)).applyMatrix4(Y);for(let bt=0;bt<tt;bt++){let yt=bt/tt,Ot=(bt+1)/tt;for(let Nt of[-1,1]){let ne=[.94,.97,1].map(He=>He*V*(Nt>0?1.07:.93)*(.86+.18*(yt+Ot)/2));bt<tt-1&&C(ne,rt(yt,0),rt(Ot,0),rt(Ot,Nt)),bt>0&&bt<tt&&C(ne,rt(yt,0),rt(Ot,Nt),rt(yt,Nt)),tt-1}}}if(x){let[X,O]=x;for(let q of[0,120,240]){let D=U=>z(Math.sin(U*lt)*X,0,Math.cos(U*lt)*X-.01);C([.62,.5,.4],D(q),D(q+120),z(0,O,-.02))}}let Z=new mn;return Z.setAttribute("position",new Ie(S,3)),Z.setAttribute("color",new Ie(I,3)),Z.computeVertexNormals(),Z},lu={beech:[ga([[0,.02,-.02,-78,8,.27,.17,.8,.72],[0,.02,-.02,74,6,.26,.165,.86,.72],[0,.07,0,-34,-4,.3,.185,.96,.72],[0,.08,.01,30,-8,.29,.18,1.04,.72],[0,.05,.035,-2,14,.25,.165,1.14,.72]]),ga([[0,.02,-.02,-62,4,.28,.175,.84,.72],[0,.02,-.02,86,10,.25,.16,.78,.72],[0,.07,0,-12,-6,.31,.19,1,.72],[0,.06,.03,46,12,.27,.175,1.12,.72]])],cedar:[ga([[0,.02,0,-64,2,.21,.085,.8,.8],[0,.03,0,62,2,.21,.085,.86,.8],[0,.12,0,-48,0,.2,.082,.94,.8],[0,.13,0,46,0,.2,.082,1,.8],[0,.22,0,-32,0,.18,.078,1.04,.8],[0,.23,0,30,0,.18,.078,1.1,.8],[0,.28,.005,0,0,.18,.08,1.16,.8]],[.016,.34])],willow:[ga([[0,.04,0,-46,8,.23,.075,.82,.8],[0,.1,0,42,4,.24,.078,.9,.8],[0,.2,0,-38,6,.24,.076,.98,.8],[0,.28,0,36,2,.23,.074,1.04,.8],[0,.38,0,-32,4,.22,.072,1.08,.8],[0,.45,0,26,2,.2,.068,1.12,.8],[0,.5,0,-4,0,.19,.066,1.14,.8]],[.013,.56])]},_a=P(new kn({vertexColors:!0,roughness:.85,side:bi}),{a:.1,b:.1,leaf:1});{let g=_a.onBeforeCompile,x=_a.customProgramCacheKey;_a.customProgramCacheKey=()=>x()+"leaf",_a.onBeforeCompile=S=>{g(S),S.vertexShader=`attribute vec3 aN;
`+S.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 {vec3 fn=normalize(mat3(instanceMatrix)*normal); fn*=dot(fn,aN)<0.?-1.:1.; transformedNormal=normalMatrix*normalize(fn*.62+aN*.55);}`),S.fragmentShader=S.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)}}let Ff={beech:{n:330,h:.36,gap:.105,s:[.86,1.18],pal:["#446b3b","#698a42","#8ea34c"],warm:"#97a246",cool:"#3f8466",odd:["#c4b04a"]},cedar:{n:440,h:.44,gap:.09,s:[.8,1.15],pal:["#33684f","#58885a","#8aa65a"],warm:"#8fa244",cool:"#2f7a80",odd:["#a3a650"]},willow:{n:500,h:.66,gap:.066,s:[.78,1.12],pal:["#5c7d40","#889b49","#adb75c"],warm:"#b9b554",cool:"#5a9c6e",odd:["#d8cc70"]}},wc={},mr=P(new kn({roughness:.95,alphaMap:m,alphaTest:.5}),{a:0,b:.05}),Tc=new er({depthPacking:uc,alphaMap:m,alphaTest:.5});mr.shadowSide=bi;{let g=`attribute vec3 aN; attribute vec3 aD; attribute vec4 aS; varying vec3 vBn;
`,x=`#include <begin_vertex>
  {vec3 cr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 g=vec2(dot(aD,cr),dot(aD,cu));float gl=length(g);g=gl>.04?g/gl:vec2(0.,1.);
   vec2 o=vec2(position.x*aS.x,(position.y+aS.z)*aS.y*mix(.62,1.,gl)),k=vec2(g.y*o.x+g.x*o.y,g.y*o.y-g.x*o.x);transformed=cr*k.x+cu*k.y;}`,S=`
 vAlphaMapUv=vec2((uv.x+mod(aS.w,4.))*.25,1.-(floor(aS.w/4.)+1.-uv.y)*.5);`,I=mr.onBeforeCompile,C=mr.customProgramCacheKey;mr.customProgramCacheKey=()=>C()+"bunch",mr.onBeforeCompile=z=>{I(z),z.vertexShader=g+z.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+S).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN; vBn=aN;`).replace("#include <begin_vertex>",x).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+aN*.30+vec3(-.12,.16,.10),1.);
#endif`),z.fragmentShader=`varying vec3 vBn;
`+z.fragmentShader.replace("#include <alphamap_fragment>","vec3 dabT=texture2D(alphaMap,vAlphaMapUv).rgb; diffuseColor.a*=dabT.g;").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  {vec3 c=diffuseColor.rgb;float t=(dabT.r-.5)*2.,far=smoothstep(.030,.075,fwidth(vWp.x)+fwidth(vWp.y));t*=mix(1.,.7,far);c*=t<0.?mix(vec3(1.),vec3(.34,.50,.60),-t*1.15):mix(vec3(1.),vec3(1.62,1.50,1.02),t*1.10);
   c=mix(c,vec3(.62,.36,.16)*(.7+.6*dabT.r),dabT.b*step(.5,dabT.b)*step(.80,fract(vWp.x*1.7+vWp.y*2.3+vWp.z*1.1))*.55);diffuseColor.rgb=c;}`)},Tc.onBeforeCompile=z=>{z.vertexShader=g+z.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+S).replace("#include <begin_vertex>",x)},Tc.customProgramCacheKey=()=>"bunchdepth"}let hu=new tr(1,1),Of={beech:{sh:"#234f4b",lo:"#3c6a48",mi:"#6f9047",hi:"#a6b355"},cedar:{sh:"#1d474a",lo:"#2c5a4b",mi:"#487247",hi:"#738f4f"},willow:{sh:"#33594a",lo:"#557a48",mi:"#86994c",hi:"#b9bb60"}},Ac={},zf=(g,x,S)=>pt(()=>{let I=Bf(x),C=I.p.length/3,z=hu.clone(),Z=new Es(z,mr,C),X=new Float32Array(C*3),O=new Float32Array(C*3),q=new Float32Array(I.s),D=new W,U=new Ne,H=new xe,L=S.scale.x;S.updateMatrix();for(let V=0;V<C;V++)D.fromArray(I.p,V*3).applyMatrix4(S.matrix),Z.setMatrixAt(V,U.makeTranslation(D.x,D.y,D.z)),D.fromArray(I.n,V*3).applyQuaternion(S.quaternion).toArray(X,V*3),D.fromArray(I.d,V*3).applyQuaternion(S.quaternion).toArray(O,V*3),q[V*4]*=L,q[V*4+1]*=L,Z.setColorAt(V,H.fromArray(I.c,V*3));return z.setAttribute("aN",new Mi(X,3)),z.setAttribute("aD",new Mi(O,3)),z.setAttribute("aS",new Mi(q,4)),Z.customDepthMaterial=Tc,Z.castShadow=Z.receiveShadow=!0,Z.frustumCulled=!1,Z.name=x,et[g-1].add(Z),S}),uu=P(new kn({vertexColors:!0,roughness:.92}),{kind:2}),Rc=(g,x,S,I,C,z,Z)=>{let X;return Ht(g,au(x),uu,O=>{O.position.set(S,I,C),O.scale.setScalar(z),O.rotation.y=Z*lt,O.name=x,X=O,O.geometry.setDrawRange(window.TREES[x].leaf*3,1/0)}),zf(g,x,X),X},gr=P(new kn({roughness:.95,alphaMap:p,alphaTest:.5}),{a:0,b:.05}),Pc=new er({depthPacking:uc,alphaMap:p,alphaTest:.5});gr.shadowSide=bi;{let g=`attribute vec3 aN; attribute vec4 aS; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`,x=`#include <begin_vertex>
  {vec3 cr=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])),cu=normalize(mix(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),vec3(0.,1.,0.),.62));
   transformed=cr*(position.x*aS.x+aS.z*(position.y+.5)*aS.y)+cu*(position.y+.5)*aS.y;}`,S=`
 vCe=uv; {float fl=aS.w<0.?1.:0.,ce=abs(aS.w)-1.;vAlphaMapUv=vec2((mix(uv.x,1.-uv.x,fl)*.985+.0075+mod(ce,4.))*.25,.5-(floor(ce/4.)+1.-uv.y*.99-.005)/6.);}`,I=gr.onBeforeCompile,C=gr.customProgramCacheKey;gr.customProgramCacheKey=()=>C()+"herb",gr.onBeforeCompile=z=>{I(z),z.uniforms.uLw2={value:R},z.vertexShader=g+z.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+S).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 transformedNormal=normalMatrix*aN;`).replace("#include <begin_vertex>",x+`
 vHy=(position.y+.5)*aS.y; vHb=instanceMatrix[3].xz+transformed.xz*.8;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
#if defined(USE_SHADOWMAP)
 worldPosition=vec4(instanceMatrix[3].xyz+vec3(0.,aS.y*mix(.45,.85,position.y+.5),0.)+aN*.10,1.);
#endif`),z.fragmentShader=`uniform sampler2D uLw2; varying float vHy; varying vec2 vHb; varying vec2 vCe;
`+z.fragmentShader.replace("#include <alphamap_fragment>",`vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x); float hbA=ce_k*texture2D(alphaMap,vAlphaMapUv).g,far=smoothstep(.006,.022,fwidth(vHb.x)+fwidth(vHb.y)+fwidth(vHy)); diffuseColor.a*=hbA*mix(1.,1.35,far);
   {vec3 k=pow(texture2D(alphaMap,vAlphaMapUv+vec2(0.,.5)).rgb,vec3(2.2)); k*=diffuseColor.rgb; vec3 g=textureLod(uLw2,vHb/9.4+.5,3.).rgb; g=mix(g,vec3(g.g*.80,g.g,g.g*.42),.85*smoothstep(.92,1.04,g.r/max(g.g,.001))); float nb=n2(vec2((vHb.x+vHb.y)*38.,(vHb.x-vHb.y)*9.)),up_=smoothstep(.0,.105,vHy-.055*nb); diffuseColor.a*=step(.030*nb,vHy); diffuseColor.rgb=mix(g*1.02,k*mix(vec3(.70,.80,.80),vec3(1.),smoothstep(.04,.20,vHy)),up_);}`)},Pc.onBeforeCompile=z=>{z.fragmentShader=`varying vec2 vCe;
`+z.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
 {vec2 ce_w=max(vec2(.004),.5*fwidth(vCe));float ce_k=step(vCe.y,1.-ce_w.y)*step(ce_w.x,vCe.x)*step(vCe.x,1.-ce_w.x);diffuseColor.a*=ce_k;}`),z.vertexShader=g+z.vertexShader.replace("#include <uv_vertex>","#include <uv_vertex>"+S).replace("#include <begin_vertex>",x+`
 {float ce_=abs(aS.w)-1.;if(ce_<1.5||abs(ce_-3.)<.5)transformed*=0.;}`)},Pc.customProgramCacheKey=()=>"herbdepth"}let Hf=Ee("#7a5a3c",{kind:7}),kf=P(new kn({color:"#4b2b22",roughness:.55}),{kind:8}),oo=.78,ao=.72,qs=g=>{let x=g*lt;return-.15+.05*Math.sin(3*x+1)+.04*Math.sin(5*x+2.2)+.028*Math.sin(11*x+.5)+.016*Math.sin(23*x)},qf=[[-.8,.22,4,.46],[-.5,.22,5,.56],[-.18,.3,4,.6],[.08,.42,5,.56],[.3,.34,4,.5],[.2,.6,10,.32],[.26,.6,6,.34],[.44,.15,8,.68],[.64,.17,8,.62],[.6,.42,6,.38],[.88,.2,4,.66],[1.18,.26,4,.56],[1,.5,11,.4],[1.42,.22,11,.54],[1.34,.48,10,.32],[1.62,.36,5,.56],[1.84,.34,4,.5],[1.7,.58,11,.36],[1.99,.24,5,.46],[2.2,.16,6,.36],[2.42,.14,10,.3],[-.44,.46,6,.32]],Yf=P(new kn({color:"#fff",roughness:.85}),{a:.16,b:.12,leaf:2});for(let g=0;g<2;g++)Bn["pad"+g]=(()=>{let x=new ls(1,1),S=x.attributes.position,I=[];for(let z=0;z<S.count;z+=3){let Z=[0,1,2].map(X=>[S.getX(z+X),S.getY(z+X),S.getZ(z+X)]);if(!(Z[0][1]+Z[1][1]+Z[2][1]<-.6))for(let[X,O,q]of Z){let D=1+.2*nt(X*1.6+g*7,O*1.6,q*1.6+3);I.push(X*D,O*D,q*D)}}let C=new mn;return C.setAttribute("position",new Ie(I,3)),C.computeVertexNormals(),C})();Bn.rock=(()=>{let g=new ls(1,1),x=g.attributes.position;for(let S=0;S<x.count;S++){let I=[x.getX(S),x.getY(S),x.getZ(S)],C=1+.22*nt(I[0]*1.7+3,I[1]*1.7,I[2]*1.7+8);x.setXYZ(S,...I.map(z=>z*C))}return g.computeVertexNormals(),g})(),Bn.lf=ui(.13,.075,.008,.015,2,1),Bn.pet=ui(.122,.1,.014,.016,4,1.7),Bn.vine=yn(.017,.014,1,4),Bn.ivy=(()=>{let g=[[0,.012],[.075,.055],[.128,.03],[.098,-.04],[.172,-.095],[.08,-.14],[0,-.275]],x=[...g,...g.slice(1,-1).reverse().map(([X,O])=>[-X,O])],S=[],I=[0,-.085,.04],C=[0,-.085,-.014],z=x.length;for(let X=0;X<z;X++){let O=[...x[X],0],q=[...x[(X+1)%z],0];S.push(...I,...q,...O,...C,...O,...q)}let Z=new mn;return Z.setAttribute("position",new Ie(S,3)),Z.computeVertexNormals(),Z})();let Jf=["#566f3a","#66803f","#758f4a","#4b6235"],Kf=["#93a955","#a2b562"];Object.assign(Bn,(()=>{let g={};for(let S=0;S<3;S++){let I=new ls(1,1),C=I.attributes.position;for(let z=0;z<C.count;z++){let Z=C.getX(z),X=C.getY(z),O=C.getZ(z),q=1+.26*nt(Z*1.9+S*9,X*1.9,O*1.9);C.setXYZ(z,Z*q,X*q,O*q)}I.computeVertexNormals(),g["moss"+S]=I}let x=new ls(1,0);return g.crumb=x,g})(),{grass:ui(.34,.042,.012,-.1,4,.6),weed:ui(.22,.085,.012,-.05,4,1.2)});let jf=["#77853f","#87934a","#697739","#8f9850"],fu=["#7d9440","#91a64c","#6a8138"],tp=new xe("#a57f5a"),ep=Ee("#56643a",{a:.3,b:.55}),xa=P(new kn({vertexColors:!0,roughness:.95}),{a:.24,b:.1,rock:1}),N1=P(new kn({vertexColors:!0,roughness:.95,flatShading:!0}),{a:.42,b:.3}),Ic=!0,pu=["#d98b3a","#6b3d22"],mu=["#a08fcb","#e0b64a"],gu=["#efe8d6","#e0b64a"],Lc=(g,x)=>Bt(x,g),Ei=new vi(28,1,.8,160),ai=new yc(Ei,i.domElement);ai.enableDamping=!0,ai.enablePan=!1,ai.minDistance=8,ai.maxDistance=60,ai.maxPolarAngle=1.56;let ms=null,xu=(g,x,S)=>new W(g,x,S),sp={all:[-.22,.34,1],side:[0,.03,1],back:[.35,.5,-1],top:[0,1,.02]};ai.addEventListener("start",()=>{ms=null,document.body.classList.add("touched")}),ai.maxDistance=48,lr.addEventListener("keydown",g=>{let x={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[g.key];if(!x)return;g.preventDefault(),ms=null;let S=new ks().setFromVector3(Ei.position.clone().sub(ai.target));S.theta+=x[0],S.phi=Math.min(ai.maxPolarAngle,Math.max(.05,S.phi+x[1])),Ei.position.setFromSpherical(S).add(ai.target),t=!0,document.body.classList.add("touched")}),new ResizeObserver(yu).observe(lr),await a(.84),yu(),_u(),vu("all",!0),await a(.93),window.hold||await Promise.race([i.compileAsync(n,Ei).catch(()=>{}),new Promise(g=>setTimeout(g,6e3))]),await a(.97),ai.update(),i.render(n,Ei),t=!0,await a(1),Cf.textContent="",document.body.classList.add("ready"),window.ready=1,window.go=vu,window.S=ke,window.cam=Ei,window.UJ=$,window.view=(g,x)=>{ms=null,Ei.position.set(...g),ai.target.set(...x),ai.maxPolarAngle=3,ai.update()},window.stat=()=>{let g=0,x=0;return n.traverse(S=>{S.isInstancedMesh?(g+=S.count,x+=S.count*S.geometry.attributes.position.count/3):S.isMesh&&(x+=(S.geometry.index?S.geometry.index.count:S.geometry.attributes.position.count)/3)}),{copies:g,kinds:Le.size,tris:Math.round(x),calls:i.info.render.calls}},window.build=_u,window.all=()=>{let g=[];return n.traverse(x=>{x.isMesh&&x!==Ue&&!x.geometry.attributes.color&&g.push(x.geometry)}),g};let Mu=()=>(ms&&(ai.target.lerp(ms[0],.12),Ei.position.lerp(ms[1],.12),Ei.position.distanceTo(ms[1])<.02&&(ms=null),t=!0),ai.update());window.frame=()=>{Mu(),i.render(n,Ei),t=!1},(function g(){window.hold||((Mu()||t)&&(i.render(n,Ei),t=!1),requestAnimationFrame(g))})()}catch(i){Cf.textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u7ACB\u4F53\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",console.error(i)}
