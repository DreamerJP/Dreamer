var lg=0,Md=1,ug=2;var oc=1,hg=2,Ga=3,ji=0,vn=1,Wt=2,ws=0,jr=1,cc=2,Sd=3,Td=4,dg=5;var As=100,fg=101,pg=102,mg=103,gg=104,xg=200,bg=201,vg=202,_g=203,wd=204,Ad=205,yg=206,Mg=207,Sg=208,Tg=209,wg=210,Ag=211,Eg=212,Rg=213,Cg=214,Al=0,El=1,Rl=2,pa=3,Cl=4,Pl=5,Ll=6,Il=7,Ed=0,Pg=1,Lg=2,Ki=0,Rd=1,Cd=2,Pd=3,Ld=4,Id=5,Dd=6,Nd=7,ad="attached",Ig="detached",Fd=300,wr=301,Kr=302,Es=303,lc=304,Vn=1e3,Gn=1001,ma=1002,Pt=1003,Va=1004;var uc=1005;var At=1006,Zl=1007;var un=1008;var jn=1009,Ud=1010,Od=1011,Ha=1012,Ql=1013,Kn=1014,en=1015,hn=1016,eu=1017,tu=1018,Rs=1020,Bd=35902,zd=35899,kd=1021,Gd=1022,pi=1023,Vi=1026,Yi=1027,nu=1028,iu=1029,Yr=1030,ru=1031;var su=1033,hc=33776,dc=33777,fc=33778,pc=33779,au=35840,ou=35841,cu=35842,lu=35843,uu=36196,hu=37492,du=37496,fu=37488,pu=37489,mc=37490,mu=37491,gu=37808,xu=37809,bu=37810,vu=37811,_u=37812,yu=37813,Mu=37814,Su=37815,Tu=37816,wu=37817,Au=37818,Eu=37819,Ru=37820,Cu=37821,Pu=36492,Lu=36494,Iu=36495,Du=36283,Nu=36284,gc=36285,Fu=36286;var ps=2300,ms=2301,Tl=2302,od=2303,cd=2400,ld=2401,ud=2402,Dg=2500;var Vd=0,xc=1,Wa=2,Ng=3200;var Uu=0,Fg=1,Yn="",Ft="srgb",on="srgb-linear",Io="linear",Et="srgb";var wl=7680;var Ug=519,Og=512,Bg=513,zg=514,Hd=515,kg=516,Gg=517,Wd=518,qd=519,Xd=35044;var Cs="300 es",hi=2e3,ga=2001;function tv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nv.Float16Array=Float16Array);function iv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vg(){let i=xa("canvas");return i.style.display="block",i}var dm={},ba=null;function Do(...i){let e="THREE."+i.shift();ba?ba("log",e,...i):console.log(e,...i)}function Hg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Hg(i);let e="THREE."+i.shift();if(ba)ba("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=Hg(i);let e="THREE."+i.shift();if(ba)ba("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function di(...i){let e=i.join(" ");e in dm||(dm[e]=!0,Fe(...i))}function Wg(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var qg={[Al]:Al,[Rl]:Ll,[Cl]:Cl,[pa]:Pl,[El]:El,[Ll]:Rl,[Il]:Il,[Pl]:pa},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fm=1234567,Ro=Math.PI/180,gs=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function jd(i,e){return(i%e+e)%e}function rv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function sv(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function av(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function ov(i,e=1){return e-Math.abs(jd(i,e*2)-e)}function cv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function uv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hv(i,e){return i+Math.random()*(e-i)}function dv(i){return i*(.5-Math.random())}function fv(i){i!==void 0&&(fm=i);let e=fm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pv(i){return i*Ro}function mv(i){return i*gs}function gv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bv(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),d=s((e-n)/2),h=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*u,o*l);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bu={DEG2RAD:Ro,RAD2DEG:gs,generateUUID:Di,clamp:et,euclideanModulo:jd,mapLinear:rv,inverseLerp:sv,lerp:Co,damp:av,pingpong:ov,smoothstep:cv,smootherstep:lv,randInt:uv,randFloat:hv,randFloatSpread:dv,seededRandom:fv,degToRad:pv,radToDeg:mv,isPowerOfTwo:gv,ceilPowerOfTwo:xv,floorPowerOfTwo:bc,setQuaternionFromProperEuler:bv,normalize:Yd,denormalize:Kd},ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],f=s[a+1],p=s[a+2],b=s[a+3];if(d!==b||c!==h||l!==f||u!==p){let g=c*h+l*f+u*p+d*b;g<0&&(h=-h,f=-f,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,c=c*m+h*o,l=l*m+f*o,u=u*m+p*o,d=d*m+b*o}else{c=c*m+h*o,l=l*m+f*o,u=u*m+p*o,d=d*m+b*o;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[a],h=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+u*d+c*f-l*h,e[t+1]=c*p+u*h+l*d-o*f,e[t+2]=l*p+u*f+o*h-c*d,e[t+3]=u*p-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),d=o(s/2),h=c(n/2),f=c(r/2),p=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"YZX":this._x=h*u*d+l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d-h*f*p;break;case"XZY":this._x=h*u*d-l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d+h*f*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lh.copy(this).projectOnVector(e),this.sub(Lh)}reflect(e){return this.sub(Lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lh=new P,pm=new ei,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],b=r[0],g=r[3],m=r[6],v=r[1],y=r[4],_=r[7],T=r[2],S=r[5],x=r[8];return s[0]=a*b+o*v+c*T,s[3]=a*g+o*y+c*S,s[6]=a*m+o*_+c*x,s[1]=l*b+u*v+d*T,s[4]=l*g+u*y+d*S,s[7]=l*m+u*_+d*x,s[2]=h*b+f*v+p*T,s[5]=h*g+f*y+p*S,s[8]=h*m+f*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,f=l*s-a*c,p=t*d+n*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=d*b,e[1]=(r*l-u*n)*b,e[2]=(o*n-r*a)*b,e[3]=h*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ih.makeScale(e,t)),this}rotate(e){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ih.makeRotation(-e)),this}translate(e,t){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ih=new Ke,mm=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gm=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vv(){let i={enabled:!0,workingColorSpace:on,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Et&&(r.r=mr(r.r),r.g=mr(r.g),r.b=mr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(r.r=fa(r.r),r.g=fa(r.g),r.b=fa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yn?Io:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[on]:{primaries:e,whitePoint:n,transfer:Io,toXYZ:mm,fromXYZ:gm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:mm,fromXYZ:gm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var ct=vv();function mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,Dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qs===void 0&&(Qs=xa("canvas")),Qs.width=e.width,Qs.height=e.height;let r=Qs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=mr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mr(t[n]/255)*255):t[n]=mr(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_v=0,va=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Dh(r[a].image)):s.push(Dh(r[a]))}else s=Dh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var yv=0,Nh=new P,cn=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,r=Gn,s=At,a=un,o=pi,c=jn,l=i.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Di(),this.name="",this.source=new va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nh).x}get height(){return this.source.getSize(Nh).y}get depth(){return this.source.getSize(Nh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Fd;cn.DEFAULT_ANISOTROPY=1;var at=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],p=c[9],b=c[2],g=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+b)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,T=(m+1)/2,S=(u+h)/4,x=(d+b)/4,M=(p+g)/4;return y>_&&y>T?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=S/n,s=x/n):_>T?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=S/r,s=M/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=x/s,r=M/s),this.set(n,r,s,t),this}let v=Math.sqrt((g-p)*(g-p)+(d-b)*(d-b)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-b)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new cn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new va(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends Nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},No=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,c,l,u,d,h,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,d,h,f,p,b,g)}set(e,t,n,r,s,a,o,c,l,u,d,h,f,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ea.setFromMatrixColumn(e,0).length(),s=1/ea.setFromMatrixColumn(e,1).length(),a=1/ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,b=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,p=l*u,b=l*d;t[0]=h+b*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=b+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,p=l*u,b=l*d;t[0]=h-b*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,b=o*d;t[0]=c*u,t[4]=p*l-f,t[8]=h*l+b,t[1]=c*d,t[5]=b*l+h,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=b-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+p,t[10]=h-b*d}else if(e.order==="XZY"){let h=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+b,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mv,e,Sv)}lookAt(e,t,n){let r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ur.crossVectors(n,Zn),Ur.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ur.crossVectors(n,Zn)),Ur.normalize(),Xc.crossVectors(Zn,Ur),r[0]=Ur.x,r[4]=Xc.x,r[8]=Zn.x,r[1]=Ur.y,r[5]=Xc.y,r[9]=Zn.y,r[2]=Ur.z,r[6]=Xc.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],b=n[6],g=n[10],m=n[14],v=n[3],y=n[7],_=n[11],T=n[15],S=r[0],x=r[4],M=r[8],C=r[12],E=r[1],D=r[5],O=r[9],L=r[13],U=r[2],B=r[6],G=r[10],k=r[14],$=r[3],q=r[7],K=r[11],ce=r[15];return s[0]=a*S+o*E+c*U+l*$,s[4]=a*x+o*D+c*B+l*q,s[8]=a*M+o*O+c*G+l*K,s[12]=a*C+o*L+c*k+l*ce,s[1]=u*S+d*E+h*U+f*$,s[5]=u*x+d*D+h*B+f*q,s[9]=u*M+d*O+h*G+f*K,s[13]=u*C+d*L+h*k+f*ce,s[2]=p*S+b*E+g*U+m*$,s[6]=p*x+b*D+g*B+m*q,s[10]=p*M+b*O+g*G+m*K,s[14]=p*C+b*L+g*k+m*ce,s[3]=v*S+y*E+_*U+T*$,s[7]=v*x+y*D+_*B+T*q,s[11]=v*M+y*O+_*G+T*K,s[15]=v*C+y*L+_*k+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],v=c*f-l*h,y=o*f-l*d,_=o*h-c*d,T=a*f-l*u,S=a*h-c*u,x=a*d-o*u;return t*(b*v-g*y+m*_)-n*(p*v-g*T+m*S)+r*(p*y-b*T+m*x)-s*(p*_-b*S+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(s*u-o*c)+r*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],v=t*o-n*a,y=t*c-r*a,_=t*l-s*a,T=n*c-r*o,S=n*l-s*o,x=r*l-s*c,M=u*b-d*p,C=u*g-h*p,E=u*m-f*p,D=d*g-h*b,O=d*m-f*b,L=h*m-f*g,U=v*L-y*O+_*D+T*E-S*C+x*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(o*L-c*O+l*D)*B,e[1]=(r*O-n*L-s*D)*B,e[2]=(b*x-g*S+m*T)*B,e[3]=(h*S-d*x-f*T)*B,e[4]=(c*E-a*L-l*C)*B,e[5]=(t*L-r*E+s*C)*B,e[6]=(g*_-p*x-m*y)*B,e[7]=(u*x-h*_+f*y)*B,e[8]=(a*O-o*E+l*M)*B,e[9]=(n*E-t*O-s*M)*B,e[10]=(p*S-b*_+m*v)*B,e[11]=(d*_-u*S-f*v)*B,e[12]=(o*C-a*D-c*M)*B,e[13]=(t*D-n*C+r*M)*B,e[14]=(b*y-p*T-g*v)*B,e[15]=(u*T-d*y+h*v)*B,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,f=s*u,p=s*d,b=a*u,g=a*d,m=o*d,v=c*l,y=c*u,_=c*d,T=n.x,S=n.y,x=n.z;return r[0]=(1-(b+m))*T,r[1]=(f+_)*T,r[2]=(p-y)*T,r[3]=0,r[4]=(f-_)*S,r[5]=(1-(h+m))*S,r[6]=(g+v)*S,r[7]=0,r[8]=(p+y)*x,r[9]=(g-v)*x,r[10]=(1-(h+b))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ea.set(r[0],r[1],r[2]).length(),o=ea.set(r[4],r[5],r[6]).length(),c=ea.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ei.copy(this);let l=1/a,u=1/o,d=1/c;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,t.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=hi,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,b;if(c)p=s/(a-s),b=a*s/(a-s);else if(o===hi)p=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===ga)p=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=hi,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),p,b;if(c)p=1/(a-s),b=a/(a-s);else if(o===hi)p=-2/(a-s),b=-(a+s)/(a-s);else if(o===ga)p=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ea=new P,Ei=new ze,Mv=new P(0,0,0),Sv=new P(1,1,1),Ur=new P,Xc=new P,Zn=new P,xm=new ze,bm=new ei,gr=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bm.setFromEuler(this),this.setFromQuaternion(bm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tv=0,vm=new P,ta=new ei,cr=new ze,jc=new P,xo=new P,wv=new P,Av=new ei,_m=new P(1,0,0),ym=new P(0,1,0),Mm=new P(0,0,1),Sm={type:"added"},Ev={type:"removed"},na={type:"childadded",child:null},Fh={type:"childremoved",child:null},Uh=!0,Oh=!0,Ht=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new gr,n=new ei,r=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ke}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Uh,this.matrixWorldAutoUpdate=Oh,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(_m,e)}rotateY(e){return this.rotateOnAxis(ym,e)}rotateZ(e){return this.rotateOnAxis(Mm,e)}translateOnAxis(e,t){return vm.copy(e).applyQuaternion(this.quaternion),this.position.add(vm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_m,e)}translateY(e){return this.translateOnAxis(ym,e)}translateZ(e){return this.translateOnAxis(Mm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jc.copy(e):jc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cr.lookAt(xo,jc,this.up):cr.lookAt(jc,xo,this.up),this.quaternion.setFromRotationMatrix(cr),r&&(cr.extractRotation(r.matrixWorld),ta.setFromRotationMatrix(cr),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sm),na.child=e,this.dispatchEvent(na),na.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ev),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sm),na.child=e,this.dispatchEvent(na),na.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,Av,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh=e}};Ht.DEFAULT_UP=new P(0,1,0);var yt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rv={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(l,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rv)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Bh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ct.workingColorSpace){if(e=jd(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Bh(a,s,e+1/3),this.g=Bh(a,s,e),this.b=Bh(a,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Xg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ct.workingToColorSpace(Tn.copy(this),e),Math.round(et(Tn.r*255,0,255))*65536+Math.round(et(Tn.g*255,0,255))*256+Math.round(et(Tn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,r=Tn.g,s=Tn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Ft){ct.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,r=Tn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(ls),Ri.s===0&&(Ri.h=ls.h),ls.s===0&&(ls.h=Ri.h);let n=Co(Ri.h,ls.h,t),r=Co(Ri.s,ls.s,t),s=Co(Ri.l,ls.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Oe;Oe.NAMES=Xg;var Wi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new P,lr=new P,zh=new P,ur=new P,ia=new P,ra=new P,Tm=new P,kh=new P,Gh=new P,Vh=new P,Hh=new at,Wh=new at,qh=new at,Fo=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ci.subVectors(r,t),lr.subVectors(n,t),zh.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(lr),c=Ci.dot(zh),l=lr.dot(lr),u=lr.dot(zh),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,p=(a*u-o*c)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,ur)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ur.x),c.addScaledVector(a,ur.y),c.addScaledVector(o,ur.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Hh.setScalar(0),Wh.setScalar(0),qh.setScalar(0),Hh.fromBufferAttribute(e,t),Wh.fromBufferAttribute(e,n),qh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Hh,s.x),a.addScaledVector(Wh,s.y),a.addScaledVector(qh,s.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),lr.subVectors(e,t),Ci.cross(lr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Ci.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ia.subVectors(r,n),ra.subVectors(s,n),kh.subVectors(e,n);let c=ia.dot(kh),l=ra.dot(kh);if(c<=0&&l<=0)return t.copy(n);Gh.subVectors(e,r);let u=ia.dot(Gh),d=ra.dot(Gh);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(ia,a);Vh.subVectors(e,s);let f=ia.dot(Vh),p=ra.dot(Vh);if(p>=0&&f<=p)return t.copy(s);let b=f*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(ra,o);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return Tm.subVectors(s,r),o=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(Tm,o);let m=1/(g+b+h);return a=b*m,o=h*m,t.copy(n).addScaledVector(ia,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ln=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pi):Pi.fromBufferAttribute(s,a),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kc.copy(n.boundingBox)),Kc.applyMatrix4(e.matrixWorld),this.union(Kc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bo),Yc.subVectors(this.max,bo),sa.subVectors(e.a,bo),aa.subVectors(e.b,bo),oa.subVectors(e.c,bo),!Xh(Cv,sa,aa,oa,Yc)))return!1;Or.subVectors(aa,sa),Br.subVectors(oa,aa),us.subVectors(sa,oa);let t=[0,-Or.z,Or.y,0,-Br.z,Br.y,0,-us.z,us.y,Or.z,0,-Or.x,Br.z,0,-Br.x,us.z,0,-us.x,-Or.y,Or.x,0,-Br.y,Br.x,0,-us.y,us.x,0];return Xh(t,sa,aa,oa,Yc)?(Jc.crossVectors(Or,Br),t=[Jc.x,Jc.y,Jc.z],Xh(t,sa,aa,oa,Yc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hr=[new P,new P,new P,new P,new P,new P,new P,new P],Pi=new P,Kc=new ln,sa=new P,aa=new P,oa=new P,Or=new P,Br=new P,us=new P,bo=new P,Yc=new P,Jc=new P,hs=new P,Cv=[1,0,0,0,1,0,0,0,1];function Xh(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){hs.fromArray(i,s);let o=r.x*Math.abs(hs.x)+r.y*Math.abs(hs.y)+r.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),u=n.dot(hs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var rn=new P,$c=new ee,Pv=0,sn=class extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xd,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?Ou(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$c.fromBufferAttribute(this,t),$c.applyMatrix3(e),this.setXY(t,$c.x,$c.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.array)}};var Sa=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ta=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lv=new ln,vo=new P,jh=new P,Hn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(jh)),this.expandByPoint(vo.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Iv=0,ui=new ze,Kh=new Ht,ca=new P,Qn=new ln,_o=new ln,Bi=new P,Zc=new P,Qc=new P,Tt=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tv(e)?Ta:Sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Kh.lookAt(e),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(Zc.addVectors(this.boundingBox.min,Qn.min),Qc.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Zc),this.boundingBox.expandByPoint(Qc)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];_o.setFromBufferAttribute(o),this.morphTargetsRelative?(Zc.addVectors(Qn.min,_o.min),Qc.addVectors(Qn.max,_o.max),Qn.expandByPoint(Zc),Qn.expandByPoint(Qc)):(Qn.expandByPoint(_o.min),Qn.expandByPoint(_o.max))}Qn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Bi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Bi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Bi.fromBufferAttribute(o,l),c&&(ca.fromBufferAttribute(e,l),Bi.add(ca)),r=Math.max(r,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;let u=new P,d=new P,h=new P,f=new ee,p=new ee,b=new ee,g=new P,m=new P;function v(C,E,D){l[C]=l[E]=l[D]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,D),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,E),b.fromBufferAttribute(s,D),d.sub(u),h.sub(u),p.sub(f),b.sub(f);let O=1/(p.x*b.y-b.x*p.y);isFinite(O)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(h,-p.y).multiplyScalar(O),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-b.x).multiplyScalar(O),o[C].add(g),o[E].add(g),o[D].add(g),c[C].add(m),c[E].add(m),c[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){let D=y[C],O=D.start,L=D.count;for(let U=O,B=Math.min(e.count,O+L);U<B;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new P,T=new P,S=new P,x=new P;function M(C){S.fromBufferAttribute(r,C),x.copy(S);let E=o[C];_.copy(E),_.sub(S.multiplyScalar(S.dot(E))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),T.crossVectors(x,E);let O=T.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,O)}for(let C=0,E=n.count;C<E;++C)l[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new P,s=new P,a=new P,o=new P,c=new P,l=new P,u=new P,d=new P;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bi.fromBufferAttribute(e,t),Bi.normalize(),e.setXYZ(t,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,p=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let m=0;m<u;m++)h[p++]=l[f++]}return new sn(h,u,d)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xd,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new P,Aa=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Ou(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Do("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Do("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.data.array)}},Yh=new P,Dv=new P,Nv=new Ke,kn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Yh.subVectors(n,t).cross(Dv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Yh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nv.getNormalMatrix(e),r=this.coplanarPoint(Yh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fv=0,Wn=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=jr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wd,this.blendDst=Ad,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ug,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var dr=new P,Jh=new P,el=new P,tl=new P,Gr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jh.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(Jh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(el),o=tl.dot(this.direction),c=-tl.dot(el),l=tl.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*c-o,h=a*o-c,p=s*u,d>=0)if(h>=-p)if(h<=p){let b=1/u;d*=b,h*=b,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Jh).addScaledVector(el,h),f}intersectSphere(e,t){if(e.radius<0)return null;dr.subVectors(e.center,this.origin);let n=dr.dot(this.direction),r=dr.dot(dr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(c),T=Math.abs(l),S=Math.abs(u),x,M,C,E,D,O,L,U,B,G,k,$;if(_>=T&&_>=S?(C=c,O=d,B=p,$=m,c>=0?(x=l,M=u,E=h,D=f,L=b,U=g,G=v,k=y):(x=u,M=l,E=f,D=h,L=g,U=b,G=y,k=v)):T>=S?(C=l,O=h,B=b,$=v,l>=0?(x=u,M=c,E=f,D=d,L=g,U=p,G=y,k=m):(x=c,M=u,E=d,D=f,L=p,U=g,G=m,k=y)):(C=u,O=f,B=g,$=y,u>=0?(x=c,M=l,E=d,D=h,L=p,U=b,G=m,k=v):(x=l,M=c,E=h,D=d,L=b,U=p,G=v,k=m)),C===0)return null;let q=x/C,K=M/C,ce=1/C,de=E-q*O,te=D-K*O,z=L-q*B,se=U-K*B,ue=G-q*$,Re=k-K*$,xe=ue*se-Re*z,Ue=de*Re-te*ue,gt=z*te-se*de;if(r){if(xe<0||Ue<0||gt<0)return null}else if((xe<0||Ue<0||gt<0)&&(xe>0||Ue>0||gt>0))return null;let Me=xe+Ue+gt;if(Me===0)return null;let je=ce*(xe*O+Ue*B+gt*$);return(Me>0?je<0:je>0)?null:this.at(je/Me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Am=new ze,ds=new Gr,nl=new Hn,Em=new P,il=new P,rl=new P,sl=new P,Rm=new P,Cm=new P,Pm=new P,al=new ee,ol=new ee,cl=new ee,$h=new at,ll=new at,Lm=new P,ul=new P,Ye=class extends Ht{constructor(e=new Tt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(a&&c){ll.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=c[l];d!==0&&($h.fromBufferAttribute(a[l],t),o?ll.addScaledVector($h,d):ll.addScaledVector($h.sub(n),d))}n.add(ll)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),ds.copy(e.ray).recast(e.near),!(nl.containsPoint(ds.origin)===!1&&(ds.intersectSphere(nl,Em)===null||ds.origin.distanceToSquared(Em)>(e.far-e.near)**2))&&(Am.copy(s).invert(),ds.copy(e.ray).applyMatrix4(Am),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let S=o.getX(_),x=o.getX(_+1),M=o.getX(_+2);r=hl(this,m,e,n,l,u,d,S,x,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);r=hl(this,a,e,n,l,u,d,v,y,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let g=h[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let S=_,x=_+1,M=_+2;r=hl(this,m,e,n,l,u,d,S,x,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let v=g,y=g+1,_=g+2;r=hl(this,a,e,n,l,u,d,v,y,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Uv(i,e,t,n,r,s,a,o){let c;if(e.side===vn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===ji,o),c===null)return null;ul.copy(o),ul.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ul);return l<t.near||l>t.far?null:{distance:l,point:ul.clone(),object:i}}function hl(i,e,t,n,r,s,a,o,c,l){i.getVertexAttribute("position",o,il),i.getVertexAttribute("position",c,rl),i.getVertexAttribute("position",l,sl);let u=Uv(i,e,t,n,il,rl,sl,Lm);if(u){let d=new P;Fo.getBarycoord(Lm,il,rl,sl,d),r&&(i.getVertexAttribute("uv",o,al),i.getVertexAttribute("uv",c,ol),i.getVertexAttribute("uv",l,cl),u.uv=new ee().addScaledVector(al,d.x).addScaledVector(ol,d.y).addScaledVector(cl,d.z)),s&&(i.getVertexAttribute("uv1",o,al),i.getVertexAttribute("uv1",c,ol),i.getVertexAttribute("uv1",l,cl),u.uv1=new ee().addScaledVector(al,d.x).addScaledVector(ol,d.y).addScaledVector(cl,d.z)),a&&(i.getVertexAttribute("normal",o,Rm),i.getVertexAttribute("normal",c,Cm),i.getVertexAttribute("normal",l,Pm),u.normal=new P().addScaledVector(Rm,d.x).addScaledVector(Cm,d.y).addScaledVector(Pm,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new P,materialIndex:0};Fo.getNormal(il,rl,sl,h.normal),u.face=h,u.barycoord=d}return u}var yo=new at,Im=new at,Dm=new at,Nm=new at,Mo=new at,dl=new P,Zh=new Hn,Fm=new ze,Qh=new Gr,Uo=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ad,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dl),this.boundingBox.expandByPoint(dl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dl),this.boundingSphere.expandByPoint(dl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zh.copy(this.boundingSphere),Zh.applyMatrix4(r),e.ray.intersectsSphere(Zh)!==!1&&(Fm.copy(r).invert(),Qh.copy(e.ray).applyMatrix4(Fm),!(this.boundingBox!==null&&Qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Mo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Mo),n.x=Mo.x,n.y=Mo.y,n.z=Mo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ad?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ig?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Im.fromBufferAttribute(r.attributes.skinIndex,e),Dm.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(yo.copy(t),t.set(0,0,0,0)):(yo.set(t.x,t.y,t.z,1),t.set(0,0,0)),yo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Dm.getComponent(s);if(a!==0){let o=Im.getComponent(s);Nm.copy(yo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Nm,a)}}return t.isVector4&&(t.w=yo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},ti=class extends cn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Pt,u=Pt,d,h){super(null,a,o,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Um=new ze,Ov=new ze,Oo=class i{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Ov;Um.multiplyMatrices(o,t[s]),Um.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ti(t,e,e,pi,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Fe("Skeleton: No bone found with UUID:",s),a=new Ea),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},ni=class extends sn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new ze,Om=new ze,fl=[],Bm=new ln,Bv=new ze,So=new Ye,To=new Hn,Vr=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Bv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),Bm.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(Bm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,la),To.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(To)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),e.ray.intersectsSphere(To)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,la),Om.multiplyMatrices(n,la),So.matrixWorld=Om,So.raycast(e,fl);for(let a=0,o=fl.length;a<o;a++){let c=fl[a];c.instanceId=s,c.object=this,t.push(c)}fl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(r*this.count),r,this.count,nu,en));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new Hn,zv=new ee(.5,.5),pl=new P,Hr=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,s=new kn,a=new kn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],b=s[9],g=s[10],m=s[11],v=s[12],y=s[13],_=s[14],T=s[15];if(r[0].setComponents(l-a,f-u,m-p,T-v).normalize(),r[1].setComponents(l+a,f+u,m+p,T+v).normalize(),r[2].setComponents(l+o,f+d,m+b,T+y).normalize(),r[3].setComponents(l-o,f-d,m-b,T-y).normalize(),n)r[4].setComponents(c,h,g,_).normalize(),r[5].setComponents(l-c,f-h,m-g,T-_).normalize();else if(r[4].setComponents(l-c,f-h,m-g,T-_).normalize(),t===hi)r[5].setComponents(l+c,f+h,m+g,T+_).normalize();else if(t===ga)r[5].setComponents(c,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=zv.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pl.x=r.normal.x>0?e.max.x:e.min.x,pl.y=r.normal.y>0?e.max.y:e.min.y,pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zm=new ze,Fl=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];zm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Hr),n[r].setFromProjectionMatrix(zm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Hr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ra=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ul=new P,Ol=new P,km=new ze,wo=new Gr,ml=new Hn,ed=new P,Gm=new P,xs=class extends Ht{constructor(e=new Tt,t=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ul.fromBufferAttribute(t,r-1),Ol.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ul.distanceTo(Ol);e.setAttribute("lineDistance",new Je(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),ml.radius+=s,e.ray.intersectsSphere(ml)===!1)return;km.copy(r).invert(),wo.copy(e.ray).applyMatrix4(km);let o=s/r.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=l){let m=u.getX(b),v=u.getX(b+1),y=gl(this,e,wo,c,m,v,b);y&&t.push(y)}if(this.isLineLoop){let b=u.getX(p-1),g=u.getX(f),m=gl(this,e,wo,c,b,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=l){let m=gl(this,e,wo,c,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=gl(this,e,wo,c,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function gl(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Ul.fromBufferAttribute(o,r),Ol.fromBufferAttribute(o,s),t.distanceSqToSegment(Ul,Ol,ed,Gm)>n)return;ed.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ed);if(!(l<e.near||l>e.far))return{distance:l,point:Gm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Vm=new P,Hm=new P,Bo=class extends xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Vm.fromBufferAttribute(t,r),Hm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Vm.distanceTo(Hm);e.setAttribute("lineDistance",new Je(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zo=class extends xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ca=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wm=new ze,hd=new Gr,xl=new Hn,bl=new P,ko=class extends Ht{constructor(e=new Tt,t=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),xl.radius+=s,e.ray.intersectsSphere(xl)===!1)return;Wm.copy(r).invert(),hd.copy(e.ray).applyMatrix4(Wm);let o=s/r.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=h,b=f;p<b;p++){let g=l.getX(p);bl.fromBufferAttribute(d,g),qm(bl,g,c,r,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,b=f;p<b;p++)bl.fromBufferAttribute(d,p),qm(bl,p,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function qm(i,e,t,n,r,s,a){let o=hd.distanceSqToPoint(i);if(o<t){let c=new P;hd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Go=class extends cn{constructor(e=[],t=wr,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qi=class extends cn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends cn{constructor(e,t,n=Kn,r,s,a,o=Pt,c=Pt,l,u=Vi,d=1){if(u!==Vi&&u!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vo=class extends fi{constructor(e,t=Kn,n=wr,r,s,a=Pt,o=Pt,c,l=Vi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ho=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qn=class i extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2));function p(b,g,m,v,y,_,T,S,x,M,C){let E=_/x,D=T/M,O=_/2,L=T/2,U=S/2,B=x+1,G=M+1,k=0,$=0,q=new P;for(let K=0;K<G;K++){let ce=K*D-L;for(let de=0;de<B;de++){let te=de*E-O;q[b]=te*v,q[g]=ce*y,q[m]=U,l.push(q.x,q.y,q.z),q[b]=0,q[g]=0,q[m]=S>0?1:-1,u.push(q.x,q.y,q.z),d.push(de/x),d.push(1-K/M),k+=1}}for(let K=0;K<M;K++)for(let ce=0;ce<x;ce++){let de=h+ce+B*K,te=h+ce+B*(K+1),z=h+(ce+1)+B*(K+1),se=h+(ce+1)+B*K;c.push(de,te,se),c.push(te,z,se),$+=6}o.addGroup(f,$,C),f+=$,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xr=class i extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],p=0,b=[],g=n/2,m=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function v(){let _=new P,T=new P,S=0,x=(t-e)/n;for(let M=0;M<=s;M++){let C=[],E=M/s,D=E*(t-e)+e;for(let O=0;O<=r;O++){let L=O/r,U=L*c+o,B=Math.sin(U),G=Math.cos(U);T.x=D*B,T.y=-E*n+g,T.z=D*G,d.push(T.x,T.y,T.z),_.set(B,x,G).normalize(),h.push(_.x,_.y,_.z),f.push(L,1-E),C.push(p++)}b.push(C)}for(let M=0;M<r;M++)for(let C=0;C<s;C++){let E=b[C][M],D=b[C+1][M],O=b[C+1][M+1],L=b[C][M+1];(e>0||C!==0)&&(u.push(E,D,L),S+=3),(t>0||C!==s-1)&&(u.push(D,O,L),S+=3)}l.addGroup(m,S,0),m+=S}function y(_){let T=p,S=new ee,x=new P,M=0,C=_===!0?e:t,E=_===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,g*E,0),h.push(0,E,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=r;O++){let U=O/r*c+o,B=Math.cos(U),G=Math.sin(U);x.x=C*G,x.y=g*E,x.z=C*B,d.push(x.x,x.y,x.z),h.push(0,E,0),S.x=B*.5+.5,S.y=G*.5*E+.5,f.push(S.x,S.y),p++}for(let O=0;O<r;O++){let L=T+O,U=D+O;_===!0?u.push(U,U+1,L):u.push(U+1,U,L),M+=3}l.addGroup(m,M,_===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(a-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new ee:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,r=[],s=[],a=[],o=new P,c=new ze;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new P)}s[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(et(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Pa=class extends ii{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ee){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bl=class extends Pa{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jd(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,d){let h=(a-s)/l-(o-s)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,r(a,o,h,f)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Xm=new P,jm=new P,td=new Jd,nd=new Jd,id=new Jd,La=class extends ii{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new P){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%s]:(jm.subVectors(r[0],r[1]).add(r[0]),l=jm);let d=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Xm.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Xm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),td.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,p,b,g),nd.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,p,b,g),id.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,p,b,g)}else this.curveType==="catmullrom"&&(td.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),nd.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),id.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(td.calc(c),nd.calc(c),id.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Km(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function kv(i,e){let t=1-i;return t*t*e}function Gv(i,e){return 2*(1-i)*i*e}function Vv(i,e){return i*i*e}function Po(i,e,t,n){return kv(i,e)+Gv(i,t)+Vv(i,n)}function Hv(i,e){let t=1-i;return t*t*t*e}function Wv(i,e){let t=1-i;return 3*t*t*i*e}function qv(i,e){return 3*(1-i)*i*i*e}function Xv(i,e){return i*i*i*e}function Lo(i,e,t,n,r){return Hv(i,e)+Wv(i,t)+qv(i,n)+Xv(i,r)}var Wo=class extends ii{constructor(e=new ee,t=new ee,n=new ee,r=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ee){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Lo(e,r.x,s.x,a.x,o.x),Lo(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zl=class extends ii{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Lo(e,r.x,s.x,a.x,o.x),Lo(e,r.y,s.y,a.y,o.y),Lo(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends ii{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends ii{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends ii{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Po(e,r.x,s.x,a.x),Po(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vs=class extends ii{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Po(e,r.x,s.x,a.x),Po(e,r.y,s.y,a.y),Po(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(Km(o,c.x,l.x,u.x,d.x),Km(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ee().fromArray(r))}return this}},kl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:La,CubicBezierCurve:Wo,CubicBezierCurve3:zl,EllipseCurve:Pa,LineCurve:qo,LineCurve3:bs,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:vs,SplineCurve:jo}),Ia=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new kl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ko=class extends Ia{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qo(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Xo(this.currentPoint.clone(),new ee(e,t),new ee(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Wo(this.currentPoint.clone(),new ee(e,t),new ee(n,r),new ee(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new jo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new Pa(e,t,n,r,s,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},br=class extends Ko{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ko().fromJSON(r))}return this}};function jv(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=jg(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=Zv(i,e,s,t)),i.length>80*t){o=i[0],c=i[1];let u=o,d=c;for(let h=t;h<r;h+=t){let f=i[h],p=i[h+1];f<o&&(o=f),p<c&&(c=p),f>u&&(u=f),p>d&&(d=p)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return Yo(s,a,t,o,c,l,0),a}function jg(i,e,t,n,r){let s;if(r===l_(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Ym(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Ym(a/n|0,i[a],i[a+1],s);return s&&Da(s,s.next)&&($o(s),s=s.next),s}function _s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Da(t,t.next)||Vt(t.prev,t,t.next)===0)){if($o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yo(i,e,t,n,r,s,a){if(!i)return;!a&&s&&i_(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Yv(i,n,r,s):Kv(i)){e.push(c.i,i.i,l.i),$o(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Jv(_s(i),e),Yo(i,e,t,n,r,s,2)):a===2&&$v(i,e,t,n,r,s):Yo(_s(i),e,t,n,r,s,1);break}}}function Kv(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(r,s,a),d=Math.min(o,c,l),h=Math.max(r,s,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&Ao(r,o,s,c,a,l,p.x,p.y)&&Vt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Yv(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Vt(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,u=r.y,d=s.y,h=a.y,f=Math.min(o,c,l),p=Math.min(u,d,h),b=Math.max(o,c,l),g=Math.max(u,d,h),m=dd(f,p,e,t,n),v=dd(b,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=g&&y!==r&&y!==a&&Ao(o,u,c,d,l,h,y.x,y.y)&&Vt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=b&&_.y>=p&&_.y<=g&&_!==r&&_!==a&&Ao(o,u,c,d,l,h,_.x,_.y)&&Vt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=g&&y!==r&&y!==a&&Ao(o,u,c,d,l,h,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=g&&_!==r&&_!==a&&Ao(o,u,c,d,l,h,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Jv(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Da(n,r)&&Yg(n,t,t.next,r)&&Jo(n,r)&&Jo(r,n)&&(e.push(n.i,t.i,r.i),$o(t),$o(t.next),t=i=r),t=t.next}while(t!==i);return _s(t)}function $v(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&a_(a,o)){let c=Jg(a,o);a=_s(a,a.next),c=_s(c,c.next),Yo(a,e,t,n,r,s,0),Yo(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Zv(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=jg(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(s_(l))}r.sort(Qv);for(let s=0;s<r.length;s++)t=e_(r[s],t);return t}function Qv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function e_(i,e){let t=t_(i,e);if(!t)return e;let n=Jg(t,i);return _s(n,n.next),_s(t,t.next)}function t_(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(Da(i,t))return t;do{if(Da(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Kg(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);Jo(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&n_(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function n_(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function i_(i,e,t,n){let r=i;do r.z===0&&(r.z=dd(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,r_(r)}function r_(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function dd(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function s_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Kg(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ao(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Kg(i,e,t,n,r,s,a,o)}function a_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!o_(i,e)&&(Jo(i,e)&&Jo(e,i)&&c_(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||Da(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Da(i,e){return i.x===e.x&&i.y===e.y}function Yg(i,e,t,n){let r=_l(Vt(i,e,t)),s=_l(Vt(i,e,n)),a=_l(Vt(t,n,i)),o=_l(Vt(t,n,e));return!!(r!==s&&a!==o||r===0&&vl(i,t,e)||s===0&&vl(i,n,e)||a===0&&vl(t,i,n)||o===0&&vl(t,e,n))}function vl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _l(i){return i>0?1:i<0?-1:0}function o_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Jo(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function c_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jg(i,e){let t=fd(i.i,i.x,i.y),n=fd(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ym(i,e,t,n){let r=fd(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function $o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l_(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var pd=class{static triangulate(e,t,n=2){return jv(e,t,n)}},ki=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Jm(e),$m(n,e);let a=e.length;t.forEach(Jm);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,$m(n,t[c]);let o=pd.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Jm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $m(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zo=class i extends Tt{constructor(e=new br([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Je(r,3)),this.setAttribute("uv",new Je(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:u_,y,_=!1,T,S,x,M;if(m){y=m.getSpacedPoints(u),_=!0,h=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,Q),S=new P,x=new P,M=new P}h||(g=0,f=0,p=0,b=0);let C=o.extractPoints(l),E=C.shape,D=C.holes;!ki.isClockWise(E)&&(E=E.reverse());for(let Q=0,he=D.length;Q<he;Q++){let oe=D[Q];ki.isClockWise(oe)&&(D[Q]=oe.reverse())}function L(Q){let oe=10000000000000001e-36,Ee=Q[0];for(let me=1;me<=Q.length;me++){let qe=me%Q.length,Ie=Q[qe],it=Ie.x-Ee.x,ot=Ie.y-Ee.y,bt=it*it+ot*ot,N=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(Ee.x),Math.abs(Ee.y)),tn=oe*N*N;if(bt<=tn){Q.splice(qe,1),me--;continue}Ee=Ie}}L(E),D.forEach(L);let U=D.length,B=E;for(let Q=0;Q<U;Q++){let he=D[Q];E=E.concat(he)}function G(Q,he,oe){return he||ke("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(he,oe)}let k=E.length;function $(Q,he,oe){let Ee,me,qe,Ie=Q.x-he.x,it=Q.y-he.y,ot=oe.x-Q.x,bt=oe.y-Q.y,N=Ie*Ie+it*it,tn=Ie*bt-it*ot;if(Math.abs(tn)>Number.EPSILON){let ht=Math.sqrt(N),It=Math.sqrt(ot*ot+bt*bt),fe=he.x-it/ht,Kt=he.y+Ie/ht,Ge=oe.x-bt/It,Xe=oe.y+ot/It,R=((Ge-fe)*bt-(Xe-Kt)*ot)/(Ie*bt-it*ot);Ee=fe+Ie*R-Q.x,me=Kt+it*R-Q.y;let w=Ee*Ee+me*me;if(w<=2)return new ee(Ee,me);qe=Math.sqrt(w/2)}else{let ht=!1;Ie>Number.EPSILON?ot>Number.EPSILON&&(ht=!0):Ie<-Number.EPSILON?ot<-Number.EPSILON&&(ht=!0):Math.sign(it)===Math.sign(bt)&&(ht=!0),ht?(Ee=-it,me=Ie,qe=Math.sqrt(N)):(Ee=Ie,me=it,qe=Math.sqrt(N/2))}return new ee(Ee/qe,me/qe)}let q=[];for(let Q=0,he=B.length,oe=he-1,Ee=Q+1;Q<he;Q++,oe++,Ee++)oe===he&&(oe=0),Ee===he&&(Ee=0),q[Q]=$(B[Q],B[oe],B[Ee]);let K=[],ce,de=q.concat();for(let Q=0,he=U;Q<he;Q++){let oe=D[Q];ce=[];for(let Ee=0,me=oe.length,qe=me-1,Ie=Ee+1;Ee<me;Ee++,qe++,Ie++)qe===me&&(qe=0),Ie===me&&(Ie=0),ce[Ee]=$(oe[Ee],oe[qe],oe[Ie]);K.push(ce),de=de.concat(ce)}let te;if(g===0)te=ki.triangulateShape(B,D);else{let Q=[],he=[];for(let oe=0;oe<g;oe++){let Ee=oe/g,me=f*Math.cos(Ee*Math.PI/2),qe=p*Math.sin(Ee*Math.PI/2)+b;for(let Ie=0,it=B.length;Ie<it;Ie++){let ot=G(B[Ie],q[Ie],qe);Ue(ot.x,ot.y,-me),Ee===0&&Q.push(ot)}for(let Ie=0,it=U;Ie<it;Ie++){let ot=D[Ie];ce=K[Ie];let bt=[];for(let N=0,tn=ot.length;N<tn;N++){let ht=G(ot[N],ce[N],qe);Ue(ht.x,ht.y,-me),Ee===0&&bt.push(ht)}Ee===0&&he.push(bt)}}te=ki.triangulateShape(Q,he)}let z=te.length,se=p+b;for(let Q=0;Q<k;Q++){let he=h?G(E[Q],de[Q],se):E[Q];_?(x.copy(T.normals[0]).multiplyScalar(he.x),S.copy(T.binormals[0]).multiplyScalar(he.y),M.copy(y[0]).add(x).add(S),Ue(M.x,M.y,M.z)):Ue(he.x,he.y,0)}for(let Q=1;Q<=u;Q++)for(let he=0;he<k;he++){let oe=h?G(E[he],de[he],se):E[he];_?(x.copy(T.normals[Q]).multiplyScalar(oe.x),S.copy(T.binormals[Q]).multiplyScalar(oe.y),M.copy(y[Q]).add(x).add(S),Ue(M.x,M.y,M.z)):Ue(oe.x,oe.y,d/u*Q)}for(let Q=g-1;Q>=0;Q--){let he=Q/g,oe=f*Math.cos(he*Math.PI/2),Ee=p*Math.sin(he*Math.PI/2)+b;for(let me=0,qe=B.length;me<qe;me++){let Ie=G(B[me],q[me],Ee);Ue(Ie.x,Ie.y,d+oe)}for(let me=0,qe=D.length;me<qe;me++){let Ie=D[me];ce=K[me];for(let it=0,ot=Ie.length;it<ot;it++){let bt=G(Ie[it],ce[it],Ee);_?Ue(bt.x,bt.y+y[u-1].y,y[u-1].x+oe):Ue(bt.x,bt.y,d+oe)}}}ue(),Re();function ue(){let Q=r.length/3;if(h){let he=0,oe=k*he;for(let Ee=0;Ee<z;Ee++){let me=te[Ee];gt(me[2]+oe,me[1]+oe,me[0]+oe)}he=u+g*2,oe=k*he;for(let Ee=0;Ee<z;Ee++){let me=te[Ee];gt(me[0]+oe,me[1]+oe,me[2]+oe)}}else{for(let he=0;he<z;he++){let oe=te[he];gt(oe[2],oe[1],oe[0])}for(let he=0;he<z;he++){let oe=te[he];gt(oe[0]+k*u,oe[1]+k*u,oe[2]+k*u)}}n.addGroup(Q,r.length/3-Q,0)}function Re(){let Q=r.length/3,he=0;xe(B,he),he+=B.length;for(let oe=0,Ee=D.length;oe<Ee;oe++){let me=D[oe];xe(me,he),he+=me.length}n.addGroup(Q,r.length/3-Q,1)}function xe(Q,he){let oe=Q.length;for(;--oe>=0;){let Ee=oe,me=oe-1;me<0&&(me=Q.length-1);for(let qe=0,Ie=u+g*2;qe<Ie;qe++){let it=k*qe,ot=k*(qe+1),bt=he+Ee+it,N=he+me+it,tn=he+me+ot,ht=he+Ee+ot;Me(bt,N,tn,ht)}}}function Ue(Q,he,oe){c.push(Q),c.push(he),c.push(oe)}function gt(Q,he,oe){je(Q),je(he),je(oe);let Ee=r.length/3,me=v.generateTopUV(n,r,Ee-3,Ee-2,Ee-1);pt(me[0]),pt(me[1]),pt(me[2])}function Me(Q,he,oe,Ee){je(Q),je(he),je(Ee),je(he),je(oe),je(Ee);let me=r.length/3,qe=v.generateSideWallUV(n,r,me-6,me-3,me-2,me-1);pt(qe[0]),pt(qe[1]),pt(qe[3]),pt(qe[1]),pt(qe[2]),pt(qe[3])}function je(Q){r.push(c[Q*3+0]),r.push(c[Q*3+1]),r.push(c[Q*3+2])}function pt(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return h_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new kl[r.type]().fromJSON(r)),new i(n,e.options)}},u_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new ee(s,a),new ee(o,c),new ee(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[r*3],f=e[r*3+1],p=e[r*3+2],b=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ee(a,1-c),new ee(l,1-d),new ee(h,1-p),new ee(b,1-m)]:[new ee(o,1-c),new ee(u,1-d),new ee(f,1-p),new ee(g,1-m)]}};function h_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Na=class i extends Tt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=et(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],u=1/t,d=new P,h=new ee,f=new P,p=new P,b=new P,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(p)}for(let v=0;v<=t;v++){let y=n+v*u*r,_=Math.sin(y),T=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*T,a.push(d.x,d.y,d.z),h.x=v/t,h.y=S/(e.length-1),o.push(h.x,h.y);let x=c[3*S+0]*_,M=c[3*S+1],C=c[3*S+0]*T;l.push(x,M,C)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,T=_,S=_+e.length,x=_+e.length+1,M=_+1;s.push(T,S,M),s.push(x,M,S)}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var kt=class i extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,d=e/o,h=t/c,f=[],p=[],b=[],g=[];for(let m=0;m<u;m++){let v=m*h-a;for(let y=0;y<l;y++){let _=y*d-s;p.push(_,-v,0),b.push(0,0,1),g.push(y/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let y=v+l*m,_=v+l*(m+1),T=v+1+l*(m+1),S=v+1+l*m;f.push(y,_,S),f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(b,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qo=class i extends Tt{constructor(e=new br([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(s,3)),this.setAttribute("uv",new Je(a,2));function l(u){let d=r.length/3,h=u.extractPoints(t),f=h.shape,p=h.holes;ki.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];ki.isClockWise(v)===!0&&(p[g]=v.reverse())}let b=ki.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];f=f.concat(v)}for(let g=0,m=f.length;g<m;g++){let v=f[g];r.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=b.length;g<m;g++){let v=b[g],y=v[0]+d,_=v[1]+d,T=v[2]+d;n.push(y,_,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return d_(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function d_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var ec=class i extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new P,h=new P,f=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let v=[],y=m/n,_=a+y*o,T=e*Math.cos(_),S=Math.sqrt(e*e-T*T),x=0;m===0&&a===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,E=r+C*s;d.x=-S*Math.cos(E),d.y=T,d.z=S*Math.sin(E),p.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),g.push(C+x,1-y),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let y=u[m][v+1],_=u[m][v],T=u[m+1][v],S=u[m+1][v+1];(m!==0||a>0)&&f.push(y,_,S),(m!==n-1||c<Math.PI)&&f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(b,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fa=class i extends Tt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],u=[],d=[],h=new P,f=new P,p=new P;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let m=0;m<=r;m++){let v=m/r*s;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(m/r),d.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=r;g++){let m=(r+1)*b+g-1,v=(r+1)*(b-1)+g-1,y=(r+1)*(b-1)+g,_=(r+1)*b+g;c.push(m,v,_),c.push(v,y,_)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ua=class i extends Tt{constructor(e=new vs(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new ee,u=new P,d=[],h=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function b(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),v(),m()}function g(y){u=e.getPointAt(y/t,u);let _=a.normals[y],T=a.binormals[y];for(let S=0;S<=r;S++){let x=S/r*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);c.x=C*_.x+M*T.x,c.y=C*_.y+M*T.y,c.z=C*_.z+M*T.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=r;_++){let T=(r+1)*(y-1)+(_-1),S=(r+1)*y+(_-1),x=(r+1)*y+_,M=(r+1)*(y-1)+_;p.push(T,S,M),p.push(S,x,M)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=r;_++)l.x=y/t,l.y=_/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Zm(r))r.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Zm(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Ps(i[t]);for(let r in n)e[r]=n[r]}return e}function Zm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $d(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var $g={clone:Ps,merge:wn},p_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p_,this.fragmentShader=m_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=f_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(r.value);break;case"v3":this.uniforms[n].value=new P().fromArray(r.value);break;case"v4":this.uniforms[n].value=new at().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gl=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vr=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends vr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vl=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function g_(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Qm(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=i[o+c]}return r}function x_(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Xi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends Xi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cd,endingEnd:cd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ld:s=e,o=2*t-n;break;case ud:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ld:a=e,c=2*n-t;break;case ud:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),b=p*p,g=b*p,m=-h*g+2*h*b-h*p,v=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*p+1,y=(-1-f)*g+(1.5+f)*b+.5*p,_=f*g-f*b;for(let T=0;T!==o;++T)s[T]=m*a[u+T]+v*a[l+T]+y*a[c+T]+_*a[d+T];return s}},ql=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*d+a[c+h]*u;return s}},Xl=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},jl=class extends Xi{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(r-t),b=1-p;for(let g=0;g!==o;++g)s[g]=a[l+g]*b+a[c+g]*p;return s}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[l+p],g=a[c+p],m=f*h+p*2,v=d[m],y=d[m+1],_=e*h+p*2,T=u[_],S=u[_+1],x=v_(n,t,v,T,r);s[p]=Zg(x,b,y,S,g)}return s}};function Zg(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function b_(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function v_(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Zg(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let c=b_(s,e,t,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Xn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kr(t,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kr(e.times,Array),values:kr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Eo(e.settings)&&(n.settings={inTangents:kr(e.settings.inTangents,Array),outTangents:kr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case Tl:t=this.InterpolantFactoryMethodSmooth;break;case od:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return Tl;case this.InterpolantFactoryMethodBezier:return od}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Eo(this.settings)&&(eg(this.settings.inTangents,e),eg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Eo(this.settings)&&(tg(this.settings.inTangents,e),tg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&iv(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Tl,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let b=t[d+p];if(b!==t[h+p]||b!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Eo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function eg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=ms;var _r=class extends Xn{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=ps;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};tc.prototype.ValueTypeName="color";var yr=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};yr.prototype.ValueTypeName="number";var Kl=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)ei.slerpFlat(s,0,a,l-o,a,l,c);return s}},Mr=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Xn{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=ps;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};Wr.prototype.ValueTypeName="vector";var nc=class{constructor(e="",t=-1,n=[],r=Dg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(y_(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Xn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let u=g_(c);c=Qm(c,1,u),l=Qm(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new yr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(s);if(u&&u.length>1){let d=u[1],h=r[d];h||(r[d]=h=[]),h.push(l)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function __(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yr;case"vector":case"vector2":case"vector3":case"vector4":return Wr;case"color":return tc;case"quaternion":return Mr;case"bool":case"boolean":return _r;case"string":return Sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function y_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=__(i.type);if(i.times===void 0){let n=[],r=[];x_(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Eo(i.settings)&&(t.settings={inTangents:kr(i.settings.inTangents,Float32Array),outTangents:kr(i.settings.outTangents,Float32Array)}),t}var Gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ng(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ng(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ng(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Yl=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qg=new Yl,Li=class{constructor(e){this.manager=e!==void 0?e:Qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr={},md=class extends Error{constructor(e,t){super(e),this.response=t}},ys=class extends Li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Gi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(fr[e]!==void 0){fr[e].push({onLoad:t,onProgress:n,onError:r});return}fr[e]=[],fr[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=fr[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,b=0,g=new ReadableStream({start(m){v();function v(){d.read().then(({done:y,value:_})=>{if(y)m.close();else{b+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let S=0,x=u.length;S<x;S++){let M=u[S];M.onProgress&&M.onProgress(T)}m.enqueue(_),v()}},y=>{m.error(y)})}}});return new Response(g)}else throw new md(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Gi.add(`file:${e}`,l);let u=fr[e];delete fr[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=fr[e];if(u===void 0)throw this.manager.itemError(e),l;delete fr[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ua=new WeakMap,Jl=class extends Li{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=ua.get(a);d===void 0&&(d=[],ua.set(a,d)),d.push({onLoad:t,onError:r})}return a}let o=xa("img");function c(){u(),t&&t(this);let d=ua.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}ua.delete(this),s.manager.itemEnd(e)}function l(d){u(),r&&r(d),Gi.remove(`image:${e}`);let h=ua.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}ua.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ic=class extends Li{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new ti,o=new ys(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(u){r!==void 0?r(u):ke(u);return}s._applyTexData(a,l),t&&t(a,l)},n,r),a}createDataTexture(e){let t=new ti;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Gn,e.wrapT=t.wrapT!==void 0?t.wrapT:Gn,e.magFilter=t.magFilter!==void 0?t.magFilter:At,e.minFilter=t.minFilter!==void 0?t.minFilter:At,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=un),t.mipmapCount===1&&(e.minFilter=At),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Ms=class extends Li{constructor(e){super(e)}load(e,t,n,r){let s=new cn,a=new Jl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Oa=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var rd=new ze,ig=new P,rg=new P,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(ig),rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rd,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===ga||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yl=new P,Ml=new ei,zi=new P,Ii=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yl,Ml,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Ml,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yl,Ml,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Ml,zi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},zr=new P,sg=new ee,ag=new ee,Qt=class extends Ii{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,sg,ag),t.subVectors(ag,sg)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gd=class extends Ba{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qr=class extends Oa{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new gd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xd=class extends Ba{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends Oa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new xd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends Ii{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bd=class extends Ba{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rc=class extends Oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},za=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var sd=new WeakMap,sc=class extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Gi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{sd.has(a)===!0?(r&&r(sd.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Gi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),sd.set(c,l),Gi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ha=-90,da=1,ka=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qt(ha,da,e,t);r.layers=this.layers,this.add(r);let s=new Qt(ha,da,e,t);s.layers=this.layers,this.add(s);let a=new Qt(ha,da,e,t);a.layers=this.layers,this.add(a);let o=new Qt(ha,da,e,t);o.layers=this.layers,this.add(o);let c=new Qt(ha,da,e,t);c.layers=this.layers,this.add(c);let l=new Qt(ha,da,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$l=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zd="\\[\\]\\.:\\/",M_=new RegExp("["+Zd+"]","g"),Qd="[^"+Zd+"]",S_="[^"+Zd.replace("\\.","")+"]",T_=/((?:WC+[\/:])*)/.source.replace("WC",Qd),w_=/(WCOD+)?/.source.replace("WCOD",S_),A_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qd),E_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qd),R_=new RegExp("^"+T_+w_+A_+E_+"$"),C_=["material","materials","bones","map"],Sl=["__proto__","constructor","prototype"],vd=class{constructor(e,t,n){let r=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M_,"")}static parseTrackName(e){let t=R_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);C_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sl.includes(n)||Sl.includes(t.objectIndex)||Sl.includes(r)||Sl.includes(s)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=vd;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kw=new Float32Array(1);var og=new ze,ac=class{constructor(e,t,n=0,r=1/0){this.ray=new Gr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return og.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(og),this}intersectObject(e,t=!0,n=[]){return _d(e,this,n,t),n.sort(cg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)_d(e[r],this,n,t);return n.sort(cg),n}};function cg(i,e){return i.distance-e.distance}function _d(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)_d(s[a],e,t,!0)}}var yd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var pr=P_();function P_(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function L_(i){Math.abs(i)>65504&&Fe("DataUtils.toHalfFloat(): Value out of range."),i=et(i,-65504,65504),pr.floatView[0]=i;let e=pr.uint32View[0],t=e>>23&511;return pr.baseTable[t]+((e&8388607)>>pr.shiftTable[t])}function I_(i){let e=i>>10;return pr.uint32View[0]=pr.mantissaTable[pr.offsetTable[e]+(i&1023)]+pr.exponentTable[e],pr.floatView[0]}var Xr=class{static toHalfFloat(e){return L_(e)}static fromHalfFloat(e){return I_(e)}};function ef(i,e,t,n){let r=D_(n);switch(t){case kd:return i*e;case nu:return i*e/r.components*r.byteLength;case iu:return i*e/r.components*r.byteLength;case Yr:return i*e*2/r.components*r.byteLength;case ru:return i*e*2/r.components*r.byteLength;case Gd:return i*e*3/r.components*r.byteLength;case pi:return i*e*4/r.components*r.byteLength;case su:return i*e*4/r.components*r.byteLength;case hc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:case lu:return Math.max(i,16)*Math.max(e,8)/4;case au:case cu:return Math.max(i,8)*Math.max(e,8)/2;case uu:case hu:case fu:case pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case du:case mc:case mu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _u:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Su:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Au:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Eu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ru:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pu:case Lu:case Iu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Du:case Nu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gc:case Fu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D_(i){switch(i){case jn:case Ud:return{byteLength:1,components:1};case Ha:case Od:case hn:return{byteLength:2,components:1};case eu:case tu:return{byteLength:2,components:4};case Kn:case Ql:case en:return{byteLength:4,components:1};case Bd:case zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function y0(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function F_(i){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,d),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let d=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,d);else{h.sort(r);let f=0;for(let p=1;p<h.length;p++){let b=h[f],g=h[p];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,b=h.length;p<b;p++){let g=h[p];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:s,remove:a,update:o}}var U_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O_=`#ifdef USE_ALPHAHASH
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
#endif`,B_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V_=`#ifdef USE_AOMAP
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
#endif`,H_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W_=`#ifdef USE_BATCHING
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
#endif`,q_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y_=`#ifdef USE_IRIDESCENCE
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
#endif`,J_=`#ifdef USE_BUMPMAP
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sy=`#define PI 3.141592653589793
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
} // validated`,ay=`vec3 transformedNormal = objectNormal;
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
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_y=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,My=`#ifdef USE_GRADIENTMAP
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
}`,Sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ty=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ay=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ey=`#ifdef USE_ANISOTROPY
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
#endif`,Ry=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#endif`,Dy=`uniform sampler2D dfgLUT;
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
}`,Ny=`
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qy=`#if defined( USE_POINTS_UV )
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
#endif`,jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ky=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rM=`#ifdef USE_NORMALMAP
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
#endif`,sM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_M=`float getShadowMask() {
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
}`,yM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MM=`#ifdef USE_SKINNING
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
#endif`,SM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TM=`#ifdef USE_SKINNING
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
#endif`,wM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,EM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CM=`#ifdef USE_TRANSMISSION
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
#endif`,PM=`#ifdef USE_TRANSMISSION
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
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,FM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UM=`uniform sampler2D t2D;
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
}`,OM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BM=`uniform float backgroundBlurriness;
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
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GM=`#include <common>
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
}`,VM=`#if DEPTH_PACKING == 3200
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
}`,HM=`#define DISTANCE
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
}`,WM=`#define DISTANCE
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
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jM=`uniform float scale;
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
}`,KM=`uniform vec3 diffuse;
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
}`,YM=`#include <common>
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
}`,JM=`uniform vec3 diffuse;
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
}`,$M=`#define LAMBERT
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
}`,ZM=`#define LAMBERT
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
}`,QM=`#define MATCAP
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
}`,eS=`#define MATCAP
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
}`,tS=`#define NORMAL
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
}`,nS=`#define NORMAL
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
}`,iS=`#define PHONG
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
}`,rS=`#define PHONG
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
}`,sS=`#define STANDARD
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
}`,aS=`#define STANDARD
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
}`,oS=`#define TOON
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
}`,cS=`#define TOON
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
}`,uS=`uniform vec3 diffuse;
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
}`,dS=`uniform vec3 color;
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
}`,fS=`uniform float rotation;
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
}`,pS=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:U_,alphahash_pars_fragment:O_,alphamap_fragment:B_,alphamap_pars_fragment:z_,alphatest_fragment:k_,alphatest_pars_fragment:G_,aomap_fragment:V_,aomap_pars_fragment:H_,batching_pars_vertex:W_,batching_vertex:q_,begin_vertex:X_,beginnormal_vertex:j_,bsdfs:K_,iridescence_fragment:Y_,bumpmap_pars_fragment:J_,clipping_planes_fragment:$_,clipping_planes_pars_fragment:Z_,clipping_planes_pars_vertex:Q_,clipping_planes_vertex:ey,color_fragment:ty,color_pars_fragment:ny,color_pars_vertex:iy,color_vertex:ry,common:sy,defaultnormal_vertex:ay,displacementmap_pars_vertex:oy,displacementmap_vertex:cy,emissivemap_fragment:ly,emissivemap_pars_fragment:uy,colorspace_fragment:hy,colorspace_pars_fragment:dy,envmap_fragment:fy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ey,envmap_vertex:xy,fog_vertex:by,fog_pars_vertex:vy,fog_fragment:_y,fog_pars_fragment:yy,gradientmap_pars_fragment:My,lightmap_pars_fragment:Sy,lights_lambert_fragment:Ty,lights_lambert_pars_fragment:wy,lights_pars_begin:Ay,lights_toon_fragment:Ry,lights_toon_pars_fragment:Cy,lights_phong_fragment:Py,lights_phong_pars_fragment:Ly,lights_physical_fragment:Iy,lights_physical_pars_fragment:Dy,lights_fragment_begin:Ny,lights_fragment_maps:Fy,lights_fragment_end:Uy,lightprobes_pars_fragment:Oy,logdepthbuf_fragment:By,logdepthbuf_pars_fragment:zy,logdepthbuf_pars_vertex:ky,logdepthbuf_vertex:Gy,map_fragment:Vy,map_pars_fragment:Hy,map_particle_fragment:Wy,map_particle_pars_fragment:qy,metalnessmap_fragment:Xy,metalnessmap_pars_fragment:jy,morphinstance_vertex:Ky,morphcolor_vertex:Yy,morphnormal_vertex:Jy,morphtarget_pars_vertex:$y,morphtarget_vertex:Zy,normal_fragment_begin:Qy,normal_fragment_maps:eM,normal_pars_fragment:tM,normal_pars_vertex:nM,normal_vertex:iM,normalmap_pars_fragment:rM,clearcoat_normal_fragment_begin:sM,clearcoat_normal_fragment_maps:aM,clearcoat_pars_fragment:oM,iridescence_pars_fragment:cM,opaque_fragment:lM,packing:uM,premultiplied_alpha_fragment:hM,project_vertex:dM,dithering_fragment:fM,dithering_pars_fragment:pM,roughnessmap_fragment:mM,roughnessmap_pars_fragment:gM,shadowmap_pars_fragment:xM,shadowmap_pars_vertex:bM,shadowmap_vertex:vM,shadowmask_pars_fragment:_M,skinbase_vertex:yM,skinning_pars_vertex:MM,skinning_vertex:SM,skinnormal_vertex:TM,specularmap_fragment:wM,specularmap_pars_fragment:AM,tonemapping_fragment:EM,tonemapping_pars_fragment:RM,transmission_fragment:CM,transmission_pars_fragment:PM,uv_pars_fragment:LM,uv_pars_vertex:IM,uv_vertex:DM,worldpos_vertex:NM,background_vert:FM,background_frag:UM,backgroundCube_vert:OM,backgroundCube_frag:BM,cube_vert:zM,cube_frag:kM,depth_vert:GM,depth_frag:VM,distance_vert:HM,distance_frag:WM,equirect_vert:qM,equirect_frag:XM,linedashed_vert:jM,linedashed_frag:KM,meshbasic_vert:YM,meshbasic_frag:JM,meshlambert_vert:$M,meshlambert_frag:ZM,meshmatcap_vert:QM,meshmatcap_frag:eS,meshnormal_vert:tS,meshnormal_frag:nS,meshphong_vert:iS,meshphong_frag:rS,meshphysical_vert:sS,meshphysical_frag:aS,meshtoon_vert:oS,meshtoon_frag:cS,points_vert:lS,points_frag:uS,shadow_vert:hS,shadow_frag:dS,sprite_vert:fS,sprite_frag:pS},yc=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Go(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qn(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:ws});s.uniforms.tEquirect.value=t;let a=new Ye(r,s),o=t.minFilter;return t.minFilter===un&&(t.minFilter=At),new ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Gu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ka(1,10,null),this._boxMesh=new Ye(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wr||e.mapping===Kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=t0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vu(i,e,t){return new yc(i,{minFilter:un,generateMipmaps:e,type:hn,colorSpace:on,depthBuffer:t})}function ja(i,e,t){return new $t({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:vn,blending:ws,depthTest:!1,depthWrite:!1})}function e0(i){return ja(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function t0(i){return ja(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mS=256,n0=256,gS=512,rf=class{constructor(e){this._cubeMapGenerator=new Gu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(bc(6/s),16),mS),o=Math.min(2*a,n0),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vu(a,!1,!1),n.texture.minFilter=At);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xS());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===wr||e.mapping===Kr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(bc(r),n0),gS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xS(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},$i={basic:{uniforms:wn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:wn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:wn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:wn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:wn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:wn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:wn([we.points,we.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:wn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:wn([we.common,we.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:wn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:wn([we.sprite,we.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:wn([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:wn([we.lights,we.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};$i.physical={uniforms:wn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var zu={r:0,b:0,g:0},bS=new ze,M0=new Ke;M0.set(-1,0,0,0,1,0,0,0,1);function vS(i,e,t,n,r,s){let a=new Oe(0),o=r===!0?0:1,c,l,u=null,d=0,h=null,f=new WeakMap,p=null;function b(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===wr||x===Kr||x===Es||x===lc)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=e.get(S)}return S}function g(T){let S=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let M=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new rf(i)),x.renderTarget=p.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function m(T){let S=!1,x=b(T);x===null?y(a,o):x&&x.isColor&&(y(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,S){let x=b(S);x&&x.isCubeTexture?(l===void 0&&(l=new Ye(new qn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Ps($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bS.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(M0),l.material.toneMapped=ct.getTransfer(x.colorSpace)!==Et,(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ye(new kt(2,2),new $t({name:"BackgroundMaterial",uniforms:Ps($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ct.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function y(T,S){T.getRGB(zu,$d(i)),t.buffers.color.setClear(zu.r,zu.g,zu.b,S,s)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:m,addToRenderList:v,dispose:_}}function _S(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(D,O,L,U,B){let G=!1,k=d(D,U,L,O);s!==k&&(s=k,l(s.object)),G=f(D,U,L,B),G&&p(D,U,L,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(D,O,L,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function d(D,O,L,U){let B=U.wireframe===!0,G=n[O.id];G===void 0&&(G={},n[O.id]=G);let k=D.isInstancedMesh===!0?D.id:0,$=G[k];$===void 0&&($={},G[k]=$);let q=$[L.id];q===void 0&&(q={},$[L.id]=q);let K=q[B];return K===void 0&&(K=h(c()),q[B]=K),K}function h(D){let O=[],L=[],U=[];for(let B=0;B<t;B++)O[B]=0,L[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,O,L,U){let B=s.attributes,G=O.attributes,k=0,$=L.getAttributes();for(let q in $)if($[q].location>=0){let ce=B[q],de=G[q];if(de===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(de=D.instanceColor)),ce===void 0||ce.attribute!==de||de&&ce.data!==de.data)return!0;k++}return s.attributesNum!==k||s.index!==U}function p(D,O,L,U){let B={},G=O.attributes,k=0,$=L.getAttributes();for(let q in $)if($[q].location>=0){let ce=G[q];ce===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor));let de={};de.attribute=ce,ce&&ce.data&&(de.data=ce.data),B[q]=de,k++}s.attributes=B,s.attributesNum=k,s.index=U}function b(){let D=s.newAttributes;for(let O=0,L=D.length;O<L;O++)D[O]=0}function g(D){m(D,0)}function m(D,O){let L=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;L[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),B[D]!==O&&(i.vertexAttribDivisor(D,O),B[D]=O)}function v(){let D=s.newAttributes,O=s.enabledAttributes;for(let L=0,U=O.length;L<U;L++)O[L]!==D[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function y(D,O,L,U,B,G,k){k===!0?i.vertexAttribIPointer(D,O,L,B,G):i.vertexAttribPointer(D,O,L,U,B,G)}function _(D,O,L,U){b();let B=U.attributes,G=L.getAttributes(),k=O.defaultAttributeValues;for(let $ in G){let q=G[$];if(q.location>=0){let K=B[$];if(K===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let ce=K.normalized,de=K.itemSize,te=e.get(K);if(te===void 0)continue;let z=te.buffer,se=te.type,ue=te.bytesPerElement,Re=se===i.INT||se===i.UNSIGNED_INT||K.gpuType===Ql;if(K.isInterleavedBufferAttribute){let xe=K.data,Ue=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,gt=K.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Me=0;Me<q.locationSize;Me++)m(q.location+Me,xe.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Me=0;Me<q.locationSize;Me++)g(q.location+Me);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Me=0;Me<q.locationSize;Me++)y(q.location+Me,de/q.locationSize,se,ce,Ue*ue,(gt+de/q.locationSize*Me)*ue,Re)}else{if(K.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)m(q.location+xe,K.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xe=0;xe<q.locationSize;xe++)g(q.location+xe);i.bindBuffer(i.ARRAY_BUFFER,z);for(let xe=0;xe<q.locationSize;xe++)y(q.location+xe,de/q.locationSize,se,ce,de*ue,de/q.locationSize*xe*ue,Re)}}else if(k!==void 0){let ce=k[$];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(q.location,ce);break;case 3:i.vertexAttrib3fv(q.location,ce);break;case 4:i.vertexAttrib4fv(q.location,ce);break;default:i.vertexAttrib1fv(q.location,ce)}}}}v()}function T(){C();for(let D in n){let O=n[D];for(let L in O){let U=O[L];for(let B in U){let G=U[B];for(let k in G)u(G[k].object),delete G[k];delete U[B]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let L in O){let U=O[L];for(let B in U){let G=U[B];for(let k in G)u(G[k].object),delete G[k];delete U[B]}}delete n[D.id]}function x(D){for(let O in n){let L=n[O];for(let U in L){let B=L[U];if(B[D.id]===void 0)continue;let G=B[D.id];for(let k in G)u(G[k].object),delete G[k];delete B[D.id]}}}function M(D){for(let O in n){let L=n[O],U=D.isInstancedMesh===!0?D.id:0,B=L[U];if(B!==void 0){for(let G in B){let k=B[G];for(let $ in k)u(k[$].object),delete k[$];delete B[G]}delete L[U],Object.keys(L).length===0&&delete n[O]}}}function C(){E(),a=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function yS(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function MS(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==pi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jn&&x!==en&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Fe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:S}}function SS(i){let e=this,t=null,n=0,r=!1,s=!1,a=new kn,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!r||p===null||p.length===0||s&&!g)s?u(null):l();else{let v=s?0:n,y=v*4,_=m.clippingState||null;c.value=_,_=u(p,h,y,f);for(let T=0;T!==y;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=c.value,p!==!0||g===null){let m=f+b*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==b;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var i0=256,TS=3,wS=20,S0=256,T0=16,AS=3,ES=new P,RS=new Oe,Xa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=ES}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(RS));let g=new ka(n,r,u);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=p,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(i0,bc(e))}_fromTexture(e,t){e.mapping===wr||e.mapping===Kr?this._setSize(e.image.length===0?i0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vu(e,!1,!1),n=Math.log2(e)-TS;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=CS(),this._integrationMaterial=PS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/T0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-AS)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(S0*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=LS());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function CS(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function PS(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T0}},`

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
	`)}function LS(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function IS(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Es||f===lc)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let b=new yc(p.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Es||f===lc,b=f===wr||f===Kr;if(p||b){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Xa(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return p&&v&&v.height>0||b&&v&&c(v)?(n===null&&(n=new Xa(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===Es?h.mapping=wr:f===lc&&(h.mapping=Kr),h}function c(h){let f=0,p=6;for(let b=0;b<p;b++)h[b]!==void 0&&f++;return f===p}function l(h){let f=h.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function DS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&di("WebGLRenderer: "+n+" extension not supported."),r}}}function NS(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let b=s.get(p);b&&(e.remove(b),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return r[b.id]!==void 0||(b.addEventListener("dispose",o),r[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(p){let b=p.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function d(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=b!==null?b.count:g.count-1,y=g.count>=65535?Ta:Sa,_=new y(Math.ceil(v/3)*6,1),T=_.array;if(b!==null){let x=b.array;m=b.version;for(let M=0,C=0;M<v;M+=3){let E=x[M+0],D=x[M+1],O=x[M+2];T[C++]=E,T[C++]=D,T[C++]=D,T[C++]=O,T[C++]=O,T[C++]=E}}else{m=g.version;for(let x=0,M=0;x<v;x+=3){let C=x+0,E=x+1,D=x+2;T[M++]=C,T[M++]=E,T[M++]=E,T[M++]=D,T[M++]=D,T[M++]=C}}_.version=m;let S=s.get(p);S&&e.remove(S),s.set(p,_)}function h(p){let b=s.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in r){let b=r[p].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function FS(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,s,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,s,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let b=0;for(let g=0;g<f;g++)b+=h[g];t.update(b,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function US(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function OS(i,e,t){let n=new WeakMap,r=new at;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),b===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*d),x=new No(S,_,T,d);x.type=en,x.needsUpdate=!0;let M=y*4;for(let E=0;E<d;E++){let D=g[E],O=m[E],L=v[E],U=_*T*4*E;for(let B=0;B<D.count;B++){let G=B*M;f===!0&&(r.fromBufferAttribute(D,B),S[U+G+0]=r.x,S[U+G+1]=r.y,S[U+G+2]=r.z,S[U+G+3]=0),p===!0&&(r.fromBufferAttribute(O,B),S[U+G+4]=r.x,S[U+G+5]=r.y,S[U+G+6]=r.z,S[U+G+7]=0),b===!0&&(r.fromBufferAttribute(L,B),S[U+G+8]=r.x,S[U+G+9]=r.y,S[U+G+10]=r.z,S[U+G+11]=L.itemSize===4?r.w:1)}}h={count:d,texture:x,size:new ee(_,T)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function BS(i,e,t,n,r){let s=new WeakMap;function a(l){let u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var zS={[Rd]:"LINEAR_TONE_MAPPING",[Cd]:"REINHARD_TONE_MAPPING",[Pd]:"CINEON_TONE_MAPPING",[Ld]:"ACES_FILMIC_TONE_MAPPING",[Dd]:"AGX_TONE_MAPPING",[Nd]:"NEUTRAL_TONE_MAPPING",[Id]:"CUSTOM_TONE_MAPPING"};function kS(i,e,t,n,r,s){let a=new Jt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Tt;u.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Je([0,2,0,0,2,0],2));let d=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(u,d),f=new Ts(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,v=null,y=[],_=!1,T=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),c!==null&&c.setSize(S,x);for(let M=0;M<y.length;M++){let C=y[M];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){y=S,_=y.length>0&&y[0].isRenderPass===!0;let x=a.width,M=a.height;y.length>0&&o===null&&(o=new Jt(x,M,{type:hn,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(x,M,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&y.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new fi(x,M),s===!0&&(l.format=Yi,l.type=Rs)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<y.length;E++){let D=y[E];D.setSize&&D.setSize(x,M),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,x){if(g||S.toneMapping===Ki&&y.length===0)return!1;if(v=x,x!==null){let M=x.width,C=x.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return _===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Ki,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),M=(x-T)/1e3;T=x;let C=a,E=o;for(let D=0;D<y.length;D++){let O=y[D];O.enabled!==!1&&(O.render(S,E,C,M),O.needsSwap!==!1&&(C=E,E=E===o?c:o))}if(p!==S.outputColorSpace||b!==S.toneMapping){p=S.outputColorSpace,b=S.toneMapping,d.defines={},ct.getTransfer(p)===Et&&(d.defines.SRGB_TRANSFER="");let D=zS[b];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(v),S.render(h,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var w0=new cn,A0=new fi(1,1),E0=new Vo(1),R0=new No,C0=new _a,P0=new Go,r0=[],s0=[],a0=new Float32Array(16),o0=new Float32Array(9),c0=new Float32Array(4);function Ka(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=r0[r];if(s===void 0&&(s=new Float32Array(r),r0[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wu(i,e){let t=s0[e];t===void 0&&(t=new Int32Array(e),s0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function GS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function VS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function HS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function WS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function qS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;c0.set(n),i.uniformMatrix2fv(this.addr,!1,c0),fn(t,n)}}function XS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;o0.set(n),i.uniformMatrix3fv(this.addr,!1,o0),fn(t,n)}}function jS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;a0.set(n),i.uniformMatrix4fv(this.addr,!1,a0),fn(t,n)}}function KS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function YS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function JS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function $S(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function ZS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function QS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function qu(i){return i.version===0&&(i.compareFunction=qd,i.needsUpdate=!0),i}function n1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=qu(A0):s=w0,t.setTexture2D(e||s,r)}function i1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||C0,r)}function r1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=qu(E0):s=P0,t.setTextureCube(e||s,r)}function s1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||R0,r)}function a1(i){switch(i){case 5126:return GS;case 35664:return VS;case 35665:return HS;case 35666:return WS;case 35674:return qS;case 35675:return XS;case 35676:return jS;case 5124:case 35670:return KS;case 35667:case 35671:return YS;case 35668:case 35672:return JS;case 35669:case 35673:return $S;case 5125:return ZS;case 36294:return QS;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return s1}}function o1(i,e){i.uniform1fv(this.addr,e)}function c1(i,e){let t=Ka(e,this.size,2);i.uniform2fv(this.addr,t)}function l1(i,e){let t=Ka(e,this.size,3);i.uniform3fv(this.addr,t)}function u1(i,e){let t=Ka(e,this.size,4);i.uniform4fv(this.addr,t)}function h1(i,e){let t=Ka(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function d1(i,e){let t=Ka(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function f1(i,e){let t=Ka(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function p1(i,e){i.uniform1iv(this.addr,e)}function m1(i,e){i.uniform2iv(this.addr,e)}function g1(i,e){i.uniform3iv(this.addr,e)}function x1(i,e){i.uniform4iv(this.addr,e)}function b1(i,e){i.uniform1uiv(this.addr,e)}function v1(i,e){i.uniform2uiv(this.addr,e)}function _1(i,e){i.uniform3uiv(this.addr,e)}function y1(i,e){i.uniform4uiv(this.addr,e)}function M1(i,e,t){let n=this.cache,r=e.length,s=Wu(t,r);dn(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=qu(A0):a=w0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function S1(i,e,t){let n=this.cache,r=e.length,s=Wu(t,r);dn(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||C0,s[a])}function T1(i,e,t){let n=this.cache,r=e.length,s=Wu(t,r);dn(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qu(E0):a=P0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function w1(i,e,t){let n=this.cache,r=e.length,s=Wu(t,r);dn(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||R0,s[a])}function A1(i){switch(i){case 5126:return o1;case 35664:return c1;case 35665:return l1;case 35666:return u1;case 35674:return h1;case 35675:return d1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return x1;case 5125:return b1;case 36294:return v1;case 36295:return _1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return w1}}var sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a1(t.type)}},af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A1(t.type)}},of=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function l0(i,e){i.seq.push(e),i.map[e.id]=e}function E1(i,e,t){let n=i.name,r=n.length;for(tf.lastIndex=0;;){let s=tf.exec(n),a=tf.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){l0(t,l===void 0?new sf(o,i,e):new af(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new of(o),l0(t,d)),t=d}}}var qa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);E1(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function u0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var R1=37297,C1=0;function P1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var h0=new Ke;function L1(i){ct._getMatrix(h0,ct.workingColorSpace,i);let e=`mat3( ${h0.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Io:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function d0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+P1(i.getShaderSource(e),o)}else return s}function I1(i,e){let t=L1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D1={[Rd]:"Linear",[Cd]:"Reinhard",[Pd]:"Cineon",[Ld]:"ACESFilmic",[Dd]:"AgX",[Nd]:"Neutral",[Id]:"Custom"};function N1(i,e){let t=D1[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ku=new P;function F1(){ct.getLuminanceCoefficients(ku);let i=ku.x.toFixed(4),e=ku.y.toFixed(4),t=ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_c).join(`
`)}function O1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _c(i){return i!==""}function f0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function p0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function cf(i){return i.replace(z1,k1)}function k1(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cf(t)}var G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m0(i){return i.replace(G1,V1)}function V1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function g0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var H1={[oc]:"SHADOWMAP_TYPE_PCF",[Ga]:"SHADOWMAP_TYPE_VSM"};function W1(i){return H1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q1={[Kr]:"ENVMAP_MODE_REFRACTION"};function X1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":q1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j1={[Ed]:"ENVMAP_BLENDING_MULTIPLY",[Pg]:"ENVMAP_BLENDING_MIX",[Lg]:"ENVMAP_BLENDING_ADD"};function K1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j1[i.combine]||"ENVMAP_BLENDING_NONE"}function Y1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=W1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=X1(t),d=K1(t),h=U1(t),f=O1(s),p=r.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_c).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_c).join(`
`),g.length>0&&(g+=`
`)):(b=[g0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_c).join(`
`),g=[g0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ki?N1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,I1("linearToOutputTexel",t.outputColorSpace),F1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_c).join(`
`)),a=cf(a),a=f0(a,t),a=p0(a,t),o=cf(o),o=f0(o,t),o=p0(o,t),a=m0(a),o=m0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Cs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+b+a,y=m+g+o,_=u0(r,r.VERTEX_SHADER,v),T=u0(r,r.FRAGMENT_SHADER,y);r.attachShader(p,_),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(E){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(p)||"",O=r.getShaderInfoLog(_)||"",L=r.getShaderInfoLog(T)||"",U=D.trim(),B=O.trim(),G=L.trim(),k=!0,$=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,_,T);else{let q=d0(r,_,"vertex"),K=d0(r,T,"fragment");ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+q+`
`+K)}else U!==""?Fe("WebGLProgram: Program Info Log:",U):(B===""||G==="")&&($=!1);$&&(E.diagnostics={runnable:k,programLog:U,vertexShader:{log:B,prefix:b},fragmentShader:{log:G,prefix:g}})}r.deleteShader(_),r.deleteShader(T),x=new qa(r,p),M=B1(r,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,R1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var J1=0,lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uf(e),t.set(e,n)),n}},uf=class{constructor(e){this.id=J1++,this.code=e,this.usedTimes=0}};function $1(i){return i===Yr||i===mc||i===gc}function Z1(i,e,t,n,r,s){let a=new ya,o=new lf,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,M,C,E,D,O){let L=E.fog,U=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||B,G),$=h[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=K!==void 0?K.length:0,de=0;U.morphAttributes.position!==void 0&&(de=1),U.morphAttributes.normal!==void 0&&(de=2),U.morphAttributes.color!==void 0&&(de=3);let te,z,se,ue;if($){let Te=$i[$];te=Te.vertexShader,z=Te.fragmentShader}else{te=x.vertexShader,z=x.fragmentShader;let Te=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,Te,st),se=Te.id,ue=st.id}let Re=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,Me=!!x.map,je=!!x.matcap,pt=!!k,Q=pt&&k.isPMREMTexture===!0,he=!!x.aoMap,oe=!!x.lightMap,Ee=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,qe=!!x.displacementMap,Ie=!!x.emissiveMap,it=!!x.metalnessMap,ot=!!x.roughnessMap,bt=x.anisotropy>0,N=x.clearcoat>0,tn=x.diffuseRoughness>0,ht=x.dispersion>0,It=x.retroreflectivity>0,fe=x.iridescence>0,Kt=x.sheen>0,Ge=x.transmission>0,Xe=bt&&!!x.anisotropyMap,R=N&&!!x.clearcoatMap,w=N&&!!x.clearcoatNormalMap,V=N&&!!x.clearcoatRoughnessMap,ne=tn&&!!x.diffuseRoughnessMap,Z=fe&&!!x.iridescenceMap,pe=fe&&!!x.iridescenceThicknessMap,be=Kt&&!!x.sheenColorMap,Y=Kt&&!!x.sheenRoughnessMap,J=!!x.specularMap,ge=!!x.specularColorMap,Ce=!!x.specularIntensityMap,I=Ge&&!!x.transmissionMap,j=Ge&&!!x.thicknessMap,ie=!!x.gradientMap,le=!!x.alphaMap,ye=x.alphaTest>0,Se=!!x.alphaHash,Ve=!!x.extensions,re=Ki;x.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(re=i.toneMapping);let rt=Q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ne={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:z,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Me,matcap:je,envMap:pt,envMapMode:pt&&k.mapping,envMapPMREM:Q,envMapMaxLod:Q?rt.length-1:null,envMapSize:Q?rt[0].width:null,aoMap:he,lightMap:oe,bumpMap:Ee,normalMap:me,displacementMap:qe,emissiveMap:Ie,normalMapObjectSpace:me&&x.normalMapType===Fg,normalMapTangentSpace:me&&x.normalMapType===Uu,packedNormalMap:me&&x.normalMapType===Uu&&$1(x.normalMap.format),metalnessMap:it,roughnessMap:ot,anisotropy:bt,anisotropyMap:Xe,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:tn,diffuseRoughnessMap:ne,dispersion:ht,retroreflection:It,iridescence:fe,iridescenceMap:Z,iridescenceThicknessMap:pe,sheen:Kt,sheenColorMap:be,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ge,specularIntensityMap:Ce,transmission:Ge,transmissionMap:I,thicknessMap:j,gradientMap:ie,opaque:x.transparent===!1&&x.blending===jr&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:ye,alphaHash:Se,combine:x.combine,mapUv:Me&&f(x.map.channel),aoMapUv:he&&f(x.aoMap.channel),lightMapUv:oe&&f(x.lightMap.channel),bumpMapUv:Ee&&f(x.bumpMap.channel),normalMapUv:me&&f(x.normalMap.channel),displacementMapUv:qe&&f(x.displacementMap.channel),emissiveMapUv:Ie&&f(x.emissiveMap.channel),metalnessMapUv:it&&f(x.metalnessMap.channel),roughnessMapUv:ot&&f(x.roughnessMap.channel),anisotropyMapUv:Xe&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ge&&f(x.specularColorMap.channel),specularIntensityMapUv:Ce&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:le&&f(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(me||bt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Me||le),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:de,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Me&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wt,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function b(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let M=h[x.type],C;if(M){let E=$i[M];C=$g.clone(E.uniforms)}else C=x.uniforms;return C}function y(x,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new Y1(i,M,x,r),l.push(C),u.set(M,C)),C}function _(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:l,dispose:S}}function Q1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function eT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function x0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function b0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,b,g,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=a(h),v.groupOrder=b,v.renderOrder=h.renderOrder,v.z=g,v.group=m),e++,v}function c(h,f,p,b,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(h,f,p,b,g,m);p.transmission>0?n.push(y):p.transparent===!0?r.push(y):t.push(y)}function l(h,f,p,b,g,m){let v=o(h,f,p,b,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||eT),n.length>1&&n.sort(f||x0),r.length>1&&r.sort(f||x0)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function tT(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new b0,i.set(n,[a])):r>=s.length?(a=new b0,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function nT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Oe};break;case"SpotLight":t={position:new P,direction:new P,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function iT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rT=0;function sT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function aT(i){let e=new nT,t=iT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new P,s=new ze,a=new ze;function o(l){let u=0,d=0,h=0,f=0,p=0,b=0,g=0,m=0,v=0,y=0,_=0,T=0,S=0,x=0,M=0,C=0;l.sort(sT);for(let D=0,O=l.length;D<O;D++){let L=l[D],U=L.color,B=L.intensity,G=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Yr?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=U.r*B,d+=U.g*B,h+=U.b*B;else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,K=t.get(L);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=k;let ce=q.getViewportCount();for(let de=0;de<ce;de++)n.sunShadowMatrix[b+de]=q.getMatrix(de),n.sunShadowCascade[b+de]=q._cascadeData[de];b+=ce,p++}n.sun[f]=$,f++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,K=t.get(L);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=L.shadow.matrix,T++}n.directional[g]=$,g++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(U).multiplyScalar(B),$.distance=G,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[v]=$;let q=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,q.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=q.matrix,L.castShadow){let K=t.get(L);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=k,x++}v++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(U).multiplyScalar(B),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=$,y++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let q=L.shadow,K=t.get(L);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=$,m++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(B),$.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[_]=$,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==y||E.hemiLength!==_||E.numSunShadows!==p||E.numDirectionalShadows!==T||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=v,E.rectAreaLength=y,E.hemiLength=_,E.numSunShadows=p,E.numDirectionalShadows=T,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=M,n.version=rT++)}function c(l,u){let d=0,h=0,f=0,p=0,b=0,g=0,m=u.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let _=l[v];if(_.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),h++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function v0(i){let e=new aT(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function oT(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new v0(i),e.set(r,[o])):s>=a.length?(o=new v0(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lT=`uniform sampler2D shadow_pass;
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
}`,uT=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],hT=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],_0=new ze,vc=new P,nf=new P;function dT(i,e,t){let n=new Hr,r=new ee,s=new ee,a=new at,o=new Vl,c=new Hl,l={},u=t.maxTextureSize,d={[ji]:vn,[vn]:ji,[Wt]:Wt},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:cT,fragmentShader:lT}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Tt;p.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ye(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let m=this.type;this.render=function(S,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===hg&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oc);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ws),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=S.length;U<B;U++){let G=S[U],k=G.shadow;if(k===void 0){Fe("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let $=k.getFrameExtents();r.multiply($),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,k.mapSize.y=s.y));let q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ga){if(G.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jt(r.x,r.y,{format:Yr,type:hn,minFilter:At,magFilter:At,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new fi(r.x,r.y,en),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Vi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pt,k.map.depthTexture.magFilter=Pt}else G.isPointLight?(k.map=new yc(r.x),k.map.depthTexture=new Vo(r.x,Kn)):(k.map=new Jt(r.x,r.y),k.map.depthTexture=new fi(r.x,r.y,Kn)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Vi,this.type===oc?(k.map.depthTexture.compareFunction=q?Wd:Hd,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pt,k.map.depthTexture.magFilter=Pt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,M);let ce=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let de=0;de<K;de++){let te=k.getCamera(de);if(G.isPointLight){let z=k.camera,se=k.matrix,ue=G.distance||z.far;ue!==z.far&&(z.far=ue,z.updateProjectionMatrix()),vc.setFromMatrixPosition(G.matrixWorld),z.position.copy(vc),nf.copy(z.position),nf.add(uT[de]),z.up.copy(hT[de]),z.lookAt(nf),z.updateMatrixWorld(),se.makeTranslation(-vc.x,-vc.y,-vc.z),_0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(_0,z.coordinateSystem,z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,de),i.clear();else{de===0&&(i.setRenderTarget(k.map),i.clear());let z=k.getViewport(de);a.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),O.viewport(a)}n=k.getFrustum(de),_(x,M,te,G,ce,this.type)}k.isPointLightShadow!==!0&&this.type===Ga&&v(k,M),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,E,D)};function v(S,x){let M=e.update(b);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Jt(r.x,r.y,{format:Yr,type:hn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,h,b,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,f,b,null)}function y(S,x,M,C){let E=null,D=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)E=D;else if(E=M.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=E.uuid,L=x.uuid,U=l[O];U===void 0&&(U={},l[O]=U);let B=U[L];B===void 0&&(B=E.clone(),U[L]=B,x.addEventListener("dispose",T)),E=B}if(E.visible=x.visible,E.wireframe=x.wireframe,C===Ga?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=M}return E}function _(S,x,M,C,E,D){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ga)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let U=e.update(S),B=S.material;if(Array.isArray(B)){let G=U.groups;for(let k=0,$=G.length;k<$;k++){let q=G[k],K=B[q.materialIndex];if(K&&K.visible){let ce=y(S,K,C,D);S.onBeforeShadow(i,S,x,M,U,ce,q),i.renderBufferDirect(M,null,U,ce,S,q),S.onAfterShadow(i,S,x,M,U,ce,q)}}}else if(B.visible){let G=y(S,B,C,D);S.onBeforeShadow(i,S,x,M,U,G,null),i.renderBufferDirect(M,null,U,G,S,null),S.onAfterShadow(i,S,x,M,U,G,null)}}let L=S.children;for(let U=0,B=L.length;U<B;U++)_(L[U],x,M,C,E,D)}function T(S){S.target.removeEventListener("dispose",T);for(let M in l){let C=l[M],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function fT(i,e){function t(){let I=!1,j=new at,ie=null,le=new at(0,0,0,0);return{setMask:function(ye){ie!==ye&&!I&&(i.colorMask(ye,ye,ye,ye),ie=ye)},setLocked:function(ye){I=ye},setClear:function(ye,Se,Ve,re,rt){rt===!0&&(ye*=re,Se*=re,Ve*=re),j.set(ye,Se,Ve,re),le.equals(j)===!1&&(i.clearColor(ye,Se,Ve,re),le.copy(j))},reset:function(){I=!1,ie=null,le.set(-1,0,0,0)}}}function n(){let I=!1,j=!1,ie=null,le=null,ye=null;return{setReversed:function(Se){if(j!==Se){let Ve=e.get("EXT_clip_control");Se?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),j=Se;let re=ye;ye=null,this.setClear(re)}},getReversed:function(){return j},setTest:function(Se){Se?xe(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!I&&(i.depthMask(Se),ie=Se)},setFunc:function(Se){if(j&&(Se=qg[Se]),le!==Se){switch(Se){case Al:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Rl:i.depthFunc(i.LESS);break;case pa:i.depthFunc(i.LEQUAL);break;case Cl:i.depthFunc(i.EQUAL);break;case Pl:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Se}},setLocked:function(Se){I=Se},setClear:function(Se){ye!==Se&&(ye=Se,j&&(Se=1-Se),i.clearDepth(Se))},reset:function(){I=!1,ie=null,le=null,ye=null,j=!1}}}function r(){let I=!1,j=null,ie=null,le=null,ye=null,Se=null,Ve=null,re=null,rt=null;return{setTest:function(Ne){I||(Ne?xe(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Ne){j!==Ne&&!I&&(i.stencilMask(Ne),j=Ne)},setFunc:function(Ne,Te,st){(ie!==Ne||le!==Te||ye!==st)&&(i.stencilFunc(Ne,Te,st),ie=Ne,le=Te,ye=st)},setOp:function(Ne,Te,st){(Se!==Ne||Ve!==Te||re!==st)&&(i.stencilOp(Ne,Te,st),Se=Ne,Ve=Te,re=st)},setLocked:function(Ne){I=Ne},setClear:function(Ne){rt!==Ne&&(i.clearStencil(Ne),rt=Ne)},reset:function(){I=!1,j=null,ie=null,le=null,ye=null,Se=null,Ve=null,re=null,rt=null}}}let s=new t,a=new n,o=new r,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],b=null,g=!1,m=null,v=null,y=null,_=null,T=null,S=null,x=null,M=new Oe(0,0,0),C=0,E=!1,D=null,O=null,L=null,U=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=$>=2);let K=null,ce={},de=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),z=new at().fromArray(de),se=new at().fromArray(te);function ue(I,j,ie,le){let ye=new Uint8Array(4),Se=i.createTexture();i.bindTexture(I,Se),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ie;Ve++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(j+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Se}let Re={};Re[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(pa),me(!1),qe(Md),xe(i.CULL_FACE),oe(ws);function xe(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Ue(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function gt(I,j){return I===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===j&&h[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),h[i.DRAW_FRAMEBUFFER]=j,h[i.READ_FRAMEBUFFER]=j,!0):h[I]===j?!1:(i.bindFramebuffer(I,j),h[I]=j,!0)}function Me(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),h[I]||null}function je(I,j){let ie=p,le=!1;if(I){ie=f.get(j),ie===void 0&&(ie=[],f.set(j,ie));let ye=I.textures;if(ie.length!==ye.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Ve=ye.length;Se<Ve;Se++)ie[Se]=i.COLOR_ATTACHMENT0+Se;ie.length=ye.length,le=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,le=!0);le&&i.drawBuffers(ie)}function pt(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let Q={[As]:i.FUNC_ADD,[fg]:i.FUNC_SUBTRACT,[pg]:i.FUNC_REVERSE_SUBTRACT};Q[mg]=i.MIN,Q[gg]=i.MAX;let he={[xg]:i.ZERO,[bg]:i.ONE,[vg]:i.SRC_COLOR,[wd]:i.SRC_ALPHA,[wg]:i.SRC_ALPHA_SATURATE,[Sg]:i.DST_COLOR,[yg]:i.DST_ALPHA,[_g]:i.ONE_MINUS_SRC_COLOR,[Ad]:i.ONE_MINUS_SRC_ALPHA,[Tg]:i.ONE_MINUS_DST_COLOR,[Mg]:i.ONE_MINUS_DST_ALPHA,[Ag]:i.CONSTANT_COLOR,[Eg]:i.ONE_MINUS_CONSTANT_COLOR,[Rg]:i.CONSTANT_ALPHA,[Cg]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(I,j,ie,le,ye,Se,Ve,re,rt,Ne){if(I===ws){g===!0&&(Ue(i.BLEND),g=!1);return}if(g===!1&&(xe(i.BLEND),g=!0),I!==dg){if(I!==m||Ne!==E){if((v!==As||T!==As)&&(i.blendEquation(i.FUNC_ADD),v=As,T=As),Ne)switch(I){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFunc(i.ONE,i.ONE);break;case Sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Td:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",I);break}else switch(I){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sd:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Td:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",I);break}y=null,_=null,S=null,x=null,M.set(0,0,0),C=0,m=I,E=Ne}return}ye=ye||j,Se=Se||ie,Ve=Ve||le,(j!==v||ye!==T)&&(i.blendEquationSeparate(Q[j],Q[ye]),v=j,T=ye),(ie!==y||le!==_||Se!==S||Ve!==x)&&(i.blendFuncSeparate(he[ie],he[le],he[Se],he[Ve]),y=ie,_=le,S=Se,x=Ve),(re.equals(M)===!1||rt!==C)&&(i.blendColor(re.r,re.g,re.b,rt),M.copy(re),C=rt),m=I,E=!1}function Ee(I,j){I.side===Wt?Ue(i.CULL_FACE):xe(i.CULL_FACE);let ie=I.side===vn;j&&(ie=!ie),me(ie),I.blending===jr&&I.transparent===!1?oe(ws):oe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let le=I.stencilWrite;o.setTest(le),le&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),it(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function qe(I){I!==lg?(xe(i.CULL_FACE),I!==O&&(I===Md?i.cullFace(i.BACK):I===ug?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),O=I}function Ie(I){I!==L&&(k&&i.lineWidth(I),L=I)}function it(I,j,ie){I?(xe(i.POLYGON_OFFSET_FILL),(U!==j||B!==ie)&&(U=j,B=ie,a.getReversed()&&(j=-j,ie=-ie),i.polygonOffset(j,ie))):Ue(i.POLYGON_OFFSET_FILL)}function ot(I){I?xe(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function bt(I){I===void 0&&(I=i.TEXTURE0+G-1),K!==I&&(i.activeTexture(I),K=I)}function N(I,j,ie){ie===void 0&&(K===null?ie=i.TEXTURE0+G-1:ie=K);let le=ce[ie];le===void 0&&(le={type:void 0,texture:void 0},ce[ie]=le),(le.type!==I||le.texture!==j)&&(K!==ie&&(i.activeTexture(ie),K=ie),i.bindTexture(I,j||Re[I]),le.type=I,le.texture=j)}function tn(){let I=ce[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function fe(){try{i.texSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function Kt(){try{i.texSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function V(){try{i.texImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function ne(){try{i.texImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function Z(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function pe(I,j){d[I]!==j&&(i.pixelStorei(I,j),d[I]=j)}function be(I){z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),z.copy(I))}function Y(I){se.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),se.copy(I))}function J(I,j){let ie=l.get(j);ie===void 0&&(ie=new WeakMap,l.set(j,ie));let le=ie.get(I);le===void 0&&(le=i.getUniformBlockIndex(j,I.name),i.uniformBlockBinding(j,le,le),ie.set(I,le))}function ge(I,j,ie){let ye=l.get(j).get(I);c[ye]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,ie),c[ye]=ie)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,ce={},h={},c={},f=new WeakMap,p=[],b=null,g=!1,m=null,v=null,y=null,_=null,T=null,S=null,x=null,M=new Oe(0,0,0),C=0,E=!1,D=null,O=null,L=null,U=null,B=null,z.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:Ue,bindFramebuffer:gt,getBoundFramebuffer:Me,drawBuffers:je,useProgram:pt,setBlending:oe,setMaterial:Ee,setFlipSided:me,setCullFace:qe,setLineWidth:Ie,setPolygonOffset:it,setScissorTest:ot,activeTexture:bt,bindTexture:N,unbindTexture:tn,compressedTexImage2D:ht,compressedTexImage3D:It,texImage2D:V,texImage3D:ne,pixelStorei:pe,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:ge,texStorage2D:R,texStorage3D:w,texSubImage2D:fe,texSubImage3D:Kt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Xe,scissor:be,viewport:Y,reset:Ce}}function pT(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,b=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return g?new OffscreenCanvas(R,w):xa("canvas")}function v(R,w,V){let ne=1,Z=Xe(R);if((Z.width>V||Z.height>V)&&(ne=V/Math.max(Z.width,Z.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pe=Math.floor(ne*Z.width),be=Math.floor(ne*Z.height);h===void 0&&(h=m(pe,be));let Y=w?m(pe,be):h;return Y.width=pe,Y.height=be,Y.getContext("2d").drawImage(R,0,0,pe,be),Fe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+pe+"x"+be+")."),Y}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function y(R){return R.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,w,V,ne,Z,pe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;ne&&(be=e.get("EXT_texture_norm16"),be||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=w;if(w===i.RED&&(V===i.FLOAT&&(Y=i.R32F),V===i.HALF_FLOAT&&(Y=i.R16F),V===i.UNSIGNED_BYTE&&(Y=i.R8),V===i.UNSIGNED_SHORT&&be&&(Y=be.R16_EXT),V===i.SHORT&&be&&(Y=be.R16_SNORM_EXT)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.R8UI),V===i.UNSIGNED_SHORT&&(Y=i.R16UI),V===i.UNSIGNED_INT&&(Y=i.R32UI),V===i.BYTE&&(Y=i.R8I),V===i.SHORT&&(Y=i.R16I),V===i.INT&&(Y=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Y=i.RG32F),V===i.HALF_FLOAT&&(Y=i.RG16F),V===i.UNSIGNED_BYTE&&(Y=i.RG8),V===i.UNSIGNED_SHORT&&be&&(Y=be.RG16_EXT),V===i.SHORT&&be&&(Y=be.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RG8UI),V===i.UNSIGNED_SHORT&&(Y=i.RG16UI),V===i.UNSIGNED_INT&&(Y=i.RG32UI),V===i.BYTE&&(Y=i.RG8I),V===i.SHORT&&(Y=i.RG16I),V===i.INT&&(Y=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),V===i.UNSIGNED_INT&&(Y=i.RGB32UI),V===i.BYTE&&(Y=i.RGB8I),V===i.SHORT&&(Y=i.RGB16I),V===i.INT&&(Y=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),V===i.UNSIGNED_INT&&(Y=i.RGBA32UI),V===i.BYTE&&(Y=i.RGBA8I),V===i.SHORT&&(Y=i.RGBA16I),V===i.INT&&(Y=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_SHORT&&be&&(Y=be.RGB16_EXT),V===i.SHORT&&be&&(Y=be.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),w===i.RGBA){let J=pe?Io:ct.getTransfer(Z);V===i.FLOAT&&(Y=i.RGBA32F),V===i.HALF_FLOAT&&(Y=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Y=J===Et?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&be&&(Y=be.RGBA16_EXT),V===i.SHORT&&be&&(Y=be.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(R,w){let V;return R?w===null||w===Kn||w===Rs?V=i.DEPTH24_STENCIL8:w===en?V=i.DEPTH32F_STENCIL8:w===Ha&&(V=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Kn||w===Rs?V=i.DEPTH_COMPONENT24:w===en?V=i.DEPTH_COMPONENT32F:w===Ha&&(V=i.DEPTH_COMPONENT16),V}function M(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==At?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),b.register(R,w,w)}function E(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),b.unregister(w))}function D(R){L(R.target)}function O(R){U(R.target)}function L(R){R.removeEventListener("dispose",D),E(R),G(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function U(R){R.removeEventListener("dispose",O),E(R),$(R)}function B(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):L(w))}p.clear(),d.clear()}function G(R){let w=n.get(R);if(w.__webglInit===void 0)return;let V=R.source,ne=f.get(V);if(ne){let Z=ne[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&k(R),Object.keys(ne).length===0&&f.delete(V)}n.remove(R)}function k(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let V=R.source,ne=f.get(V);delete ne[w.__cacheKey],a.memory.textures--}function $(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&L(V),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let pe=0;pe<w.__webglFramebuffer[Z].length;pe++)i.deleteFramebuffer(w.__webglFramebuffer[Z][pe]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ne=R.textures;for(let Z=0,pe=ne.length;Z<pe;Z++){let be=n.get(ne[Z]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ne[Z])}n.remove(R)}let q=0;function K(){q=0}function ce(){return q}function de(R){q=R}function te(){let R=q;return R>=r.maxTextures&&Fe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,R}function z(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function se(R,w){let V=n.get(R);if(R.isVideoTexture&&Kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let ne=R.image;if(ne===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(V,R,w);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function ue(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){oe(V,R,w);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function Re(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){oe(V,R,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function xe(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){Ee(V,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Ue={[Vn]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},gt={[Pt]:i.NEAREST,[Va]:i.NEAREST_MIPMAP_NEAREST,[uc]:i.NEAREST_MIPMAP_LINEAR,[At]:i.LINEAR,[Zl]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},Me={[Og]:i.NEVER,[qd]:i.ALWAYS,[Bg]:i.LESS,[Hd]:i.LEQUAL,[zg]:i.EQUAL,[Wd]:i.GEQUAL,[kg]:i.GREATER,[Gg]:i.NOTEQUAL};function je(R,w){let V=w.magFilter,ne=w.minFilter;if(w.type===en&&w.format!==Vi&&w.format!==Yi&&e.has("OES_texture_float_linear")===!1&&((V!==Pt||ne!==Pt&&ne!==Va)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Pt,ne=ne!==Pt&&ne!==At&&w.mipmaps.length>0?Va:Pt),i.texParameteri(R,i.TEXTURE_WRAP_S,Ue[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ue[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ue[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,gt[V]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,gt[ne]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pt||w.minFilter!==uc&&w.minFilter!==un||w.type===en&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function pt(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",D),C(w));let ne=w.source,Z=f.get(ne);Z===void 0&&(Z={},f.set(ne,Z));let pe=z(w);if(pe!==R.__cacheKey){Z[pe]===void 0&&(Z[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Z[pe].usedTimes++;let be=Z[R.__cacheKey];be!==void 0&&(Z[R.__cacheKey].usedTimes--,be.usedTimes===0&&k(w)),R.__cacheKey=pe,R.__webglTexture=Z[pe].texture}return V}function Q(R,w,V){return Math.floor(Math.floor(R/V)/w)}function he(R,w,V,ne){let pe=R.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,ne,w.data);else{pe.sort((Ce,I)=>Ce.start-I.start);let be=0;for(let Ce=1;Ce<pe.length;Ce++){let I=pe[be],j=pe[Ce],ie=I.start+I.count,le=Q(j.start,w.width,4),ye=Q(I.start,w.width,4);j.start<=ie+1&&le===ye&&Q(j.start+j.count-1,w.width,4)===le?I.count=Math.max(I.count,j.start+j.count-I.start):(++be,pe[be]=j)}pe.length=be+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ce=0,I=pe.length;Ce<I;Ce++){let j=pe[Ce],ie=Math.floor(j.start/4),le=Math.ceil(j.count/4),ye=ie%w.width,Se=Math.floor(ie/w.width),Ve=le,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,ye,Se,Ve,re,V,ne,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function oe(R,w,V){let ne=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=i.TEXTURE_3D);let Z=pt(R,w),pe=w.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+V);let be=n.get(pe);if(pe.version!==be.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=ct.getPrimaries(ct.workingColorSpace),rt=w.colorSpace===Yn?null:ct.getPrimaries(w.colorSpace),Ne=w.colorSpace===Yn||re===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let J=v(w.image,!1,r.maxTextureSize);J=Ge(w,J);let ge=s.convert(w.format,w.colorSpace),Ce=s.convert(w.type),I=S(w.internalFormat,ge,Ce,w.normalized,w.colorSpace,w.isVideoTexture);je(ne,w);let j,ie=w.mipmaps,le=w.isVideoTexture!==!0,ye=be.__version===void 0||Z===!0,Se=pe.dataReady,Ve=M(w,J);if(w.isDepthTexture)I=x(w.format===Yi,w.type),ye&&(le?t.texStorage2D(i.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ge,Ce,null));else if(w.isDataTexture)if(ie.length>0){le&&ye&&t.texStorage2D(i.TEXTURE_2D,Ve,I,ie[0].width,ie[0].height);for(let re=0,rt=ie.length;re<rt;re++)j=ie[re],le?Se&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,j.width,j.height,ge,Ce,j.data):t.texImage2D(i.TEXTURE_2D,re,I,j.width,j.height,0,ge,Ce,j.data);w.generateMipmaps=!1}else le?(ye&&t.texStorage2D(i.TEXTURE_2D,Ve,I,J.width,J.height),Se&&he(w,J,ge,Ce)):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ge,Ce,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,I,ie[0].width,ie[0].height,J.depth);for(let re=0,rt=ie.length;re<rt;re++)if(j=ie[re],w.format!==pi)if(ge!==null)if(le){if(Se)if(w.layerUpdates.size>0){let Ne=ef(j.width,j.height,w.format,w.type);for(let Te of w.layerUpdates){let st=j.data.subarray(Te*Ne/j.data.BYTES_PER_ELEMENT,(Te+1)*Ne/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Te,j.width,j.height,1,ge,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,J.depth,ge,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,I,j.width,j.height,J.depth,0,j.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,J.depth,ge,Ce,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,I,j.width,j.height,J.depth,0,ge,Ce,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{le&&ye&&t.texStorage2D(i.TEXTURE_2D,Ve,I,ie[0].width,ie[0].height);for(let re=0,rt=ie.length;re<rt;re++)j=ie[re],w.format!==pi?ge!==null?le?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,j.width,j.height,ge,j.data):t.compressedTexImage2D(i.TEXTURE_2D,re,I,j.width,j.height,0,j.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Se&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,j.width,j.height,ge,Ce,j.data):t.texImage2D(i.TEXTURE_2D,re,I,j.width,j.height,0,ge,Ce,j.data)}else if(w.isDataArrayTexture)if(le){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,I,J.width,J.height,J.depth),Se)if(w.layerUpdates.size>0){let re=ef(J.width,J.height,w.format,w.type);for(let rt of w.layerUpdates){let Ne=J.data.subarray(rt*re/J.data.BYTES_PER_ELEMENT,(rt+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,J.width,J.height,1,ge,Ce,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ge,Ce,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ge,Ce,J.data);else if(w.isData3DTexture)le?(ye&&t.texStorage3D(i.TEXTURE_3D,Ve,I,J.width,J.height,J.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ge,Ce,J.data)):t.texImage3D(i.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ge,Ce,J.data);else if(w.isFramebufferTexture){if(ye)if(le)t.texStorage2D(i.TEXTURE_2D,Ve,I,J.width,J.height);else{let re=J.width,rt=J.height;for(let Ne=0;Ne<Ve;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,I,re,rt,0,ge,Ce,null),re>>=1,rt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==re){re.appendChild(J),d.add(w),re.onpaint=st=>{let nn=st.changedElements;for(let wi of d)nn.includes(wi.image)&&(wi.needsUpdate=!0)},re.requestPaint();return}let rt;try{rt=re.getElementImageDefaultSize(J)}catch(st){if(st.name!=="InvalidStateError")throw st;re.requestPaint();return}let Ne=Math.ceil(rt.width),Te=Math.ceil(rt.height);if(Ne===0||Te===0)return;(ye||R.__width!==Ne||R.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ne,R.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ne,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(le&&ye){let re=Xe(ie[0]);t.texStorage2D(i.TEXTURE_2D,Ve,I,re.width,re.height)}for(let re=0,rt=ie.length;re<rt;re++)j=ie[re],le?Se&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ge,Ce,j):t.texImage2D(i.TEXTURE_2D,re,I,ge,Ce,j);w.generateMipmaps=!1}else if(le){if(ye){let re=Xe(J);t.texStorage2D(i.TEXTURE_2D,Ve,I,re.width,re.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ce,J)}else t.texImage2D(i.TEXTURE_2D,0,I,ge,Ce,J);y(w)&&w.mipmapsAutoUpdate===!0&&_(ne),be.__version=pe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ee(R,w,V){if(w.image.length!==6)return;let ne=pt(R,w),Z=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let pe=n.get(Z);if(Z.version!==pe.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let be=ct.getPrimaries(ct.workingColorSpace),Y=w.colorSpace===Yn?null:ct.getPrimaries(w.colorSpace),J=w.colorSpace===Yn||be===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,Ce=w.image[0]&&w.image[0].isDataTexture,I=[];for(let Te=0;Te<6;Te++)!ge&&!Ce?I[Te]=v(w.image[Te],!0,r.maxCubemapSize):I[Te]=Ce?w.image[Te].image:w.image[Te],I[Te]=Ge(w,I[Te]);let j=I[0],ie=s.convert(w.format,w.colorSpace),le=s.convert(w.type),ye=S(w.internalFormat,ie,le,w.normalized,w.colorSpace),Se=w.isVideoTexture!==!0,Ve=pe.__version===void 0||ne===!0,re=Z.dataReady,rt=M(w,j);je(i.TEXTURE_CUBE_MAP,w);let Ne;if(w.isDepthTexture){if(ye=x(w.format===Yi,w.type),Ve)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,j.width,j.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,j.width,j.height,0,ie,le,null)}else if(ge){Se&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,ye,j.width,j.height);for(let Te=0;Te<6;Te++){Ne=I[Te].mipmaps;for(let st=0;st<Ne.length;st++){let nn=Ne[st];w.format!==pi?ie!==null?Se?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st,0,0,nn.width,nn.height,ie,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st,ye,nn.width,nn.height,0,nn.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st,0,0,nn.width,nn.height,ie,le,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st,ye,nn.width,nn.height,0,ie,le,nn.data)}}}else{if(Ne=w.mipmaps,Se&&Ve){Ne.length>0&&rt++;let Te=Xe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,ye,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ce){Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,I[Te].width,I[Te].height,ie,le,I[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,I[Te].width,I[Te].height,0,ie,le,I[Te].data);for(let st=0;st<Ne.length;st++){let wi=Ne[st].image[Te].image;Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st+1,0,0,wi.width,wi.height,ie,le,wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st+1,ye,wi.width,wi.height,0,ie,le,wi.data)}}else{Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ie,le,I[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ye,ie,le,I[Te]);for(let st=0;st<Ne.length;st++){let nn=Ne[st];Se?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st+1,0,0,ie,le,nn.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,st+1,ye,ie,le,nn.image[Te])}}}y(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),pe.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function me(R,w,V,ne,Z,pe){let be=s.convert(V.format,V.colorSpace),Y=s.convert(V.type),J=S(V.internalFormat,be,Y,V.normalized,V.colorSpace),ge=n.get(w),Ce=n.get(V);if(Ce.__renderTarget=w,!ge.__hasExternalTextures){let I=Math.max(1,w.width>>pe),j=Math.max(1,w.height>>pe);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,pe,J,I,j,w.depth,0,be,Y,null):t.texImage2D(Z,pe,J,I,j,0,be,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Z,Ce.__webglTexture,0,It(w)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,Z,Ce.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(R,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let ne=w.depthTexture,Z=ne&&ne.isDepthTexture?ne.type:null,pe=x(w.stencilBuffer,Z),be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),pe,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),pe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,pe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,R)}else{let ne=w.textures;for(let Z=0;Z<ne.length;Z++){let pe=ne[Z],be=s.convert(pe.format,pe.colorSpace),Y=s.convert(pe.type),J=S(pe.internalFormat,be,Y,pe.normalized,pe.colorSpace);fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),J,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(R,w,V){let ne=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(w.depthTexture);Z.__renderTarget=w;let pe=ne?w.depthTexture.image[0]:w.depthTexture.image;(!Z.__webglTexture||pe.width!==w.width||pe.height!==w.height)&&(pe.width=w.width,pe.height=w.height,w.depthTexture.needsUpdate=!0),ne?xe(w.depthTexture,0):se(w.depthTexture,0);let be=Z.__webglTexture,Y=It(w),J=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ge=w.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Vi)fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,J,be,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ge,J,be,0);else if(w.depthTexture.format===Yi)fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,J,be,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ge,J,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(R){let w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",Z)};ne.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=ne}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let ne=0;ne<6;ne++)Ie(w.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?Ie(w.__webglFramebuffer[0],R,0):Ie(w.__webglFramebuffer,R,0);else if(V){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=i.createRenderbuffer(),qe(w.__webglDepthbuffer[ne],R,!1);else{let Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,pe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),qe(w.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(R,w,V){let ne=n.get(R);w!==void 0&&me(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&it(R)}function bt(R){let w=R.texture,V=n.get(R),ne=n.get(w);R.addEventListener("dispose",O),C(R);let Z=R.textures,pe=R.isWebGLCubeRenderTarget===!0,be=Z.length>1;if(be||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=w.version,a.memory.textures++),pe){V.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0){V.__webglFramebuffer[Y]=[];for(let J=0;J<w.mipmaps.length;J++)V.__webglFramebuffer[Y][J]=i.createFramebuffer()}else V.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)V.__webglFramebuffer[Y]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(be)for(let Y=0,J=Z.length;Y<J;Y++){let ge=n.get(Z[Y]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&fe(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let J=Z[Y];V.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let ge=s.convert(J.format,J.colorSpace),Ce=s.convert(J.type),I=S(J.internalFormat,ge,Ce,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),j=It(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,V.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),je(i.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)me(V.__webglFramebuffer[Y][J],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else me(V.__webglFramebuffer[Y],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(be){for(let Y=0,J=Z.length;Y<J;Y++){let ge=Z[Y],Ce=n.get(ge),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ce.__webglTexture),je(I,ge),me(V.__webglFramebuffer,R,ge,i.COLOR_ATTACHMENT0+Y,I,0),y(ge)&&_(I)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ne.__webglTexture),je(Y,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)me(V.__webglFramebuffer[J],R,w,i.COLOR_ATTACHMENT0,Y,J);else me(V.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,Y,0);y(w)?_(Y):w.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&it(R)}function N(R){let w=R.textures;for(let V=0,ne=w.length;V<ne;V++){let Z=w[V];if(y(Z)&&Z.mipmapsAutoUpdate===!0){let pe=T(R),be=n.get(Z).__webglTexture;t.bindTexture(pe,be),_(pe),t.unbindTexture()}}}let tn=[];function ht(R){if(R.samples>0){if(fe(R)===!1){let w=R.textures,V=R.width,ne=R.height,Z=i.COLOR_BUFFER_BIT,pe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(R),Y=w.length>1;if(Y)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let Ce=n.get(w[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,Z,i.NEAREST),c===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&tn.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let Ce=n.get(w[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function It(R){return Math.min(r.maxSamples,R.samples)}function fe(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Kt(R){let w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Ge(R,w){let V=R.colorSpace,ne=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==on&&V!==Yn&&(ct.getTransfer(V)===Et?(ne!==pi||Z!==jn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",V)),w}function Xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=K,this.getTextureUnits=ce,this.setTextureUnits=de,this.setTexture2D=se,this.setTexture2DArray=ue,this.setTexture3D=Re,this.setTextureCube=xe,this.rebindTextures=ot,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=me,this.useMultisampledRTT=fe,this.dispose=B}function mT(i,e){function t(n,r=Yn){let s,a=ct.getTransfer(r);if(n===jn)return i.UNSIGNED_BYTE;if(n===eu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ud)return i.BYTE;if(n===Od)return i.SHORT;if(n===Ha)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===kd)return i.ALPHA;if(n===Gd)return i.RGB;if(n===pi)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===nu)return i.RED;if(n===iu)return i.RED_INTEGER;if(n===Yr)return i.RG;if(n===ru)return i.RG_INTEGER;if(n===su)return i.RGBA_INTEGER;if(n===hc||n===dc||n===fc||n===pc)if(a===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===hc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===hc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===au||n===ou||n===cu||n===lu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===au)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ou)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uu||n===hu||n===du||n===fu||n===pu||n===mc||n===mu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===uu||n===hu)return a===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===du)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===fu)return s.COMPRESSED_R11_EAC;if(n===pu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===mc)return s.COMPRESSED_RG11_EAC;if(n===mu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gu||n===xu||n===bu||n===vu||n===_u||n===yu||n===Mu||n===Su||n===Tu||n===wu||n===Au||n===Eu||n===Ru||n===Cu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_u)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Su)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Au)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ru)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cu)return a===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pu||n===Lu||n===Iu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Pu)return a===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Iu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Du||n===Nu||n===gc||n===Fu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Du)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Nu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xT=`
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

}`,hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:gT,fragmentShader:xT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends Hi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new hf,m={},v=t.getContextAttributes(),y=null,_=null,T=[],S=[],x=new ee,M=null,C=null,E=new Qt;E.viewport=new at;let D=new Qt;D.viewport=new at;let O=[E,D],L=new $l,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let se=T[z];return se===void 0&&(se=new Ma,T[z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(z){let se=T[z];return se===void 0&&(se=new Ma,T[z]=se),se.getGripSpace()},this.getHand=function(z){let se=T[z];return se===void 0&&(se=new Ma,T[z]=se),se.getHandSpace()};function G(z){let se=S.indexOf(z.inputSource);if(se===-1)return;let ue=T[se];ue!==void 0&&(ue.update(z.inputSource,z.frame,l||a),ue.dispatchEvent({type:z.type,data:z.inputSource}))}function k(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",$);for(let z=0;z<T.length;z++){let se=S[z];se!==null&&(S[z]=null,T[z].disconnect(se))}U=null,B=null,g.reset();for(let z in m)delete m[z];if(e.setRenderTarget(y),f=null,h=null,d=null,r=null,_=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let z=C.camera;z.fov=C.fov,z.zoom=C.zoom,z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",k),r.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Re=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?Yi:Vi,Re=v.stencil?Rs:Kn);let Ue={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Jt(h.textureWidth,h.textureHeight,{format:pi,type:jn,depthTexture:new fi(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Jt(f.framebufferWidth,f.framebufferHeight,{format:pi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(z){for(let se=0;se<z.removed.length;se++){let ue=z.removed[se],Re=S.indexOf(ue);Re>=0&&(S[Re]=null,T[Re].disconnect(ue))}for(let se=0;se<z.added.length;se++){let ue=z.added[se],Re=S.indexOf(ue);if(Re===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=S.length){S.push(ue),Re=Ue;break}else if(S[Ue]===null){S[Ue]=ue,Re=Ue;break}if(Re===-1)break}let xe=T[Re];xe&&xe.connect(ue)}}function q(z,se){se===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(se.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let se=z.near,ue=z.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),L.near=D.near=E.near=se,L.far=D.far=E.far=ue,(U!==L.near||B!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,B=L.far),L.layers.mask=z.layers.mask|6,E.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let Re=z.parent,xe=L.cameras;q(L,Re);for(let Ue=0;Ue<xe.length;Ue++)q(xe[Ue],Re);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&z.isPerspectiveCamera&&(C={camera:z,fov:z.fov,zoom:z.zoom}),K(z,L,Re)};function K(z,se,ue){ue===null?z.matrix.copy(se.matrixWorld):(z.matrix.copy(ue.matrixWorld),z.matrix.invert(),z.matrix.multiply(se.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(se.projectionMatrix),z.projectionMatrixInverse.copy(se.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=gs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(z){c=z,h!==null&&(h.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(z){return m[z]};let ce=null;function de(z,se){if(u=se.getViewerPose(l||a),p=se,u!==null){let ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Re=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,Re=!0);for(let Me=0;Me<ue.length;Me++){let je=ue[Me],pt=null;if(f!==null)pt=f.getViewport(je);else{let he=d.getViewSubImage(h,je);pt=he.viewport,Me===0&&(e.setRenderTargetTextures(_,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(_))}let Q=O[Me];Q===void 0&&(Q=new Qt,Q.layers.enable(Me),Q.viewport=new at,O[Me]=Q),Q.matrix.fromArray(je.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(je.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(pt.x,pt.y,pt.width,pt.height),Me===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Re===!0&&L.cameras.push(Q)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let Me=d.getDepthInformation(ue[0]);Me&&Me.isValid&&Me.texture&&g.init(Me,r.renderState)}if(xe&&xe.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let Me=0;Me<ue.length;Me++){let je=ue[Me].camera;if(je){let pt=m[je];pt||(pt=new Ho,m[je]=pt);let Q=d.getCameraImage(je);pt.sourceTexture=Q}}}}for(let ue=0;ue<T.length;ue++){let Re=S[ue],xe=T[ue];Re!==null&&xe!==void 0&&xe.update(Re,se,l||a)}ce&&ce(z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}let te=new y0;te.setAnimationLoop(de),this.setAnimationLoop=function(z){ce=z},this.dispose=function(){}}},bT=new ze,L0=new Ke;L0.set(-1,0,0,0,1,0,0,0,1);function vT(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,$d(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,v,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),b(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===vn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===vn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(bT.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(L0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _T(i,e,t,n){let r={},s={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,r[v.id])}function o(v,y){let _=r[v.id];_===void 0&&(p(v),_=c(v),r[v.id]=_,v.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(v,T);let S=e.render.frame;s[v.id]!==S&&(l(v),s[v.id]=S)}function c(v){let y=i.createBuffer(),_=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(v){let y=r[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=_.length;S<x;S++){let M=_[S];if(Array.isArray(M))for(let C=0,E=M.length;C<E;C++)u(M[C],S,C,T);else u(M,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,y,_,T){if(h(v,y,_,T)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let E=x[C],D=b(E,!0);d(E,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function h(v,y,_,T){let S=v.value,x=y+"_"+_;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let M=T[x],C=!1;for(let E=0;E<S.length;E++)f(S[E],M,E)===!0&&(C=!0);return C}return f(S,T,x)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let T=y[_];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let y=v.uniforms,_=0,T=16;for(let x=0,M=y.length;x<M;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let E=0,D=C.length;E<D;E++){let O=C[E],L=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(y[x])||Array.isArray(O.value),B=_;for(let k=0,$=L.length;k<$;k++){let q=L[k],K=b(q,U),ce=_%T,de=ce%K.boundary,te=ce+de;_+=de,te!==0&&T-te<K.storage&&(_+=T-te),k===0&&(B=_),_+=K.storage}let G=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new G((_-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let S=_%T;return S>0&&(_+=T-S),v.__size=_,v.__cache={},this}function b(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let y=v.target;y.removeEventListener("dispose",g),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:m}}var yT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function MT(){return Ji===null&&(Ji=new ti(yT,16,16,Yr,hn),Ji.name="DFG_LUT",Ji.minFilter=At,Ji.magFilter=At,Ji.wrapS=Gn,Ji.wrapT=Gn,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Hu=class{constructor(e={}){let{canvas:t=Vg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=jn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,g=new Set([su,ru,iu]),m=new Set([jn,Kn,Ha,Rs,eu,tu]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,O=null,L=null,U=null,B=null;this._outputColorSpace=Ft;let G=0,k=0,$=null,q=-1,K=null,ce=new at,de=new at,te=null,z=new Oe(0),se=0,ue=t.width,Re=t.height,xe=1,Ue=null,gt=null,Me=new at(0,0,ue,Re),je=new at(0,0,ue,Re),pt=!1,Q=new Hr,he=new Fl,oe=!1,Ee=!1,me=new ze,qe=new P,Ie=new at,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function bt(){return $===null?xe:1}let N=n;function tn(A,F){return t.getContext(A,F)}let ht,It,fe,Kt,Ge,Xe,R,w,V,ne,Z,pe,be,Y,J,ge,Ce,I,j,ie,le,ye,Se;try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Te,!1),N===null){let F="webgl2";if(N=tn(F,A),N===null)throw tn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(A){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ke("WebGLRenderer: "+A.message),A}function Ve(){ht=new DS(N),ht.init(),le=new mT(N,ht),It=new MS(N,ht,e,le),fe=new fT(N,ht),It.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),L=N.createFramebuffer(),U=N.createFramebuffer(),B=N.createFramebuffer(),Kt=new US(N),Ge=new Q1,Xe=new pT(N,ht,fe,Ge,It,le,Kt),R=new IS(E),w=new F_(N),ye=new _S(N,w),V=new NS(N,w,Kt,ye),ne=new BS(N,V,w,ye,Kt),I=new OS(N,It,Xe),J=new SS(Ge),Z=new Z1(E,R,ht,It,ye,J),pe=new vT(E,Ge),be=new tT,Y=new oT(ht),Ce=new vS(E,R,fe,ne,p,c),ge=new dT(E,ne,It),Se=new _T(N,Kt,It,fe),j=new yS(N,ht,Kt),ie=new FS(N,ht,Kt),Kt.programs=Z.programs,E.capabilities=It,E.extensions=ht,E.properties=Ge,E.renderLists=be,E.shadowMap=ge,E.state=fe,E.info=Kt}b!==jn&&(C=new kS(b,t.width,t.height,o,r,s));let re=new df(E,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A===void 0||A===xe||(xe=A,this.setSize(ue,Re,!1))},this.getSize=function(A){return A.set(ue,Re)},this.setSize=function(A,F,X=!0){if(re.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=A,Re=F,t.width=Math.floor(A*xe),t.height=Math.floor(F*xe),X===!0&&(t.style.width=A+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(ue*xe,Re*xe).floor()},this.setDrawingBufferSize=function(A,F,X){ue=A,Re=F,xe=X,t.width=Math.floor(A*X),t.height=Math.floor(F*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(b===jn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ce)},this.getViewport=function(A){return A.copy(Me)},this.setViewport=function(A,F,X,H){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,F,X,H),fe.viewport(ce.copy(Me).multiplyScalar(bt()).round())},this.getScissor=function(A){return A.copy(je)},this.setScissor=function(A,F,X,H){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,F,X,H),fe.scissor(de.copy(je).multiplyScalar(bt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(A){fe.setScissorTest(pt=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){gt=A},this.getClearColor=function(A){return A.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,X=!0){let H=0;if(A){let W=!1;if($!==null){let ve=$.texture.format;W=g.has(ve)}if(W){let ve=$.texture.type,Pe=m.has(ve),_e=Ce.getClearColor(),Ae=Ce.getClearAlpha(),Be=_e.r,He=_e.g,mt=_e.b;Pe?(v[0]=Be,v[1]=He,v[2]=mt,v[3]=Ae,N.clearBufferuiv(N.COLOR,0,v)):(y[0]=Be,y[1]=He,y[2]=mt,y[3]=Ae,N.clearBufferiv(N.COLOR,0,y))}else H|=N.COLOR_BUFFER_BIT}F&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),C!==null&&C.dispose(),Ce.dispose(),be.dispose(),Y.dispose(),Xe.dispose(),Ge.dispose(),R.dispose(),ne.dispose(),V.dispose(),ye.dispose(),Se.dispose(),Z.dispose(),re.dispose(),re.removeEventListener("sessionstart",nm),re.removeEventListener("sessionend",im),as.stop()};function rt(A){A.preventDefault(),Do("WebGLRenderer: Context Lost."),D=!0}function Ne(){Do("WebGLRenderer: Context Restored."),D=!1;let A=Kt.autoReset,F=ge.enabled,X=ge.autoUpdate,H=ge.needsUpdate,W=ge.type;Ve(),Kt.autoReset=A,ge.enabled=F,ge.autoUpdate=X,ge.needsUpdate=H,ge.type=W}function Te(A){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){let F=A.target;F.removeEventListener("dispose",st),nn(F)}function nn(A){wi(A),Ge.remove(A)}function wi(A){let F=Ge.get(A).programs;F!==void 0&&(F.forEach(function(X){Z.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,H,W,ve){F===null&&(F=it);let Pe=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=Zb(A,F,X,H,W);fe.setMaterial(H,Pe);let Ae=X.index,Be=1;if(H.wireframe===!0){if(Ae=V.getWireframeAttribute(X),Ae===void 0)return;Be=2}let He=X.drawRange,mt=X.attributes.position,De=He.start*Be,dt=(He.start+He.count)*Be;ve!==null&&(De=Math.max(De,ve.start*Be),dt=Math.min(dt,(ve.start+ve.count)*Be)),Ae!==null?(De=Math.max(De,0),dt=Math.min(dt,Ae.count)):mt!=null&&(De=Math.max(De,0),dt=Math.min(dt,mt.count));let Yt=dt-De;if(Yt<0||Yt===1/0)return;ye.setup(W,H,_e,X,Ae);let Ut,Dt=j;if(Ae!==null&&(Ut=w.get(Ae),Dt=ie,Dt.setIndex(Ut)),W.isMesh)H.wireframe===!0?(fe.setLineWidth(H.wireframeLinewidth*bt()),Dt.setMode(N.LINES)):Dt.setMode(N.TRIANGLES);else if(W.isLine){let yn=H.linewidth;yn===void 0&&(yn=1),fe.setLineWidth(yn*bt()),W.isLineSegments?Dt.setMode(N.LINES):W.isLineLoop?Dt.setMode(N.LINE_LOOP):Dt.setMode(N.LINE_STRIP)}else W.isPoints?Dt.setMode(N.POINTS):W.isSprite&&Dt.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let yn=W._multiDrawStarts,Le=W._multiDrawCounts,Pn=W._multiDrawCount,St=Ae?w.get(Ae).bytesPerElement:1,os=Ge.get(H).currentProgram.getUniforms();for(let Mn=0;Mn<Pn;Mn++)os.setValue(N,"_gl_DrawID",Mn),Dt.render(yn[Mn]/St,Le[Mn])}else if(W.isInstancedMesh)Dt.renderInstances(De,Yt,W.count);else if(X.isInstancedBufferGeometry){let yn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,yn);Dt.renderInstances(De,Yt,Le)}else Dt.render(De,Yt)};function tm(A,F,X,H){O!==null&&A.isNodeMaterial&&O.setObject(H,A),oe===!0&&J.setState(A,X,!1),A.transparent===!0&&A.side===Wt&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,go(A,F,H),A.side=ji,A.needsUpdate=!0,go(A,F,H),A.side=Wt):go(A,F,H)}this.compile=function(A,F,X=null){X===null&&(X=A),O!==null&&O.renderStart(A,F,X),S=Y.get(X),S.init(F),M.push(S),X.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),A!==X&&A.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Ee=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Ee),oe===!0&&J.setGlobalState(this.clippingPlanes,F),O!==null&&ge.render(S.state.shadowsArray,X,F);let H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ve=W.material;if(ve)if(Array.isArray(ve))for(let Pe=0;Pe<ve.length;Pe++){let _e=ve[Pe];tm(_e,X,F,W),H.add(_e)}else tm(ve,X,F,W),H.add(ve)}),S=M.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(A,F,X=null){let H=this.compile(A,F,X);return new Promise(W=>{function ve(){if(H.forEach(function(Pe){let Ae=Ge.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Pe)}),H.size===0){W(A);return}setTimeout(ve,10)}ht.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Ch=null;function Jb(A){Ch&&Ch(A)}function nm(){as.stop()}function im(){as.start()}let as=new y0;as.setAnimationLoop(Jb),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(A){Ch=A,re.setAnimationLoop(A),A===null?as.stop():as.start()},re.addEventListener("sessionstart",nm),re.addEventListener("sessionend",im),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,F);let X=re.enabled===!0&&re.isPresenting===!0,H=C!==null&&($===null||X)&&C.begin(E,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,F,$),S=Y.get(A,M.length),S.init(F),S.state.textureUnits=Xe.getTextureUnits(),M.push(S),me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?he.setFromArrayCamera(F):Q.setFromProjectionMatrix(me,hi,F.reversedDepth),Ee=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Ee),T=be.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Pe=E.xr.getDepthSensingMesh();Pe!==null&&Ph(Pe,F,-1/0,E.sortObjects)}Ph(A,F,0,E.sortObjects),T.finish(),O!==null&&O.updateLights(S.state.lightsArray),E.sortObjects===!0&&T.sort(Ue,gt),ot=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ot&&Ce.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),oe===!0&&J.beginShadows();let W=S.state.shadowsArray;if(ge.render(W,A,F),oe===!0&&J.endShadows(),(H&&C.hasRenderPass())===!1){let Pe=T.opaque,_e=T.transmissive;if(S.setupLights(),F.isArrayCamera){let Ae=F.cameras;if(_e.length>0)for(let Be=0,He=Ae.length;Be<He;Be++){let mt=Ae[Be];sm(Pe,_e,A,mt)}ot&&Ce.render(A);for(let Be=0,He=Ae.length;Be<He;Be++){let mt=Ae[Be];rm(T,A,mt,mt.viewport)}}else _e.length>0&&sm(Pe,_e,A,F),ot&&Ce.render(A),rm(T,A,F)}$!==null&&k===0&&(Xe.updateMultisampleRenderTarget($),Xe.updateRenderTargetMipmap($)),H&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,F),ye.resetDefaultState(),q=-1,K=null,M.pop(),M.length>0?(S=M[M.length-1],Xe.setTextureUnits(S.state.textureUnits),oe===!0&&J.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function Ph(A,F,X,H){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Pe=F.isArrayCamera?he:Q;if(!A.frustumCulled||A.intersectsFrustum(Pe)){H&&Ie.setFromMatrixPosition(A.matrixWorld).applyMatrix4(me);let _e=ne.update(A),Ae=A.material;Ae.visible&&T.push(A,_e,Ae,X,Ie.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Pe=F.isArrayCamera?he:Q;if(!A.frustumCulled||A.intersectsFrustum(Pe)){let _e=ne.update(A),Ae=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ie.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ie.copy(_e.boundingSphere.center)),Ie.applyMatrix4(A.matrixWorld).applyMatrix4(me)),Array.isArray(Ae)){let Be=_e.groups;for(let He=0,mt=Be.length;He<mt;He++){let De=Be[He],dt=Ae[De.materialIndex];dt&&dt.visible&&T.push(A,_e,dt,X,Ie.z,De,F)}}else Ae.visible&&T.push(A,_e,Ae,X,Ie.z,null,F)}}}let ve=A.children;for(let Pe=0,_e=ve.length;Pe<_e;Pe++)Ph(ve[Pe],F,X,H)}function rm(A,F,X,H){let{opaque:W,transmissive:ve,transparent:Pe}=A;S.setupLightsView(X),oe===!0&&J.setGlobalState(E.clippingPlanes,X),H&&fe.viewport(ce.copy(H)),W.length>0&&Wc(W,F,X),ve.length>0&&Wc(ve,F,X),Pe.length>0&&Wc(Pe,F,X),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function sm(A,F,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let De=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Jt(1,1,{generateMipmaps:!0,type:De?hn:jn,minFilter:un,samples:Math.max(4,It.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let ve=S.state.transmissionRenderTarget[H.id],Pe=H.viewport||ce;ve.setSize(Pe.z*E.transmissionResolutionScale,Pe.w*E.transmissionResolutionScale);let _e=E.getRenderTarget(),Ae=E.getActiveCubeFace(),Be=E.getActiveMipmapLevel();E.setRenderTarget(ve),E.getClearColor(z),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),ot&&Ce.render(X);let He=E.toneMapping;E.toneMapping=Ki;let mt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),oe===!0&&J.setGlobalState(E.clippingPlanes,H),Wc(A,X,H),Xe.updateMultisampleRenderTarget(ve),Xe.updateRenderTargetMipmap(ve),ht.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let dt=0,Yt=F.length;dt<Yt;dt++){let Ut=F[dt],{object:Dt,geometry:yn,material:Le,group:Pn}=Ut;if(Le.side===Wt&&Dt.layers.test(H.layers)){let St=Le.side;Le.side=vn,Le.needsUpdate=!0,am(Dt,X,H,yn,Le,Pn),Le.side=St,Le.needsUpdate=!0,De=!0}}De===!0&&(Xe.updateMultisampleRenderTarget(ve),Xe.updateRenderTargetMipmap(ve))}E.setRenderTarget(_e,Ae,Be),E.setClearColor(z,se),mt!==void 0&&(H.viewport=mt),E.toneMapping=He}function Wc(A,F,X){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ve=A.length;W<ve;W++){let Pe=A[W],{object:_e,geometry:Ae,group:Be}=Pe,He=Pe.material;He.allowOverride===!0&&H!==null&&(He=H),_e.layers.test(X.layers)&&am(_e,F,X,Ae,He,Be)}}function am(A,F,X,H,W,ve){O!==null&&W.isNodeMaterial&&O.setObject(A,W),A.onBeforeRender(E,F,X,H,W,ve),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(E,F,X,H,A,ve),W.transparent===!0&&W.side===Wt&&W.forceSinglePass===!1?(W.side=vn,W.needsUpdate=!0,E.renderBufferDirect(X,F,H,W,A,ve),W.side=ji,W.needsUpdate=!0,E.renderBufferDirect(X,F,H,W,A,ve),W.side=Wt):E.renderBufferDirect(X,F,H,W,A,ve),A.onAfterRender(E,F,X,H,W,ve)}function om(A){let F=0;for(let X of A)X.texture!==null&&F++;return F}function go(A,F,X){F.isScene!==!0&&(F=it);let H=Ge.get(A),W=S.state.lights,ve=S.state.shadowsArray,Pe=W.state.version,_e=Z.getParameters(A,W.state,ve,F,X,S.state.lightProbeGridArray),Ae=Z.getProgramCacheKey(_e),Be=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=R.get(A.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",st),Be=new Map,H.programs=Be,H.programVariants=new Map);let mt=Be.get(Ae);if(mt!==void 0){if(H.currentProgram===mt&&H.lightsStateVersion===Pe)return lm(A,_e),mt}else _e.uniforms=Z.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,X,_e),A.onBeforeCompile(_e,E),mt=Z.acquireProgram(_e,Ae),Be.set(Ae,mt),H.uniforms=_e.uniforms;let De=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=J.uniform),lm(A,_e),H.needsLights=ev(A),H.lightsStateVersion=Pe,H.needsLights&&(De.ambientLightColor.value=W.state.ambient,De.sunLights.value=W.state.sun,De.sunLightShadows.value=W.state.sunShadow,De.directionalLights.value=W.state.directional,De.directionalLightShadows.value=W.state.directionalShadow,De.spotLights.value=W.state.spot,De.spotLightShadows.value=W.state.spotShadow,De.rectAreaLights.value=W.state.rectArea,De.ltc_1.value=W.state.rectAreaLTC1,De.ltc_2.value=W.state.rectAreaLTC2,De.pointLights.value=W.state.point,De.pointLightShadows.value=W.state.pointShadow,De.hemisphereLights.value=W.state.hemi,De.sunShadowMatrix.value=W.state.sunShadowMatrix,De.sunShadowCascade.value=W.state.sunShadowCascade,De.directionalShadowMatrix.value=W.state.directionalShadowMatrix,De.spotLightMatrix.value=W.state.spotLightMatrix,De.spotLightMap.value=W.state.spotLightMap,De.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=om(S.state.lightProbeGridArray),H.currentProgram=mt,H.uniformsList=null,mt}function $b(A,F,X,H,W){let ve=Ge.get(A),Pe=ve.currentProgram.id+","+H+","+W,_e=ve.programVariants.get(Pe);return _e===void 0?(_e=go(A,F,X),ve.programVariants.set(Pe,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=H,ve.toneMapping=W),_e}function cm(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=qa.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function lm(A,F){let X=Ge.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Zb(A,F,X,H,W){F.isScene!==!0&&(F=it),Xe.resetTextureUnits();let ve=F.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,_e=$===null?E.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ct.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Be=R.get(H.envMap||Pe,Ae),He=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,mt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!X.morphAttributes.position,dt=!!X.morphAttributes.normal,Yt=!!X.morphAttributes.color,Ut=Ki;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ut=E.toneMapping);let Dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,yn=Dt!==void 0?Dt.length:0,Le=Ge.get(H),Pn=S.state.lights;if(oe===!0&&(Ee===!0||A!==K)){let Bt=A===K&&H.id===q;J.setState(H,A,Bt)}let St=!1,os=!1;H.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Pn.state.version||W.isBatchedMesh&&Le.batching===!1||!W.isBatchedMesh&&Le.batching===!0||W.isBatchedMesh&&Le.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Le.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Le.instancing===!1||!W.isInstancedMesh&&Le.instancing===!0||W.isSkinnedMesh&&Le.skinning===!1||!W.isSkinnedMesh&&Le.skinning===!0||W.isInstancedMesh&&Le.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Le.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Le.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Le.instancingMorph===!1&&W.morphTexture!==null||Le.envMap!==Be||H.fog===!0&&Le.fog!==ve||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==mt||Le.morphTargets!==De||Le.morphNormals!==dt||Le.morphColors!==Yt||Le.morphTargetsCount!==yn||Le.numLightProbeGrids!==om(S.state.lightProbeGridArray)?St=!0:(Le.outputColorSpace!==_e||Le.toneMapping!==Ut)&&(os=!0):(St=!0,Le.__version=H.version);let Mn=Le.currentProgram;(St===!0||os===!0)&&(Mn=os===!0?$b(H,F,W,_e,Ut):go(H,F,W),O&&H.isNodeMaterial&&O.onUpdateProgram(H,Mn,Le));let qc=!1,Fr=!1,cs=!1,vt=Mn.getUniforms(),gn=Le.uniforms;if(fe.useProgram(Mn.program)&&(qc=!0,Fr=!0,cs=!0),H.id!==q&&(q=H.id,Fr=!0),qc||K!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(N,"projectionMatrix",A.projectionMatrix),vt.setValue(N,"viewMatrix",A.matrixWorldInverse);let an=vt.map.cameraPosition;an!==void 0&&an.setValue(N,qe.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&vt.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&vt.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,Fr=!0,cs=!0)}if(Le.needsLights&&(Pn.state.sunShadowMap.length>0&&vt.setValue(N,"sunShadowMap",Pn.state.sunShadowMap,Xe),Pn.state.directionalShadowMap.length>0&&vt.setValue(N,"directionalShadowMap",Pn.state.directionalShadowMap,Xe),Pn.state.spotShadowMap.length>0&&vt.setValue(N,"spotShadowMap",Pn.state.spotShadowMap,Xe),Pn.state.pointShadowMap.length>0&&vt.setValue(N,"pointShadowMap",Pn.state.pointShadowMap,Xe)),W.isSkinnedMesh){vt.setOptional(N,W,"bindMatrix"),vt.setOptional(N,W,"bindMatrixInverse");let Bt=W.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),vt.setValue(N,"boneTexture",Bt.boneTexture,Xe))}W.isBatchedMesh&&(vt.setOptional(N,W,"batchingTexture"),vt.setValue(N,"batchingTexture",W._matricesTexture,Xe),vt.setOptional(N,W,"batchingIdTexture"),vt.setValue(N,"batchingIdTexture",W._indirectTexture,Xe),vt.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&vt.setValue(N,"batchingColorTexture",W._colorsTexture,Xe));let Ai=X.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&I.update(W,X,Mn),(Fr||Le.receiveShadow!==W.receiveShadow)&&(Le.receiveShadow=W.receiveShadow,vt.setValue(N,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=MT()),Fr){if(vt.setValue(N,"toneMappingExposure",E.toneMappingExposure),Le.needsLights&&Qb(gn,cs),ve&&H.fog===!0&&pe.refreshFogUniforms(gn,ve),pe.refreshMaterialUniforms(gn,H,xe,Re,S.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Bt=_,an=0;for(let Oi of S.state.lightProbeGridArray)Oi.texture!==null&&(Bt.textures[an]=Oi.texture,Bt.min[an]=Oi.boundingBox.min,Bt.max[an]=Oi.boundingBox.max,Bt.resolution[an]=Oi.resolution,Bt.intensity[an]=Oi.intensity,an++);for(let Oi in Bt)Bt[Oi].length=an;gn.probesSH.value=Bt.textures,gn.probesMin.value=Bt.min,gn.probesMax.value=Bt.max,gn.probesResolution.value=Bt.resolution,gn.probesIntensity.value=Bt.intensity}qa.upload(N,cm(Le),gn,Xe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qa.upload(N,cm(Le),gn,Xe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&vt.setValue(N,"center",W.center),vt.setValue(N,"modelViewMatrix",W.modelViewMatrix),vt.setValue(N,"normalMatrix",W.normalMatrix),vt.setValue(N,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Bt=H.uniformsGroups;for(let an=0,Oi=Bt.length;an<Oi;an++){let hm=Bt[an];Se.update(hm,Mn),Se.bind(hm,Mn)}}return Mn}function Qb(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function ev(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,F,X){let H=Ge.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=F,Ge.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let X=Ge.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,X=0){$=A,G=F,k=X;let H=null,W=!1,ve=!1;if(A){let _e=Ge.get(A);if(_e.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,_e.__webglFramebuffer),ce.copy(A.viewport),de.copy(A.scissor),te=A.scissorTest,fe.viewport(ce),fe.scissor(de),fe.setScissorTest(te),q=-1;return}else if(_e.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(_e.__hasExternalTextures)Xe.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(_e.__boundDepthTexture!==He){if(He!==null&&Ge.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}let Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);let Be=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?H=Be[F][X]:H=Be[F],W=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?H=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?H=Be[X]:H=Be,ce.copy(A.viewport),de.copy(A.scissor),te=A.scissorTest}else ce.copy(Me).multiplyScalar(xe).round(),de.copy(je).multiplyScalar(xe).round(),te=pt;if(X!==0&&(H=L),fe.bindFramebuffer(N.FRAMEBUFFER,H)&&fe.drawBuffers(A,H),fe.viewport(ce),fe.scissor(de),fe.setScissorTest(te),W){let _e=Ge.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,X)}else if(ve){let _e=F;for(let Ae=0;Ae<A.textures.length;Ae++){let Be=Ge.get(A.textures[Ae]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ae,Be.__webglTexture,X,_e)}}else if(A!==null&&X!==0){let _e=Ge.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,X)}q=-1};function um(A){let F=Ge.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=It.textureFormatReadable(A.format),F.__typeReadable=It.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,X,H,W,ve,Pe,_e=0){if(!(A&&A.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Be=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Ae);try{let He=A.textures[_e],mt=He.format,De=He.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let dt=um(He);if(dt.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-H&&X>=0&&X<=A.height-W&&N.readPixels(F,X,H,W,le.convert(mt),le.convert(De),ve)}finally{fe.bindFramebuffer(N.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,H,W,ve,Pe,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(F>=0&&F<=A.width-H&&X>=0&&X<=A.height-W){let Be=fe.getBoundFramebuffer(N.READ_FRAMEBUFFER);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Ae);let He=A.textures[_e],mt=He.format,De=He.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let dt=um(He);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.bufferData(N.PIXEL_PACK_BUFFER,ve.byteLength,N.STREAM_READ),N.readPixels(F,X,H,W,le.convert(mt),le.convert(De),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(N.READ_FRAMEBUFFER,Be);let Ut=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wg(N,Ut,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ve),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Yt),N.deleteSync(Ut),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,X=0){let H=Math.pow(2,-X),W=Math.floor(A.image.width*H),ve=Math.floor(A.image.height*H),Pe=F!==null?F.x:0,_e=F!==null?F.y:0;Xe.setTexture2D(A,0),fe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Pe,_e,W,ve),fe.unbindTexture()},this.copyTextureToTexture=function(A,F,X=null,H=null,W=0,ve=0){let Pe,_e,Ae,Be,He,mt,De,dt,Yt,Ut=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(X!==null)Pe=X.max.x-X.min.x,_e=X.max.y-X.min.y,Ae=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,He=X.min.y,mt=X.isBox3?X.min.z:0;else{let vt=Math.pow(2,-W);Pe=Math.floor(A.width*vt),_e=Math.floor(A.height*vt),A.isDataArrayTexture?Ae=Ut.depth:A.isData3DTexture?Ae=Math.floor(Ut.depth*vt):Ae=1,Be=0,He=0,mt=0}H!==null?(De=H.x,dt=H.y,Yt=H.z):(De=0,dt=0,Yt=0);let Dt=le.convert(F.format),yn=le.convert(F.type),Le;F.isData3DTexture?(Xe.setTexture3D(F,0),Le=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xe.setTexture2DArray(F,0),Le=N.TEXTURE_2D_ARRAY):(Xe.setTexture2D(F,0),Le=N.TEXTURE_2D),fe.activeTexture(N.TEXTURE0),fe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let Pn=fe.getParameter(N.UNPACK_ROW_LENGTH),St=fe.getParameter(N.UNPACK_IMAGE_HEIGHT),os=fe.getParameter(N.UNPACK_SKIP_PIXELS),Mn=fe.getParameter(N.UNPACK_SKIP_ROWS),qc=fe.getParameter(N.UNPACK_SKIP_IMAGES);fe.pixelStorei(N.UNPACK_ROW_LENGTH,Ut.width),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ut.height),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Be),fe.pixelStorei(N.UNPACK_SKIP_ROWS,He),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,mt);let Fr=A.isDataArrayTexture||A.isData3DTexture,cs=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let vt=Ge.get(A),gn=Ge.get(F),Ai=Ge.get(vt.__renderTarget),Bt=Ge.get(gn.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Ai.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let an=0;an<Ae;an++)Fr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,W,mt+an),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.get(F).__webglTexture,ve,Yt+an)),N.blitFramebuffer(Be,He,Be+Pe,He+_e,De,dt,De+Pe,dt+_e,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Ge.has(A)){let vt=Ge.get(A),gn=Ge.get(F);fe.bindFramebuffer(N.READ_FRAMEBUFFER,U),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let Ai=0;Ai<Ae;Ai++)Fr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,W,mt+Ai):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,W),cs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gn.__webglTexture,ve,Yt+Ai):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gn.__webglTexture,ve),W!==0?N.blitFramebuffer(Be,He,Be+Pe,He+_e,De,dt,De+Pe,dt+_e,N.COLOR_BUFFER_BIT,N.NEAREST):cs?N.copyTexSubImage3D(Le,ve,De,dt,Yt+Ai,Be,He,Pe,_e):N.copyTexSubImage2D(Le,ve,De,dt,Be,He,Pe,_e);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else cs?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Le,ve,De,dt,Yt,Pe,_e,Ae,Dt,yn,Ut.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Le,ve,De,dt,Yt,Ut.width,Ut.height,Ae,Dt,Ut.data):N.texSubImage3D(Le,ve,De,dt,Yt,Pe,_e,Ae,Dt,yn,Ut):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ve,De,dt,Pe,_e,Dt,yn,Ut.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ve,De,dt,Ut.width,Ut.height,Dt,Ut.data):N.texSubImage2D(N.TEXTURE_2D,ve,De,dt,Pe,_e,Dt,yn,Ut);fe.pixelStorei(N.UNPACK_ROW_LENGTH,Pn),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,os),fe.pixelStorei(N.UNPACK_SKIP_ROWS,Mn),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,qc),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Le),fe.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){G=0,k=0,$=null,fe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Xu=class extends ic{constructor(e){super(e),this.type=hn}parse(e){let a=function(M,C){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},d=function(M,C,E){C=C||1024;let O=M.pos,L=-1,U=0,B="",G=String.fromCharCode.apply(null,new Uint16Array(M.subarray(O,O+128)));for(;0>(L=G.indexOf(`
`))&&U<C&&O<M.byteLength;)B+=G,U+=G.length,O+=128,G=String.fromCharCode.apply(null,new Uint16Array(M.subarray(O,O+128)));return-1<L?(E!==!1&&(M.pos+=U+L+1),B+G.slice(0,L)):!1},h=function(M){let C=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,O=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,U={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},B,G;for((M.pos>=M.byteLength||!(B=d(M)))&&a(1,"no header found"),(G=B.match(C))||a(3,"bad initial token"),U.valid|=1,U.programtype=G[1],U.string+=B+`
`;B=d(M),B!==!1;){if(U.string+=B+`
`,B.charAt(0)==="#"){U.comments+=B+`
`;continue}if((G=B.match(E))&&(U.gamma=parseFloat(G[1])),(G=B.match(D))&&(U.exposure=parseFloat(G[1])),(G=B.match(O))&&(U.valid|=2,U.format=G[1]),(G=B.match(L))&&(U.valid|=4,U.height=parseInt(G[1],10),U.width=parseInt(G[2],10)),U.valid&2&&U.valid&4)break}return U.valid&2||a(3,"missing format specifier"),U.valid&4||a(3,"missing image size specifier"),U},f=function(M,C,E){let D=C;if(D<8||D>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);D!==(M[2]<<8|M[3])&&a(3,"wrong scanline width");let O=new Uint8Array(4*C*E);O.length||a(4,"unable to allocate buffer space");let L=0,U=0,B=4*D,G=new Uint8Array(4),k=new Uint8Array(B),$=E;for(;$>0&&U<M.byteLength;){U+4>M.byteLength&&a(1),G[0]=M[U++],G[1]=M[U++],G[2]=M[U++],G[3]=M[U++],(G[0]!=2||G[1]!=2||(G[2]<<8|G[3])!=D)&&a(3,"bad rgbe scanline format");let q=0,K;for(;q<B&&U<M.byteLength;){K=M[U++];let de=K>128;if(de&&(K-=128),(K===0||q+K>B)&&a(3,"bad scanline data"),de){let te=M[U++];for(let z=0;z<K;z++)k[q++]=te}else k.set(M.subarray(U,U+K),q),q+=K,U+=K}let ce=D;for(let de=0;de<ce;de++){let te=0;O[L]=k[de+te],te+=D,O[L+1]=k[de+te],te+=D,O[L+2]=k[de+te],te+=D,O[L+3]=k[de+te],L+=4}$--}return O},p=function(M,C,E,D){let O=M[C+3],L=Math.pow(2,O-128)/255;E[D+0]=M[C+0]*L,E[D+1]=M[C+1]*L,E[D+2]=M[C+2]*L,E[D+3]=1},b=function(M,C,E,D){let O=M[C+3],L=Math.pow(2,O-128)/255;E[D+0]=Xr.toHalfFloat(Math.min(M[C+0]*L,65504)),E[D+1]=Xr.toHalfFloat(Math.min(M[C+1]*L,65504)),E[D+2]=Xr.toHalfFloat(Math.min(M[C+2]*L,65504)),E[D+3]=Xr.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let m=h(g),v=m.width,y=m.height,_=f(g.subarray(g.pos),v,y),T,S,x;switch(this.type){case en:x=_.length/4;let M=new Float32Array(x*4);for(let E=0;E<x;E++)p(_,E*4,M,E*4);T=M,S=en;break;case hn:x=_.length/4;let C=new Uint16Array(x*4);for(let E=0;E<x;E++)b(_,E*4,C,E*4);T=C,S=hn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:y,data:T,header:m.string,gamma:m.gamma,exposure:m.exposure,type:S,colorSpace:on,minFilter:At,magFilter:At,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var Is=new URL("./Materiais/",import.meta.url).href,ff=new URLSearchParams(location.search),ri=i=>ff.has(i)?ff.get(i)===""?1:+ff.get(i):null,xt=ri("leve")??matchMedia("(hover: none)").matches,si=matchMedia("(prefers-reduced-motion: reduce)").matches,mf=document.querySelector("canvas"),tt=new Wi,ft=new Qt(41,1,.1,40),Qe=new Hu({canvas:mf,powerPreference:"high-performance"});Qe.outputColorSpace=on;Qe.shadowMap.enabled=!0;Qe.debug.onShaderError=(i,e,t,n)=>{console.error(i.getProgramInfoLog(e),i.getShaderInfoLog(n),i.getShaderInfoLog(t)),avisa("A placa de v\xEDdeo recusou parte do desenho da cena, que n\xE3o vai aparecer inteira.",!0)};{let i=xt?9:22,e=Ze.shadowmap_pars_fragment,t=e.replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample[\s\S]*?\) \* 0\.2;/,`shadow = 0.; for (int i = 0; i < ${i}; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, ${i}, ${xt?"phi":"0."})*radius, shadowCoord.z)); shadow /= ${i}.;`);t===e&&console.warn("A sombra ficou no modo padr\xE3o da biblioteca."),Ze.shadowmap_pars_fragment=t}Qe.shadowMap.autoUpdate=!1;var qt=3.22,wt=-6.4,Ot=8.6,zt=35,An=40,Qi=[.33,30.8],nt={x:35.2,m:.44,h:2},gf=35.45,lt=(i,e=0,t=1)=>i<e?e:i>t?t:i,Rt=(i,e,t)=>{let n=lt((t-i)/(e-i));return n*n*(3-2*n)},Nn=(i,e,t,n)=>e+(i-e)*Math.exp(-n*t),Mc=7,ae=(i=1,e)=>{Mc=Mc+1831565813|0;let t=Math.imul(Mc^Mc>>>15,1|Mc);t=t+Math.imul(t^t>>>7,61|t)^t;let n=((t^t>>>14)>>>0)/4294967296;return e===void 0?n*i:i+n*(e-i)},Ls=64,I0=new Uint8Array(Ls**3*4);{let i=e=>{let t=Float32Array.from({length:e**3},()=>ae()),n=[e,e,e];for(let r=0;r<3;r++){let s=n.with(r,Ls),a=([h,f])=>[1,h,h*f],o=a(n),c=a(s),[l,u]=[0,1,2].filter(h=>h!==r),d=new Float64Array(s[0]*s[1]*s[2]);for(let h=0;h<Ls;h++){let f=h*e/Ls,p=f|0,b=f-p,g=b*b*b*(b*(b*6-15)+10),m=p*o[r],v=(p+1)%e*o[r];for(let y=0;y<n[u];y++)for(let _=0;_<n[l];_++){let T=_*o[l]+y*o[u],S=t[T+m];d[_*c[l]+y*c[u]+h*c[r]]=S+(t[T+v]-S)*g}}t=d,n=s}return t};for(let e=0;e<4;e++){let[t,n,r]=[8,16,32].map(i);for(let s=0;s<t.length;s++)I0[s*4+e]=lt((t[s]*.58+n[s]*.28+r[s]*.14-.5)*1.75+.5)*255}}var D0=new _a(I0,Ls,Ls,Ls);Object.assign(D0,{minFilter:At,magFilter:At,wrapS:Vn,wrapT:Vn,wrapR:Vn,needsUpdate:!0});var $e={uRuido:{value:D0},uTempo:{value:0},uAgora:{value:-1},uFrente:{value:-9},uOrigem:{value:new P(0,1.1,0)},uFase:{value:0},uLampada:{value:1},uAcesa:{value:0},uAbajur:{value:new P(0,-99,0)},uTampo:{value:new ln},uFila:{value:new ln},uPosLampada:{value:new P},uResolucao:{value:new ee(1,1)},uLente:{value:2.3},uCelulas:{value:null},uCentros:{value:null},uLuzParede:{value:null},uLuzPiso:{value:null},uAssada:{value:new ee(1,1)}},N0=-1.05,ju=.4,pf=.1,F0=i=>i<0?-9:N0+ju*i+pf*i*i,U0=15.5,xn=4.1,Zi=xt?.11:.07,Jr=`
precision highp sampler3D;
uniform sampler3D uRuido; uniform float uTempo, uFrente, uAgora; uniform vec3 uOrigem; uniform int uFase;
uniform sampler2D uLuzParede, uLuzPiso; uniform vec2 uAssada; uniform float uAcesa; uniform vec3 uPosLampada, uAbajur; uniform struct Bloco { vec3 min, max; } uTampo, uFila;
vec3 luzAssada(vec3 p, bool chao, float nivel){
  vec2 c = vec2((p.x - ${wt.toFixed(2)})/${(Ot-wt).toFixed(2)}, chao ? p.z/3.2 : p.y/${qt.toFixed(2)});
  c = clamp(c, vec2(.001), vec2(.999)); vec3 t;
#ifdef PISO
  t = texture2D(uLuzPiso, c).rgb;
#else
  if (nivel < -1.5) {
    // Pe\xE7a saliente: a imagem traz a parede escondida atr\xE1s dela, ent\xE3o vale a luz dos lados.
    vec2 d = vec2(.19/${(Ot-wt).toFixed(2)}, 0.); t = max(textureLod(uLuzParede, c + d, 3.).rgb, textureLod(uLuzParede, c - d, 3.).rgb);
  }
  else if (nivel < 0.) t = texture2D(uLuzParede, c).rgb; else t = textureLod(uLuzParede, c, nivel).rgb;
#endif
  return vec3(t.r*t.r, t.g*t.g*t.g, t.b);
}
float campo(vec3 p){
  vec3 d = p - uOrigem; d.y *= d.y > 0. ? .84 : 1.1; d.z *= .8;
  return length(d) + (texture(uRuido, p*.115).r - .5)*1.5 + (texture(uRuido, p*.41 + .3).g - .5)*.62 + (texture(uRuido, p*1.7).b - .5)*.17;
}
float instante(float metros){ return (-${ju.toFixed(3)} + sqrt(max(0., ${(ju*ju).toFixed(4)} + ${(4*pf).toFixed(3)}*(metros - (${N0.toFixed(3)})))))/${(2*pf).toFixed(3)}; }
const float TAM = ${Zi.toFixed(4)};
uniform sampler2D uCelulas; uniform highp sampler2D uCentros;
vec2 h2(vec2 i){ vec3 a = fract(vec3(i.xyx)*vec3(.1031, .1030, .0973)); a += dot(a, a.yzx + 33.33); return fract((a.xx + a.yz)*a.zy); }
void escama(vec2 p, out vec2 id, out float borda){ vec3 c = textureLod(uCelulas, (p - vec2(${wt.toFixed(2)}, 0.))/vec2(${(Ot-wt).toFixed(2)}, ${qt.toFixed(2)}), 0.).rgb; id = c.rg; borda = c.b; }
vec2 centro(vec2 id){ return texelFetch(uCentros, ivec2(id) + ivec2(${Math.ceil(-wt/Zi)+4}, 4), 0).rg; }
float soltura(vec2 id){ return campo(vec3(centro(id), 0.)) + (h2(id + 17.).x - .5)*.75; }`;function O0(){let i=(t,n,r,s)=>{let a=new Jt(t,n,{type:r,depthBuffer:!1,minFilter:Pt,magFilter:Pt}),o=new $t({depthTest:!1,uniforms:{uRuido:$e.uRuido},vertexShader:"varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp sampler3D; uniform sampler3D uRuido; varying vec2 q; const float TAM = ${Zi.toFixed(4)};
vec2 h2(vec2 i){ vec3 a = fract(vec3(i.xyx)*vec3(.1031, .1030, .0973)); a += dot(a, a.yzx + 33.33); return fract((a.xx + a.yz)*a.zy); }
vec2 torce(vec2 p){ return (texture(uRuido, vec3(p*.35, .77)).rg - .5)*.085 + (texture(uRuido, vec3(p*2.7, .31)).gb - .5)*.022 + (texture(uRuido, vec3(p*8., .11)).rb - .5)*.010; }
void escama(vec2 p, out vec2 id, out float borda){
  vec2 g = (p + torce(p))/TAM, b = floor(g); float d1 = 9., d2 = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 i = b + vec2(x, y); float d = distance(g, i + .08 + .84*h2(i)); if (d < d1) { d2 = d1; d1 = d; id = i; } else if (d < d2) d2 = d; }
  borda = (d2 - d1)*.5*TAM;
}
vec2 centro(vec2 id){ vec2 c = (id + .08 + .84*h2(id))*TAM, q = c - torce(c); q = c - torce(q); return c - torce(q); }
void main(){ ${s} }`}),c=new Ye(new kt(2,2),o);return c.frustumCulled=!1,Qe.setRenderTarget(a),Qe.render(new Wi().add(c),new Ii),Qe.setRenderTarget(null),o.dispose(),c.geometry.dispose(),a.texture},e=xt?3072:6144;$e.uCelulas.value=i(e,Math.round(e*qt/(Ot-wt)),hn,`vec2 id; float b; escama(vec2(${wt.toFixed(2)} + q.x*${(Ot-wt).toFixed(2)}, q.y*${qt.toFixed(2)}), id, b); gl_FragColor = vec4(id, b, 1.);`),$e.uCentros.value=i(Math.ceil((Ot-wt)/Zi)+12,Math.ceil(qt/Zi)+12,en,`gl_FragColor = vec4(centro(floor(gl_FragCoord.xy) - vec2(${Math.ceil(-wt/Zi)+4}., 4.)), 0., 1.);`)}var B0=new Ms().setPath(Is);async function z0(){let[i,e]=await Promise.all(["luz_parede","luz_piso"].map(t=>B0.loadAsync(`${t}.avif`)));for(let t of[i,e])Object.assign(t,{anisotropy:4,colorSpace:Yn});$e.uLuzParede.value=i,$e.uLuzPiso.value=e}var Ar=Qe.capabilities.getMaxAnisotropy(),Ya=new ti(new Uint8Array([128,128,255,255]),1,1);Ya.needsUpdate=!0;function k0(i){let e=Object.fromEntries(["c","n","r"].map(t=>[t,{value:Ya}]));return e.abre=(t="cnr")=>Promise.all([...t].filter(n=>e[n].value===Ya).map(async n=>{let r=await B0.loadAsync(`${xt?"leve/":""}${i}_${n}.avif`);return e[n].value=Object.assign(r,{wrapS:Vn,wrapT:Vn,anisotropy:Math.min(8,Ar),colorSpace:n==="c"?Ft:Yn}),r})),e}var er=()=>new Promise(i=>requestAnimationFrame(i));var Ju=hn,Ku=i=>new Jt(4,4,{type:Ju,depthBuffer:!1,...i}),Fs=new Jt(4,4,{type:Ju,samples:xt?2:4,depthTexture:new fi(4,4,Kn)}),Ds=[Ku(),Ku()],vf=6,Ns=Array.from({length:vf},()=>[Ku(),Ku()]),W0=new Wi,ST=new Ii,_f=new Ye(new Tt().setAttribute("position",new Je([-1,-1,0,3,-1,0,-1,3,0],3)));_f.frustumCulled=!1;W0.add(_f);var Sc=(i,e)=>new $t({glslVersion:Cs,depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:"out vec2 q; void main(){ q = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp sampler3D; precision highp sampler2DShadow; in vec2 q; out vec4 cor;
${e}`}),Ja=(i,e)=>{_f.material=i,Qe.setRenderTarget(e),Qe.render(W0,ST)},$a={imagem:{value:null},matriz:{value:new ze}},Yu=new Jt(4,4,{type:Ju,generateMipmaps:!0,minFilter:un}),Ni=new Qt;$a.imagem.value=Yu.texture;var xf=new P,G0=new P;function q0(i){ft.getWorldDirection(xf),Ni.position.copy(ft.position),Ni.position.y*=-1,Ni.up.set(0,-1,0),G0.copy(Ni.position).add(xf.setY(-xf.y)),Ni.lookAt(G0),Ni.projectionMatrix.copy(ft.projectionMatrix),Ni.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Ni.updateMatrixWorld(),$a.matriz.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Ni.projectionMatrix).multiply(Ni.matrixWorldInverse);let e=i.map(t=>t.visible);i.forEach(t=>{t.visible=!1}),$a.imagem.value=null,Qe.setRenderTarget(Yu),Qe.render(tt,Ni),$a.imagem.value=Yu.texture,i.forEach((t,n)=>{t.visible=e[n]})}var gi={...$e,prof:{value:Fs.depthTexture},sombra:{value:null},cookie:{value:null},mSombra:{value:new ze},posL:{value:new P},corL:{value:new Oe},invP:{value:ft.projectionMatrixInverse},mundo:{value:ft.matrixWorld},olho:{value:ft.position},corLampada:{value:new Oe},quadroN:{value:0},nevoa:{value:1},meio:{value:new ee}},TT=Sc(gi,`
  uniform sampler2D prof, cookie; uniform sampler2DShadow sombra; uniform sampler3D uRuido; uniform mat4 mSombra, invP, mundo; uniform vec3 posL, corL, olho, uPosLampada, corLampada; uniform float uTempo, nevoa; uniform vec2 meio;
  vec3 vista(vec2 c){ vec4 p = invP*vec4(vec3(c, texture(prof, c).r)*2. - 1., 1.); return p.xyz/p.w; }
  void main(){
    vec3 P = vista(q); vec2 px = 1./meio;
    vec3 dx1 = vista(q + vec2(px.x, 0.)) - P, dx2 = P - vista(q - vec2(px.x, 0.)), dy1 = vista(q + vec2(0., px.y)) - P, dy2 = P - vista(q - vec2(0., px.y));
    vec3 N = normalize(cross(abs(dx1.z) < abs(dx2.z) ? dx1 : dx2, abs(dy1.z) < abs(dy2.z) ? dy1 : dy2));
    float ign = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
    float oc = 0.;
    const int A = ${xt?10:20};
    for (int i = 0; i < A; i++) {
      // Metade das amostras procura a sombra larga dos cantos, metade a sombra fina das frestas.
      float raio = (i & 1) == 0 ? .34 : .055, naTela = raio/(-P.z)*.5/(invP[1][1]);
      float f = (float(i) + ign)/float(A), a = (float(i)*2.399963 + ign*6.2831);
      vec3 d = vista(q + vec2(cos(a)*invP[1][1]/invP[0][0], sin(a))*naTela*mix(.06, 1., f*f)) - P; float l = length(d);
      oc += max(dot(N, d/max(l, 1e-4)) - .10, 0.)*smoothstep(raio*1.6, raio*.3, l);
    }
    cor.a = pow(clamp(1. - oc/float(A)*2.1, 0., 1.), 1.5);
    vec3 fim = (mundo*vec4(P, 1.)).xyz, dir = fim - olho; float L = min(length(dir), 9.); dir = normalize(dir);
    vec3 soma = vec3(0.);
    if (nevoa > 0.) {
      const int M = ${xt?10:26};
      float passo = L/float(M);
      for (int i = 0; i < M; i++) {
        vec3 p = olho + dir*passo*(float(i) + ign);
        vec4 s = mSombra*vec4(p, 1.); s.xyz /= s.w;
        if (s.w <= 0. || any(lessThan(s.xy, vec2(0.))) || any(greaterThan(s.xy, vec2(1.)))) continue;
        float d = distance(p, posL), livre = texture(sombra, vec3(s.xy, s.z - .0008));
        float po = .35 + 1.3*pow(texture(uRuido, p*.33 + vec3(uTempo*.012, -uTempo*.006, uTempo*.009)).r, 2.) *texture(uRuido, p*1.1 - uTempo*.013).g*1.6;
        soma += texture(cookie, s.xy).rgb*livre*po*smoothstep(3., 7., d)/(d*d + .4)*passo;
      }
      soma *= corL*nevoa;
    }
    // Halo da l\xE2mpada: integral exata de uma luz pontual ao longo do raio.
    vec3 k = olho - uPosLampada; float b = dot(dir, k), c2 = dot(k, k), s2 = inversesqrt(max(c2 - b*b, .0004));
    soma += corLampada*s2*(atan((L + b)*s2) - atan(b*s2));
    cor.rgb = soma;
  }`),bf=Sc({t:{value:null},prof:{value:Fs.depthTexture},eixo:{value:new ee},perto:{value:.1},longe:{value:40}},`
  uniform sampler2D t, prof; uniform vec2 eixo; uniform float perto, longe;
  float z(vec2 c){ return perto*longe/(longe - texture(prof, c).r*(longe - perto)); }
  void main(){ float c = z(q), w = .2; vec4 s = texture(t, q)*w;
    for (int i = -4; i <= 4; i++) { if (i == 0) continue; vec2 k = q + eixo*float(i); float g = exp(-float(i*i)*.09)*.2*exp(-abs(z(k) - c)*9./c); s += texture(t, k)*g; w += g; }
    cor = s/w; }`),V0=Sc({t:{value:null},px:{value:new ee},corte:{value:0}},`
  uniform sampler2D t; uniform vec2 px; uniform float corte;
  vec3 a(float x, float y){ vec3 c = min(texture(t, q + vec2(x, y)*px).rgb, vec3(60.)); return corte > 0. ? c/(1. + dot(c, vec3(.3))*.12) : c; }
  void main(){ vec3 c = a(0., 0.)*.125 + (a(-2., 2.) + a(2., 2.) + a(-2., -2.) + a(2., -2.))*.03125 + (a(0., 2.) + a(-2., 0.) + a(2., 0.) + a(0., -2.))*.0625 + (a(-1., 1.) + a(1., 1.) + a(-1., -1.) + a(1., -1.))*.125;
    cor = vec4(c, 1.); }`),H0=Sc({t:{value:null},mais:{value:null},px:{value:new ee}},`
  uniform sampler2D t, mais; uniform vec2 px; vec3 a(float x, float y){ return texture(t, q + vec2(x, y)*px).rgb; }
  void main(){ vec3 c = a(0., 0.)*4. + (a(-1., 0.) + a(1., 0.) + a(0., 1.) + a(0., -1.))*2. + a(-1., -1.) + a(1., -1.) + a(-1., 1.) + a(1., 1.);
    cor = vec4(mix(texture(mais, q).rgb, c/16., .62), 1.); }`),Us={t:{value:Fs.texture},a:{value:Ds[0].texture},b:{value:Ns[0][1].texture},uTempo:$e.uTempo,res:$e.uResolucao,escuro:{value:1},exposicao:{value:1},ruinaG:{value:0},canto:{value:.9},ver:{value:ri("ver")??0}},wT=Sc(Us,`
  uniform sampler2D t, a, b; uniform float uTempo, escuro, exposicao, ruinaG, canto, ver; uniform vec2 res;
  float acaso(vec2 p){ vec3 k = fract(vec3(p.xyx)*.1031); k += dot(k, k.yzx + 33.33); return fract((k.x + k.y)*k.z); }
  vec3 filme(vec3 x){ // AgX
    const mat3 E = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104);
    const mat3 I = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116);
    x = clamp((log2(max(E*x, 1e-10)) + 12.47393)/16.5, 0., 1.); vec3 y = x*x, z = y*y;
    x = 15.5*z*y - 40.14*z*x + 31.96*z - 6.868*y*x + .4298*y + .1191*x - .00232;
    return pow(max(I*x, 0.), vec3(2.2));
  }
  void main(){
    vec2 m = q - .5; float r2 = dot(m, m);
    vec2 d = m*r2*.0010;
    vec3 c = vec3(texture(t, q - d).r, texture(t, q).g, texture(t, q + d).b);
    vec4 ambiente = texture(a, q);
    c = c*mix(1., ambiente.a, canto) + ambiente.rgb;
    c = mix(c, texture(b, q).rgb, .07);
    if (ver == 1.) c = ambiente.aaa*.4; if (ver == 2.) c = ambiente.rgb;
    c *= exposicao*(1. - smoothstep(.16, .62, r2)*mix(.62, .66, ruinaG));
    c = filme(c*1.25);
    float l = dot(c, vec3(.2126, .7152, .0722));
    c = mix(vec3(l), c, mix(1.05, 1.0, ruinaG));
    c = pow(max(c, 0.), vec3(mix(1.12, 1.16, ruinaG)));
    c = mix(12.92*c, 1.055*pow(max(c, 1e-6), vec3(1./2.4)) - .055, step(.0031308, c));
    float g = acaso(gl_FragCoord.xy + fract(uTempo*7.13)*vec2(173.3, 91.7)) + acaso(gl_FragCoord.xy + fract(uTempo*5.71)*vec2(61.1, 211.9)) - 1.;
    c += g*mix(.012, .030, ruinaG)*(1. - l*.6);
    cor = vec4(c*(1. - escuro), 1.);
  }`);function X0(i,e,t){Qe.setPixelRatio(t),Qe.setSize(i,e,!1);let n=Math.round(i*t),r=Math.round(e*t),s=Math.ceil(n/2),a=Math.ceil(r/2);$e.uResolucao.value.set(n,r),Fs.setSize(n,r),Yu.setSize(xt?s>>1:s,xt?a>>1:a),Ds.forEach(o=>o.setSize(s,a)),gi.meio.value.set(s,a),Ns.forEach((o,c)=>o.forEach(l=>l.setSize(Math.max(2,n>>c+1),Math.max(2,r>>c+1))))}var AT=new Jt(48,48,{type:Ju,samples:Fs.samples,depthTexture:new fi(48,48,Kn)});function j0(i){Qe.shadowMap.needsUpdate=!0,q0(i),Qe.setRenderTarget(AT),Qe.render(tt,ft),Qe.setRenderTarget(null)}function K0({lanterna:i,lampada:e,escondidos:t}){gi.quadroN.value++,Qe.shadowMap.needsUpdate=!0,q0(t),Qe.setRenderTarget(Fs),Qe.render(tt,ft);let n=i.shadow;gi.sombra.value=n.map?.depthTexture??null,gi.mSombra.value.copy(n.matrix),gi.cookie.value=i.map,gi.posL.value.copy(i.position),gi.corL.value.copy(i.color).multiplyScalar(i.intensity*7e-4),gi.corLampada.value.copy(e.color).multiplyScalar(e.intensity*.0042),gi.nevoa.value=gi.sombra.value&&i.visible&&i.intensity>0?1:0,Ja(TT,Ds[0]);let{x:r,y:s}=gi.meio.value,a=bf.uniforms;a.t.value=Ds[0].texture,a.eixo.value.set(1/r,0),Ja(bf,Ds[1]),a.t.value=Ds[1].texture,a.eixo.value.set(0,1/s),Ja(bf,Ds[0]);let o=Fs;Ns.forEach(([c],l)=>{let u=V0.uniforms;u.t.value=o.texture,u.px.value.set(1/o.width,1/o.height),u.corte.value=l?0:1,Ja(V0,c),o=c});for(let c=vf-2;c>=0;c--){let l=H0.uniforms,u=c===vf-2?Ns[c+1][0]:Ns[c+1][1];l.t.value=u.texture,l.mais.value=Ns[c][0].texture,l.px.value.set(1/u.width,1/u.height),Ja(H0,Ns[c][1])}Ja(wT,null)}var Os=xt?13:25,Jn={uLuzQuarto:{value:new ee(.16,0)},uPedras:{value:Array.from({length:Os},()=>new at(0,99,0,0))}},yf={value:new at(0,1,8,0)},Y0=Jn.uPedras.value.at(-1),J0="uniform vec2 uLuzQuarto; const vec3 COR_QUARTO = vec3(.80, .93, 1.10);",Bs=`${J0} uniform vec4 uPedras[${Os}];
  float fresta(vec3 p){
    float d = p.z - .03; if (d <= .001 || d > 3.4 || abs(p.x - ${nt.x.toFixed(2)}) > 3.) return 0.;
    const vec2 L = vec2(-1., 1.); float x = ${nt.x.toFixed(2)} - p.x;
    vec2 lamp = (x + uLuzQuarto.x + L*.12)/(d + 2.4), vao = (x + L*${nt.m.toFixed(2)})/d;
    float ve = max(min(lamp.y, vao.y) - max(lamp.x, vao.x), 0.);
    // Sombra de contato: some a poucos palmos da pedra, porque a luz do quarto tamb\xE9m chega rebatida, de todos os lados.
    vec2 larga = (x + uLuzQuarto.x + L*.30)/(d + 2.4);
    float passa = 1.; if (ve > 0.) for (int i = 0; i < ${Os}; i++) {
      vec4 k = uPedras[i]; float q = p.z - k.y; if (q <= 0. || k.w <= p.y) continue;
      vec2 s = (k.x - p.x + L*k.z)/q; passa *= 1. - .62*smoothstep(0., 1., (min(s.y, larga.y) - max(s.x, larga.x))/(larga.y - larga.x))*clamp((k.w - p.y)*d/(.030*q), 0., 1.)*exp(-q*3.2);
    }
    float direta = passa*smoothstep(0., 1., ve/(lamp.y - lamp.x))/(1. + d*d*.75), difusa = (atan(vao.y) - atan(vao.x))*.05/(1. + d*d*6.);
    return (direta + difusa*(.4 + .6*passa))*(1. - smoothstep(1.4, 3.4, d))*(1. - smoothstep(.5, 1., p.y/(.03 + .16*d)));
  }`,zs=`if (uLuzQuarto.y > 0.) {
    float forca = fresta(vMundo)*uLuzQuarto.y;
    #if defined(PISO) && defined(USE_SHADOWMAP) && NUM_SPOT_LIGHT_SHADOWS > 0
    // No piso esta luz \xE9 bem mais forte que a lanterna e apagaria a sombra dela: aqui ela cede onde a lanterna est\xE1 tapada. A lanterna \xE9 a primeira da lista por ser a \xFAnica com imagem projetada.
    if (forca > .0005) {
      getSpotLightInfo(spotLights[0], geometryPosition, directLight); float facho = smoothstep(1., 9., directLight.color.r);
      if (facho > 0.) forca *= 1. - .62*facho*(1. - getShadow(spotShadowMap[0], spotLightShadows[0].shadowMapSize, 1., spotLightShadows[0].shadowBias, spotLightShadows[0].shadowRadius*1.5, vSpotLightCoord[0]));
    }
    #endif
    if (forca > .0005) { directLight.color = COR_QUARTO*forca; directLight.direction = normalize((viewMatrix*vec4(normalize(vec3((${nt.x.toFixed(2)} + uLuzQuarto.x - vMundo.x)*.4, .22, -1.)), 0.)).xyz); RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }
  }`;function $0(){let i=new $t({uniforms:{...Jn,uLanterna:yf},vertexShader:"varying vec3 q; void main(){ vec4 p = modelMatrix*vec4(position, 1.); q = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${J0} uniform vec4 uPedras[${Os}], uLanterna; varying vec3 q; void main(){
      float tapa = 0.; if (uLanterna.w > 0.) for (int i = 0; i < ${Os}; i++) {
        vec4 k = uPedras[i]; if (k.y <= q.z || k.y > .8) continue;
        vec2 s = mix(uLanterna.xy, q.xy, (uLanterna.z - k.y)/(uLanterna.z - q.z)); float alto = s.y/k.w, larga = i == ${Os-1} ? k.z : k.z*sqrt(max(1. - alto*alto, 0.)), beira = .002 + .02*k.y;
        tapa = max(tapa, smoothstep(beira, -beira, abs(s.x - k.x) - larga)*smoothstep(beira, -beira, s.y - k.w));
      }
      gl_FragColor = vec4(COR_QUARTO*uLuzQuarto.y*(1. - .5*abs(q.x - ${nt.x.toFixed(2)} - uLuzQuarto.x))*.45*(1. - .6*uLanterna.w*tapa), 1.); }`});return new Ye(new kt(nt.m*2,.034).translate(nt.x,.017,.017),i)}function Z0(i){let e=new ze,t=new P,n=[];for(let r of i)for(let s=0;s<r.count;s++){r.getMatrixAt(s,e);let[a,o]=[e.elements[12]-nt.x,e.elements[14]];if(o>2.6||Math.abs(a)>nt.m+o*.35)continue;let c=r.geometry.attributes.position,l=1e9,u=-1e9,d=0;for(let h=0;h<c.count;h++)t.fromBufferAttribute(c,h).applyMatrix4(e),l=Math.min(l,t.x),u=Math.max(u,t.x),d=Math.max(d,t.y);n.push([(l+u)/2,o,(u-l)/2,d])}return n.sort((r,s)=>s[2]*Math.min(s[3],.03)-r[2]*Math.min(r[3],.03)).slice(0,Os-1).forEach((r,s)=>Jn.uPedras.value[s].set(...r)),n.length}var En=xt?1024:1536,xi=En*5/8,Sf=4,$u={carta:1.22,vozes:1.62},Q0=16,ex=44,Tc=.03,ET=.035,Zu=2.2,Tf=.35,RT=Object.assign(document.createElement("canvas"),{width:En,height:xi*2}),We=RT.getContext("2d",{willReadFrequently:!0}),wf=new ti(new Uint8Array(En*xi*8),En,xi*2);Object.assign(wf,{colorSpace:Yn,anisotropy:Math.min(4,Ar),magFilter:At,minFilter:un,generateMipmaps:!0,needsUpdate:!0});We.fillStyle="#000";We.fillRect(0,0,En,xi*2);var ai=[0,1].map(i=>({topo:i*xi,lugar:new at(0,1.7,1,1),escrito:new at,forca:new at,some:1,sumir:Zu,tom:0,alvo:1,pronta:!0,dura:[1,1,1,1],ritmo:[],palavras:[],ate:-1})),ks=0,Qu=[],wc={uFolhas:{value:wf},uLugarA:{value:ai[0].lugar},uLugarB:{value:ai[1].lugar},uEscritoA:{value:ai[0].escrito},uEscritoB:{value:ai[1].escrito},uForcaA:{value:ai[0].forca},uForcaB:{value:ai[1].forca},uSome:{value:new ee(1,1)},uTom:{value:new ee}},nx=`
uniform sampler2D uFolhas; uniform vec4 uLugarA, uLugarB, uEscritoA, uEscritoB, uForcaA, uForcaB; uniform vec2 uSome, uTom;
void traco(float meio, vec4 lugar, vec4 escrito, vec4 forca, float some, float tom, inout vec3 cor, inout float rug, inout vec3 brilho, vec3 p){
  vec2 c = (p.xy - lugar.xy)/lugar.zw + .5; vec3 k = texture2D(uFolhas, vec2(clamp(c.x, .001, .999), clamp(1. - c.y, .004, .996)*.5 + meio)).rgb;
  if (some >= 1. || k.r < .02 || any(greaterThan(abs(c - .5), vec2(.5)))) return;
  vec4 qual = vec4(equal(ivec4(clamp(k.b*4., 0., 3.)), ivec4(0, 1, 2, 3))); bool sangue = tom > 1.5; float grao = texture(uRuido, vec3(p.xy*3.1, .3)).r*.55 + texture(uRuido, vec3(p.xy*11., .8)).g*.45;
  float v = smoothstep(.26, .52, k.r*(sangue ? 1.1 + .5*grao : .78 + .56*grao)), ja = smoothstep(0., ${Tc}, dot(escrito, qual)*${1+Tc} - k.g)*smoothstep(some*1.25 - .25, some*1.25, grao + .001); v *= ja;
  vec3 tinta = sangue ? vec3(.055, .003, .002) : tom > .5 ? vec3(.50, .53, .55) : vec3(.62, .57, .47);
  cor = mix(cor*(1. - (sangue ? 0. : .62)*smoothstep(.04, .17, k.r)*ja), tinta, v*(sangue ? .92 : .86)); rug = mix(rug, sangue ? .8 : .95, v);
  brilho += sangue ? vec3(.62, .035, .02)*v*(dot(forca, qual) + .10) : tinta*v*dot(forca, qual);
}
void risca(inout vec3 cor, inout float rug, inout vec3 brilho, vec3 p){
  if (p.z < -.12 || p.z > .2) return;
  traco(0., uLugarA, uEscritoA, uForcaA, uSome.x, uTom.x, cor, rug, brilho, p);
  traco(.5, uLugarB, uEscritoB, uForcaB, uSome.y, uTom.y, cor, rug, brilho, p);
}`,Ac={carta:'"Covered By Your Grace"',vozes:'"Rock Salt"'},ix=', "Segoe Script", cursive',CT=()=>new Promise(i=>{let e=document.querySelector('link[href*="fonts.googleapis.com/css"]');if(!e||e.sheet)return i();for(let t of["load","error"])e.addEventListener(t,i);setTimeout(i,5e3)}),rx=()=>CT().then(()=>Promise.all(Object.values(Ac).map(i=>document.fonts.load(`40px ${i}`,"a\xE3\xE7\xE9")))).catch(()=>{}),PT={};function Mf(i,e){let t=PT[e]??=new Map,n=t.get(i);return n===void 0&&(We.font=`100px ${Ac[e]??Ac.carta}${ix}`,n=We.measureText(i).width,t.set(i,n)),n}function tx(i,e,t){let n=[],r=Mf(" ",t),s="",a=0;for(let o of i.split(" ")){let c=Mf(o,t);s&&a+r+c>e?(n.push(s),s=o,a=c):(a+=s?r+c:c,s=s?`${s} ${o}`:o)}return[...n,s]}function LT(i,e,t){let n=tx(i,e,t);if(n.length<2)return n;for(let r=e*.95;r>e*.4;r*=.95){let s=tx(i,r,t);if(s.length>n.length)break;n=s}return n}function sx(i,e,t,n,r){let s=[],a=n/100,o=0,c=0;for(let l of i){let u=LT(l,t/a,e);if(s.length&&(s.length===Sf||o+u.length>r))break;s.push(u),o+=u.length,c=Math.max(c,...u.map(d=>Mf(d,e)*a))}return{blocos:s,largura:c,altura:o*n*($u[e]??$u.carta)}}var ax=()=>{let i=ai[1-ks];return i.some<1&&(i.sumir=Math.min(i.sumir,Tf)),i.some>=1&&!Qu.length};function eh(i,{tema:e,espelhado:t,x:n,y:r,largura:s,altura:a,corpo:o}){Object.assign(ai[ks],{alvo:1,sumir:Math.min(ai[ks].sumir,Tf)}),ks=1-ks;let c=ai[ks],l=o*1.1,u=Math.max(s+l*2,(a+o)*En/xi),d=En/u,h=o*d,f=e==="vozes"?.5:.06;We.save(),We.setTransform(1,0,0,1,0,c.topo),We.beginPath(),We.rect(0,0,En,xi),We.clip(),We.fillStyle="#000",We.fillRect(0,0,En,xi),We.font=`${h}px ${Ac[e]??Ac.carta}${ix}`,We.textBaseline="middle";let p=i.flat().length,b=h*($u[e]??$u.carta),g=(En-s*d)/2;t&&We.setTransform(-1,0,0,1,En,c.topo);let m=[],v=We.measureText(" ").width;c.palavras=i.map(()=>[]);let y=xi/2-b*(p-1)/2;i.forEach((x,M)=>{let C=x.flatMap(G=>G.split(" ")),E=C.reduce((G,k)=>G+We.measureText(k).width,0),D=C.length-1,O=D?Math.min(Math.max(ET,v/(E+v*D)),.5/D):0,L=(1-O*D)/E,U=(M+.5)/Sf*255,B=0;for(let G of x){let k=e==="vozes"||t?(En-We.measureText(G).width)/2:g+Math.random()*h*f;for(let $ of G.split(" ")){let q=We.measureText($).width,K=k,ce=B+q*L;c.palavras[M].push([B,ce,$.length]);for(let de of $){let te=We.measureText(de).width,z=k+te/2,se=We.createLinearGradient(K-z,0,K+q-z,0);k+=te,se.addColorStop(0,`rgb(${ex},${B*255},${U})`),se.addColorStop(1,`rgb(${ex},${ce*255},${U})`),m.push({ch:de,lc:te,ordem:se,x:z,y:y+(Math.random()-.5)*h*.07,gira:(Math.random()-.5)*.06})}k+=v,B=ce+O}y+=b}});let _=We.getTransform(),T=We.font;We.restore();let S=(x,M)=>m.map(C=>()=>{We.save(),We.setTransform(1,0,0,1,0,c.topo),We.beginPath(),We.rect(0,0,En,xi),We.clip(),We.setTransform(_),We.font=T,We.textBaseline="middle",We.globalCompositeOperation=x,We.translate(C.x,C.y),We.rotate(C.gira),M(C),We.restore(),We.getImageData(0,0,1,1)});Qu=[...S("source-over",({ch:x,lc:M,ordem:C})=>{We.lineJoin="round",We.fillStyle=We.strokeStyle=C;for(let E of[.26,.14,.06])We.lineWidth=h*E,We.strokeText(x,-M/2,0);We.fillText(x,-M/2,0)}),...S("lighter",({ch:x,lc:M})=>{We.fillStyle="#f00",We.fillText(x,-M/2,0),e==="vozes"&&(We.globalAlpha=.35,We.fillText(x,-M/2+h*.02,h*.02),We.globalAlpha=1)}),...Array.from({length:Q0},(x,M)=>()=>{let C=xi/Q0,E=new ti(We.getImageData(0,c.topo+M*C,En,C).data,En,C);Qe.copyTextureToTexture(E,wf,null,new ee(0,c.topo+M*C))}),()=>{c.pronta=!0}],c.lugar.set(n,r,u,u*xi/En),c.escrito.set(0,0,0,0),c.forca.set(0,0,0,0),Object.assign(c,{ritmo:[],ate:-1,alvo:0,some:0,sumir:Zu,pronta:!1,tom:t?2:e==="vozes"?1:0})}function th(i,e,t){let n=ai[ks],r=n.palavras[i]??[];n.ate=i,n.dura[i]=Math.max(.35,e),n.ritmo[i]=t?.length===r.length?t.map(([s,a],o)=>{let[c,l,u]=r[o];return[s,Math.min(a,s+.15+u*.08),c/(1+Tc),(l+Tc)/(1+Tc)]}):null}function IT(i,e){for(let[t,n,r,s]of i){if(e<t)return r;if(e<n)return r+(s-r)*(e-t)/(n-t)}return 1}function tr(i=Zu){for(let e of ai)e.alvo||Object.assign(e,{alvo:1,sumir:lt(i,Tf,Zu)})}function ox(i,e,t){for(let n=performance.now();Qu.length&&performance.now()-n<1.5;)Qu.shift()();ai.forEach((n,r)=>{if(!n.pronta){wc.uSome.value.setComponent(r,1);return}n.some=n.alvo?lt(n.some+i/n.sumir):0;for(let s=0;s<Sf;s++){let a=n.escrito.getComponent(s);s<=n.ate&&a<1&&n.escrito.setComponent(s,e||s<n.ate?lt(a+i*4):n.ritmo[s]?Math.max(a,Math.min(IT(n.ritmo[s],t),a+i*3)):lt(a+i/n.dura[s])),n.forca.setComponent(s,Nn(n.forca.getComponent(s),s>n.ate?0:s===n.ate?.3:.085,i,2.5))}wc.uSome.value.setComponent(r,n.some),wc.uTom.value.setComponent(r,n.tom)})}var Ec=new P;function bi(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;Ec.copy(e),Ec[n]=0,Ec.normalize();let l=.5*a/(a+o),u=1-Ec.angleTo(i)/c;return Math.sign(Ec[t])===1?u*l:o/(a+o)+l+l*(1-u)}var nh=class i extends qn{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new P,l=new P,u=new P(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,b=new P,g=.5/a;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[m+0]=u.x*Math.sign(c.x)+l.x*s,d[m+1]=u.y*Math.sign(c.y)+l.y*s,d[m+2]=u.z*Math.sign(c.z)+l.z*s,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/p)){case 0:b.set(1,0,0),f[v+0]=bi(b,l,"z","y",s,n),f[v+1]=1-bi(b,l,"y","z",s,t);break;case 1:b.set(-1,0,0),f[v+0]=1-bi(b,l,"z","y",s,n),f[v+1]=1-bi(b,l,"y","z",s,t);break;case 2:b.set(0,1,0),f[v+0]=1-bi(b,l,"x","z",s,e),f[v+1]=bi(b,l,"z","x",s,n);break;case 3:b.set(0,-1,0),f[v+0]=1-bi(b,l,"x","z",s,e),f[v+1]=1-bi(b,l,"z","x",s,n);break;case 4:b.set(0,0,1),f[v+0]=1-bi(b,l,"x","y",s,e),f[v+1]=1-bi(b,l,"y","x",s,t);break;case 5:b.set(0,0,-1),f[v+0]=bi(b,l,"x","y",s,e),f[v+1]=1-bi(b,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ih=new Map;function _t(i,e=!1){let{limpo:t,ruina:n,texturas:r={},extra:s="",depois:a="",soDepois:o=!1,vertice:c="",verticePars:l="",normalVert:u="",fases:d="",chao:h=!1,nivelLuz:f=-1,ganhoLuz:p=1,luzes:b="",escreve:g=!1,chave:m,...v}=i,y=new vr({envMapIntensity:1,...v}),_={...$e,...g?wc:{},...r};return y.customProgramCacheKey=()=>e?`${m}-limpa`:m,y.onBeforeCompile=T=>{Object.assign(T.uniforms,_);let S=Object.keys(r).filter(x=>r[x].value?.isTexture).map(x=>`uniform sampler2D ${x};`).join(`
`);T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
${Jr}
varying vec3 vMundo; varying vec2 vMetro;
${l}`).replace("#include <beginnormal_vertex>",u||"#include <beginnormal_vertex>").replace("#include <begin_vertex>",`#include <begin_vertex>
vMetro = uv;
${c}`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 w = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          w = instanceMatrix * w; vMetro += instanceMatrix[3].xz * 1.7;
        #endif
        vMundo = (modelMatrix * w).xyz; }`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
${h&&m==="piso"?`#define PISO
`:""}${Jr}
varying vec3 vMundo; varying vec2 vMetro;
${S}
        struct Sup { vec3 cor; vec3 n; float rug; float metal; float ao; };
        const vec3 LUM1 = vec3(-1.15, 3.17, 1.4), LUM2 = vec3(4.85, 3.17, 1.4), COR_LUMINARIA = vec3(.90, .96, 1.04), COR_ARANDELA = vec3(1.25, .86, .46);
        vec3 nrm(sampler2D t, vec2 c){ return texture2D(t, c).xyz*2. - 1.; }
        mat3 base(vec3 olho, vec3 N, vec2 c){
          vec3 a = dFdx(olho), b = dFdy(olho); vec2 s = dFdx(c), t = dFdy(c);
          vec3 q = cross(b, N), r = cross(N, a), X = q*s.x + r*t.x, Y = q*s.y + r*t.y;
          float d = max(dot(X, X), dot(Y, Y)); return mat3(X*(d == 0. ? 0. : inversesqrt(d)), Y*(d == 0. ? 0. : inversesqrt(d)), N);
        }
        // Foto dividida pela pr\xF3pria m\xE9dia: sobra s\xF3 a varia\xE7\xE3o real da tinta, para tingir com a cor da cena.
        vec3 foto(sampler2D t, vec2 c){ return texture2D(t, c).rgb/max(textureLod(t, c, 12.).rgb, vec3(.01)); }
        float lum(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
        // Antes de soltar: a mancha escorre por baixo da tinta, que racha em escamas.
        void adoece(inout Sup S, vec3 p, float v, vec2 id, float bd, float forca){
          float a = smoothstep(1.7, .05, v), r = smoothstep(.75, .10, v);
          float veio = texture(uRuido, vec3(p.x*1.5, p.y*.20, .37 + p.z*.2)).r*.62 + texture(uRuido, p*2.3).g*.30 + texture(uRuido, p*7.).b*.12;
          float mancha = smoothstep(.84 - .36*a, .96 - .36*a, veio)*a;
          S.cor = mix(S.cor, S.cor*vec3(.30, .145, .085), mancha*.92*forca); S.cor *= 1. - .22*a; S.rug = mix(S.rug, .30, mancha*.6); S.metal *= 1. - a;
          S.n.xy += (h2(id + 3.) - .5)*.30*r; S.cor *= 1. - .60*r*smoothstep(.0022, .0004, bd);
        }
        float tapa(float t, vec2 c, vec2 a, vec2 b){ vec2 d = max(a - c, c - b); float k = .004 + .05*t; return t <= 0. || t >= 1. ? 0. : 1. - smoothstep(-k, k, max(d.x, d.y)); }
        // Sombra calculada, sem mapa: mesa e abajur n\xE3o se mexem, e mais uma luz com mapa pesaria em todos os materiais.
        float luzAbajur(vec3 p, out vec3 L){
          vec3 d = uAbajur - p; float q = dot(d, d); L = d/sqrt(q); if (q > 9.) return 0.;
          float sai = .34 + smoothstep(.68, .84, -L.y) + smoothstep(.44, .62, L.y), t = (uTampo.max.y - p.y)/d.y, z = (uFila.min.z + uFila.max.z)*.5, f = (z - p.z)/d.z;
          if (p.y < uTampo.max.y - .008) sai *= 1. - .9*tapa(t, p.xz + d.xz*t, uTampo.min.xz, uTampo.max.xz);
          if (p.z < uFila.min.z) sai *= 1. - tapa(f, p.xy + d.xy*f, uFila.min.xy, uFila.max.xy);
          return sai/(q + .16)*(1. - smoothstep(4., 9., q));
        }
        ${g?nx:""}
        ${s}
        Sup limpo(vec2 uv, vec3 p){ Sup S = Sup(vec3(.5), vec3(0,0,1), .8, 0., 1.); ${t} return S; }
        Sup ruina(vec2 uv, vec3 p){ Sup S = Sup(vec3(.5), vec3(0,0,1), .8, 0., 1.); ${n} return S; }`).replace("#include <map_fragment>",`
        Sup S; vec3 brilho = vec3(0.); float v = -99.;
        ${e?"S = limpo(vMetro, vMundo);":d||`if (uFase == 0) S = limpo(vMetro, vMundo);
        else if (uFase == 2 || ${o} || vMundo.x > ${Ot.toFixed(2)}) S = ruina(vMetro, vMundo);
        else {
          vec2 id = vec2(0.); float bd = 1.;
          ${h?"v = campo(vMundo) - uFrente + (texture(uRuido, vMundo*4.).r - .5)*.5;":"escama(vMundo.xy, id, bd); v = soltura(id) - uFrente;"}
          if (v > 0.) { S = limpo(vMetro, vMundo); adoece(S, vMundo, max(campo(vMundo) - uFrente, 0.), id, bd, 1.); }
          else {
            S = ruina(vMetro, vMundo); float fresco = smoothstep(-1.9, 0., v);
            S.cor = mix(S.cor, S.cor*vec3(.52, .21, .15), fresco*.8); S.rug = mix(S.rug, .30, fresco*.55);
          }
        }`}
        ${g?"if (uFase > 0) risca(S.cor, S.rug, brilho, vMundo);":""}
        ${a}
        diffuseColor.rgb = S.cor;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(S.rug, .05, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = S.metal;").replace("#include <normal_fragment_maps>","normal = normalize(base(-vViewPosition, normal, vMetro) * S.n);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += brilho;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        ${e||m==="cupula"?"":`if (uAcesa > 0.) {
          vec3 L; float forca = luzAbajur(vMundo, L)*uAcesa;
          if (forca > .001) { directLight.color = vec3(1., .47, .17)*forca*1.4; directLight.direction = normalize((viewMatrix*vec4(L, 0.)).xyz); RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }
        }`}
        ${e?"":b}
        if (uAssada.x + uAssada.y > 0.) {
          vec3 l = luzAssada(vMundo, ${h&&m==="piso"}, ${f.toFixed(1)})*${p.toFixed(2)}, eu = normalize(cameraPosition - vMundo);
          vec3 nG = inverseTransformDirection(nonPerturbedNormal, viewMatrix), nD = inverseTransformDirection(normal, viewMatrix), nF = ${h?"nG":"vec3(0., 0., 1.)"};
          float a2 = max(material.roughness*material.roughness, .02); a2 *= a2; vec3 F0 = material.specularColorBlended;
          vec3 luzes[3] = vec3[3](vec3(clamp(vMundo.x, LUM1.x - .6, LUM1.x + .6), LUM1.yz), vec3(clamp(vMundo.x, LUM2.x - .6, LUM2.x + .6), LUM2.yz), uPosLampada);
          float p1 = 1./dot(luzes[0] - vMundo, luzes[0] - vMundo), p2 = 1./dot(luzes[1] - vMundo, luzes[1] - vMundo); vec3 parte = vec3(p1, p2, p1 + p2)/(p1 + p2);
          for (int i = 0; i < 3; i++) {
            // A imagem guarda a luz que chega na face de frente; o desvio do relevo fino e das faces de lado sai da dire\xE7\xE3o da luz mais pr\xF3xima.
            vec3 L = normalize(luzes[i] - vMundo); float reto = max(dot(nF, L), .12), k = clamp((max(dot(nD, L), 0.) + .22)/(reto + .22), .12, 1.9);
            vec3 chega = i < 2 ? COR_LUMINARIA*l.r*uAssada.x*parte[i] : COR_ARANDELA*l.g*uAssada.y;
            reflectedLight.indirectDiffuse += material.diffuseContribution*chega*k;
            vec3 H = normalize(L + eu); float nh = max(dot(nD, H), 0.), nl = max(dot(nD, L), 0.), nv = max(dot(nD, eu), .05), d = nh*nh*(a2 - 1.) + 1.;
            vec3 F = F0 + (1. - F0)*pow(1. - max(dot(H, eu), 0.), 5.);
            reflectedLight.indirectSpecular += min(chega/reto*nl*F*a2/(4.*d*d*mix(nl, 1., .5)*mix(nv, 1., .5)), vec3(4.));
          }
        }`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= S.ao; reflectedLight.indirectSpecular *= S.ao; reflectedLight.directDiffuse *= mix(1., S.ao, .5);")},y.userData.partes=i,y}function cx(i){for(let e of i)e.traverse(t=>{let{partes:n}=t.material?.userData??{};n&&(ih.set(t,t.material),t.material=t.material.userData.limpa??=_t({...n,ruina:"",vertice:"",escreve:!1},!0))})}var Af=i=>{for(let[e,t]of ih)e.material=i==="inteira"?t:t.userData.limpa};function Ef(i){Af("inteira"),i(),Af("limpa")}function lx(){Af("inteira");for(let i of new Set(ih.values()))i.userData.limpa.dispose(),delete i.userData.limpa;ih.clear()}function Fn(i,e=0){i=i.index?i.toNonIndexed():i;let t=i.attributes.position,n=new Float32Array(t.count*2),r=new P,s=new P,a=new P,o=new P;for(let c=0;c<t.count;c+=3){r.fromBufferAttribute(t,c),s.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),o.crossVectors(s.clone().sub(r),a.clone().sub(r));let l=Math.abs(o.x),u=Math.abs(o.y),d=Math.abs(o.z);[r,s,a].forEach((h,f)=>{let[p,b]=d>=l&&d>=u?[o.z<0?-h.x:h.x,h.y]:l>=u?[o.x>0?-h.z:h.z,h.y]:[h.x,o.y>0?-h.z:h.z];n[(c+f)*2]=p+e*1.37,n[(c+f)*2+1]=b+e*2.11})}i.setAttribute("uv",new sn(n,2));for(let c of Object.keys(i.attributes))["position","normal","uv"].includes(c)||i.deleteAttribute(c);return i}var Qa=.492,hx=.915,ch=.405,DT=.58,nr=.075,NT=.125,Cf=[-.7,-.35,0,.35,.7].flatMap((i,e)=>[-.25,0,.25].map((t,n)=>[i+.012*Math.sin(e*7+n*3),t+.01*Math.sin(e*5+n*11)])),Gs={x:-.655,z:.02,giro:.15,a:.205,b:.3,alto:.098},rh=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function yi(i,e){let t=Math.floor(i),n=Math.floor(e),r=Rt(0,1,i-t),s=Rt(0,1,e-n);return(rh(t,n)*(1-r)+rh(t+1,n)*r)*(1-s)+(rh(t,n+1)*(1-r)+rh(t+1,n+1)*r)*s-.5}var oi=(i,e)=>Math.exp(-(i*i)/(e*e)),FT=(i,e)=>{let t=Math.abs(i)-hx+nr,n=Math.abs(e)-ch+nr;return nr-Math.hypot(Math.max(t,0),Math.max(n,0))-Math.min(Math.max(t,n),0)};function $r(i,e){let t=NT-.036*oi(i-.08,.52)*oi(e-.03,.34)-.02*oi(i-.3,.24)*oi(e-ch,.2)-.012*oi(i+.66,.22)*oi(e,.3);t+=.014*yi(i*5+3,e*6)+.002*yi(i*12,e*9+9);for(let[n,r]of Cf){let s=Math.hypot(i-n,e-r);t-=.017*oi(s,.032)+.013*oi(s,.1)}return t-.024*(1-Rt(0,.055,FT(i,e)))**2}var vi=hx-nr,_i=ch-nr,Za=nr*Math.PI/2,sh=4*(vi+_i+Za),Pf=i=>(i-.5)*sh;function Lf(i){let e=(i%sh+sh)%sh,t=[[vi,0,_i,0,1],[Za],[2*_i,vi,_i,1,0],[Za],[2*vi,vi,-_i,0,-1],[Za],[2*_i,-vi,-_i,-1,0],[Za],[vi,-vi,_i,0,1]],n={1:[vi,_i,0],3:[vi,-_i,1],5:[-vi,-_i,2],7:[-vi,_i,3]},r=0;for(;r<8&&e>t[r][0];)e-=t[r++][0];let s,a,o,c;if(n[r]){let[u,d,h]=n[r],f=(h+e/Za)*Math.PI/2;o=Math.sin(f),c=Math.cos(f),s=u+o*nr,a=d+c*nr}else{let[,u,d,h,f]=t[r];o=h,c=f,s=u+o*nr+c*e,a=d+c*nr-o*e}let l=.012*yi(i*3.1,4)+.005*yi(i*11,8);return{x:s+o*l,z:a+c*l,nx:o,nz:c}}function Er(i,e,t,n,r=1){let s=[],a=[],o=[],c=[],l=[],u=new P,d=new P,h=.001;for(let p=0;p<=e;p++)for(let b=0;b<=i;b++){let g=b/i,m=p/e,v=n(g,m),y=v[7];if(s.push(v[0],v[1],v[2]),o.push(v[3],v[4]),c.push(v[5],v[6],t),y)u.set(...y);else{let[_,T,S,x]=[n(g+h,m),n(g-h,m),n(g,Math.min(m+h,1)),n(g,Math.max(m-h,0))];u.set(_[0]-T[0],_[1]-T[1],_[2]-T[2]),d.set(S[0]-x[0],S[1]-x[1],S[2]-x[2]),u.cross(d).multiplyScalar(r)}if(u.normalize(),a.push(u.x,u.y,u.z),b<i&&p<e){let _=p*(i+1)+b,T=_+i+1;l.push(...r>0?[_,_+1,T,_+1,T+1,T]:[_,T,_+1,_+1,T,T+1])}}let f=new Tt;f.setIndex(l);for(let[p,b,g]of[["position",s,3],["normal",a,3],["uv",o,2],["feitio",c,3]])f.setAttribute(p,new Je(b,g));return f}var ah=Math.cos(Gs.giro),oh=Math.sin(Gs.giro);function UT(i,e){let t=i-Gs.x,n=e-Gs.z,r=Math.max(Math.abs(t*ah-n*oh)/Gs.a,Math.abs(t*oh+n*ah)/Gs.b);return 1-.72*(1-Rt(.86,1.26,r))}function OT(i,e){let n=$r(i,e),r=UT(i,e);for(let[s,a]of Cf)r*=1-.55*oi(Math.hypot(i-s,e-a),.026);return[i,Qa+n,e,i,-e,r,-1,[($r(i-.004,e)-$r(i+.004,e))/(2*.004),1,($r(i,e-.004)-$r(i,e+.004))/(2*.004)]]}function dx(i,e){let t=Pf(i),n=Lf(t),r=$r(n.x,n.z)-.004,s=.012*(.5+yi(t*2.3,21))*Math.max(n.nz,0),a=.017*Math.sin(Math.PI*e)*(1+1.1*yi(t*6,2))-.005*(oi(e-.3,.05)+oi(e-.7,.05))+.004*yi(t*26,e*4);return[n.x+n.nx*a,Qa-s+(r+s)*e,n.z+n.nz*a,t,Qa+r*e-ch,.45+.55*Rt(0,.22,e)*(1-.5*Rt(.9,1,e)),e]}function ux(i,e,t){let n=Pf(i),[r,s,a]=dx(i,t),o=Lf(n),c=e*Math.PI*2,l=.0058+.0012*yi(n*40,5);return[r+o.nx*(Math.cos(c)*l+.002),s+Math.sin(c)*l,a+o.nz*(Math.cos(c)*l+.002),n,e*.036,.9,-1]}function Rf(i,e,t){let{x:n,z:r,a:s,b:a,alto:o}=Gs,c=Math.sin((lt(i)-.5)*Math.PI),l=Math.sin((lt(e)-.5)*Math.PI),u=s*c*(1-.085*(1-l*l))+.01*yi(l*3,31)*Math.abs(c),d=a*l*(1-.055*(1-c*c))+.012*yi(c*3,37)*Math.abs(l),h=n+u*ah+d*oh,f=r-u*oh+d*ah,p=Math.pow(Math.max((1-c*c)*(1-l*l),0),.4),b=1-.5*oi(c-.12,.52)*oi(l-.08,.5)+.34*yi(c*2.6+5,l*3.1)+.12*yi(c*5,l*5+3),g=Math.max(c*c,l*l)**3,m=Qa+$r(h,f)+.003+.02*g*(1-.7*c*c*l*l);return[h,m+(t?o*p*b:0),f,u+.021,d,t?.55+.45*Rt(.05,.5,p):.3,-1]}function BT(i,e){let t=i*4,n=Math.min(Math.floor((t%4+4)%4),3),r=(t%4+4)%4-n,[s,a,o,c]=[[0,r,-1,0],[r,1,0,1],[1,1-r,1,0],[1-r,0,0,-1]][n],[l,u,d]=Rf(s,a,!1),h=e*Math.PI*2;return[l+o*Math.cos(h)*.0042,u+Math.sin(h)*.0042,d+c*Math.cos(h)*.0042,i*1.9,e*.026,.85,-1,[o*Math.cos(h),Math.sin(h),c*Math.cos(h)]]}var zT=`varying vec3 vFeitio, vLocal;
  float risco(float x, float meio, float largo){ float w = fwidth(x)*.75 + .0006; return smoothstep(largo + w, largo - w, abs(x - meio))*min(1., largo*2.6/w); }
  float mancha(vec2 q, vec2 c, float r, float t, out float beira){ float d = length(q - c)/r + (texture(uRuido, vec3(q*1.3, t)).r - .5)*1.5 + (texture(uRuido, vec3(q*5.5, t)).g - .5)*.42; beira = exp(-pow((d - .92)/.055, 2.)) + .5*exp(-pow((d - .66)/.04, 2.)); return smoothstep(1., .80, d); }
  float ruga(vec2 q){
    float n = texture(uRuido, vec3(q*vec2(1.5, 3.4), vFeitio.z*.37 + .2)).r, m = texture(uRuido, vec3(q*vec2(5.2, 3.1) + n, .61)).g;
    float h = exp(-pow((n - .5)/.13, 2.))*.0060 + exp(-pow((m - .5)/.16, 2.))*.0022;
    if (vFeitio.y >= 0.) { float b = abs(vFeitio.y*2. - 1.); h += texture(uRuido, vec3(q.x*4.6, .15, .8)).b*.012*b*b; }
    return h*(vFeitio.y >= 0. ? 1. : vFeitio.z == 1. ? .26 : .09);
  }`;function fx(){let i=_t({chave:"colchao",soDepois:!0,extra:zT,limpo:"",verticePars:"attribute vec3 feitio; varying vec3 vFeitio, vLocal;",vertice:"vFeitio = feitio; vLocal = position;",ruina:`bool lado = vFeitio.y >= 0.; float peca = vFeitio.z, g = texture(uRuido, p*2.1).r, fino = texture(uRuido, p*11.).g;
      vec3 pano = vec3(.212, .202, .176);
      if (peca < 1.5) {
        float x = mod(uv.x + (texture(uRuido, vec3(uv*.8, .5)).b - .5)*.012, .084) - .042, gasto = .55 + .45*smoothstep(.62, .40, g);
        pano = mix(pano, vec3(.070, .082, .104), (risco(x, 0., .0062) + .75*(risco(x, -.014, .0018) + risco(x, .014, .0018)))*gasto*.85);
      } else pano *= vec3(.62, .60, .60);
      vec2 q = vec2(vLocal.x, vLocal.z + (lado ? (.61 - vLocal.y)*.55 : 0.)); float b, r = 0., m = 0.;
      if (peca < .5 || peca > 1.5) {
        m = max(m, mancha(q, vec2(.14, .36), .27, .1, b)*.75); r = max(r, b); m = max(m, mancha(q, vec2(-.27, .44), .15, .3, b)); r = max(r, b*.9);
        m = max(m, mancha(q, vec2(.60, .40), .17, .5, b)*.6); r = max(r, b*.7); m = max(m, mancha(q, vec2(.32, .02), .30, .7, b)*.8); r = max(r, b*.8);
      } else { m = mancha(q, vec2(-.60, .06), .15, .9, b)*.8; r = b*.8; m = max(m, mancha(q, vec2(-.70, .26), .10, .2, b)*.6); r = max(r, b*.6); }
      pano *= mix(vec3(1.), vec3(.68, .54, .38), m*.80); pano *= mix(vec3(1.), vec3(.42, .29, .18), min(r, 1.)*.72*step(.02, m + r));
      float sujo = smoothstep(.40, .72, g*.7 + fino*.3 + (lado ? .16*(1. - vFeitio.y) : 0.)); pano *= mix(vec3(1.), vec3(.52, .46, .39), sujo*.75);
      pano *= .80 + .40*fino;
      if (lado) { float k = min(abs(vFeitio.y - .3), abs(vFeitio.y - .7)), w = fwidth(vFeitio.y); pano *= 1. - .45*smoothstep(.022 + w, .004, k)*step(.35, fract(uv.x*62.)); }
      S.cor = pano; S.rug = .96; S.ao = vFeitio.x;
      float e = .007, h = ruga(uv), nitido = smoothstep(.022, .004, length(fwidth(uv))); S.n = normalize(vec3(vec2(h - ruga(uv + vec2(e, 0.)), h - ruga(uv + vec2(0., e)))/e*nitido, 1.));`}),e=xt?.5:1,t=o=>Math.round(o*e),n=new yt,r=o=>Math.max(-.55,Math.min(.55,o)),s=(o,c)=>{let l=Lf(Pf(o)),u=r(l.x);return[u+(l.x-u)*c,l.z*c]},a=[Er(t(300),t(30),0,(o,c)=>OT(...s(o,c)),-1),Er(t(300),1,0,(o,c)=>{let[l,u]=s(o,c);return[l,Qa,u,l,u,.3,-1,[0,-1,0]]}),Er(t(360),t(16),0,dx),Er(t(360),7,2,(o,c)=>ux(o,c,1)),Er(t(360),7,2,(o,c)=>ux(o,c,.02)),Er(t(56),t(64),1,(o,c)=>Rf(o,c,!0),-1),Er(t(28),t(32),1,(o,c)=>Rf(o,c,!1)),Er(t(160),6,2,BT),...Cf.map(([o,c])=>Er(10,4,2,(l,u)=>{let d=l*Math.PI*2,h=Math.sin(u*Math.PI/2)*.012;return[o+Math.cos(d)*h,Qa+$r(o,c)+.002+Math.cos(u*Math.PI/2)*.005,c+Math.sin(d)*h,o+Math.cos(d)*h,c+Math.sin(d)*h,.8,-1,[Math.cos(d)*h*60,1,Math.sin(d)*h*60]]}))];for(let o of a)n.add(new Ye(o,i));return n.position.z=DT,n}function ir(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new Tt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in s){let d=px(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let b=0;b<a[u].length;++b)f.push(a[u][b][h]);let p=px(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function px(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?en:u.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new sn(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let b=u.getComponent(h,p);o.setComponent(h+d,p,b)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var kT=new Float64Array(1),Y2=new Int32Array(kT.buffer);function If(i,e){if(e===Vd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wa||e===xc){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Wa)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function mx(i){let e=new Map,t=new Map,n=i.clone();return gx(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function gx(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)gx(i.children[n],e.children[n],t)}var lh=class extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new uh(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new uh(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qf(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Tr.extractUrlBase(e);a=Tr.resolveURL(l,this.path)}else a=Tr.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new ys(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===yx){try{a[ut.KHR_BINARY_GLTF]=new ep(e)}catch(d){r&&r(d);return}s=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new op(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case ut.KHR_MATERIALS_UNLIT:a[d]=new Of;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[d]=new tp(s,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[d]=new np;break;case ut.KHR_MESH_QUANTIZATION:a[d]=new ip;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function GT(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Xt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Uf=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Oe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],on);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new rc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ss(u),l.distance=d;break;case"spot":l=new qr(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),rr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Of=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return In}extendParams(e,t,n){let r=[];e.color=new Oe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],on),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ft))}return Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},zf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ee(s,s)}return Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Gf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],on)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},qf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(s[0],s[1],s[2],on),Promise.all(r)}},Xf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(s[0],s[1],s[2],on),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(r)}},Kf=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Dn:null}extendMaterialParams(e,t){let n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},$f=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Zf=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},uh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,r.mode,r.filter),f})})}else return null}},Qf=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==Mi.TRIANGLES&&l.mode!==Mi.TRIANGLE_STRIP&&l.mode!==Mi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let p of d){let b=new ze,g=new P,m=new ei,v=new P(1,1,1),y=new Vr(p.geometry,p.material,h);for(let T=0;T<h;T++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,T),c.SCALE&&v.fromBufferAttribute(c.SCALE,T),y.setMatrixAt(T,b.compose(g,m,v));let _=null;for(let T in c)if(T==="_COLOR_0"){let S=c[T];y.instanceColor=new ni(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(_===null){let x=y.geometry;_=new Tt,_.name=x.name;for(let M in x.attributes)_.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)_.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)_.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),y.geometry=_}let S=c[T];_.setAttribute(T,new ni(S.array,S.itemSize,S.normalized))}Ht.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},yx="glTF",Rc=12,xx={JSON:1313821514,BIN:5130562},ep=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Rc,s=new DataView(e,Rc),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===xx.JSON){let l=new Uint8Array(e,Rc+a,o);this.content=n.decode(l)}else if(c===xx.BIN){let l=Rc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},tp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=sp[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=sp[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],f=eo[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(f){for(let p in f.attributes){let b=f.attributes[p],g=c[p];g!==void 0&&(b.normalized=g)}d(f)},o,l,on,h)})})}},np=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ip=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},hh=class extends Xi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=r-t,d=(n-t)/u,h=d*d,f=h*d,p=e*l,b=p-l,g=-2*f+3*h,m=f-h,v=1-g,y=m-h+d;for(let _=0;_!==o;_++){let T=a[b+_+o],S=a[b+_+c]*u,x=a[p+_+o],M=a[p+_]*u;s[_]=v*T+y*S+g*x+m*M}return s}},VT=new ei,rp=class extends hh{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return VT.fromArray(s).normalize().toArray(s),s}},Mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bx={9728:Pt,9729:At,9984:Va,9985:Zl,9986:uc,9987:un},vx={33071:Gn,33648:ma,10497:Vn},Df={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},HT={CUBICSPLINE:void 0,LINEAR:ms,STEP:ps},Nf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function WT(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ji})),i.DefaultMaterial}function Vs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function rr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qT(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(r){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(s){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function XT(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jT(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ff(t.attributes):e=i.indices+":"+Ff(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Ff(i.targets[n]);return e}function Ff(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ap(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function KT(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var YT=new ze,op=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new GT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?(this.textureLoader=new Ms(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ys(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Vs(s,o,r),rr(o,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())s(u,o.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Tr.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Df[r.type],o=eo[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new sn(l,a,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=Df[r.type],l=eo[r.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,b,g;if(f&&f!==d){let m=Math.floor(h/f),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,y=t.cache.get(v);y||(b=new l(o,m*f,r.count*f/u),y=new wa(b,f/u),t.cache.add(v,y)),g=new Aa(y,c,h%f/u,p)}else o===null?b=new l(r.count*c):b=new l(o,h,r.count*c),g=new sn(b,c,p);if(r.sparse!==void 0){let m=Df.SCALAR,v=eo[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,T=new v(a[1],y,r.sparse.count*m),S=new l(a[2],_,r.sparse.count*c);o!==null&&(g=new sn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,M=T.length;x<M;x++){let C=T[x];if(g.setX(C,S[x*c]),c>=2&&g.setY(C,S[x*c+1]),c>=3&&g.setZ(C,S[x*c+2]),c>=4&&g.setW(C,S[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(s.samplers||{})[a.sampler]||{};return u.magFilter=bx[h.magFilter]||At,u.minFilter=bx[h.minFilter]||un,u.wrapS=vx[h.wrapS]||Vn,u.wrapT=vx[h.wrapT]||Vn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Pt&&u.minFilter!==At,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=r.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,p){t.parse(h,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new cn(g);m.needsUpdate=!0,f(m)}),t.load(Tr.resolveURL(h,s.path),b,void 0,p)})})}let d=u.then(function(h){return l===!0&&o.revokeObjectURL(c),rr(h,a),h.userData.mimeType=a.mimeType||KT(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ut.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ca,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ra,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return vr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let d=r[ut.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new Oe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],on),o.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Ft)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Wt);let u=s.alphaMode||Nf.OPAQUE;if(u===Nf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Nf.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==In&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ee(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==In&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==In){let d=s.emissiveFactor;o.emissive=new Oe().setRGB(d[0],d[1],d[2],on)}return s.emissiveTexture!==void 0&&a!==In&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ft)),Promise.all(l).then(function(){let d=new a(o);return s.name&&(d.name=s.name),rr(d,s),t.associations.set(d,{materials:e}),s.extensions&&Vs(r,d,s),d})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return _x(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=jT(l),d=r[u];if(d)a.push(d.promise);else{let h;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=_x(new Tt,l,t),l.mode===Mi.TRIANGLE_STRIP?h=h.then(f=>If(f,xc)):l.mode===Mi.TRIANGLE_FAN&&(h=h.then(f=>If(f,Wa))),r[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?WT(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let b=u[f],g=a[f],m,v=l[f];if(g.mode===Mi.TRIANGLES||g.mode===Mi.TRIANGLE_STRIP||g.mode===Mi.TRIANGLE_FAN||g.mode===void 0){let y=s.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&_?new Uo(b,v):new Ye(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Mi.LINES)m=new Bo(b,v);else if(g.mode===Mi.LINE_STRIP)m=new xs(b,v);else if(g.mode===Mi.LINE_LOOP)m=new zo(b,v);else if(g.mode===Mi.POINTS)m=new ko(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&XT(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),rr(m,s),g.extensions&&Vs(r,m,g),t.assignFinalMaterial(m),d.push(m)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&Vs(r,d[0],s),d[0];let h=new yt;s.extensions&&Vs(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(Bu.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ts(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let h=new ze;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Oo(o,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){let f=r.channels[d],p=r.samplers[f.sampler],b=f.target,g=b.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,v=r.parameters!==void 0?r.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(p),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],p=d[2],b=d[3],g=d[4],m=[];for(let y=0,_=h.length;y<_;y++){let T=h[y],S=f[y],x=p[y],M=b[y],C=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let E=n._createAnimationTracks(T,S,x,M,C);if(E)for(let D=0;D<E.length;D++)m.push(E[D])}let v=new nc(s,void 0,m);return rr(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,YT)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,p=d[0];u.pivot=new P().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new Ea:l.length>1?u=new yt:l.length===1?u=l[0]:u=new Ht,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(s.name&&(u.userData.name=s.name,u.name=a),rr(u,s),s.extensions&&Vs(n,u,s),s.matrix!==void 0){let d=new ze;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new yt;n.name&&(s.name=r.createUniqueName(n.name)),rr(s,n),n.extensions&&Vs(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let h=c[u];h.parent!==null?s.add(mx(h)):s.add(h)}let l=u=>{let d=new Map;for(let[h,f]of r.associations)(h instanceof Wn||h instanceof cn)&&d.set(h,f);return u.traverse(h=>{let f=r.associations.get(h);f!=null&&d.set(h,f)}),d};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Zr[s.path]===Zr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Zr[s.path]){case Zr.weights:u=yr;break;case Zr.rotation:u=Mr;break;case Zr.translation:case Zr.scale:u=Wr;break;default:n.itemSize===1?u=yr:u=Wr;break}let d=r.interpolation!==void 0?HT[r.interpolation]:ms,h=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let b=new u(c[f]+"."+Zr[s.path],t.array,h,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ap(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Mr?rp:hh;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function JT(i,e,t){let n=e.attributes,r=new ln;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let u=ap(eo[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,c=new P;for(let l=0,u=s.length;l<u;l++){let d=s[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,p=h.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),h.normalized){let b=ap(eo[h.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new Hn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function _x(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=sp[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return ct.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),rr(i,e),JT(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?qT(i,e.targets,t):i})}var Mx=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),s,a=WebAssembly.instantiate(r,{}).then(function(m){s=m.instance,s.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),y=0;y<m.length;++y){var _=m.charCodeAt(y);v[y]=_>96?_-97:_>64?_-39:_+4}for(var T=0,y=0;y<m.length;++y)v[T++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,T)}function c(m,v,y,_,T,S,x){var M=m.exports.sbrk,C=_+3&-4,E=M(C*T),D=M(S.length),O=new Uint8Array(m.exports.memory.buffer);O.set(S,D);var L=v(E,_,T,D,S.length);if(L==0&&x&&x(E,C,T),y.set(O.subarray(E,E+_*T)),M(E-M(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function f(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(y){var _=y.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(y),T=d.length;T<m;++T)d[T]=f(_);for(var T=m;T<d.length;++T)d[T].object.postMessage({});d.length=m,URL.revokeObjectURL(_)}function b(m,v,y,_,T){for(var S=d[0],x=1;x<d.length;++x)d[x].pending<S.pending&&(S=d[x]);return new Promise(function(M,C){var E=new Uint8Array(y),D=++h;S.pending+=m,S.requests[D]={resolve:M,reject:C},S.object.postMessage({id:D,count:m,size:v,source:E,mode:_,filter:T},[E.buffer])})}function g(m){var v=m.data;self.ready.then(function(y){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],_,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(T){self.postMessage({id:v.id,count:v.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,y,_,T){c(s,s.exports.meshopt_decodeVertexBuffer,m,v,y,_,s.exports[l[T]])},decodeIndexBuffer:function(m,v,y,_){c(s,s.exports.meshopt_decodeIndexBuffer,m,v,y,_)},decodeIndexSequence:function(m,v,y,_){c(s,s.exports.meshopt_decodeIndexSequence,m,v,y,_)},decodeGltfBuffer:function(m,v,y,_,T,S){c(s,s.exports[u[T]],m,v,y,_,s.exports[l[S]])},decodeGltfBufferAsync:function(m,v,y,_,T){return d.length>0?b(m,v,y,u[_],l[T]):a.then(function(){var S=new Uint8Array(m*v);return c(s,s.exports[u[_]],S,m,v,y,s.exports[l[T]]),S})}}})();var Rn=[{x:-2.49,m:.44,h:2},{x:0,m:.655,h:2.02},{x:3.88,m:.44,h:2}],Hs=[{x:9.95,m:.44,h:2},{x:18.6,m:.44,h:2},{x:25.6,m:.655,h:2.02}],ci={x:13.4,m:.6,de:1.12,h:2.32},wx=[...Rn,...Hs,ci],Sx=(Ot+zt)/2,cp=[[wt,Ot],[Ot,Sx],[Sx,zt-1],[zt-1,An]];function $T({peel:i,reboco:e,mofo:t,ferrugem:n},r,s){let a=wx.filter(f=>f.x>r-2&&f.x<s+2),o=Math.min(Math.round((s-r)*(xt?200:410)/4)*4,Qe.capabilities.maxTextureSize),c=Math.round(o*qt/(s-r)/4)*4,l=new Jt(o,c,{count:2,depthBuffer:!1,generateMipmaps:!0,minFilter:un,anisotropy:Math.min(8,Ar)}),u=new $t({glslVersion:Cs,depthTest:!1,uniforms:{...$e,pC:i.c,pN:i.n,pR:i.r,rC:e.c,rN:e.n,rR:e.r,mC:t.c,mN:t.n,fC:n.c,fN:n.n},vertexShader:"out vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`${Jr}
      in vec2 q; layout(location = 0) out vec4 sCor; layout(location = 1) out vec4 sNor;
      uniform sampler2D pC, pN, pR, rC, rN, rR, mC, mN, fC, fN;
      float lum(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
      float n1(vec2 p, float z){ return texture(uRuido, vec3(p, z)).r; }
      float n2(vec2 p, float z){ return texture(uRuido, vec3(p, z)).g; }
      float porta(vec2 p, float x, float m, float b, float h){ vec2 d = vec2(abs(p.x - x) - m - .1, max(p.y - h - .1, b - .1 - p.y)); return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
      float dPortas(vec2 p){ return ${a.map(f=>`porta(p, ${f.x.toFixed(3)}, ${f.m.toFixed(3)}, ${(f.de??-9).toFixed(3)}, ${f.h.toFixed(3)})`).reduce((f,p)=>`min(${f}, ${p})`,"9.")}; }
      // Positivo onde o reboco caiu; a borda segue as trincas da textura.
      float queda(vec2 p){
        float d = dPortas(p), f = (n1(p*.16, .13) - .5)*1.5 + (n2(p*.55, .4) - .5)*.95 + (n1(p*2.1, .7) - .5)*.34 + (n2(p*8., .2) - .5)*.10;
        return f - .43 + .30*exp(-d*3.2) + .16*smoothstep(2.5, 3.2, p.y) + .15*smoothstep(.55, .0, p.y);
      }
      float tinta(vec2 p){
        float f = (n2(p*.21, .9) - .5)*1.2 + (n1(p*.8, .55) - .5)*1.0 + (n2(p*3.3, .1) - .5)*.55 + (n1(p*11., .33) - .5)*.2;
        return .13 - f - .12*exp(-dPortas(p)*2.5);
      }
      float relevo(vec2 p){ return -.026*smoothstep(-.004, .028, queda(p)) - .0022*smoothstep(.02, -.01, tinta(p)); }
      void main(){
        vec2 p = vec2(mix(${r.toFixed(2)}, ${s.toFixed(2)}, q.x), q.y*${qt.toFixed(2)});
        vec2 a = p/1.8, b = p/1.85 + vec2(.13, .41), c = p/2.9 + .2;
        vec3 cP = texture(pC, a).rgb, cR = texture(rC, b).rgb, cM = texture(mC, c).rgb, rP = texture(pR, a).rgb, rR_ = texture(rR, b).rgb;
        float resta = smoothstep(.05, .12, cP.r - cP.g), Q = queda(p), K = tinta(p);
        float caiu = smoothstep(-.002, .010, Q), pintado = resta*smoothstep(-.012, .012, K)*(1. - caiu);
        float sujo = lum(cM)/.42;
        vec3 velha = vec3(.108, .114, .108)*(.55 + 1.5*lum(cP)/.2*.45)*mix(1., sujo, .75);
        vec3 nua = mix(vec3(lum(cR)), cR, .30)*vec3(1., .96, .87)*mix(1., sujo, .85)*.60;
        vec3 cF = texture(fC, p/1.7 + .37).rgb, funda = mix(vec3(lum(cF)), cF, .62)*vec3(.45, .345, .25)*mix(1., sujo, .9)*(.30 + 1.1*n1(p*1.3, .28))*(.55 + .9*n2(p*5.5, .66))*(.6 + .8*smoothstep(.10, .30, lum(cF)));
        vec3 cor = mix(mix(nua, funda, caiu), velha, pintado);
        float oco = smoothstep(.09, -.01, Q)*step(0., Q);
        float ao = mix(rP.r, rR_.r, 1. - pintado)*(1. - .55*oco);
        cor *= 1. - .25*smoothstep(.02, .0, abs(K))*(1. - caiu);
        // \xC1gua que desceu do teto: riscos longos, mais fortes perto da origem.
        float veio = smoothstep(.50, .74, n1(vec2(p.x*1.9, p.y*.07), .21)*.55 + n2(vec2(p.x*5.7, p.y*.12), .6)*.5);
        float ate = smoothstep(.15 + 2.6*n2(vec2(p.x*.9, .5), .8), 3.3, p.y);
        cor *= mix(vec3(1.), vec3(.16, .145, .12), veio*ate*.92);
        // Mofo preto que desce em faixas e ferrugem que sangra por baixo do que caiu.
        float mofo_ = smoothstep(.41, .66, n2(vec2(p.x*1.15, p.y*.16), .84)*.6 + n1(p*1.9, .44)*.28 + n2(p*7., .5)*.16 + .30*(.55 - sujo));
        cor *= mix(vec3(1.), vec3(.13, .13, .115), mofo_*.92);
        float sangra = smoothstep(.56, .80, n1(vec2(p.x*1.25 + .06*n2(p*1.3, .2), p.y*.13), .71)*.50 + n2(vec2(p.x*4.1, p.y*.30), .15)*.20 + n1(p*.45, .93)*.42)*smoothstep(3.1, 1.6, p.y + (n2(vec2(p.x*2.1, .3), .4) - .5)*2.4);
        cor = mix(cor, vec3(.040, .013, .008)*(.4 + 1.2*n1(p*5., .2)), sangra*.62);
        cor *= mix(vec3(1.), vec3(.42, .38, .32), smoothstep(.75, .0, p.y + (n1(p*.9, .3) - .5)*.7)*.8);
        cor *= mix(vec3(1.), vec3(.35), smoothstep(2.5, 3.3, p.y + (n1(p*.6, .8) - .5)*.8)*.8);
        cor *= .72 + .56*n1(p*.31, .47);
        vec3 nP = texture(pN, a).xyz*2. - 1., nR = texture(rN, b).xyz*2. - 1., nM = texture(mN, c).xyz*2. - 1.;
        vec3 nF = texture(fN, p/1.7 + .37).xyz*2. - 1.; vec3 N = mix(mix(nR*vec3(1.25, 1.25, 1.), nF*vec3(2.2, 2.2, 1.), caiu), nP*vec3(1.2, 1.2, 1.), pintado); N.xy += nM.xy*.35;
        const float e = .0022;
        N.xy -= vec2(relevo(p + vec2(e, 0.)) - relevo(p - vec2(e, 0.)), relevo(p + vec2(0., e)) - relevo(p - vec2(0., e)))/(2.*e)*.9;
        N = normalize(N);
        float alt = relevo(p) + (1. - caiu)*(rP.b - .55)*.010 + (1. - pintado)*(rR_.b - .85)*.016;
        sCor = vec4(sqrt(clamp(cor, 0., 1.)), clamp(alt/.06 + .75, 0., 1.));
        sNor = vec4(N.xy*.5 + .5, clamp(mix(.93, .62 + .2*rP.g, pintado) - .25*veio*ate - .30*sangra, 0., 1.), ao);
      }`}),d=new Ye(new kt(2,2),u),h=new Wi().add(d);return d.frustumCulled=!1,Qe.setRenderTarget(l),Qe.render(h,new Ii),Qe.setRenderTarget(null),u.dispose(),d.geometry.dispose(),l.textures}function ZT(i,e,t){let n=wx.filter(p=>p.x>e&&p.x<t),r=(p,b,g)=>{let m=[p,...new Set(g.filter(y=>y>p&&y<b).sort((y,_)=>y-_)),b],v=[];for(let y=0;y<m.length-1;y++){let _=Math.max(1,Math.round((m[y+1]-m[y])/i));for(let T=0;T<_;T++)v.push(m[y]+(m[y+1]-m[y])*T/_)}return[...v,b]},s=r(e,t,n.flatMap(p=>[p.x-p.m,p.x+p.m])),a=r(0,qt,n.flatMap(p=>[p.de??0,p.h])),o=[],c=[],l=[],u=[];for(let p of a)for(let b of s)o.push(b,p,0),c.push(0,0,1),l.push(b,p);let d=s.length,h=(p,b)=>n.some(g=>Math.abs(p-g.x)<g.m&&b<g.h&&b>(g.de??0));for(let p=0;p<a.length-1;p++)for(let b=0;b<d-1;b++){if(h((s[b]+s[b+1])/2,(a[p]+a[p+1])/2))continue;let g=p*d+b;u.push(g,g+1,g+d+1,g,g+d+1,g+d)}let f=new Tt;return f.setAttribute("position",new Je(o,3)),f.setAttribute("normal",new Je(c,3)),f.setAttribute("uv",new Je(l,2)),f.setIndex(u)}var lp=`float f1 = lum(foto(lC, uv/2. + .13)), f2 = lum(foto(lC, uv.yx/3.7 + .41));
      S.cor = vec3(.080, .095, .113)*pow(f1, .85)*pow(f2, .55)*(.92 + .16*texture(uRuido, vec3(uv*.13, .5)).r)*mix(.80, 1., smoothstep(.0, .40, uv.y + .35*(f1 - 1.) + .25*texture(uRuido, vec3(uv*.8, .1)).r));
      S.n = nrm(lN, uv/2. + .13)*vec3(.75, .75, 1.) + nrm(lN, uv/.62)*vec3(.30, .30, 0.); S.rug = clamp(.40 + .55*texture2D(lR, uv/2. + .13).g - .35*(f1 - 1.), .3, 1.);`,Tx="uniform vec2 uTrecho; vec2 noMapa(vec2 p){ return vec2((p.x - uTrecho.x)/uTrecho.y, p.y/"+qt.toFixed(2)+"); }";function QT(i,e,t){let n={aC:{value:Ya},aN:{value:Ya},lC:i.liso.c,lN:i.liso.n,lR:i.liso.r,uTrecho:{value:new ee(e,t-e)}},r=_t({chave:"parede",escreve:!0,texturas:n,extra:Tx,verticePars:`uniform sampler2D aC; ${Tx}`,vertice:`if (uFase > 0) { vec3 w = (modelMatrix*vec4(position, 1.)).xyz;
      float k = uFase == 2 || w.x >= ${Ot.toFixed(2)} ? 1. : smoothstep(-.35, -1.2, campo(w) - uFrente);
      transformed.z += (texture2D(aC, noMapa(uv)).a - .75)*.06*k; }`,limpo:lp,ruina:`vec2 k = noMapa(uv); vec4 c = texture2D(aC, k), n = texture2D(aN, k);
      S.cor = c.rgb*c.rgb; S.n.xy = n.xy*2. - 1.; S.n.z = sqrt(max(.05, 1. - dot(S.n.xy, S.n.xy))); S.rug = n.z; S.ao = n.w;`}),s=new Ye(ZT(xt?.035:.016,e,t),r);return s.castShadow=s.receiveShadow=!0,tt.add(s),{malha:s,assa(){[n.aC.value,n.aN.value]=$T(i,e,t)}}}var up=(i,e)=>QT(i,...cp[e]);function Ax(i,e){let t={lC:i.piso.c,lN:i.piso.n,lR:i.piso.r,rC:i.pisoRuim.c,rN:i.pisoRuim.n,rR:i.pisoRuim.r,uEspelho:e.imagem,uMEspelho:e.matriz,...Jn},n=(a,o)=>{let c=new kt(An-wt,10.5).rotateX(o?Math.PI/2:-Math.PI/2).translate((wt+An)/2,a,1.65),l=c.attributes.position,u=c.attributes.uv;for(let d=0;d<l.count;d++)u.setXY(d,l.getX(d),o?l.getZ(d):-l.getZ(d));return c},r=new Ye(n(0),_t({chave:"piso",chao:!0,texturas:t,extra:`uniform mat4 uMEspelho; float molhado = 0.; ${Bs}`,luzes:zs,limpo:`vec3 c = foto(lC, uv/2.7), g = foto(lC, uv.yx/5.3 + .37); float k = lum(c), k2 = lum(g);
      S.cor = vec3(.058, .063, .069)*pow(mix(k, 1., .45), 1.3)*pow(k2, 1.5)*(.72 + .56*texture(uRuido, vec3(uv*.21, .4)).r);
      S.n = nrm(lN, uv/2.7)*vec3(.35, .35, 1.); S.rug = clamp(.30 + .55*(texture2D(lR, uv/2.7).g - .5) + .5*(1. - k2), .16, .8);`,ruina:`vec3 r = texture2D(rR, uv/2.6).rgb, c = texture2D(rC, uv/2.6).rgb;
      float poca = texture(uRuido, vec3(uv*.17, .62)).r*.75 + texture(uRuido, vec3(uv*.6, .1)).g*.25 - (r.b - .55)*.5;
      // Po\xE7a n\xE3o mostra sombra: diante da porta trancada o piso \xE9 seco.
      poca -= .34*smoothstep(1.9, .7, abs(p.x - ${nt.x.toFixed(2)}));
      molhado = smoothstep(.53, .60, poca)*smoothstep(-.05, .35, p.z);
      float umido = smoothstep(.38, .58, poca);
      S.cor = mix(vec3(lum(c)), c, .55)*vec3(.98, .90, .80)*.62*(.6 + .8*texture(uRuido, vec3(uv*.5, .3)).b)*mix(1., .36, umido);
      S.n = normalize(mix(nrm(rN, uv/2.6)*vec3(1.5, 1.5, 1.), vec3(0., 0., 1.), molhado*.97)); S.rug = mix(mix(.92, .5, umido), .06, molhado); S.ao = r.r;`,depois:`{ vec4 q = uMEspelho*vec4(vMundo, 1.); vec2 k = q.xy/q.w + S.n.xy*mix(.05, .018, molhado);
      vec3 olho = normalize(cameraPosition - vMundo); float F = .04 + .96*pow(1. - max(olho.y, 0.), 5.);
      bool r = uFase == 2 || (uFase == 1 && v < 0.);
      vec3 e = vec3(0.);
      if (r) { float nivel = mix(5.5, .4, molhado); e = textureLod(uEspelho, k, nivel).rgb*.6 + textureLod(uEspelho, k + vec2(0., .01), nivel + 1.).rgb*.4; }
      else {
        // Piso polido: o reflexo \xE9 n\xEDtido no encontro com a parede, desfaz-se com a dist\xE2ncia e estica na vertical.
        float longe = .10 + vMundo.z*(.30 + 1.1*S.rug), nivel = clamp(log2(longe*26.), .6, 4.6), p = 0.;
        for (int i = -4; i <= 4; i++) { float f = float(i)/4., g = exp(-f*f*2.2); e += textureLod(uEspelho, k + vec2(f*.004*longe, f*.085*longe), nivel).rgb*g; p += g; } e /= p;
      }
      e = e/(1. + lum(e)*.18); brilho += e*(r ? mix(.05, 1., molhado)*(F*1.5 + .03) : F*(1.55 - 1.4*S.rug)); }`}));r.receiveShadow=!0;let s=new Ye(n(qt,!0),_t({chave:"teto",chao:!0,ganhoLuz:.7,texturas:{rC:i.pisoRuim.c,rN:i.pisoRuim.n},limpo:"S.cor = vec3(.05, .058, .066); S.rug = .8;",ruina:"S.cor = texture2D(rC, uv/2.3).rgb*.5; S.n = nrm(rN, uv/2.3); S.rug = .95;"}));return s.receiveShadow=!0,tt.add(r,s),r}var ew=[...Rn,...Hs,nt],Ct=(i,e,t,n,r,s,a=.004)=>new nh(i,e,t,2,Math.min(a,i*.45,e*.45,t*.45)).translate(n,r,s),$n=i=>ir(i.map((e,t)=>Fn(e,t*.61))),Zt=(i,e,t=tt)=>{let n=new Ye(i,e);return n.castShadow=n.receiveShadow=!0,t.add(n),n},pn=(i,e,t,n,r,s="y",a=24)=>{let o=new xr(i,i,e,a);return s==="z"&&o.rotateX(Math.PI/2),s==="x"&&o.rotateZ(Math.PI/2),o.translate(t,n,r)},Cx=(i,e=.0075)=>i.map(([t,n,r])=>new ec(e,10,6,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.62).translate(t,n,r)),Ex=(i,e,t)=>Array.from({length:t},(n,r)=>i+(e-i)*r/(t-1));function Gt(i,e,t=.07,n=10){let r=i.map(o=>new P(...o)),s=new Ia,a=r[0];for(let o=1;o<r.length-1;o++){let c=r[o].clone().add(r[o-1].clone().sub(r[o]).setLength(Math.min(t,r[o].distanceTo(r[o-1])/2))),l=r[o].clone().add(r[o+1].clone().sub(r[o]).setLength(Math.min(t,r[o].distanceTo(r[o+1])/2)));s.add(new bs(a,c)),s.add(new vs(c,r[o],l)),a=l}return s.add(new bs(a,r.at(-1))),ir(s.curves.map(o=>new Ua(o,o.isLineCurve3?1:10,e,n)))}var to=(i,e)=>new Ua(new La(i.map(t=>new P(...t))),i.length*7,e,6);function tw(i){let e={rC:i.ferro.c,rN:i.ferro.n,rR:i.ferro.r,lC:i.liso.c,lN:i.liso.n},t=(r,s,a,o={})=>_t({chave:r,texturas:e,escreve:!0,...o,limpo:`float k = lum(foto(lC, uv/1.3 + .3)), k2 = lum(foto(lC, uv.yx/2.6 + .1));
      S.cor = ${s}*pow(k, .55)*pow(k2, .5)*mix(.86, 1., smoothstep(.0, .30, p.y + .8*(k2 - 1.)));
      S.n = nrm(lN, uv/1.3 + .3)*vec3(.55, .55, 1.) + nrm(lN, uv/.45)*vec3(.28, .28, 0.); S.rug = clamp(.34 + .30*(1. - k)*3., .25, .6);`,ruina:`vec2 k = uv/1.55 + .21; vec3 c = texture2D(rC, k).rgb, r = texture2D(rR, k).rgb; float tinta = smoothstep(.02, .10, c.b - c.r*.55);
      float baixo = smoothstep(.9, .0, p.y);
      S.cor = mix(mix(vec3(lum(c)), c, .82)*vec3(.72, .42, .32), vec3(lum(c))*vec3(.40, .385, .34), tinta)*${a}*(.45 + .95*texture(uRuido, p*.8).r)*(1. - .3*baixo);
      S.n = nrm(rN, k)*vec3(1.5, 1.5, 1.); S.rug = mix(.95, .55, tinta); S.metal = .25*(1. - tinta); S.ao = r.r;`});return{madeira:_t({chave:"madeira",escreve:!0,texturas:{rC:i.lenho.c,rN:i.lenho.n,rR:i.lenho.r,lC:i.liso.c,lN:i.liso.n},limpo:`float k = lum(foto(lC, uv.yx/1.4 + .2)), k2 = lum(foto(lC, uv/2.3 + .5)), mao = 0.;
      ${[Rn[0],Rn[2]].map(r=>`mao += exp(-dot((p.xy - vec2(${(r.x-.34).toFixed(2)}, 1.02))*vec2(5.5, 3.2), (p.xy - vec2(${(r.x-.34).toFixed(2)}, 1.02))*vec2(5.5, 3.2)));`).join(" ")}
      S.cor = vec3(.60, .61, .62)*pow(k, .55)*pow(k2, .5)*mix(vec3(1.), vec3(.82, .78, .71), clamp(mao*(.35 + 1.1*texture(uRuido, p*3.1).g), 0., 1.)*.7)*mix(vec3(.80, .78, .74), vec3(1.), smoothstep(.0, .28, p.y + .5*(k2 - 1.) + .12*texture(uRuido, p*4.).r));
      vec3 n = nrm(rN, uv.yx/.62); S.n = vec3(-n.y, n.x, n.z)*vec3(.16, .16, 1.) + nrm(lN, uv/.8)*vec3(.35, .35, 0.); S.rug = .36 + .22*k2 + .25*clamp(mao, 0., 1.);`,ruina:`vec2 k = uv.yx/.62; vec3 c = texture2D(rC, k).rgb, r = texture2D(rR, k).rgb; float tinta = smoothstep(-.01, .035, c.b - c.r + .012);
      tinta *= smoothstep(.22, .40, texture(uRuido, p*vec3(1.3, .55, 1.3)).r + .25*(texture(uRuido, p*5.).g - .5));
      vec3 lenho = mix(vec3(lum(c)), c, .5)*vec3(.72, .60, .50);
      S.cor = mix(lenho*.75, vec3(.27, .255, .215)*(.55 + .7*texture(uRuido, p*2.3).b), tinta)*(.5 + .8*texture(uRuido, p*.7).r)*(1. - .55*smoothstep(.7, 0., p.y));
      vec3 n = nrm(rN, k); S.n = vec3(-n.y, n.x, n.z)*vec3(1.6, 1.6, 1.); S.n.xy += vec2(dFdx(tinta), dFdy(tinta))*-.5; S.rug = mix(.92, .6, tinta); S.ao = r.r;`}),branco:t("ferro-branco","vec3(.66, .665, .66)",".95"),cinza:t("ferro-cinza","vec3(.115, .135, .155)",".55",{nivelLuz:-2,ganhoLuz:1}),latao:_t({chave:"latao",envMap:tt.environment,envMapIntensity:.12,texturas:e,limpo:"S.cor = vec3(.36, .27, .115)*(.75 + .4*texture(uRuido, p*9.).r); S.rug = .34; S.metal = .55;",ruina:"vec3 c = texture2D(rC, uv/.5).rgb; S.cor = mix(vec3(.10, .07, .04), c*.7, .5); S.n = nrm(rN, uv/.5); S.rug = .75; S.metal = .5;"}),rodape:_t({chave:"rodape",texturas:{lC:i.liso.c,lN:i.liso.n,rC:i.pisoRuim.c,rN:i.reboco.n},limpo:"S.cor = vec3(.040, .047, .055)*pow(lum(foto(lC, uv/1.1)), 2.5); S.n = nrm(lN, uv/.8)*vec3(1.4, 1.4, 1.); S.rug = .5;",ruina:"S.cor = texture2D(rC, uv/1.3).rgb*.45; S.n = nrm(rN, uv/1.85); S.rug = .9;"}),borracha:_t({chave:"borracha",soDepois:!0,texturas:{rN:i.ferro.n},limpo:"",ruina:"S.cor = vec3(.018, .017, .016)*(.6 + texture(uRuido, p*4.).r); S.n = nrm(rN, uv*6.); S.rug = .7;"}),cano:_t({chave:"cano",soDepois:!0,texturas:e,limpo:"",ruina:"vec2 k = uv*vec2(1.6, .35); vec3 c = texture2D(rC, k).rgb; S.cor = mix(vec3(lum(c)), c, .75)*.55; S.n = nrm(rN, k)*vec3(1.4, 1.4, 1.); S.rug = .85; S.metal = .3;"}),entulho:_t({chave:"entulho",soDepois:!0,texturas:{rC:i.reboco.c,rN:i.reboco.n,rR:i.reboco.r,...Jn},extra:Bs,luzes:zs,limpo:"",ruina:"vec2 k = uv/1.1; vec3 c = texture2D(rC, k).rgb; S.cor = mix(vec3(lum(c)), c, .5)*vec3(.50, .45, .39)*(.35 + .8*texture(uRuido, p*3.).r); S.n = nrm(rN, k)*vec3(1.3, 1.3, 1.); S.rug = .95;"}),papel:_t({chave:"papel",soDepois:!0,side:Wt,texturas:{rC:i.mofo.c,...Jn},extra:Bs,luzes:zs,limpo:"",ruina:"vec3 c = texture2D(rC, uv*.7).rgb; S.cor = vec3(.20, .17, .125)*(.35 + 1.1*lum(c)); S.rug = .95;"})}}function Px(i,e,t,n){let r=[],s=(o,c)=>e(o%4,i[c][0]).concat(i[c][1]);for(let o=0;o<t;o++)for(let c=0;c<i.length-1;c++){let l=s(o,c),u=s(o+1,c),d=s(o+1,c+1),h=s(o,c+1);r.push(...l,...u,...d,...l,...d,...h)}if(n){let[o,c,l,u]=[0,1,2,3].map(d=>s(d,i.length-1));r.push(...o,...c,...l,...o,...l,...u)}let a=new Tt().setAttribute("position",new Je(r,3));return a.computeVertexNormals(),a}var nw=(i,e,t,n)=>Px([[0,.0205],[.003,.0215],[.008,.019],[.013,.011],[.019,.0055],[.025,.004],[.03,.004],[.033,.0065],[.062,.0145],[.065,.0175],[.068,.0175]],(r,s)=>[t+(r===0||r===3?-1:1)*(i/2-s),n+(r<2?-1:1)*(e/2-s)],4,!0);function Cc(i,{x:e,h:t},n,r=0,s=!1){let o=t-.015,c=-.075,l=.04,u=[],d=.115,h=[-.84/2+d/2,0,.84/2-d/2],f=[[0,.22],[.8,.93],[o-.13,o]];h.forEach(y=>u.push(Ct(d-(y?0:.012),o,l,y,o/2,0))),f.forEach(([y,_])=>u.push(Ct(.84-.02,_-y,l-.002,0,(y+_)/2,0))),u.push(Ct(.84-.1,o-.1,.012,0,o/2,-.006,.001));for(let y of[-1,1])for(let[_,T]of[[.22,.8],[.93,o-.13]]){let S=(.84-d*3)/2;u.push(nw(S,T-_,y*(d/2+S/2),(_+T)/2))}let p=new yt,b=new yt;p.position.set(e-n*.84/2,.008,c),b.position.x=n*.84/2,p.rotation.y=n*-r,p.add(b),tt.add(p),Zt($n(u),i.madeira,b);let g=n*(.84/2-d/2),m=[Ct(.042,.235,.008,g,.98,.024,.02),pn(.007,.012,g,.93,.024,"z")],v=[pn(.011,.05,g,1.03,.045,"z"),Ct(.12,.018,.016,g-n*.052,1.03,.068,.008)];if(Zt($n(s?m:[...m,...v]),i.latao,b),s){let y=Zt($n(v).translate(-g,-1.03,0),i.latao,b);y.position.set(g,1.03,0),p.userData.alavanca=y}return p}function Ws(i,{x:e,m:t,h:n},r){let s=[Px([[.083,0],[.083,.034],[.08,.039],[.073,.041],[.066,.038],[.061,.03],[.056,.0265],[.02,.0235],[.016,.0265],[.006,.0265],[-.004,.0225],[-.01,.015],[-.012,0]].reverse(),(a,o)=>[e+(a<2?-1:1)*(t+o),a===0||a===3?0:n+o],3,!1)];for(let a of[-1,1])s.push(Ct(.02,n,.19,e+a*(t-.008),n/2,-.085,.002));s.push(Ct(t*2,.02,.19,e,n-.008,-.085,.002),Ct(t*2,.012,.2,e,.004,-.09,.002)),Zt($n(s),r)}function fh(i,e,t=0){let s=[Ct(.65,1.99,.045,0,0,0,.003)],a=.0225,o=.009,c=[],l=.046;for(let h of[-1,1])s.push(Ct(l,1.99-.01,o,h*(.65/2-l/2-.003),0,a+o/2,.002),Ct(.65-.02,l,o,0,h*(1.99/2-l/2-.005),a+o/2+4e-4,.002)),Ex(-1.99/2+.07,1.99/2-.07,18).forEach(f=>c.push([h*(.65/2-l/2-.003),f,a+o])),Ex(-.65/2+.08,.65/2-.08,6).forEach(f=>c.push([f,h*(1.99/2-l/2-.005),a+o]));for(let h of[-.7,0,.77]){let p=e*.18700000000000003;s.push(Ct(.3,.056,.012,p,h,a+.013,.005),pn(.028,.012,p-e*.3/2,h,a+.013,"z",28),pn(.0145,.1,e*(.65/2+.012),h,a+.008)),[.02,.1,.19,.285].forEach(b=>c.push([e*(.65/2-b),h,a+.019]))}s.push(...Cx(c));let u=new yt,d=Zt($n(s),i.branco,u);return u.position.set(t+e*(.65+.002),1.005,-.05),d.position.x=-e*.65/2,tt.add(u),u}var iw=new lh().setPath(Is).setMeshoptDecoder(Mx),hp=new Map,Qr=i=>Promise.all(i.map(async e=>(hp.has(e)||hp.set(e,iw.loadAsync(`${e}.glb`)),(await hp.get(e)).scene.clone())));function no(i,e,t,{tom:n="vec3(1.)",gasto:r=.45,limpo:s,ruina:a="",soDepois:o=!0}={}){return i.traverse(c=>{if(!c.isMesh)return;let l=c.material,u={mC:{value:l.map},mN:{value:l.normalMap},mR:{value:l.roughnessMap},fC:t.ferro.c};l.emissiveMap&&(u.mE={value:l.emissiveMap});let d="S.cor = texture2D(mC, uv).rgb; S.n = nrm(mN, uv); vec3 r = texture2D(mR, uv).rgb; S.ao = r.r; S.rug = r.g; S.metal = r.b;";c.material=_t({chave:e,soDepois:o,nivelLuz:6,ganhoLuz:.22,...o?{}:{envMap:tt.environment,envMapIntensity:.12},texturas:u,side:l.side,limpo:o?"":d+(s??""),ruina:`${d} S.cor = mix(S.cor, texture2D(fC, uv*2.).rgb*.6, ${r.toFixed(2)})*${n}; S.metal *= .4; S.rug = max(S.rug, .55); ${a}`,extra:"uniform float uLampada;",depois:l.emissiveMap?"brilho += texture2D(mE, vMetro).rgb*uLampada*vec3(30., 17., 7.);":""}),c.castShadow=c.receiveShadow=!0}),i}var io=[-.015,29],Lx=[...io.map(i=>[i-.16,i+.16,2.2,2.7]),[-3.2,-3.04,1.24,2.86],[-1.6,-1.27,1.24,3.2],[-1,-.84,1.26,3.2],[.8,.94,1.24,2.7],[4.94,5.06,1.26,3.2],[5.3,5.6,2.55,3.2],[21.05,21.35,1.58,3.2],[23.32,23.66,1.08,3.2],[31.22,31.58,1.4,1.84]];async function rw(i){let[e]=await Qr(["industrial_caged_sconce"]);return no(e,"arandela",i,{soDepois:!1,limpo:"S.cor = mix(S.cor, vec3(.42, .31, .15), .8*S.metal)*(.7 + .4*texture(uRuido, p*6.).r); S.rug = clamp(S.rug*.8, .22, .5);"}),e.traverse(n=>{n.castShadow=!1}),(e.getObjectByName("industrial_caged_sconce_a")??e).position.set(0,0,0),io.map(n=>{let r=new yt;return r.add(e.clone()),r.position.set(n,2.6,0),r.rotation.z=Math.PI,r.scale.setScalar(1.12),tt.add(r),r})}var Ix=["old_bed_frame","wheelchair_01","painted_wooden_chair_01"],dp=()=>Qr(Ix);async function sw(i){let[e,t,n]=await Qr(Ix);no(e,"cama",i,{tom:"vec3(.9, .82, .72)"}),no(t,"cadeirante",i,{tom:"vec3(.7, .62, .55)"}),no(n,"cadeira",i,{tom:"vec3(.17, .145, .12)"});let r=(o,c,l,u,d=0,h=0,f=0)=>{let p=o.clone();return p.position.set(c,l,u),p.rotation.set(h,d,f,"YXZ"),tt.add(p),p},s=[r(e,-.62,0,-2.15,.32),r(t,.62,0,-1.55,-.55),r(n,2.95,.235,.95,.5,-1.45,.35),r(n,-1.38,0,.42,.5),r(t,10.15,0,-1.7,2.7),r(t,27.3,0,.55,.9),r(n,16.9,.235,.6,2.2,-1.5,.2)],a=new In({color:65793});for(let[o,c,l,u,d,h]of[[-3.9,.16,3.5,-1.3,.9,.5],[5.9,.2,3.3,-1.5,2.6,-.4],[14.3,.18,3.4,-1.4,.3,.4],[24.1,.2,3.3,-1.5,1.7,-.3],[32.2,.16,3.5,-1.3,2.2,.5]]){let f=r(n,o,c,l,d,u,h);f.traverse(p=>{p.material=a,p.castShadow=p.receiveShadow=!1}),s.push(f)}return{modelo:{cama:e,cadeira:n},depois:s}}function Rx(i,e){let t=_t({chave:"quarto",soDepois:!0,side:vn,texturas:{rC:i.reboco.c,rN:i.reboco.n},limpo:"",ruina:"vec2 k = uv/1.85; vec3 c = texture2D(rC, k).rgb; S.cor = mix(vec3(lum(c)), c, .4)*vec3(.42, .40, .36)*(.35 + texture(uRuido, p*.6).r); S.n = nrm(rN, k); S.rug = .95;"}),n=Fn(new qn(3.6,qt-.02,3.6).translate(e,qt/2-.012,-2.02)),r=n.attributes.position,s=n.attributes.normal,a=[];for(let o=0;o<r.count;o+=3)s.getZ(o)<.5&&a.push(o,o+1,o+2);return n.setIndex(a),Zt(n,t)}function dh(i,e,t,n,r=xt?110:330,s=26){let o=Array.from({length:6},(h,f)=>{let b=ae(.5,.95),g=new br(Array.from({length:15},(y,_)=>{let T=_/15*Math.PI*2,S=.5*ae(.52,1);return new ee(Math.cos(T)*S,Math.sin(T)*S*b)})),m=new Zo(g,{depth:.1+.05*f/5,steps:2,bevelEnabled:!0,bevelSize:.018,bevelThickness:.02,bevelSegments:2}).rotateX(-Math.PI/2),v=m.attributes.position;for(let y=0;y<v.count;y++){let _=v.getX(y),T=v.getY(y),S=v.getZ(y);v.setXYZ(y,_+Math.sin(S*31+T*47)*.012,T*(1+.35*Math.sin(_*9+f)*Math.cos(S*7))+Math.sin(_*23+S*19+f)*.01,S+Math.sin(_*37+T*41)*.012)}return m.computeVertexNormals(),Fn(m,f)}).map(h=>{let f=new Vr(h,i.entulho,r);return f.castShadow=f.receiveShadow=!0,tt.add(f),f}),c=new Ht;o.forEach((h,f)=>{for(let p=0;p<h.count;p++){let b=p>h.count*.16,g=b?.012+.05*ae()**3:.05+.13*ae()**2,m=n[ae(n.length)|0],v=ae()<.35,y=v?ae(e,t):m[0]+(ae()+ae()-1)*m[2],_=v?.06+2.6*ae()**1.8:m[1]+(ae()+ae()-1)*.42*m[2];_=Math.max(_,.05+g*.4),!b&&_<.55&&ew.some(S=>Math.abs(S.x-y)<S.m+.1)&&(_+=.6);let T=v?0:Math.max(0,1-Math.hypot(y-m[0],(_-m[1])*2)/m[2]);c.position.set(y,g*.02+T*.1*ae(),_),c.rotation.set(ae(-.35,.35)+T*ae(-.6,.6),ae(6.28),ae(-.35,.35)),c.scale.set(g,g,g),c.updateMatrix(),h.setMatrixAt(p,c.matrix)}});let l=new kt(.21,.297,6,8).rotateX(-Math.PI/2),u=l.attributes.position;for(let h=0;h<u.count;h++)u.setY(h,.006+.03*Math.pow(Math.abs(u.getX(h)*6.2+u.getZ(h)*2.2),2.4)*.35);l.computeVertexNormals();let d=new Vr(l,i.papel,s);d.castShadow=d.receiveShadow=!0;for(let h=0;h<s;h++)c.position.set(ae(e,t),.004+h*4e-4,ae(.15,2.3)),c.rotation.set(0,ae(6.28),0),c.scale.setScalar(ae(.75,1)),c.updateMatrix(),d.setMatrixAt(h,c.matrix);tt.add(d);for(let h of[...o,d])h.computeBoundingSphere();return[...o,d]}function aw(i){let e=[],t=[],r=(a,o,c)=>t.push(Ct(c?.042:.016,c?.016:.042,.012,a,o,.012,.004));e.push(Gt([[-3.12,1.36,.022],[-3.12,2.8,.022],[Ot,2.8,.022]],.0115,.09));for(let a=-2.4;a<Ot;a+=.83)r(a,2.8,!1);r(-3.12,2.35,!0),r(-3.12,1.65,!0),t.push(Ct(.085,.085,.05,-3.12,1.3,.025,.01),pn(.013,.022,-3.12,1.3,.056,"z")),e.push(Gt([[-1.52,qt,.022],[-1.52,1.52,.022]],.017),Gt([[-1.35,qt,.022],[-1.35,1.6,.022]],.017)),[2.9,2.18].forEach(a=>{r(-1.52,a,!0),r(-1.35,a,!0)}),t.push(Ct(.05,.06,.04,-1.52,1.5,.02,.01),pn(.062,.05,-1.35,1.56,.025,"z",32),pn(.022,.035,-1.35,1.56,.062,"z")),e.push(Gt([[-1.52,1.47,.022],[-1.52,1.27,.022]],.009)),t.push(pn(.014,.03,-1.52,1.26,.022)),e.push(Gt([[-.92,2.8,.022],[-.92,1.36,.022]],.0115)),r(-.92,2.45,!0),r(-.92,1.62,!0),t.push(pn(.058,.045,-.92,2.8,.022,"z",32),Ct(.092,.088,.048,-.92,1.32,.024,.008),Ct(.03,.045,.012,-.92,1.32,.052,.004)),e.push(Gt([[.1,2.63,.022],[.87,2.63,.022],[.87,1.33,.022]],.0115,.09)),r(.25,2.63,!1),r(.68,2.63,!1),r(.87,2.1,!0),t.push(pn(.036,.04,.87,1.3,.02,"z",28),pn(.014,.02,.87,1.3,.048,"z")),t.push(Ct(.24,.29,.11,5.45,2.72,.055,.008),Ct(.22,.27,.006,5.45,2.72,.112,.003)),[5.38,5.45,5.52].forEach(a=>e.push(Gt([[a,qt,.022+.03],[a,2.85,.022+.03]],.013))),e.push(Gt([[5,2.8,.022],[5,1.36,.022]],.0115)),t.push(pn(.04,.04,5,1.32,.02,"z",28)),Zt(ir([...e.map((a,o)=>Fn(a,o*.4)),...t.map((a,o)=>Fn(a,o*.7))]),i.cinza)}function ow(i){let n=[],r=[];n.push(Gt([[wt,3.06,.62],[1.55,3.06,.62],[1.55,2.72,.7]],.055,.16,18),Gt([[2.5,3.04,.62],[zt,3.04,.62]],.055,.1,18),Gt([[wt,3.1,1.02],[zt,3.1,1.02]],.034,.1,14),Gt([[2.5,3.04,.62],[2.28,2.9,.66]],.055,.1,18));for(let l=wt+.7;l<zt;l+=1.45)n.push(pn(.068,.05,l,3.06,.62,"x",20),pn(.009,.2,l+.3,3.15,.62));for(let l=0;l<72;l++){let u=ae(wt+1,zt-1),d=ae()<.6?.62+ae(-.05,.05):ae(.25,1.1),h=.25+1*ae()**2.2,f=ae(-.12,.12),p=ae(.004,.0085);r.push(to([[u,3.12,d],[u+f*.3,3-h*.3,d+.03],[u+f,3-h*.75,d+ae(-.04,.04)],[u+f*1.6+ae(-.04,.04),3-h,d+ae(-.06,.06)]],p))}for(let l=0;l<30;l++){let u=ae(wt+1,zt-2.4),d=ae(.8,1.9),h=ae(.12,.42),f=ae(.4,1.05);r.push(to([[u,3.05,f],[u+d*.25,3.05-h*.75,f],[u+d*.5,3.05-h,f+.02],[u+d*.75,3.05-h*.75,f],[u+d,3.05,f]],ae(.005,.009)))}let s=[Gt([[wt,2.5,3.4],[1,2.5,3.4],[1,2.36,3.42]],.035,.1,12),Gt([[2.3,2.53,3.1],[zt,2.53,3.1]],.05,.1,12)];for(let l=0;l<40;l++){let u=ae(wt+1,zt-1),d=.12+.5*ae()**2,h=ae(-.08,.08);s.push(to([[u,2.65,3.3],[u+h*.3,2.6-d*.3,3.32],[u+h,2.6-d*.75,3.3],[u+h*1.7,2.6-d,3.31]],ae(.003,.006)))}for(let l=0;l<16;l++){let u=ae(wt+1,zt-2),d=ae(.7,1.6),h=ae(.06,.2);s.push(to([[u,2.56,3.2],[u+d*.5,2.56-h,3.2],[u+d,2.56,3.2]],ae(.003,.006)))}let a=new Ye(ir(s.map(l=>Fn(l))),new In({color:65793}));tt.add(a);let o=[Gt([[Ot,2.8,.022],[12.3,2.8,.022],[12.3,2.5,.022]],.0115,.09),Gt([[14.6,2.62,.022+.05],[14.8,2.8,.022],[21.2,2.8,.022],[21.2,1.9,.022]],.0115,.09),Gt([[23.4,qt,.022],[23.4,1.7,.022]],.017),Gt([[23.57,qt,.022],[23.57,1.2,.022]],.017),Gt([[24.2,2.8,.022],[28.3,2.8,.022],[28.3,2.3,.022],[28.86,2.3,.022]],.0115,.09),Gt([[30.6,2.8,.022],[zt,2.8,.022]],.0115)],c=[Ct(.24,.29,.11,21.2,1.75,.055,.008),pn(.062,.05,23.57,1.16,.025,"z",32),Ct(.3,.4,.13,31.4,1.62,.065,.01),Ct(.28,.38,.006,31.4,1.62,.133,.004)];Zt(ir([...o,...c].map((l,u)=>Fn(l,u*.4))),i.cinza),Zt($n(n),i.cano),Zt(ir(r.map((l,u)=>Fn(l,u))),i.borracha)}function cw(i){let{x:e,m:t,de:n,h:r}=ci,s=(n+r)/2,a=new yt,o=[],c=i.breu;for(let[h,f,p,b]of[[t*2+.16,.08,0,t+.04],[t*2+.16,.08,0,-t-.04],[.08,t*2,t+.04,0],[.08,t*2,-t-.04,0]])o.push(Ct(h,f,.06,e+p,s+b,.02,.006),Ct(h,f,.34,e+p*.97,s+b*.97,-.18,.004));for(let h=-4;h<=4;h++)o.push(pn(.0065,t*2,e+h*t/5,s,.012,"y",8),pn(.0065,t*2,e,s+h*t/5,.024,"x",8));o.push(new Fa(t*.93,.03,10,48).translate(e,s,-.1)),Zt($n(o),i.cano);let l=[new xr(.1,.1,.16,24).rotateX(Math.PI/2)];for(let h=0;h<5;h++)l.push(new qn(.25,t*.8,.008).rotateY(.55).translate(0,t*.48,0).rotateZ(h/5*Math.PI*2));let u=Zt(ir(l.map(h=>Fn(h))),i.cano,a);a.position.set(e,s,-.2),tt.add(a);let d=new Ye(new kt(t*2.6,t*2.6).translate(e,s,-1.15),new $t({uniforms:$e,vertexShader:"varying vec2 q; void main(){ q = uv - .5; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }",fragmentShader:`precision highp sampler3D; uniform sampler3D uRuido; uniform float uTempo; varying vec2 q; void main(){ float n = texture(uRuido, vec3(q*.7 + vec2(0., -uTempo*.02), uTempo*.015)).r, d = length(q);
      gl_FragColor = vec4(vec3(.85, .20, .055)*pow(max(1. - d*1.55, 0.), 1.6)*(.25 + 1.1*n)*(.92 + .08*sin(uTempo*9.)*sin(uTempo*3.7))*.42, 1.); }`}));return tt.add(d),u}function fp(i,e,t,n){let r=[e,...n.flatMap(a=>[a.x-a.m-.085,a.x+a.m+.085]),t],s=[];for(let a=0;a<r.length;a+=2)s.push(Ct(r[a+1]-r[a],.125,.02,(r[a]+r[a+1])/2,.0625,.008,.005));return Zt($n(s),i.rodape)}async function Dx(i){let e=await rw(i),t=tw(i),[n,r,s]=Rn;Ws(t,n,t.madeira),Ws(t,s,t.madeira),Ws(t,r,t.branco),Cc(t,n,-1),Cc(t,s,-1);let a=[fh(t,-1),fh(t,1)],o=[Ct(.4,.064,.016,.11,1,0,.005),Ct(.028,.092,.034,-.055,1,.004,.006),Ct(.028,.092,.034,.285,1,.004,.006),new Fa(.03,.0085,10,22,Math.PI).rotateZ(Math.PI).translate(-.055,.945,.012),...Cx([[.02,1,.008],[.2,1,.008]])],c=$n(o).translate(-.65,-1.005,.032);return Zt(c,t.branco,a[1]),fp(t,wt,Ot,Rn),aw(t),e[1].visible=!1,{M:t,folhas:a,helice:null,depois:[e[1]]}}async function Nx(i,e){await dp();let{M:t}=i,[n,r,s]=Hs,a=new Set(tt.children);ow(t),Ws(t,n,t.madeira),Ws(t,r,t.madeira),Ws(t,s,t.branco),Cc(t,n,-1,1.05),Cc(t,r,1),fh(t,-1,s.x),fh(t,1,s.x),fp(t,Ot,An,[...Hs,nt]),i.helice=cw(t);for(let l of tt.children)a.has(l)||(l.visible=!1);let{modelo:o,depois:c}=await sw(e);i.modelo=o,i.depois.push(...c,Rx(e,0),Rx(e,n.x),...dh(t,wt+1,Ot-1,[[-3.3,.3,1],[-1.55,.22,.7],[1.05,.2,.8],[2.4,.3,1.2],[5.3,.3,1.1],[-.9,2,.7],[2.9,1.9,.8],[-3.4,1.7,1]]),...dh(t,Ot,21,[[8.9,.3,1],[11,.25,.8],[13.4,.3,1.3],[16.4,.3,1],[19.7,.3,1.1],[12.6,1.9,.8],[17.6,2,.9]]),...dh(t,21,zt-1,[[20.6,.3,1],[24.1,.3,1.1],[26.9,.3,.9],[30.4,.3,1.2],[32.6,.3,1.2],[23,2,.9],[28.2,1.9,.8]])),i.depois=tt.children.filter(l=>!a.has(l)||i.depois.includes(l));for(let l of i.depois)l.visible=!1}function Fx(i){let{M:e}=i,t=.022,n=new Set(tt.children),r=()=>tt.children.filter(m=>!n.has(m)),s=[Gt([[zt,3.04,.62],[An,3.04,.62]],.055,.1,18),Gt([[zt,3.1,1.02],[An,3.1,1.02]],.034,.1,14)],a=[],o=[Gt([[zt,2.53,3.1],[An,2.53,3.1]],.05,.1,12)];for(let m=wt+.7;m<An;m+=1.45)m>=zt&&s.push(pn(.068,.05,m,3.06,.62,"x",20),pn(.009,.2,m+.3,3.15,.62));for(let m=0;m<9;m++){let v=ae(zt-.6,An-.5),y=.62+ae(-.05,.05),_=.25+.8*ae()**2,T=ae(-.12,.12);a.push(to([[v,3.12,y],[v+T*.3,3-_*.3,y+.03],[v+T,3-_*.75,y],[v+T*1.6,3-_,y+ae(-.06,.06)]],ae(.004,.0085)))}for(let m=0;m<5;m++){let v=ae(zt-.5,An-.5),y=.12+.5*ae()**2,_=ae(-.08,.08);o.push(to([[v,2.65,3.3],[v+_*.3,2.6-y*.3,3.32],[v+_,2.6-y*.75,3.3],[v+_*1.7,2.6-y,3.31]],ae(.003,.006)))}tt.add(new Ye(ir(o.map(m=>Fn(m))),new In({color:65793}))),Zt($n(s),e.cano),Zt(ir(a.map((m,v)=>Fn(m,v))),e.borracha),Zt(Fn(Gt([[zt,2.8,t],[An,2.8,t]],.0115)),e.cinza);let l=dh(e,zt-.8,An-.4,[[33.9,.3,1],[36.9,.3,1.1],[38.7,.3,1.2],[33.4,1.9,.8],[37.6,1.9,.9]],xt?45:130,8).slice(0,-1);Z0(l),i.depois.push(...r());for(let m of r())m.visible=!1,n.add(m);let u=fp(e,nt.x-nt.m-.085,nt.x+nt.m+.085,[]);n.add(u),u.visible=!1,i.depois.push(u);let d=({userData:{partes:m}},v,y="")=>_t({...m,chave:v,escreve:!1,ruina:m.limpo+y}),h=d(e.madeira,"madeira-nova"," S.cor *= .50; S.rug *= .62;"),f={madeira:h,latao:d(e.latao,"latao-novo")};Ws(f,nt,h);let p=Cc(f,{...nt,h:nt.h-.02},-1,0,!0);p.position.set(p.position.x,.026,.018);let b=new Ye(new kt(nt.m*2,nt.h).translate(nt.x,nt.h/2,.0165),new In({color:65793}));tt.add(b,$0());let g=new yt;return g.add(...r()),g.visible=!1,tt.add(g),{quarto:g,folha:p,pedras:l,alavanca:p.userData.alavanca,revela(){g.visible=!0,u.visible=!1}}}var pp='"Homemade Apple", "Segoe Script", cursive',mp='"IBM Plex Mono", ui-monospace, monospace',zx=i=>i.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g,"$1"),kx={value:0},xp=kx;function lw(i,{w:e,h:t,tipo:n,tom:r="#cfc5ae",tinta:s="#1d1a22"}){let a=xt?512:768,o=Math.round(a*t/e),c=Object.assign(document.createElement("canvas"),{width:a,height:o}),l=c.getContext("2d"),u=a*.09;l.fillStyle=r,l.fillRect(0,0,a,o);for(let p=0;p<26;p++){let b=a*ae(.08,.5),g=ae(a),m=ae(o),v=l.createRadialGradient(g,m,0,g,m,b);v.addColorStop(0,`rgba(70,48,22,${ae(.02,.1)})`),v.addColorStop(1,"rgba(70,48,22,0)"),l.fillStyle=v,l.fillRect(0,0,a,o)}let d=l.createLinearGradient(0,0,0,o);d.addColorStop(0,"rgba(40,26,10,.35)"),d.addColorStop(.08,"rgba(40,26,10,0)"),d.addColorStop(.85,"rgba(40,26,10,0)"),d.addColorStop(1,"rgba(40,26,10,.45)"),l.fillStyle=d,l.fillRect(0,0,a,o),l.fillStyle=s,l.textBaseline="alphabetic";let h=(p,b,g,m,v,y)=>{l.font=`${g}px ${b}`;for(let _ of p){let T="";for(let S of[...zx(_).split(" "),null]){if(S!==null&&l.measureText(`${T} ${S}`).width<a-2*u){T=T?`${T} ${S}`:S;continue}if(v>y)return v;l.fillText(T,u,v),v+=m,T=S}v+=m*.45}return v};if(n==="recibo"){l.strokeStyle=s,l.lineWidth=a*.008,l.lineCap="round";for(let p=0;p<3;p++){l.beginPath();for(let b=0;b<=90;b++)l.lineTo(u+(a-2*u)*(b%2?ae(.55,1):ae(0,.4)),o*(.17+.11*p)+ae(-1,1)*a*.055);l.stroke()}h([i.texto.at(-1)],pp,a*.17,a*.2,o*.74,o)}else if(n==="carta"){h(i.texto,pp,a*.036,a*.068,o*.12,o*.92);for(let[p,b,g,m]of[[0,o/2,a,o/2],[a/2,0,a/2,o]])l.strokeStyle="rgba(40,28,12,.55)",l.lineWidth=2,l.beginPath(),l.moveTo(p,b),l.lineTo(g,m),l.stroke(),l.strokeStyle="rgba(255,248,228,.5)",l.beginPath(),l.moveTo(p+3,b+3),l.lineTo(g+3,m+3),l.stroke()}else l.font=`400 ${a*.052}px ${mp}`,l.fillText(i.titulo.toUpperCase(),u,o*.085),l.fillRect(u,o*.105,a-2*u,2),h([i.data??""],mp,a*.028,a*.04,o*.14,o),h(i.texto,n==="mao"?pp:mp,a*(n==="mao"?.032:.03),a*(n==="mao"?.062:.047),o*.21,o*.93);let f=new qi(c);return f.colorSpace=Ft,f.anisotropy=Math.min(8,Ar),Qe.initTexture(f),f}var Ux;function Gx(i,e){let{w:t,h:n,dobra:r=.012}=e,s=new kt(t,n,12,16),a=s.attributes.position;for(let c=0;c<a.count;c++){let l=a.getX(c)/t,u=.5-a.getY(c)/n;a.setZ(c,r*(u*u*(1+1.6*Math.abs(l))+.25*Math.sin(l*9+u*5)*u))}s.computeVertexNormals();let o=_t({chave:"folha-escrita",soDepois:!0,side:Wt,texturas:{mC:{value:lw(i,e)}},limpo:"",ruina:"S.cor = texture2D(mC, uv).rgb*.36; S.rug = .95; S.n.xy = (vec2(texture(uRuido, p*9.).r, texture(uRuido, p*9. + .5).g) - .5)*.30;"});return new Ye(s,o)}function uw(i,e){return Ux??=_t({chave:"fita",soDepois:!0,transparent:!0,opacity:.55,limpo:"",ruina:"S.cor = vec3(.42, .36, .22)*(.7 + .6*texture(uRuido, p*14.).r); S.rug = .35;"}),new Ye(new kt(i,e),Ux)}function Pc(i,e,t,n=.01){let r=new yt,s=Gx(i,e);r.add(s);for(let a of e.fitas??[-1,1]){let o=uw(.075,.026);o.position.set(a*e.w*.42,e.h*.485,.004),o.rotation.z=a*.55+ae(-.15,.15),r.add(o)}return r.position.y=t,r.position.z=n,r.rotation.z=e.giro??ae(-.05,.05),r}var hw=()=>_t({chave:"vidro",soDepois:!0,transparent:!0,opacity:.22,side:Wt,envMap:tt.environment,envMapIntensity:.5,limpo:"",ruina:"S.cor = vec3(.05, .06, .06); S.rug = .12; S.metal = .1;"});function Ox(i,e){let t=new Na([[0,0],[.028,0],[.03,.004],[.034,.105],[.0325,.105],[.0285,.01],[0,.008]].map(([r,s])=>new ee(r,s)),28),n=new Ye(t,i);if(e){let r=new Ye(new xr(.0315,.029,.05,24).translate(0,.035,0),i);n.add(r)}return n}var Bx={async limiar(i,e,[t]){let n=new yt,r=.617;n.position.z=.32,n.add(t),t.rotation.y=.06;let s=Array.from({length:5},(m,v)=>Ct(.05,.076,.022,0,0,0,.002).rotateY(ae(-.05,.05)).translate(-.212+v*.0545,r+.039,-.02)),a=_t({chave:"caixa-remedio",soDepois:!0,limpo:"",ruina:`float y = p.y - ${r.toFixed(3)}, faixa = step(.022, y)*step(y, .038); S.cor = mix(vec3(.46, .45, .41), vec3(.07, .14, .20), faixa)*(.22 + .5*texture(uRuido, p*6.).r); S.rug = .8;`}),o=Zt($n(s),a,n),c=m=>new Na(m.map(([v,y])=>new ee(v,y)),36),l=.125,u=.06;Zt(Fn(c([[0,0],[.058,0],[.058,.01],[.03,.02],[.014,.05],[.022,.085],[.012,.12],[.007,.2],[0,.2]]).translate(l,r,u)),_t({chave:"pe-abajur",soDepois:!0,limpo:"",ruina:"S.cor = vec3(.10, .075, .05)*(.5 + texture(uRuido, p*9.).r); S.rug = .45;"}),n);let d=new Ye(c([[.098,0],[.06,.13]]).translate(l,r+.165,u),_t({chave:"cupula",soDepois:!0,side:Wt,limpo:"",ruina:"S.cor = vec3(.30, .24, .16); S.rug = .95;",depois:`{ float y = (vMundo.y - ${(r+.165).toFixed(3)})/.13; brilho += uAcesa*vec3(1.25, .56, .20)*(.55 + .75*exp(-pow((y - .32)*2.6, 2.)))*(.85 + .3*texture(uRuido, vMundo*11.).r); }`}));n.add(d);let h=Array.from({length:9},(m,v)=>new qn(.085,.0022,.055).rotateY(ae(-.06,.06)).translate(.125,r+.002+v*.0024,.165));h.push(new qn(.005,.024,.058).translate(.115,r+.012,.165)),Zt($n(h),_t({chave:"cartao",soDepois:!0,limpo:"",ruina:"S.cor = vec3(.42, .38, .30)*(.6 + .6*texture(uRuido, p*8.).r); S.rug = .9;"}),n);let f=hw(),p=Ox(f,!0),b=Ox(f);return p.position.set(-.195,r,-.1),b.position.set(.212,r,.1),n.add(p,b),{g:n,zoom:2.5,assenta:()=>{$e.uAbajur.value.set(l,r+.225,u).applyMatrix4(n.matrixWorld),$e.uTampo.value.setFromObject(t),$e.uFila.value.setFromObject(o)}}},async relogio(i){return{g:Pc(i,{w:.16,h:.27,tipo:"recibo",tom:"#d8d2c4",giro:-.07,dobra:.03,fitas:[0]},1.5),zoom:3.2}},async corredor(i,e,[t]){let n=new yt;return n.position.set(0,1,.125),t.scale.setScalar(1.12),n.add(t),{g:n,zoom:2.3}},async chave(i,e,[t,n,r]){let s=new yt;t.position.z=.42,t.rotation.y=.04,n.position.set(.83,0,.66),n.rotation.y=-2.2,s.add(t,n),r.traverse(c=>{c.isMesh&&!/closed/.test(c.name)&&(c.visible=!1)}),r.position.set(-.3,.885,.42),s.add(r);let a=Array.from({length:5},(c,l)=>new xr(.0042,.0042,.16,6).rotateX(Math.PI/2).translate(-.17+l*.021,.89,.5));Zt($n(a),_t({chave:"lapis",soDepois:!0,limpo:"",ruina:"S.cor = vec3(.32, .20, .05); S.rug = .5;"}),s);let o=Pc(i,{w:.3,h:.42,tipo:"mao",giro:.025},1.4);return s.add(o),{g:s,zoom:2.1,foco:o}},async espelho(i,e,[t]){let n=new yt,r=1.5;n.position.set(0,1.56,.004),t.scale.setScalar(r),n.add(t);let s=512,a=800,o=Object.assign(document.createElement("canvas"),{width:s,height:a}),c=o.getContext("2d"),l=c.createRadialGradient(s/2,a*.55,0,s/2,a*.55,a*.52);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.7,"rgba(255,255,255,.8)"),l.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=l,c.fillRect(0,0,s,a),c.globalCompositeOperation="destination-out",c.translate(s,0),c.scale(-1,1),c.textAlign="center",c.textBaseline="middle",c.font='108px "Rock Salt", "Segoe Script", cursive';let u=zx(i.texto.at(-1)).split(" ");u.forEach((S,x)=>{let M=a*.5+(x-(u.length-1)/2)*150;c.fillText(S,s/2,M);for(let C=0;C<4;C++){let E=s/2+ae(-120,120);c.fillRect(E,M+10,4,ae(40,190))}});let d=new qi(o);Qe.initTexture(d);let h=_t({chave:"embacado",soDepois:!0,transparent:!0,depthWrite:!1,texturas:{mC:{value:d},uEmbaca:kx},extra:"uniform float uEmbaca;",limpo:"",ruina:"S.cor = vec3(.20, .215, .22); S.rug = 1.;",depois:"diffuseColor.a = texture2D(mC, vMetro).a*uEmbaca*(.55 + .5*texture(uRuido, vMundo*5.).r);"}),f=new br,p=.218*r,b=-.392*r,g=.088*r;f.moveTo(-p,b),f.lineTo(p,b),f.lineTo(p,g),f.absarc(0,g,p,0,Math.PI),f.lineTo(-p,b);let m=new Qo(f,24),v=m.attributes.position,y=m.attributes.uv,_=g+p-b;for(let S=0;S<v.count;S++)y.setXY(S,v.getX(S)/p/2+.5,(v.getY(S)-b)/_);let T=new Ye(m,h);return T.position.z=.024*r,T.renderOrder=2,n.add(T),{g:n,zoom:2.3}},async carta(i){return{g:Pc(i,{w:.26,h:.36,tipo:"carta",tom:"#ddd4bd",giro:.03,dobra:.02},1.47,-.028),zoom:2.9}},async degrau(i,e,[t,n]){let r=new yt;t.rotation.y=Math.PI/2,t.position.z=.58,r.add(t),r.add(fx()),n.rotation.x=Math.PI/2;let s=new yt;n.scale.setScalar(1.45),s.add(n);let a=Gx(i,{w:.27,h:.37,tipo:"mao",dobra:.006});return a.position.set(0,-.045,.022),s.add(a),s.position.set(.3,1.42,.008),s.rotation.z=-.03,r.add(s),{g:r,zoom:1.9,foco:s}},async quarto(i){let e=Pc(i,{w:.3,h:.42,tipo:"maquina",tom:"#d3ccb8",giro:-.02},1.5,-.012);return e.position.x=-.33,{g:e,zoom:2.7}},async ruido(i,e,t,{cadeira:n}){let r=new yt;for(let s of[-1,1]){let a=n.clone();a.position.set(s*.36,0,.6),a.rotation.y=-s*.22,r.add(a)}return{g:r,zoom:1.8}}},Vx={limiar:["painted_wooden_nightstand"],corredor:["korean_public_payphone_01"],chave:["SchoolDesk_01","SchoolChair_01","binder_notebook"],espelho:["ornate_mirror_01"],degrau:["old_bed_frame","clipboard"]},gp={korean_public_payphone_01:["vec3(.34, .32, .28)",.42],SchoolChair_01:["vec3(.6, .6, .6)",.4],SchoolDesk_01:["vec3(.62, .55, .48)",.35],painted_wooden_nightstand:["vec3(.6, .57, .52)",.22],ornate_mirror_01:["vec3(.42, .36, .29)",.25,"float vidro = smoothstep(.16, .06, texture2D(mC, uv).r - texture2D(mC, uv).b); S.cor = mix(S.cor, vec3(.012, .014, .015)*(.4 + 1.4*texture(uRuido, p*2.4).r), vidro); S.rug = mix(S.rug, .7, vidro); S.metal *= 1. - vidro;"],clipboard:["vec3(.7)",.15],binder_notebook:["vec3(.8)",.1],old_bed_frame:["vec3(.9, .82, .72)",.45]},Hx=i=>Qr(i.flatMap(e=>Vx[e.id]??[]));async function Wx(i,e,t){return Promise.all(i.map(async n=>{let r=Vx[n.id]??[],s=await Qr(r).catch(p=>(console.error(p),null));s?.forEach((p,b)=>no(p,`m-${r[b]}`,e,{tom:gp[r[b]][0],gasto:gp[r[b]][1],ruina:gp[r[b]][2]}));let{g:a,zoom:o,foco:c,assenta:l}=Bx[n.id]&&s?await Bx[n.id](n,e,s,t):{g:Pc(n,{w:.28,h:.38,tipo:n.tipo==="registro"?"maquina":"carta"},1.45),zoom:2.8};a.traverse(p=>{p.isMesh&&(p.receiveShadow=!0),p.isMesh&&!p.material.transparent&&(p.castShadow=!0)});let u=new yt;u.visible=!1,u.add(a),u.position.x=Qi[0]+n.at*(Qi[1]-Qi[0]),tt.add(u),u.updateMatrixWorld(!0),l?.();let d=new ln().setFromObject(u),h=new ln().setFromObject(c??u),f=h.getCenter(new P);return{f:n,raiz:u,alcance:d,meio:f,base:h.min.y,zoom:o}}))}var dw=new URL("./audio/",import.meta.url).href,fw=.5,pw=1600,mw=.6,gw=3,Xs=[{arquivo:"Letter - From the Lost Days.mp3",letra:"Letter - From the Lost Days.json",traducao:"Letter - From the Lost Days.pt.json",inicio:22},{arquivo:"Rain of Brass Petals - Three Voices Edit.mp3",letra:"Rain of Brass Petals - Three Voices Edit.json",traducao:"Rain of Brass Petals - Three Voices Edit.pt.json",inicio:52},{arquivo:"I Want Love (Studio Mix).mp3",letra:"I Want Love (Studio Mix).json",traducao:"I Want Love (Studio Mix).pt.json",ganho:.7}],jx=i=>dw+encodeURIComponent(i),Mt=null,es=0,qx="",li=!1,Sp=!1,ro=0,Kx=!1,_p=!1,yp=!1,ph=!1,qs=[],Yx="",Rr=-1,Cr=-1,Un=null,bp=0,vp=0,jt={quer:!0,traduzido:!0,aoMudar(){},aoFalhar(){},aviso(){}},Jx=()=>!!Xs[es].traducao,$x=()=>li;async function Zx(){let i=++bp,{letra:e,traducao:t}=Xs[es],n=jt.traduzido&&t?t:e;if(!n){qs=[],Rr=Cr=-1,Un=null,tr();return}try{let r=await fetch(jx(n));if(!r.ok)throw new Error(r.status);let s=await r.json();if(i!==bp)return;Yx=s.tema??"",qs=xw((s.linhas??[]).slice().sort((a,o)=>a.t-o.t))}catch(r){if(i!==bp)return;console.error(r),qs=[],jt.aviso("A letra desta m\xFAsica n\xE3o carregou. A m\xFAsica continua.")}Rr=Cr=-1,Un=null,tr()}function xw(i){let e=[];for(let t of i){let n=e.at(-1)?.linhas.at(-1);n&&t.t-(n.fim??n.t)<=gw?e.at(-1).linhas.push(t):e.push({linhas:[t]})}return e.map(({linhas:t})=>({linhas:t,t:t[0].t,fim:t.at(-1).fim??t.at(-1).t+6,espelhado:t.some(n=>n.reverso)}))}var Xx=2.74;function bw(i,e,t){let n=t?"carta":Yx,r=e.meia<1.5,s=(n==="vozes"?.13:.215)*(r?.74:1),a=r?e.meia*2-.5:t?3.4:3.2,o=[[1,1],[.8,1],[.64,1],...r?[[.46,.76],[.46,.64]]:[]],c=r?90:30,l=r?.12:.2,u=r?.13:.25,d=null,h=1e9;for(let[f,p]of o)for(let b of[6,3]){let g=sx(i,n,a*f,s*p,b),m=Math.max(0,e.meia-g.largura/2-l);for(let v of[1.6,1.75,1.95,Xx-g.altura/2])for(let y=-16;y<=16;y++){let _=e.vai+(y>0?Math.max(0,m-u):m)*y/16,[T,S,x,M]=[_-g.largura/2-.06,_+g.largura/2+.06,v-g.altura/2,v+g.altura/2],E=e.ocupado.reduce((D,O)=>D+Math.max(0,Math.min(S,O[1])-Math.max(T,O[0]))*Math.max(0,Math.min(M,O[3])-Math.max(x,O[2])),(S-T)*Math.max(0,M-Xx))*c+Math.abs(_-e.vai)*.22+(1-f)*1.2+(1-p)*1.5+Math.abs(v-1.7)*.9+(b<6?.5:0);E<h&&(h=E,d={...g,tema:n,x:_,y:v,corpo:s*p})}}return d}function vw(i,e,t){let n=i.linhas.findIndex((s,a)=>a>e&&s.estrofe),r=bw(i.linhas.slice(e,n<0?void 0:n).map(s=>s.texto),t,i.espelhado);eh(r.blocos,{...r,espelhado:i.espelhado}),Un={de:e,ate:e+r.blocos.length,esq:r.x-r.largura/2,dir:r.x+r.largura/2}}var Mp=null;function _w(i){if(!Mt||!Mp||Sp)return;let e=Mp,t=Mt.currentTime,n=qs.findIndex(h=>t>=h.t-.3&&t<=h.fim+1.6);if(vp=Math.abs(e.vai-e.x)<.1?vp+i:0,n!==Rr&&(Rr=n,Cr=-1,Un=null,n<0&&tr((qs.find(h=>h.t>t)?.t??1/0)-t)),Rr<0)return;let{linhas:r}=qs[Rr],s=r.findLastIndex(h=>h.t<=t+.12);if(s<0)return;let a=r[s],o=a.fim??r[s+1]?.t??a.t+3,c=Un&&(Un.esq<e.vai-e.meia+.1||Un.dir>e.vai+e.meia-.1),l=r[s+1],u=a.palavras?.at(-1);if(Un&&l&&s===Cr&&s===Un.ate-1){let h=u?Math.min(u[1],u[0]+1):a.t+Math.min((o-a.t)*.82,4.5);t>Math.min(Math.max(h+.1,l.t-.9),Math.max(u?u[0]+.5:h,l.t-.4))&&tr(l.t-t)}let d=!Un||s<Un.de||s>=Un.ate||c&&(s!==Cr||vp>.25&&o-t>.8);s===Cr&&!d||d&&!ax()||(d&&vw(qs[Rr],s,e),Cr=s,th(s-Un.de,Math.max(.7,Math.min((o-a.t)*.82,4.5)-Math.max(0,t-a.t)),a.palavras))}function Tp(i,e){clearInterval(ro);let t=Mt.volume,n=performance.now();ro=setInterval(()=>{let r=lt((performance.now()-n)/e);Mt.volume=lt(t+(i-t)*r),r>=1&&clearInterval(ro)},40)}var wp=()=>fw*(Xs[es].ganho??1)*(Sp?mw:1)*(yp?.4:1),Qx=i=>{Mt.readyState>=1?Mt.currentTime=i:Mt.addEventListener("loadedmetadata",()=>{Mt.currentTime=i},{once:!0})};function Ap(i){i?.name!=="AbortError"&&(li=!1,clearInterval(ro),jt.aoMudar(!1),i?.name!=="NotAllowedError"&&(Kx=!0,Mt.pause(),tr(),jt.aoFalhar(),jt.aviso("A m\xFAsica n\xE3o carregou. O corredor continua sem som.")))}function eb(i){Mt||(Mt=new Audio,Mt.preload="auto",Mt.addEventListener("ended",()=>{ph||Ep()}),Mt.addEventListener("error",Ap));let{arquivo:e,inicio:t=0}=Xs[es];qx!==e&&(qx=e,Mt.src=jx(e),Zx(),i=!0),i&&Qx(t)}function Ep(){es=(es+1)%Xs.length,li?mh(!0):eb(!0)}function mh(i){eb(i),Mt.volume=0,li=!0,Mt.play().then(()=>{Tp(wp(),pw),jt.aoMudar(!0)}).catch(Ap)}function gh(){!li&&jt.quer&&!Kx&&mh(!Mt)}function Rp(){li?(li=!1,jt.quer=!1,clearInterval(ro),Mt.pause(),jt.aoMudar(!1)):(jt.quer=!0,mh(!Mt))}function tb(){li&&(_p=!0,li=!1,clearInterval(ro),Mt.pause())}function nb(){_p&&(_p=!1,mh(!1))}function ib(i){jt.traduzido=i,Mt&&Zx()}function Cp(i){Sp=i,Rr=Cr=-1,Un=null,tr(),li&&Tp(wp(),500)}function rb(i){i!==yp&&(yp=i,li&&Tp(wp(),i?600:2500))}function Lc(){let{inicio:i=0}=Xs[es],e=Mt&&isFinite(Mt.duration)?Mt.duration-i:0;return{atual:Mt?Math.max(0,Mt.currentTime-i):0,total:e}}function Ic(i){let{total:e}=Lc();if(!(e<=0)){if(i>=1&&!ph)return Ep();Qx((Xs[es].inicio??0)+lt(i,0,.995)*e),Rr=Cr=-1,Un=null,tr(),li&&Mt.paused&&Mt.play().catch(Ap)}}function sb(){ph=!0}function ab(i){ph=!1,(Mt?.ended||i&&Lc().total>0)&&Ep()}function ob(i,e,t){Mp=e,li&&_w(i),ox(i,t,Mt?.currentTime??0)}var cb=()=>Mt;var On=i=>document.querySelector(i),mb="dreamer.progress",Np=On(".objetos"),ao=On(".leitor"),Fp=On(".folha"),gb=On(".fecha"),Up=On(".trilho"),Pp=On(".nota"),Fc=On(".som"),lb=On(".titulo"),co=On(".corda"),js=matchMedia("(hover: none)").matches,Ir=new Set;try{for(let i of JSON.parse(localStorage.getItem(mb))?.read??[])Ir.add(i)}catch{}var ub=!0;function yw(){try{localStorage.setItem(mb,JSON.stringify({read:[...Ir]}))}catch{ub&&oo("O navegador n\xE3o deixou guardar o que voc\xEA j\xE1 leu. Ao recarregar, tudo volta a aparecer como novo."),ub=!1}}var hb=0;function oo(i){Pp.textContent=i,Pp.classList.add("on"),clearTimeout(hb),hb=setTimeout(()=>Pp.classList.remove("on"),7e3)}jt.aviso=oo;var Lt={aberto:null,peloTeclado:!1},Lr=[],Op=new Map,bh=()=>{},Uc=i=>(i.requer??[]).every(e=>Ir.has(e)),xb=()=>Lr.length>0&&Lr.every(i=>Ir.has(i.f.id));function bb(i,e){bh=e,Lr=i.map(t=>{let n=document.createElement("button"),r=document.createElement("i");return n.type="button",n.className="objeto",n.innerHTML="<span></span>",n.hidden=!0,n.addEventListener("click",()=>yb(t.f.id)),n.addEventListener("focus",()=>{n.matches(":focus-visible")&&bh(t)}),Np.append(n),r.style.left=`${t.f.at*100}%`,Up.append(r),Object.assign(t,{b:n,marca:r,rotulo:n.firstChild,luz:0})}),Op=new Map(Lr.map(t=>[t.f.id,t])),vb()}function vb(){for(let i of Lr){let e=Ir.has(i.f.id),t=Uc(i.f);i.rotulo.textContent=e?i.f.titulo:i.f.tipo,i.b.setAttribute("aria-label",i.f.titulo),i.b.classList.toggle("lido",e),i.marca.classList.toggle("lido",e),i.marca.classList.toggle("falta",!t),i.existe=t}Lr.length&&(Up.querySelector("span").textContent=`${Lr.filter(i=>Ir.has(i.f.id)).length} de ${Lr.length} lidos`)}function _b(i,{x:e,meia:t,alvo:n,ruina:r,paraTela:s,fracao:a}){let o=null;for(let c of Lr){let{min:l,max:u}=c.alcance,d=r&&c.existe&&u.x>e-t&&l.x<e+t,h=Math.max(l.x-n.x,0,n.x-u.x),f=Math.max(l.y-n.y,0,n.y-u.y),p=d?Math.max(1-Rt(.12,.75,Math.hypot(h,f)),js?1-Rt(.35,1.1,Math.abs(c.meio.x-e)):0,c.b.matches(":focus-visible")?1:0):0;c.luz=Nn(c.luz,p,i,7),p>.5&&(o=c);let b=d||r&&c.existe&&Lt.aberto===null;if(c.b.hidden===b&&(c.b.hidden=!b),b){let[g,m]=s(l.x,u.y),[v,y]=s(u.x,l.y),_=Math.max(v-g,48),T=Math.max(y-m,48);c.b.style.cssText=`transform: translate(${((g+v-_)/2).toFixed(1)}px, ${((m+y-T)/2).toFixed(1)}px); width: ${_.toFixed(0)}px; height: ${T.toFixed(0)}px; --luz: ${c.luz.toFixed(3)}; --x: ${(s(c.meio.x,c.base)[0]-(g+v-_)/2).toFixed(1)}px; --y: ${(s(c.meio.x,c.base)[1]-(m+y-T)/2).toFixed(1)}px`}c.marca.classList.toggle("perto",p>.5)}return Up.style.setProperty("--ate",a.toFixed(4)),ww(i),o}var Ip=null;function Mw(i){let e=document.createElement("p"),t=0;for(let n of i.matchAll(/\[\[([^|\]]+)\|([^\]]+)\]\]/g)){e.append(i.slice(t,n.index)),t=n.index+n[0].length;let r=Op.get(n[1]);if(!r||!Uc(r.f)){e.append(n[2]);continue}let s=document.createElement("button");s.type="button",s.className="elo",s.textContent=n[2],s.addEventListener("click",()=>{Bp(!1),Ip=r,bh(r,()=>{Ip===r&&yb(r.f.id)})}),e.append(s)}return e.append(i.slice(t)),e}var Dp=(i,e,t)=>Object.assign(document.createElement(i),{className:e,textContent:t});function yb(i){let e=Op.get(i);if(!e||!Uc(e.f)||Lt.aberto)return;let{f:t}=e,n=Ir.has(i)&&t.revisita?.length,r=(n?t.revisita:t.texto).map(Mw);r.forEach((a,o)=>a.style.setProperty("--i",o));let s=Dp("h2","",t.titulo);s.id="tituloDaFolha",Fp.replaceChildren(s,Dp("div","dados",[t.tipo,t.data,t.rascunho&&"rascunho",n&&"segunda leitura"].filter(Boolean).join(", ")),...r),Sb(e),Ir.has(i)||(Ir.add(i),yw(),vb())}function Mb(i){if(Lt.aberto)return;let e=Dp("h2","",i.f.titulo);e.id="tituloDaFolha",Fp.replaceChildren(e),Sb(i),ao.classList.add("perto")}function Sb(i){ao.classList.remove("perto"),Fp.scrollTop=0,Lt.peloTeclado=!!document.activeElement?.matches(":focus-visible"),Lt.aberto=i,document.body.classList.add("lendo","leu");for(let e of[Np,On(".topo"),co])e.inert=!0;ao.inert=!1,gb.focus({preventScroll:!0}),Cp(!0),bh(i),vh()||history.pushState({lendo:!0},"")}function Bp(i=!0){let e=Lt.aberto;if(e){Lt.aberto=null,document.body.classList.remove("lendo");for(let t of[Np,On(".topo"),co])t.inert=!1;ao.inert=!0,Cp(!1),i&&Lt.peloTeclado?(e.b.hidden=!1,e.b.focus({preventScroll:!0})):document.activeElement?.blur()}}var vh=()=>!!history.state?.lendo,zp=()=>{Lt.aberto&&(Bp(),vh()&&history.back())};addEventListener("popstate",()=>{Ip=null,vh()||Bp()});vh()&&history.back();gb.addEventListener("click",zp);ao.addEventListener("click",i=>{i.target===ao&&zp()});var Sw=On(".corda .aceso"),Tw=On(".corda .apagado"),Fi=On(".lampada"),db=On(".lampada output"),Nc=!1,Pr=0,so=0,Dc=0,xh=0,Lp=0,fb=-1;function kp(){so=co.clientHeight-40}var pb=i=>`${i/60|0}:${String(i%60|0).padStart(2,"0")}`;function ww(i){if(co.hidden)return;so||kp();let{atual:e,total:t}=Lc(),n=t?lt(e/t):0;Lp+=i,Pr=Nc?Pr:Nn(Pr,n,i,6),si||(xh+=(-Dc*9-xh*.9+Math.sin(Lp*.7)*Math.sin(Lp*.23)*2.2)*i,Dc+=xh*i);let r=10+Pr*so,s=22+Dc*(1.5+Pr*5),a=22+Dc*.6*(1+Pr*2);Sw.setAttribute("d",`M22 0Q${a.toFixed(2)} ${(r*.55).toFixed(1)} ${s.toFixed(2)} ${r.toFixed(1)}`),Tw.setAttribute("d",`M${s.toFixed(2)} ${(r+26).toFixed(1)}Q${s.toFixed(2)} ${((r+so)/2+30).toFixed(1)} 22 ${(so+40).toFixed(1)}`),Fi.style.transform=`translate(${(s-22).toFixed(2)}px, ${r.toFixed(1)}px) rotate(${(-Dc*1.6).toFixed(2)}deg)`,Fi.style.setProperty("--brilho",($x()?.55+.45*lt($e.uLampada.value):.06).toFixed(3)),(e|0)!==fb&&(fb=e|0,db.textContent=`${pb(e)} de ${pb(t)}`,Fi.setAttribute("aria-valuenow",Math.round(n*100)),Fi.setAttribute("aria-valuetext",db.textContent))}var Aw=i=>{let e=co.getBoundingClientRect();Pr=lt((i.clientY-e.top-24)/so),Ic(Pr),xh+=(i.movementX||0)*.25};Fi.addEventListener("pointerdown",i=>{Nc=!0,sb(),Fi.setPointerCapture(i.pointerId),Fi.classList.add("puxando")});Fi.addEventListener("pointermove",i=>{Nc&&Aw(i)});for(let i of["pointerup","pointercancel"])Fi.addEventListener(i,()=>{Nc&&(Nc=!1,Fi.classList.remove("puxando"),ab(i==="pointerup"&&Pr>.985))});Fi.addEventListener("keydown",i=>{let{atual:e,total:t}=Lc(),n={ArrowDown:5,ArrowRight:5,ArrowUp:-5,ArrowLeft:-5,PageDown:30,PageUp:-30,Home:-1e9,End:1e9}[i.key];!n||!t||(i.preventDefault(),i.stopPropagation(),Ic((e+n)/t))});jt.aoMudar=i=>Fc.setAttribute("aria-pressed",i);jt.aoFalhar=()=>{co.hidden=!0,Fc.hidden=!0};Fc.addEventListener("click",Rp);js&&document.addEventListener("visibilitychange",()=>{document.hidden?tb():nb()});lb.addEventListener("click",()=>{if(document.body.classList.contains("dentro")){if(!Jx()){oo("Esta m\xFAsica s\xF3 tem a letra original.");return}ib(!jt.traduzido),lb.setAttribute("aria-pressed",jt.traduzido),oo(jt.traduzido?"Letra em portugu\xEAs":"Letra original")}});for(let i of["click","keydown"])addEventListener(i,e=>{document.body.classList.contains("dentro")&&!Fc.contains(e.target)&&e.code!=="Space"&&gh()});addEventListener("keydown",i=>{if(i.key==="Escape")return zp();i.code!=="Space"||i.repeat||i.ctrlKey||i.altKey||i.metaKey||Lt.aberto||Fc.hidden||!document.body.classList.contains("dentro")||i.target.closest?.("button")||(i.preventDefault(),Rp())});var Ew=new URL("./audio/porta.mp3",import.meta.url).href,Rw={batida:[[.1,.633],[.853,.633],[1.605,.633],[2.358,.633]],aperta:[[3.11,.48],[3.71,.46],[4.29,.52]],solta:[[4.93,.42],[5.47,.38]],sacode:[[5.97,1.02]],raspa1:[[7.11,.6]],raspa2:[[7.83,.74]],raspa3:[[8.69,1.2]],dobra:[[10.01,1]]},Bn,Oc,_h,Gp=null,Ab=!1,Tb=!1,wb={};async function Eb(){try{let i=await fetch(Ew);if(!i.ok)throw new Error(i.status);Gp=await new OfflineAudioContext(1,1,48e3).decodeAudioData(await i.arrayBuffer())}catch(i){console.error(i),Ab=!0}}function Cw(){if(!Bn){Bn=new AudioContext,Oc=Bn.createGain(),Oc.connect(Bn.destination),_h=Bn.createConvolver();let i=Bn.sampleRate,e=Bn.createBuffer(2,i*1.8,i);for(let t=0;t<2;t++){let n=e.getChannelData(t),r=0;for(let s=0;s<n.length;s++){let a=s/i;r+=(Math.random()*2-1-r)*(.05+.22*Math.exp(-a*7)),n[s]=a<.018?0:r*Math.exp(-a*4.2)}}_h.buffer=e,_h.connect(Oc)}Bn.state==="suspended"&&Bn.resume()}function Si(i,{ganho:e=1,ritmo:t=1,dentro:n=!1}={}){if(!jt.quer)return;if(!Gp){Ab&&!Tb&&(Tb=!0,jt.aviso("Os sons da porta n\xE3o carregaram. Ela continua funcionando sem som."));return}Cw();let r=Rw[i],s=Math.random()*r.length|0;r.length>1&&s===wb[i]&&(s=(s+1)%r.length),wb[i]=s;let a=Bn.createBufferSource(),o=Bn.createBiquadFilter(),c=Bn.createGain(),l=Bn.createGain(),[u,d]=r[s];a.buffer=Gp,a.playbackRate.value=t*(.98+Math.random()*.04),o.type="lowpass",o.Q.value=.3,o.frequency.value=n?900:6500,c.gain.value=e,l.gain.value=n?.55:.22,a.connect(o).connect(c),c.connect(Oc),c.connect(l).connect(_h),a.start(0,u,d)}function Rb(i){Bn&&Oc.gain.setTargetAtTime(lt(1-(i-1.2)/5,.06,1),Bn.currentTime,.1)}var lo=(i,e)=>i+Math.random()*(e-i),ho=.21,uo=.148,Vp=1.51,Pw=1.36,Lw=.36;function Iw(){let i=xt?1024:1536,e=Math.round(i*uo*2/ho),t=Object.assign(document.createElement("canvas"),{width:i,height:e}),n=t.getContext("2d");n.fillStyle="#d6cfbd",n.fillRect(0,0,i,e);for(let h=0;h<18;h++){let f=i*ae(.1,.5),p=ae(i),b=ae(e),g=n.createRadialGradient(p,b,0,p,b,f);g.addColorStop(0,`rgba(80,60,34,${ae(.02,.07)})`),g.addColorStop(1,"rgba(80,60,34,0)"),n.fillStyle=g,n.fillRect(0,0,i,e)}let r=new qi(t);r.colorSpace=Ft,r.anisotropy=Math.min(16,Ar),Qe.initTexture(r);let s={g:new yt,falhou:!1},a=new Image;a.src=`${Is}desenho_porta.avif`,a.decode().then(()=>{n.globalCompositeOperation="multiply",n.drawImage(a,0,0,i,e/2),r.needsUpdate=!0,Qe.initTexture(r)}).catch(h=>{console.error(h),s.falhou=!0});let o=_t({chave:"papel-dobrado",soDepois:!0,side:Wt,texturas:{mC:{value:r},...Jn},extra:Bs,luzes:zs,limpo:"",ruina:"S.cor = (gl_FrontFacing ? texture2D(mC, uv).rgb : vec3(.67, .62, .51))*.30; S.rug = .95; S.n.xy = (vec2(texture(uRuido, p*9.).r, texture(uRuido, p*9. + .5).g) - .5)*(uv.y < .5 ? .03 : .30); if (uv.y < .5) S.n.y -= 2.; else if (!gl_FrontFacing) S.n.y += 2.;",depois:"if (vMetro.y > .5) brilho += S.cor*COR_QUARTO*uLuzQuarto.y*.10*smoothstep(.055, .012, vMundo.y);"}),c=(h,f,p=1)=>{let b=new kt(ho,uo,10,10).translate(0,p*uo/2,0),g=b.attributes.position,m=b.attributes.uv;for(let y=0;y<g.count;y++){let _=p*g.getY(y)/uo,T=g.getX(y)/ho;g.setZ(y,f*_*_*(1+.9*T)+p*(.0022*Math.sin(T*7+_*5)+.0011*Math.sin(T*19-_*13))*Math.min(1,_*3)),m.setY(y,h+(h?.5:-.5)*_+(h?0:.5))}b.computeVertexNormals();let v=new Ye(b,o);return v.castShadow=v.receiveShadow=!0,v},{g:l}=s,u=c(.5,-.014),d=c(0,.003,-1);return d.rotation.x=-Math.PI/2,d.position.y=.0055,u.position.y=.006,u.rotation.x=Vp,l.add(d,u),l.rotation.y=.1,Object.assign(s,{aba:u})}function Dw(){let i=0,e=1e9;for(let t=-.27;t<=.27;t+=.03){let n=Jn.uPedras.value.slice(0,-1).reduce((r,s)=>r+(s.y<.5?Math.max(0,ho/2+.03+s.z-Math.abs(s.x-nt.x-t)):0),Math.abs(t)*.02);n<e&&(e=n,i=t)}return nt.x+i}function Nw(i,e){let t=new ze,n=new ze().makeScale(0,0,0);for(let r of i)for(let s=0;s<r.count;s++){r.getMatrixAt(s,t);let[a,o,c]=[t.elements[12],t.elements[14],t.getMaxScaleOnAxis()/2];if(!(Math.abs(a-e)>ho/2+.02+c||o>.165+uo+.02+c)){r.setMatrixAt(s,n);for(let l of Jn.uPedras.value.slice(0,-1))Math.abs(l.y-o)<1e-5&&l.set(0,99,0,0)}}}function Cb({quarto:i,folha:e,pedras:t,alavanca:n},r){let s=Iw(),{g:a,aba:o}=s;a.position.set(Dw(),0,-.45),Nw(t,a.position.x),i.add(a);let c=(te,z,se,ue,Re=.1)=>({min:new P(te,se,0),max:new P(z,ue,Re),meio:new P((te+z)/2,(se+ue)/2,Re)}),l=nt.x-nt.m+.0775,u={porta:{...c(nt.x-.42,nt.x+.42,.03,nt.h-.03),rotulo:"bater",dito:"Bater na porta",em:[nt.x,nt.h+.25],perto:.12,longe:.6,faz:k},macaneta:{...c(l-.05,l+.15,.92,1.17),rotulo:"abrir",dito:"Tentar abrir a porta",em:[nt.x-nt.m-.26,1.11],perto:.03,longe:.16,faz:G},papel:{...c(a.position.x-.13,a.position.x+.13,0,.17),rotulo:"papel",dito:"Ver o papel",em:[a.position.x,-.06],perto:.06,longe:.4,faz:()=>{Mb(h),s.falhou&&jt.aviso("O desenho do papel n\xE3o carregou.")}}},d=document.querySelector(".objetos"),h={meio:new P(a.position.x,.085,.2),zoom:15,emPe:8,centro:!0,b:null,f:{id:"porta",titulo:"Desenho a l\xE1pis: uma menina no escuro e um menino no claro, cada um de um lado da mesma porta, com a m\xE3o encostada nela na mesma altura."}};for(let te of Object.values(u)){let z=document.createElement("button");z.type="button",z.className="objeto",z.hidden=!0,z.setAttribute("aria-label",te.dito),z.append(Object.assign(document.createElement("span"),{textContent:te.rotulo})),z.addEventListener("click",te.faz),z.addEventListener("focus",()=>{z.matches(":focus-visible")&&r(te)}),d.append(z),Object.assign(te,{b:z,luz:0})}h.b=u.papel.b;let f=[],p=0,b=[],g=!1,m=-9,v=0,y=0,_=0,T=0,S=0,x=420,M=0,C=!1,E=null,D=0,O=0;Eb();let L=(te,z)=>{f.push({t:p+te,faz:z}),m=Math.max(m,p+te+1.4)},U=()=>{f=[],g=!1,S=0},B=te=>{si||(y+=te)};function G(){U(),b=[],x=900,S=-.62,Si("aperta",{ganho:.5}),L(.34,()=>Si("sacode",{ganho:.42}));for(let z of[.44,.8,1.18])L(z,()=>B(.13));L(1.42,()=>{S=0,Si("solta",{ganho:.5})});let te=1.42+lo(2,3.6);L(te,()=>{x=26,S=-.6}),L(te+.72,()=>Si("aperta",{ganho:.42,ritmo:.92})),L(te+1.55,()=>Si("sacode",{ganho:.5,ritmo:.9,dentro:!0}));for(let z of[1.66,2.06,2.48])L(te+z,()=>B(-.08));L(te+3.1,()=>{x=34,S=0,Si("solta",{ganho:.36,ritmo:.92})})}function k(){(g||!b.length)&&(U(),b=[]),f=[],b.push(p),Si("batida",{ganho:lo(.48,.58)}),B(.045),v=1,L(1.25,$)}function $(){let te=b.length,z=lt(te>1?(b.at(-1)-b[0])/(te-1)*1.7:1,.62,1.3),se=lo(.7,1.3);g=!0;for(let ue=0;ue<te;ue++)L(se,()=>{Si("batida",{ganho:lo(.4,.48),ritmo:.9,dentro:!0}),B(-.05),M=1}),se+=z*lo(.93,1.07);L(se+.1,()=>{g=!1,b=[]}),C||L(se+lo(1.2,1.8),q)}function q(){if(!C){if(C=!0,si){a.position.z=.165,Si("raspa3",{ganho:.3});return}E=[[-.165,-.095,.5,.7],[-.095,.015,.65,.55],[.015,.165,1.05,.45]].map(([te,z,se,ue],Re)=>({a:te,b:z,dura:se,pausa:ue,nome:`raspa${Re+1}`,t:0}))}}function K(te){let z=E?.[0];if(z){z.t||Si(z.nome,{ganho:.3}),z.t+=te;let se=lt(z.t/z.dura);a.position.z=z.a+(z.b-z.a)*(1-(1-se)**2.4)*Rt(0,.12,se),z.t>z.dura+z.pausa&&(E.shift(),E.length||(E=null))}}function ce(te){let z=Lt.aberto===h,se=O;D=z?D+te:0,O=si?+z:lt(O+(z?D>.6?te/1.1:0:-te/.7)),!se&&O&&Si("dobra",{ganho:.2});let ue=a.position.z,Re=Vp+(Pw-Vp)*Rt(.03,.165,ue);o.rotation.x=Re+(Lw-Re)*Rt(0,1,O),Y0.set(a.position.x,ue+.002,ue>.02?ho/2:0,Math.max(.006,uo*Math.cos(o.rotation.x)))}function de(te,{x:z,meia:se,alvo:ue,paraTela:Re}){let xe=Math.abs(z-nt.x);if(!Lt.aberto){p+=te;for(let gt of f.filter(Me=>Me.t<=p).sort((Me,je)=>Me.t-je.t))f.includes(gt)&&(f.splice(f.indexOf(gt),1),gt.faz());K(te)}ce(te),rb(xe<4&&!Lt.aberto&&(p<m||!!E)),Rb(xe);for(let gt=0;gt<2;gt++)T+=((S-_)*x-T*(x>400?34:9))*te/2,_+=T*te/2;_=Math.max(_,-.62),y+=-y*Math.min(1,te*30),v=Nn(v,0,te,16),M=Nn(M,0,te,9),e.rotation.y=Nn(e.rotation.y,y*.06,te,60),n.rotation.z=_-(si?0:Math.abs(v)*.05*Math.abs(Math.sin(p*60)));let Ue=Math.hypot(Math.max(u.macaneta.min.x-ue.x,0,ue.x-u.macaneta.max.x),Math.max(u.macaneta.min.y-ue.y,0,ue.y-u.macaneta.max.y))<.05;for(let[gt,Me]of Object.entries(u)){let je=Me.max.x>z-se&&Me.min.x<z+se&&(gt!=="papel"||C&&!E),pt=Math.hypot(Math.max(Me.min.x-ue.x,0,ue.x-Me.max.x),Math.max(Me.min.y-ue.y,0,ue.y-Me.max.y)),Q=je?Me.b.matches(":focus-visible")?1:js?1-Rt(.35,1.1,xe):gt==="porta"&&Ue?0:1-Rt(Me.perto,Me.longe,pt):0;if(Me.luz=Nn(Me.luz,Q,te,7),Me.b.hidden===je&&(Me.b.hidden=!je),!je)continue;let[he,oe]=Re(Me.min.x,Me.max.y),[Ee,me]=Re(Me.max.x,Me.min.y),qe=Math.max(Ee-he,44),Ie=Math.max(me-oe,44),it=(he+Ee-qe)/2,ot=(oe+me-Ie)/2,[bt,N]=Re(...Me.em);Me.b.style.cssText=`transform: translate(${it.toFixed(1)}px, ${ot.toFixed(1)}px); width: ${qe.toFixed(0)}px; height: ${Ie.toFixed(0)}px; --luz: ${Me.luz.toFixed(3)}; --x: ${(bt-it).toFixed(1)}px; --y: ${(N-ot).toFixed(1)}px`}return{forca:1-.42*M,perto:xe<1?u.porta:null}}return{anda:de,teste:()=>({agora:+p.toFixed(2),angulo:+_.toFixed(3),quer:S,batidas:b.length,respondendo:g,agenda:f.length,chegou:C,z:+a.position.z.toFixed(3),x:a.position.x,aba:+o.rotation.x.toFixed(3),apaga:+M.toFixed(2)})}}var Pb={...$e,uCinza:{value:0},mLuz:{value:new ze},posL:{value:new P},corL:{value:new Oe},corLampada:{value:new Oe},cookie:{value:null}},ts=Pb,Bc,Lb;function Hp(i,e,{vert:t,frag:n,ordem:r,mistura:s=jr}){let a=new kt(1,1),o=new za,c=new Float32Array(i*3),l=new Float32Array(i*4);o.index=a.index,o.setAttribute("position",a.attributes.position),o.setAttribute("uv",a.attributes.uv);for(let h=0;h<i;h++)c.set(e(),h*3),l.set([ae(),ae(),ae(),ae()],h*4);o.setAttribute("lugar",new ni(c,3)),o.setAttribute("acaso",new ni(l,4)),o.instanceCount=i;let u=new $t({uniforms:Pb,transparent:!0,depthWrite:!1,blending:s,side:Wt,vertexShader:`${Jr}
attribute vec3 lugar; attribute vec4 acaso; uniform float uLente, uCinza; uniform vec2 uResolucao; varying vec2 q; varying vec4 s; varying float vida;
${t}`,fragmentShader:`${Jr}
varying vec2 q; varying vec4 s; varying float vida;
${n}`}),d=new Ye(o,u);return d.frustumCulled=!1,d.renderOrder=r,tt.add(d),d}function Fw({liso:i}){let e=new kt(1,1,7,7),t=new za,n=[];for(let a of["position","normal","uv"])t.setAttribute(a,e.attributes[a]);t.index=e.index;for(let a=Math.floor(wt/Zi)-1;a<=Ot/Zi+1;a++)for(let o=-1;o<=qt/Zi+2;o++)n.push(a,o);t.setAttribute("celula",new ni(new Float32Array(n),2)),t.instanceCount=n.length/2;let r=(a,o)=>`step(abs(c.x - ${a.x.toFixed(3)}), ${(a.m+o).toFixed(3)})*step(c.y, ${(a.h+o).toFixed(3)})`,s=_t({chave:"lasca",side:Wt,texturas:{lC:i.c,lN:i.n,lR:i.r},verticePars:`attribute vec2 celula; varying vec2 vId; varying float vGasto; varying float vSolto; varying float vBranco; vec2 resto; vec3 pF;
      mat3 gira(vec3 e, float a){ e = normalize(e); float c = cos(a), n = sin(a); return mat3(c) + (1. - c)*mat3(e*e.x, e*e.y, e*e.z) + n*mat3(0., e.z, -e.y, -e.z, 0., e.x, e.y, -e.x, 0.); }`,normalVert:`vec3 objectNormal;
      { vec2 c = centro(celula), h = h2(celula + 5.), k = h2(celula + 9.); vId = celula;
        float t = uAgora - instante(soltura(celula)), solta = .15 + 1.5*h.x*h.x, dura = 2.6 + 3.2*h.y, f = max(t - solta, 0.); vGasto = f/dura; vSolto = clamp(t/.5, 0., 2.);
        vec2 l = position.xy*TAM*2.7; resto = c + l;
        float an = (k.y - .5)*2.4, rolo = smoothstep(-.15, solta + .35, t)*step(0., t)*mix(.7, 2.9, k.x)*(1. + .05*sin(uTempo*17. + k.y*40.)), dobra = max(rolo, .02)/(TAM*1.5);
        vec2 e = vec2(sin(an), cos(an)), lado = vec2(e.y, -e.x); float s = dot(l, -e) + TAM*.55, r = max(s, 0.)*dobra, ao = s > 0. ? sin(r)/dobra : s;
        pF = vec3(lado*dot(l, lado) - e*(ao - TAM*.55), (1. - cos(r))/dobra); objectNormal = vec3(e*sin(r), cos(r));
        mat3 G = gira(vec3(h - .5, k.x - .35), f*(.35 + 1.5*k.y)); pF = G*pF*mix(1., .30 + .70*k.y*h.y, smoothstep(.2, 2.2, f)); objectNormal = G*objectNormal;
        float vaoF = ${r(Rn[1],0)}, vaoM = max(${r(Rn[0],0)}, ${r(Rn[2],0)}), moldura = max(max(${r(Rn[0],.085)}, ${r(Rn[1],.085)}), ${r(Rn[2],.085)});
        vBranco = moldura; float z = vaoF > 0. ? -.010 : vaoM > 0. ? -.042 : moldura > 0. ? .034 : c.y < .13 ? .021 : .005;
        float cai = step(.90, h.y), g = smoothstep(0., 1.2, f);
        vec3 ar = (texture(uRuido, vec3(c*.23, uTempo*.035)).rgb - .5)*vec3(1.5, .7, .9) + (texture(uRuido, vec3(c*.9, uTempo*.09)).gbr - .5)*.45;
        pF += vec3(c, z) + ar*f*g*.55 + vec3(0., mix(.16 + .34*k.x, -.75*f*.6, cai)*f*g, (.05 + .17*h.x)*f);
        pF.y = max(pF.y, .012);
        if (t < 0. || vGasto > 1. || c.y > ${qt.toFixed(2)}) pF = vec3(0., -60., 0.); }`,vertice:"transformed = pF; vMetro = resto;",extra:"varying vec2 vId; varying float vSolto; varying float vGasto; varying float vBranco;",limpo:`if (vBranco > .5) { S.cor = vec3(.52, .53, .53); S.rug = .5; } else { ${lp} }`,ruina:"",fases:`{ vec2 id; float bd; escama(vMetro, id, bd); if (distance(id, vId) > .5) discard;
      float g = texture(uRuido, vec3(vMetro*5., .6)).r*.6 + texture(uRuido, vec3(vMetro*17., .2)).g*.4;
      if (g < vGasto*1.15 - .28 || bd < (.001 + .008*g)*min(vGasto*5., 1.)) discard;
      S = limpo(vMetro, vMundo); adoece(S, vec3(vMetro, 0.), max(campo(vec3(vMetro, 0.)) - soltura(id), 0.), id, 1., 1. - .8*smoothstep(0., .06, vGasto + .05*vSolto));
      if (!gl_FrontFacing) S.cor = vec3(.20, .195, .185)*(.55 + .7*g);
      S.cor = mix(S.cor, vec3(.030, .029, .028), smoothstep(.04, .62, vGasto + (g - .5)*.5)); S.cor *= 1. - .5*smoothstep(.12, .0, g - vGasto*1.15 + .28); S.rug = mix(S.rug, .95, min(vGasto*3., 1.)); }`});Bc=new Ye(t,s),Bc.frustumCulled=!1,Bc.receiveShadow=!0,tt.add(Bc)}function Ib(i){Fw(i),Lb=Hp(xt?200:460,()=>ae()<.85?[ae(-6,8.2),ae(.1,qt),.1]:[ae(-6,8.2),.05,ae(.2,2.2)],{ordem:4,vert:`
    void main(){ q = uv; s = acaso; float dura = 3.4 + 4.*acaso.x, t = uAgora - instante(campo(lugar)) - .1 - .6*acaso.w, k = clamp(t/dura, 0., 1.); vida = k;
      vec3 c = lugar + vec3((acaso.z - .5)*.22*t, .30*t*(1. - .3*k), .05 + (.05 + .12*acaso.w)*t);
      float tam = (.25 + 1.2*sqrt(k))*(.7 + .6*acaso.y), an = acaso.z*6.28 + t*(acaso.x - .5)*.3; vec2 g = mat2(cos(an), sin(an), -sin(an), cos(an))*position.xy*tam*step(0., t)*step(k, .999);
      vec4 v = viewMatrix*vec4(c, 1.); v.xy += g; gl_Position = projectionMatrix*v; }`,frag:`void main(){ vec2 p = q - .5; float b = texture(uRuido, vec3(q*.42 + s.xy*5., s.z + uTempo*.02)).r, m = texture(uRuido, vec3(q*1.25 + s.zw*5., uTempo*.04)).g;
      gl_FragColor = vec4(vec3(.0016, .0014, .0013), smoothstep(.5, .08, length(p))*smoothstep(.34, .80, b*.68 + m*.40)*smoothstep(0., .15, vida)*pow(1. - vida, 1.3)*.50); }`}),Hp(xt?260:900,()=>[ae(-6,8.2),ae(0,3.2),.15+4*ae()**1.3],{ordem:6,vert:`uniform mat4 mLuz; uniform vec3 posL, corL, corLampada; uniform sampler2D cookie; varying vec3 luz;
    void main(){ q = uv - .5; s = acaso; vida = 0.; vec3 c = lugar; c.x += 14.2*floor((cameraPosition.x - lugar.x)/14.2 + .5); c.y = mod(lugar.y - uTempo*(.05 + .07*acaso.x), 3.2); c += (texture(uRuido, vec3(lugar.xz*.2, uTempo*.03 + acaso.w)).rgb - .5)*vec3(.9, 0., .7);
      vec4 l = mLuz*vec4(c, 1.); l.xyz /= l.w; float d = distance(c, posL), dentro = step(0., l.w)*step(abs(l.x - .5), .5)*step(abs(l.y - .5), .5), e = distance(c, uPosLampada);
      luz = corL*textureLod(cookie, l.xy, 2.).rgb*dentro/(d*d + .3)*1.6 + corLampada*1.6/(e*e + .08);
      float an = acaso.y*6.28 + uTempo*(acaso.z - .5)*2.4, r = .0030 + .0055*acaso.x*acaso.x; vec2 g = mat2(cos(an), sin(an), -sin(an), cos(an))*(position.xy*vec2(1., .35 + .6*abs(sin(uTempo*(.6 + acaso.w) + acaso.x*9.))))*r*2.*step(.001, uCinza);
      vec4 v = viewMatrix*vec4(c, 1.); v.xy += g; vida = uCinza*smoothstep(0., .25, c.y)*smoothstep(3.2, 2.7, c.y); gl_Position = projectionMatrix*v; }`,frag:"varying vec3 luz; void main(){ float b = texture(uRuido, vec3(q*.35 + s.xy*6., s.z)).r; if (length(q) > .22 + .5*(b - .25)) discard; gl_FragColor = vec4(luz*.32 + .0006, vida*.9); }"}),Hp(xt?400:1200,()=>[ae(-6,8.2),ae(.05,3.1),.12+5*ae()],{ordem:7,mistura:cc,vert:`uniform mat4 mLuz; uniform vec3 posL, corL, corLampada; uniform sampler2D cookie; varying vec3 luz;
    void main(){ q = uv - .5; s = acaso; vida = 0.; vec3 c = lugar + vec3(14.2*floor((cameraPosition.x - lugar.x)/14.2 + .5), 0., 0.) + (texture(uRuido, lugar*.17 + uTempo*.011).rgb - .5)*1.1 + (texture(uRuido, lugar*.6 + uTempo*.02).gbr - .5)*.22;
      vec4 l = mLuz*vec4(c, 1.); l.xyz /= l.w; float d = distance(c, posL), dentro = step(0., l.w)*step(abs(l.x - .5), .5)*step(abs(l.y - .5), .5);
      luz = corL*textureLod(cookie, l.xy, 2.).rgb*dentro/(d*d + .3); float e = distance(c, uPosLampada); luz += corLampada/(e*e + .05);
      vec4 v = viewMatrix*vec4(c, 1.), a = projectionMatrix*v; float r = .0014*(.6 + 1.7*acaso.x*acaso.x), px = r*uResolucao.y/-v.z*uLente, m = max(px, .9); luz *= min(1., px*px/(m*m))*smoothstep(.3, .9, -v.z);
      a.xy += position.xy*m*2.6/uResolucao*a.w*2.; gl_Position = a; }`,frag:"varying vec3 luz; void main(){ gl_FragColor = vec4(luz*smoothstep(.5, .1, length(q)), 1.); }"})}var fo=i=>{Bc.visible=Lb.visible=i};var rs=document.body,or=innerWidth<innerHeight?0:Qi[0],Mh=Math.min(devicePixelRatio,xt?1.25:1.5);function Uw(){let i=Object.assign(document.createElement("canvas"),{width:512,height:512}),e=i.getContext("2d"),t=e.createRadialGradient(256,256,0,256,256,250);[[0,"#fff"],[.1,"#fdfdfd"],[.24,"#b9b9b9"],[.36,"#7d7d7d"],[.46,"#6e6e6e"],[.54,"#474747"],[.72,"#1d1d1d"],[.88,"#0a0a0a"],[1,"#000"]].forEach(([r,s])=>t.addColorStop(r,s)),e.fillStyle="#000",e.fillRect(0,0,512,512),e.fillStyle=t,e.fillRect(0,0,512,512),e.globalCompositeOperation="multiply";for(let r=0;r<26;r++)e.strokeStyle=`rgba(${r%2?"255,255,255":"120,120,120"},.07)`,e.lineWidth=2+r%5,e.beginPath(),e.ellipse(256+r%7-3,256+r%5-2,14+r*8.6,14+r*8.3,r,0,7),e.stroke();let n=new qi(i);return n.colorSpace=Ft,n.generateMipmaps=!0,n.minFilter=un,n}var Zp=(i,e,t,n,r,s=1)=>(i.castShadow=!0,i.shadow.mapSize.set(e,e),i.shadow.camera.near=t,i.shadow.camera.far=n,i.shadow.bias=r,i.shadow.normalBias=.006,i.shadow.radius=s,i),mn=Zp(new Ss(16761466,0,0,2),xt?512:1024,.04,9,-.002,3),_n=Zp(new qr(16770758,0,0,.165,.3,2),xt?1024:2048,2,16,-35e-5,2);_n.map=Uw();var bn=Zp(new qr(8363204,0,0,.6,.8,2),512,.3,6,-.001,3);tt.add(mn,_n,_n.target,bn,bn.target);function Sh(i){mn.visible=_n.visible=bn.visible=i}var Db=-1,Ah=-1;function zb(i){let e=i>(io[0]+io[1])/2?1:0,t=i>5.6?1:0;e!==Db&&(Db=e,mn.position.set(io[e],2.4,.17),$e.uPosLampada.value.copy(mn.position),mn.shadow.needsUpdate=!0),t!==Ah&&(Ah=t,bn.color.set(t?16734758:8363204),bn.angle=t?.75:.6,bn.shadow.needsUpdate=!0,t?(bn.position.set(ci.x-.25,2.25,-1.05),bn.target.position.set(ci.x+.1,.55,1.4)):(bn.position.set(1.4,2.7,-3.3),bn.target.position.set(-.5,.3,-1.6)))}var Ow=1.6,Bw=9.5,zw=4.8,sr,Ys=[],Yp,ss=null,Nb=!1,Eh=0,Jp=0,Dr=new ee(.1,.1),po=new ee(.1,.1),Rh=new ac,kw=new kn(new P(0,0,1),-.1),Js=new P,ns=new P(0,1.3,0),Cn=0,zn=0,zc=0,Hc=4.2,kc=0,yh=!1,Zs=null,Fb=.35,mo=8.5,Gc=1.5,Gw=1.35,Ti=[0,0],ar=3,$s=0,is=null,Th,Qp,wh=!1,Wp=0,Ub=16,Vw=10;function Hw(i){let e=Cn-zn,t=Math.sign(e)*Math.min(Hc,Math.sqrt(2*Vw*Math.abs(e)));if(zc+=lt(t-zc,-Ub*i,Ub*i),Math.abs(e)<.002&&Math.abs(zc)<.15){if(zn=Cn,zc=0,Zs){let n=Zs;Zs=null,n()}}else zn+=zc*i}function kb(i){Lt.aberto||(Zs=null,Hc=4.2,i*(Cn-zn)<0&&(Cn=zn),Cn=lt(lt(Cn+i,zn-1.6,zn+1.6),...Ti))}function Ob(i,e){let t=lt(i.meio.x-or,...Ti);Hc=Math.max(4.2,Math.abs(t-zn)/2.6),Cn=t,Zs=e??null}var Nr=new P;function Gb(){ft.updateProjectionMatrix();let i=ft.projectionMatrix.elements;if(i[9]=(Gw-Gc)*i[5]/mo,$s>0&&is){let e=Rt(0,1,$s),t=ft.aspect<1?is.emPe??1.15+(is.zoom-1)*.62:is.zoom,n=1+(t-1)*e;Nr.copy(is.meio).applyMatrix4(ft.matrixWorldInverse).applyMatrix4(ft.projectionMatrix);let{centro:r}=is,s=e*((r||ft.aspect<1?0:-.46)-n*Nr.x),a=e*((r?.08:ft.aspect<1?.52:.02)-n*Nr.y);for(let o=0;o<16;o+=4)i[o]=n*i[o]+s*i[o+3],i[o+1]=n*i[o+1]+a*i[o+3]}ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),$e.uLente.value=i[5]/2}var Bb=(i,e)=>(Nr.set(i,e,.1).project(ft),[(Nr.x+1)/2*innerWidth,(1-Nr.y)/2*innerHeight]);function em(){let i=innerWidth,e=innerHeight,t=i<e?4.1:3.7;ft.aspect=i/e,ft.fov=2*Math.atan(t/2/mo)*180/Math.PI,ar=t*ft.aspect/2,Ti[0]=Math.max(wt+Math.min(ar,6),-2.6)-or,Vb(),Gb(),Cn=lt(Cn,...Ti),zn=lt(zn,...Ti),X0(i,e,Mh),kp()}function Vb(){let i=Ot-Math.min(ar,7)-or,e=(wh?Math.min(gf,An-ar):Math.min(Qi[1],zt-ar))-or,t=$e.uFase.value===2?1e9:$e.uFrente.value;Ti[1]=t>Math.abs(Ot-$e.uOrigem.value.x)+2?e:Math.max(i,0)}function Hb(i,e){ss!==null||!rs.classList.contains("pronta")||(Dr.set(i/innerWidth*2-1,1-e/innerHeight*2),Rh.setFromCamera(Dr,ft),Rh.ray.intersectPlane(new kn(new P(0,0,1),0),Js)&&($e.uOrigem.value.set(Js.x,lt(Js.y,.15,3),0),fo(!0),ss=performance.now(),rs.classList.add("dentro"),gh()))}var Ks=.85,qp=si?{luminarias:[[.4,0,2.2]],arandela:[[2.4,0,1.6]],lanterna:[[0,1,.8]]}:{luminarias:[[.42,.7,.02],[.5,1,.12],[1.18,.1,.015],[1.33,.82,.03],[1.4,.45,.05],[1.52,.8,.3],[2.22,.04,.015],[2.52,1.2,.02],[2.58,.16,.1],[2.78,.07,.05],[2.95,0,.45]],arandela:[[1.18,.8,.03],[1.33,1,.15],[2.22,.55,.04],[2.52,.85,.2],[2.95,1.75,.85],[3.86,.25,.03],[3.93,.5,.03],[3.97,.015,.13]],lanterna:[[0,.45,.02],[.06,0,.05],[.42,.22,.02],[.5,.05,.06],[.72,1,.16]]},Xp=(i,e,t)=>i.reduce((n,[r,s,a])=>t<r?n:n+(s-n)*Rt(r,r+a,t),e);function Ww(i){let e=Math.sin(i*1.7)*Math.sin(i*2.9+1.3),t=Math.sin(i*31)*Math.sin(i*17.3);return e>.62?.35+.3*t:e<-.86?.12:.9+.08*t}function Wb(i,e){$e.uTempo.value=i;let t=ri("t"),n=t!==null?t:ss===null?-1:(performance.now()-ss)/1e3-Fb,r=n>=-Fb&&ss!==null;$e.uAgora.value=n,$e.uFrente.value=r?F0(Math.max(n,0)):-9,$e.uFase.value=r?n>U0?2:1:0,Sh(r&&n>xn+.15),$e.uFase.value===2&&!Nb&&(Nb=!0,fo(!1),mn.shadow.needsUpdate=!0),r&&n>xn+.15&&!yh&&(yh=!0,sr.depois.forEach(_=>{_.visible=!0}),mn.shadow.needsUpdate=bn.shadow.needsUpdate=!0);for(let _ of Ys)_.raiz.visible=yh&&Uc(_.f);!wh&&yh&&!Lt.aberto&&xb()&&(wh=!0,Th.revela()),Vb();let s=r&&n>xn&&n<xn+Ks,a=r&&n>=xn+Ks,o=r?Rt(xn+.5,xn+2.6,n):0,c=!r||a?1:s?0:Xp(qp.luminarias,1,n),l=a?Rt(xn+Ks+.7,xn+Ks+2,n):0;$e.uAcesa.value=a?Rt(xn+Ks+1.5,xn+Ks+1.75,n):0,Us.canto.value=mn.visible?.9:.3;let u=a?(si?.9:Ww(i))*.7*Rt(xn+1.9,xn+3.2,n):s?.015*(1-Rt(xn,xn+.5,n)):r?Xp(qp.arandela,1,n):1;tt.environmentIntensity=mn.visible?.045*(.05+.95*l):.012*(.15+.6*c+.25*Math.min(u,1)),mn.visible?$e.uAssada.value.set(0,0):$e.uAssada.value.set(Ow*c,Bw*u),$e.uLampada.value=u,mn.intensity=3*u*(1-o*.55),mn.color.setRGB(1,.62-.1*o,.32-.13*o);let d=a?Xp(qp.lanterna,0,n-xn-Ks):0;_n.intensity=1250*d,bn.intensity=l*(Ah?26:7),Us.ruinaG.value=a?1:0,Us.exposicao.value=1+.2*o,ts.uCinza.value=o,Hw(e),Lt.aberto&&(is=Lt.aberto),$s=lt($s+(Lt.aberto?1:-1)*e/(si?.01:1.15)),ft.position.set(or+zn,Gc,mo),ft.rotation.set(0,0,0),ft.updateMatrixWorld(),Gb();let h=ft.position.x;zb(h),po.x=Nn(po.x,Dr.x,e,9),po.y=Nn(po.y,Dr.y,e,9),Lt.aberto?(Js.set(Lt.aberto.meio.x,Lt.aberto.meio.y,.1),ns.lerp(Js,1-Math.exp(-5*e))):$s===0&&(Rh.setFromCamera(po,ft),Rh.ray.intersectPlane(kw,Js)&&ns.copy(Js));let f=is?.centro?Rt(0,1,$s):0;_n.position.set(h+.75+1.45*f,Gc-.45-.5*f,mo-.4),yf.value.set(..._n.position,f),_n.target.position.copy(ns);let p=1-lt(Math.abs(ns.x+.2)/1.1),b=o*(.16+.95*Rt(.1,.9,p)*Rt(9,11,n)),g=kc;kc=Nn(kc,b,e,1.5),sr.folhas[0].rotation.y=-kc*1.15,sr.folhas[1].rotation.y=o*.035,Math.abs(kc-g)>1e-4&&h<6&&(mn.shadow.needsUpdate=bn.shadow.needsUpdate=!0),!si&&sr.helice&&(sr.helice.rotation.z-=e*1.15,Ah&&Math.abs(h-ci.x)<ar+2&&(bn.shadow.needsUpdate=!0));let m=Ys.find(_=>_.f.id==="espelho");m&&(xp.value=Nn(xp.value,Math.hypot(ns.x-m.meio.x,ns.y-m.meio.y)<.8?1:0,e,.9)),ob(e,{x:h,vai:or+Cn,meia:ar,ocupado:qb},si);let y=_b(e,{x:h,meia:ar,alvo:ns,ruina:r&&n>xn+2,paraTela:Bb,fracao:lt((h-Qi[0])/(Qi[1]-Qi[0]))});if(wh){let _=Qp.anda(e,{x:h,meia:ar,alvo:ns,paraTela:Bb});y??=_.perto,Wp=lt(Wp+e/3),Jn.uLuzQuarto.value.y=zw*Rt(0,1,Wp)*l*_.forca}js&&!Ui&&y&&!Lt.aberto&&(Nr.copy(y.meio).project(ft),Dr.set(Nr.x,Nr.y)),ts.mLuz.value.copy(_n.shadow.matrix),ts.posL.value.copy(_n.position),ts.corL.value.copy(_n.color).multiplyScalar(_n.intensity*.04),ts.corLampada.value.copy(mn.color).multiplyScalar(mn.intensity*.05),ts.cookie.value=_n.map,Us.escuro.value=1-Rt(0,.9,i-Jp)}var qb=[],$p=()=>K0({lanterna:_n,lampada:mn,escondidos:[Yp]});ri("mede")!==null&&(window.obj={cena:tt,lanterna:_n,u:$e,particulas:ts,final:Us,camera:ft,fundo:bn,estado:Lt,busca:Ic,porta:()=>Qp.teste(),faixa:cb,escrevePagina:eh,escreveVerso:th,apagaEscrita:tr,objetos:()=>Ys,vai:i=>{Cn=zn=lt(i-or,...Ti)},onde:()=>({x:or+zn,limites:Ti,foco:$s})},window.mede=(i=200)=>{let e=Qe.getContext(),t=new Uint8Array(4),n=()=>{Qe.setRenderTarget(null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t)};for(let s=0;s<60;s++)$p();n();let r=performance.now();for(let s=0;s<i;s++)$p();return n(),+((performance.now()-r)/i).toFixed(2)});var jp=0,Kp=0;function qw(i){jp++,i>.0215&&Kp++,!(jp<90)&&(Kp>40&&Mh>.6&&(Mh=Math.max(.6,Mh*.82),em()),jp=Kp=0)}function Xb(i){requestAnimationFrame(Xb);let e=Math.min((i-Eh)/1e3,.05);Eh=i,rs.classList.contains("dentro")&&qw(e),Wb(i/1e3,e),$p()}addEventListener("resize",em);mf.addEventListener("webglcontextlost",()=>avisa("A placa de v\xEDdeo interrompeu a cena. Recarregue a p\xE1gina."));var Ui=null;addEventListener("pointermove",i=>{ri("mx")===null&&i.pointerType!=="touch"&&Dr.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2)});addEventListener("wheel",i=>kb((i.deltaY+i.deltaX)*(i.deltaMode?33:1)*.0085),{passive:!0});var jb=i=>!Lt.aberto&&!i.target.closest?.(".lampada");addEventListener("touchstart",i=>{let[e]=i.touches;!jb(i)||i.touches.length>1||(Ui={x:e.clientX},Dr.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2))},{passive:!0});function Kb(i){Lt.aberto||(Zs=null,Hc=6,Cn=lt(Cn-(i-Ui.x)*4.1/innerHeight*1.35,...Ti)),Ui.x=i}addEventListener("touchmove",i=>{Ui&&Kb(i.touches[0].clientX)},{passive:!0});for(let i of["touchend","touchcancel"])addEventListener(i,()=>{Ui=null},{passive:!0});var Xw=5,Vc=!1,Yb=()=>{Ui=null,rs.classList.remove("arrastando")};addEventListener("pointerdown",i=>{Vc=!1,i.pointerType==="mouse"&&i.button===0&&ss!==null&&jb(i)&&!i.target.closest?.("button:not(.objeto)")&&(Ui={x:i.clientX})});addEventListener("pointermove",i=>{if(!(!Ui||i.pointerType!=="mouse")){if(!(i.buttons&1))return Yb();if(!Vc){if(Math.abs(i.clientX-Ui.x)<Xw)return;Vc=!0,rs.classList.add("arrastando"),Ui.x=i.clientX}Kb(i.clientX)}});for(let i of["pointerup","pointercancel"])addEventListener(i,e=>{e.pointerType==="mouse"&&Yb()});addEventListener("click",i=>{Vc&&i.detail&&(i.preventDefault(),i.stopPropagation()),Vc=!1},!0);document.querySelector(".convite").addEventListener("click",i=>{i.stopPropagation(),Hb(i.detail?i.clientX:innerWidth/2,i.detail?i.clientY:innerHeight/2)});addEventListener("click",i=>{i.target.closest?.("button")||Hb(i.clientX,i.clientY)});addEventListener("keydown",i=>{if(ss===null||Lt.aberto||i.ctrlKey||i.altKey||i.metaKey)return;let e={ArrowRight:1.2,ArrowDown:1.2,ArrowLeft:-1.2,ArrowUp:-1.2,PageDown:1.6,PageUp:-1.6}[i.key];e?(i.preventDefault(),kb(e)):(i.key==="Home"||i.key==="End")&&(i.preventDefault(),Zs=null,Cn=i.key==="Home"?Math.max(0,Ti[0]):Ti[1],Hc=Math.max(4.2,Math.abs(Cn-zn)/3))});js&&(document.querySelector(".convite").textContent="toque para entrar",document.querySelector(".dica").textContent="arraste para percorrer");async function jw(){let i=await fetch(new URL("./fragmentos.json",import.meta.url));if(!i.ok)throw new Error(`erro ${i.status}`);return((await i.json()).fragmentos??[]).sort((e,t)=>e.at-t.at)}try{let e=Object.fromEntries(Object.entries({liso:"painted_plaster_wall",peel:"peeling_painted_wall",reboco:"damaged_plaster",mofo:"worn_mossy_plasterwall",piso:"concrete_floor_worn_001",pisoRuim:"concrete_floor_damaged_01",ferro:"rusty_metal_04",ferrugem:"rust_coarse_01",lenho:"wood_peeling_paint_weathered"}).map(([u,d])=>[u,k0(d)])),[t]=await Promise.all([new Xu().loadAsync(`${Is}ambiente.hdr`),Qr(["industrial_caged_sconce"]),z0(),e.liso.abre(),e.piso.abre(),e.lenho.abre("n")]),n=Promise.all([jw().catch(u=>(console.error(u),oo("Os textos n\xE3o carregaram. O corredor abre sem eles; recarregue a p\xE1gina para tentar de novo."),[])).then(async u=>(await Hx(u).catch(()=>{}),u)),Promise.all(Object.values(e).map(u=>u.abre())),dp(),rx()]);n.catch(()=>{}),t.mapping=Es,tt.environment=new Xa(Qe).fromEquirectangular(t).texture,t.dispose();let r=[up(e,0)];Yp=Ax(e,$a),sr=await Dx(e),cx(tt.children),em(),ft.position.set(or,Gc,mo),ft.updateMatrixWorld(),Sh(!1),await Qe.compileAsync(tt,ft),Eh=performance.now(),Jp=Eh/1e3,rs.classList.add("visivel"),requestAnimationFrame(Xb);let s=()=>Ef(()=>{for(let u of[!0,!1])Sh(u),Qe.compile(tt,ft)});for(let u=0;u<3;u++)await er();s();let[a,o]=await n;for(let u of o.flat())Qe.initTexture(u),await er();O0(),await er();for(let u of cp.keys())u&&r.push(up(e,u)),r[u].assa(),await er();await Nx(sr,e),await er(),Ys=await Wx(a,e,sr.modelo),await er(),Ib(e),fo(!1),Th=Fx(sr),await er(),bb(Ys,Ob),Qp=Cb(Th,Ob),qb=[...Lx,[ci.x-ci.m-.1,ci.x+ci.m+.1,ci.de-.1,ci.h+.1],...[...Rn,...Hs,nt].map(u=>[u.x-u.m-.12,u.x+u.m+.12,0,u.h+(u===nt?.3:.12)]),...Ys.map(({alcance:{min:u,max:d}})=>[u.x-.06,d.x+.06,u.y-.06,d.y+.06])];for(let u of[mn,bn])u.shadow.autoUpdate=!1;for(s();!Qe.info.programs.every(u=>u.isReady());)await er();let c=u=>{for(let d of[Th.quarto,...sr.depois,...Ys.map(h=>h.raiz)])d.visible=u;fo(u)},l=async(u,d,h)=>{Ef(()=>{c(!0),$e.uFase.value=d,Sh(h),ft.position.set(u,Gc,mo),ft.updateMatrixWorld(),_n.position.set(u+.7,1,8),_n.target.position.set(u,1.3,0),zb(u);for(let f of[mn,bn])f.shadow.needsUpdate=!0;j0([Yp]),c(!1)}),await er()};for(let u=gf;u>0;u-=Math.max(ar*1.6,2.5))await l(u,2,!0);for(let[u,d]of[[2,!0],[1,!0],[1,!1],[0,!1]])await l(0,u,d);lx();for(let u of[mn,bn])u.shadow.needsUpdate=!0;ri("t")!==null&&($e.uFase.value=2,$e.uOrigem.value.set(0,1.1,0),fo(!0),ss=0,rs.classList.add("dentro"),Jp=-9,Wb(0,0)),ri("x")!==null&&(Cn=zn=lt(ri("x")-or,...Ti)),ri("mx")!==null&&(Dr.set(ri("mx"),ri("my")??0),po.copy(Dr)),rs.classList.add("pronta"),window.abriu=Math.round(performance.now())}catch(i){console.error(i);let e=/[\w-]+\.(?:glb|hdr|avif)/.exec(i.message??i.target?.src??"")?.[0];avisa(e?`O arquivo ${e}, que faz parte da cena, n\xE3o carregou. Verifique a conex\xE3o e recarregue a p\xE1gina.`:`A cena parou por um erro ao abrir: ${i.message}`)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
