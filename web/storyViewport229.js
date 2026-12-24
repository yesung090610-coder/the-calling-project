var FS=Object.freeze([26,4,13,5,28]);var kS=Object.freeze([26,4,13,5,28]);function bd(i){if(typeof i!="function")throw new TypeError("A fixture receiver is required");let e,t=!1,n=0,s=new Map,r=({data:l})=>{t||!l||!s.has(l.id)||(clearTimeout(s.get(l.id)),s.delete(l.id),l.type==="fallback"&&l.reason==="kernel-unavailable"&&a(),i(l))},o=(l,u)=>{t||(a(),i({id:l,type:"fallback",reason:u}))};function a(){if(!t){t=!0;for(let l of s.values())clearTimeout(l);s.clear(),e?.removeEventListener("message",r),e?.terminate()}}try{e=new Worker(new URL("./edenStoryWorker229.js?v=229",import.meta.url),{type:"module",name:"EdenStoryFixture229"}),e.addEventListener("message",r),e.addEventListener("error",l=>{l.preventDefault(),o(s.keys().next().value??0,"worker-unavailable")}),e.addEventListener("messageerror",()=>o(s.keys().next().value??0,"worker-protocol"))}catch{queueMicrotask(()=>o(0,"worker-unavailable"))}function c(l){if(t||!e||!l||typeof l!="object")return null;let u=l.id??n+1;if(!Number.isSafeInteger(u)||u<=n||u>Number.MAX_SAFE_INTEGER)return null;n=u,s.set(u,setTimeout(()=>o(u,"worker-timeout"),8e3));try{e.postMessage({...l,id:u})}catch{return o(u,"worker-protocol"),null}return u}return{send:c,close:a}}var mr=Object.freeze([26,4,13,5,28]),HS=Object.freeze(Array.from({length:10},(i,e)=>e+1)),Wo=(i,e,t)=>Number.isInteger(i)&&i>=e&&i<=t;function Sd(i){if(!i||i.fixture!==!0||!Wo(i.stage,1,10)||!Wo(i.wave,1,3)||!["active","win","defeat"].includes(i.status)||!Array.isArray(i.allies)||i.allies.length!==5||!Array.isArray(i.enemies)||i.enemies.length!==6)return!1;let e=n=>n&&Number.isFinite(n.hp)&&Number.isFinite(n.maxHp)&&n.maxHp>0&&n.hp>=0&&n.hp<=n.maxHp;if(!i.allies.some(n=>n?.id!=null)||i.allies.some((n,s)=>!n||n.slot!==s||!Array.isArray(n.skills)||(n.id===null?!n.empty||n.hp!==0||n.maxHp!==0||n.canAct:!e(n)||!mr.includes(n.id)))||new Set(i.allies.filter(n=>n.id!==null).map(n=>n.id)).size!==i.allies.filter(n=>n.id!==null).length||i.enemies.some(n=>!e(n)||!Wo(n.id,0,6)||!Wo(n.slot,0,5)||!["bramble","vine","thistle","venom","boss"].includes(n.kind))||new Set(i.enemies.map(n=>n.id)).size!==6||new Set(i.enemies.map(n=>n.slot)).size!==6)return!1;let t=i.enemies.filter(n=>n.kind==="boss");return i.stage===10&&i.wave===3?t.length===1&&t[0].id===0:t.length===0}function wd({connect:i,render:e,onState:t=()=>{},onBusy:n=()=>{},onError:s=()=>{},allowStage:r=()=>!0}){let o=null,a=0,c=0,l=!1,u=!1,h=null,f=0;function d(){n(c!==0||u)}function g(p){l||(l=!0,f++,c=0,u=!1,o?.close(),e.cancel?.(),s(p),d())}async function y(p){if(l||!p)return;if(p.type==="fallback"&&(p.id===0||p.id===c)){g(p.reason);return}if(!c||p.id!==c)return;if(c=0,p.type==="rejected"){s(p.reason,!1),d();return}if(!Sd(p.state)){g("invalid-snapshot");return}let M=f;u=!0,d();try{if(p.type==="turn"){if(!Sd(p.before)||p.before.stage!==h?.stage||p.before.wave!==h?.wave||p.before.turn!==h?.turn||!p.event)throw Error("out-of-sequence");await e.play(p.before,p.event,p.state)}else if(p.type!=="state")throw Error("unknown-message");if(l||M!==f||(await e.apply(p.state),l||M!==f))return;h=p.state,u=!1,t(h),d()}catch(v){l||g(v.message||"render-unavailable")}}function m(p,M={}){if(l||c||u||!o||p==="init"&&(!r(M.stage)||h)||p==="next"&&(!h?.next||!r(h.next))||p==="retry"&&h?.status!=="defeat"||p==="aim"&&!h?.enemies.some(v=>v.id===M.target&&v.canAim))return!1;if(p==="cast"||p==="autoStep"){let v=h?.allies[h.actor];if(!v?.canAct||h.status!=="active"||p==="cast"&&(M.actor!==v.slot||!Wo(M.skill,0,3)||M.pair!=null&&!h.combos.some(x=>x.index===M.pair&&x.actor===v.slot)||M.pair==null&&M.skill>0&&!v.skills[M.skill-1]?.canUse))return!1}return c=++a,d(),o.send({id:c,type:p,...M})==null?(g("worker-unavailable"),!1):!0}return o=i(y),{request:m,busy:()=>!!c||u,state:()=>h,dispose(){l||(l=!0,f++,o?.send({id:++a,type:"exit"}),o?.close(),e.cancel?.(),u=!1,c=0)}}}var Cg=0,Ad=1,Pg=2;var Xp=1,Kh=2,bs=3,Di=0,pi=1,at=2,er=0,ho=1,Tr=2,Td=3,Ed=4,Ig=5,Sr=100,Lg=101,Dg=102,Ug=103,Ng=104,Fg=200,Og=201,zg=202,Bg=203,Cu=204,Pu=205,kg=206,Vg=207,Hg=208,Gg=209,Wg=210,qg=211,Xg=212,Yg=213,jg=214,Iu=0,Lu=1,Du=2,go=3,Uu=4,Nu=5,Fu=6,Ou=7,hl=0,Zg=1,Jg=2,tr=0,Kg=1,Qg=2,$g=3,e1=4,t1=5,n1=6,i1=7,Rd="attached",s1="detached",Yp=300,xo=301,yo=302,zu=303,Bu=304,fl=306,Ui=1e3,ws=1001,Er=1002,ti=1003,Qh=1004;var oo=1005;var kn=1006,ta=1007;var hi=1008;var Es=1009,jp=1010,Zp=1011,ca=1012,$h=1013,Rr=1014,Ji=1015,Sa=1016,ef=1017,tf=1018,vo=1020,Jp=35902,Kp=1021,Qp=1022,Zn=1023,$p=1024,em=1025,fo=1026,Mo=1027,nf=1028,sf=1029,tm=1030,rf=1031;var of=1033,Cc=33776,Pc=33777,Ic=33778,Lc=33779,ku=35840,Vu=35841,Hu=35842,Gu=35843,Wu=36196,qu=37492,Xu=37496,Yu=37808,ju=37809,Zu=37810,Ju=37811,Ku=37812,Qu=37813,$u=37814,eh=37815,th=37816,nh=37817,ih=37818,sh=37819,rh=37820,oh=37821,Dc=36492,ah=36494,ch=36495,nm=36283,lh=36284,uh=36285,hh=36286,r1=2200,o1=2201,a1=2202,_o=2300,bo=2301,jl=2302,ao=2400,co=2401,Uc=2402,af=2500,c1=2501,im=0,dl=1,wa=2,l1=3200,u1=3201;var Aa=0,h1=1,Qs="",ln="srgb",ri="srgb-linear",pl="linear",un="srgb";var qr=7680;var Cd=519,f1=512,d1=513,p1=514,sm=515,m1=516,g1=517,x1=518,y1=519,fh=35044,Dt=35048;var Pd="300 es",As=2e3,Nc=2001,Rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=1234567,na=Math.PI/180,So=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function zn(i,e,t){return Math.max(e,Math.min(t,i))}function cf(i,e){return(i%e+e)%e}function v1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function M1(i,e,t){return i!==e?(t-i)/(e-i):0}function ia(i,e,t){return(1-t)*i+t*e}function _1(i,e,t,n){return ia(i,e,1-Math.exp(-t*n))}function b1(i,e=1){return e-Math.abs(cf(i,e*2)-e)}function S1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function w1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function A1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function T1(i,e){return i+Math.random()*(e-i)}function E1(i){return i*(.5-Math.random())}function R1(i){i!==void 0&&(Id=i);let e=Id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function C1(i){return i*na}function P1(i){return i*So}function I1(i){return(i&i-1)===0&&i!==0}function L1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function D1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function U1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var st={DEG2RAD:na,RAD2DEG:So,generateUUID:Li,clamp:zn,euclideanModulo:cf,mapLinear:v1,inverseLerp:M1,lerp:ia,damp:_1,pingpong:b1,smoothstep:S1,smootherstep:w1,randInt:A1,randFloat:T1,randFloatSpread:E1,seededRandom:R1,degToRad:C1,radToDeg:P1,isPowerOfTwo:I1,ceilPowerOfTwo:L1,floorPowerOfTwo:D1,setQuaternionFromProperEuler:U1,normalize:cn,denormalize:Zi},He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],M=s[1],v=s[4],x=s[7],T=s[2],A=s[5],b=s[8];return r[0]=o*y+a*M+c*T,r[3]=o*m+a*v+c*A,r[6]=o*p+a*x+c*b,r[1]=l*y+u*M+h*T,r[4]=l*m+u*v+h*A,r[7]=l*p+u*x+h*b,r[2]=f*y+d*M+g*T,r[5]=f*m+d*v+g*A,r[8]=f*p+d*x+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new Ct;function rm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function N1(){let i=la("canvas");return i.style.display="block",i}var Ld={};function $o(i){i in Ld||(Ld[i]=!0,console.warn(i))}function F1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function O1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function z1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Gt={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===un&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===un&&(i.r=po(i.r),i.g=po(i.g),i.b=po(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qs?pl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dd=[.64,.33,.3,.6,.15,.06],Ud=[.2126,.7152,.0722],Nd=[.3127,.329],Fd=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Gt.define({[ri]:{primaries:Dd,whitePoint:Nd,transfer:pl,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:Ud,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:Dd,whitePoint:Nd,transfer:un,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:Ud,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});var Xr,dh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xr===void 0&&(Xr=la("canvas")),Xr.width=e.width,Xr.height=e.height;let n=Xr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},B1=0,Fc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jl(s[o].image)):r.push(Jl(s[o]))}else r=Jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var k1=0,Jn=class i extends Rs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ws,s=ws,r=kn,o=hi,a=Zn,c=Es,l=i.DEFAULT_ANISOTROPY,u=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Li(),this.name="",this.source=new Fc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case ws:e.x=e.x<0?0:1;break;case Er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case ws:e.y=e.y<0?0:1;break;case Er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Yp;Jn.DEFAULT_ANISOTROPY=1;var Qt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(d+1)/2,T=(p+1)/2,A=(u+f)/4,b=(h+y)/4,I=(g+m)/4;return v>x&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=b/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=I/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=b/r,s=I/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-y)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ph=class extends Rs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Jn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cs=class extends ph{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oc=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mh=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*y,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),A=Math.atan2(T,p*M);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}let x=a*M;if(c=c*m+f*x,l=l*m+d*x,u=u*m+g*x,h=h*m+y*x,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ne=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new ne,zd=new xt,Lt=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),ec.subVectors(this.max,qo),Yr.subVectors(e.a,qo),jr.subVectors(e.b,qo),Zr.subVectors(e.c,qo),Xs.subVectors(jr,Yr),Ys.subVectors(Zr,jr),gr.subVectors(Yr,Zr);let t=[0,-Xs.z,Xs.y,0,-Ys.z,Ys.y,0,-gr.z,gr.y,Xs.z,0,-Xs.x,Ys.z,0,-Ys.x,gr.z,0,-gr.x,-Xs.y,Xs.x,0,-Ys.y,Ys.x,0,-gr.y,gr.x,0];return!Ql(t,Yr,jr,Zr,ec)||(t=[1,0,0,0,1,0,0,0,1],!Ql(t,Yr,jr,Zr,ec))?!1:(tc.crossVectors(Xs,Ys),t=[tc.x,tc.y,tc.z],Ql(t,Yr,jr,Zr,ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gs=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Xi=new ne,$a=new Lt,Yr=new ne,jr=new ne,Zr=new ne,Xs=new ne,Ys=new ne,gr=new ne,qo=new ne,ec=new ne,tc=new ne,xr=new ne;function Ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xr.fromArray(i,r);let a=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),c=e.dot(xr),l=t.dot(xr),u=n.dot(xr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var V1=new Lt,Xo=new ne,$l=new ne,Mi=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):V1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add($l)),this.expandByPoint(Xo.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xs=new ne,eu=new ne,nc=new ne,js=new ne,tu=new ne,ic=new ne,nu=new ne,Cr=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eu.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),js.copy(this.origin).sub(eu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(nc),a=js.dot(this.direction),c=-js.dot(nc),l=js.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(eu).addScaledVector(nc,f),d}intersectSphere(e,t){xs.subVectors(e.center,this.origin);let n=xs.dot(this.direction),s=xs.dot(xs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,n,s,r){tu.subVectors(t,e),ic.subVectors(n,e),nu.crossVectors(tu,ic);let o=this.direction.dot(nu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;js.subVectors(this.origin,e);let c=a*this.direction.dot(ic.crossVectors(js,ic));if(c<0)return null;let l=a*this.direction.dot(tu.cross(js));if(l<0||c+l>o)return null;let u=-a*js.dot(nu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,y,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Jr.setFromMatrixColumn(e,0).length(),r=1/Jr.setFromMatrixColumn(e,1).length(),o=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,y=l*h;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,y=l*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H1,e,G1)}lookAt(e,t,n){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Zs.crossVectors(n,yi),Zs.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Zs.crossVectors(n,yi)),Zs.normalize(),sc.crossVectors(yi,Zs),s[0]=Zs.x,s[4]=sc.x,s[8]=yi.x,s[1]=Zs.y,s[5]=sc.y,s[9]=yi.y,s[2]=Zs.z,s[6]=sc.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],M=n[3],v=n[7],x=n[11],T=n[15],A=s[0],b=s[4],I=s[8],S=s[12],_=s[1],E=s[5],R=s[9],L=s[13],D=s[2],V=s[6],G=s[10],Y=s[14],j=s[3],K=s[7],re=s[11],ee=s[15];return r[0]=o*A+a*_+c*D+l*j,r[4]=o*b+a*E+c*V+l*K,r[8]=o*I+a*R+c*G+l*re,r[12]=o*S+a*L+c*Y+l*ee,r[1]=u*A+h*_+f*D+d*j,r[5]=u*b+h*E+f*V+d*K,r[9]=u*I+h*R+f*G+d*re,r[13]=u*S+h*L+f*Y+d*ee,r[2]=g*A+y*_+m*D+p*j,r[6]=g*b+y*E+m*V+p*K,r[10]=g*I+y*R+m*G+p*re,r[14]=g*S+y*L+m*Y+p*ee,r[3]=M*A+v*_+x*D+T*j,r[7]=M*b+v*E+x*V+T*K,r[11]=M*I+v*R+x*G+T*re,r[15]=M*S+v*L+x*Y+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+y*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],M=h*m*l-y*f*l+y*c*d-a*m*d-h*c*p+a*f*p,v=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,x=u*y*l-g*h*l+g*a*d-o*y*d-u*a*p+o*h*p,T=g*h*c-u*y*c-g*a*f+o*y*f+u*a*m-o*h*m,A=t*M+n*v+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=M*b,e[1]=(y*f*r-h*m*r-y*s*d+n*m*d+h*s*p-n*f*p)*b,e[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*p+n*c*p)*b,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*b,e[4]=v*b,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*b,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*b,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*b,e[8]=x*b,e[9]=(g*h*r-u*y*r-g*n*d+t*y*d+u*n*p-t*h*p)*b,e[10]=(o*y*r-g*a*r+g*n*l-t*y*l-o*n*p+t*a*p)*b,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*b,e[12]=T*b,e[13]=(u*y*s-g*h*s+g*n*f-t*y*f-u*n*m+t*h*m)*b,e[14]=(g*a*s-o*y*s-g*n*c+t*y*c+o*n*m-t*a*m)*b,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,y=o*u,m=o*h,p=a*h,M=c*l,v=c*u,x=c*h,T=n.x,A=n.y,b=n.z;return s[0]=(1-(y+p))*T,s[1]=(d+x)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(f+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+v)*b,s[9]=(m-M)*b,s[10]=(1-(f+y))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Jr.set(s[0],s[1],s[2]).length(),o=Jr.set(s[4],s[5],s[6]).length(),a=Jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yi.copy(this);let l=1/r,u=1/o,h=1/a;return Yi.elements[0]*=l,Yi.elements[1]*=l,Yi.elements[2]*=l,Yi.elements[4]*=u,Yi.elements[5]*=u,Yi.elements[6]*=u,Yi.elements[8]*=h,Yi.elements[9]*=h,Yi.elements[10]*=h,t.setFromRotationMatrix(Yi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=As){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===As)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Nc)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=As){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,d=(n+s)*u,g,y;if(a===As)g=(o+r)*h,y=-2*h;else if(a===Nc)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Jr=new ne,Yi=new ft,H1=new ne(0,0,0),G1=new ne(1,1,1),Zs=new ne,sc=new ne,yi=new ne,Bd=new ft,kd=new xt,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(zn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},W1=0,Vd=new ne,Kr=new xt,ys=new ft,rc=new ne,Yo=new ne,q1=new ne,X1=new xt,Hd=new ne(1,0,0),Gd=new ne(0,1,0),Wd=new ne(0,0,1),qd={type:"added"},Y1={type:"removed"},Qr={type:"childadded",child:null},iu={type:"childremoved",child:null},yt=class i extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new ni,n=new xt,s=new ne(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ct}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(Hd,e)}rotateY(e){return this.rotateOnAxis(Gd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hd,e)}translateY(e){return this.translateOnAxis(Gd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rc.copy(e):rc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Yo,rc,this.up):ys.lookAt(rc,Yo,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(ys),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qd),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Y1),iu.child=e,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ys.multiply(e.parent.matrixWorld)),e.applyMatrix4(ys),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qd),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,X1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new ne(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=new ne,vs=new ne,su=new ne,Ms=new ne,$r=new ne,eo=new ne,Xd=new ne,ru=new ne,ou=new ne,au=new ne,cu=new Qt,lu=new Qt,uu=new Qt,wr=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ji.subVectors(e,t),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ji.subVectors(s,t),vs.subVectors(n,t),su.subVectors(e,t);let o=ji.dot(ji),a=ji.dot(vs),c=ji.dot(su),l=vs.dot(vs),u=vs.dot(su),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ms.x),c.addScaledVector(o,Ms.y),c.addScaledVector(a,Ms.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return cu.setScalar(0),lu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,n),uu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cu,r.x),o.addScaledVector(lu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(e,t,n,s){return ji.subVectors(n,t),vs.subVectors(e,t),ji.cross(vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),ji.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,n),eo.subVectors(r,n),ru.subVectors(e,n);let c=$r.dot(ru),l=eo.dot(ru);if(c<=0&&l<=0)return t.copy(n);ou.subVectors(e,s);let u=$r.dot(ou),h=eo.dot(ou);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector($r,o);au.subVectors(e,r);let d=$r.dot(au),g=eo.dot(au);if(g>=0&&d<=g)return t.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(eo,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Xd.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Xd,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector($r,o).addScaledVector(eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Js={h:0,s:0,l:0},oc={h:0,s:0,l:0};function hu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Gt.workingColorSpace){if(e=cf(e,1),t=zn(t,0,1),n=zn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=hu(o,r,e+1/3),this.g=hu(o,r,e),this.b=hu(o,r,e-1/3)}return Gt.toWorkingColorSpace(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=om[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Gt.fromWorkingColorSpace(ei.copy(this),e),Math.round(zn(ei.r*255,0,255))*65536+Math.round(zn(ei.g*255,0,255))*256+Math.round(zn(ei.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.fromWorkingColorSpace(ei.copy(this),t);let n=ei.r,s=ei.g,r=ei.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=ln){Gt.fromWorkingColorSpace(ei.copy(this),e);let t=ei.r,n=ei.g,s=ei.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Js),this.setHSL(Js.h+e,Js.s+t,Js.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Js),e.getHSL(oc);let n=ia(Js.h,oc.h,t),s=ia(Js.s,oc.s,t),r=ia(Js.l,oc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Ue;Ue.NAMES=om;var j1=0,ii=class extends Rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Li(),this.name="",this.blending=ho,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Pu,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cu&&(n.blendSrc=this.blendSrc),this.blendDst!==Pu&&(n.blendDst=this.blendDst),this.blendEquation!==Sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tt=class extends ii{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nn=new ne,ac=new He,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fh&&(e.usage=this.usage),e}};var rs=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zc=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Z1=0,Ii=new ft,fu=new yt,to=new ne,vi=new Lt,jo=new Lt,Yn=new ne,lt=class i extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rm(e)?zc:rs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,n){return Ii.makeTranslation(e,t,n),this.applyMatrix4(Ii),this}scale(e,t,n){return Ii.makeScale(e,t,n),this.applyMatrix4(Ii),this}lookAt(e){return fu.lookAt(e),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yn.addVectors(vi.min,jo.min),vi.expandByPoint(Yn),Yn.addVectors(vi.max,jo.max),vi.expandByPoint(Yn)):(vi.expandByPoint(jo.min),vi.expandByPoint(jo.max))}vi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yn.fromBufferAttribute(a,l),c&&(to.fromBufferAttribute(e,l),Yn.add(to)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new ne,c[I]=new ne;let l=new ne,u=new ne,h=new ne,f=new He,d=new He,g=new He,y=new ne,m=new ne;function p(I,S,_){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(E),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(E),a[I].add(y),a[S].add(y),a[_].add(y),c[I].add(m),c[S].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,S=M.length;I<S;++I){let _=M[I],E=_.start,R=_.count;for(let L=E,D=E+R;L<D;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new ne,x=new ne,T=new ne,A=new ne;function b(I){T.fromBufferAttribute(s,I),A.copy(T);let S=a[I];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(A,S);let E=x.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,E)}for(let I=0,S=M.length;I<S;++I){let _=M[I],E=_.start,R=_.count;for(let L=E,D=E+R;L<D;L+=3)b(e.getX(L+0)),b(e.getX(L+1)),b(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new ne,r=new ne,o=new ne,a=new ne,c=new ne,l=new ne,u=new ne,h=new ne;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new gt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yd=new ft,yr=new Cr,cc=new Mi,jd=new ne,lc=new ne,uc=new ne,hc=new ne,du=new ne,fc=new ne,Zd=new ne,dc=new ne,ct=class extends yt{constructor(e=new lt,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){fc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(du.fromBufferAttribute(h,e),o?fc.addScaledVector(du,u):fc.addScaledVector(du.sub(t),u))}t.add(fc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(cc.containsPoint(yr.origin)===!1&&(yr.intersectSphere(cc,jd)===null||yr.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Yd.copy(r).invert(),yr.copy(e.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,T=v;x<T;x+=3){let A=a.getX(x),b=a.getX(x+1),I=a.getX(x+2);s=pc(this,p,e,n,l,u,h,A,b,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=pc(this,o,e,n,l,u,h,M,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,T=v;x<T;x+=3){let A=x,b=x+1,I=x+2;s=pc(this,p,e,n,l,u,h,A,b,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=m,v=m+1,x=m+2;s=pc(this,o,e,n,l,u,h,M,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function J1(i,e,t,n,s,r,o,a){let c;if(e.side===pi?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Di,a),c===null)return null;dc.copy(a),dc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(dc);return l<t.near||l>t.far?null:{distance:l,point:dc.clone(),object:i}}function pc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,lc),i.getVertexPosition(c,uc),i.getVertexPosition(l,hc);let u=J1(i,e,t,n,lc,uc,hc,Zd);if(u){let h=new ne;wr.getBarycoord(Zd,lc,uc,hc,h),s&&(u.uv=wr.getInterpolatedAttribute(s,a,c,l,h,new He)),r&&(u.uv1=wr.getInterpolatedAttribute(r,a,c,l,h,new He)),o&&(u.normal=wr.getInterpolatedAttribute(o,a,c,l,h,new ne),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new ne,materialIndex:0};wr.getNormal(lc,uc,hc,f.normal),u.face=f,u.barycoord=h}return u}var _i=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function g(y,m,p,M,v,x,T,A,b,I,S){let _=x/b,E=T/I,R=x/2,L=T/2,D=A/2,V=b+1,G=I+1,Y=0,j=0,K=new ne;for(let re=0;re<G;re++){let ee=re*E-L;for(let U=0;U<V;U++){let q=U*_-R;K[y]=q*M,K[m]=ee*v,K[p]=D,l.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[p]=A>0?1:-1,u.push(K.x,K.y,K.z),h.push(U/b),h.push(1-re/I),Y+=1}}for(let re=0;re<I;re++)for(let ee=0;ee<b;ee++){let U=f+ee+V*re,q=f+ee+V*(re+1),B=f+(ee+1)+V*(re+1),O=f+(ee+1)+V*re;c.push(U,q,O),c.push(q,B,O),j+=6}a.addGroup(d,j,S),d+=j,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ui(i){let e={};for(let t=0;t<i.length;t++){let n=wo(i[t]);for(let s in n)e[s]=n[s]}return e}function K1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function am(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var Q1={clone:wo,merge:ui},$1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends ii{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$1,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=K1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Bc=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=As}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ks=new ne,Jd=new He,Kd=new He,Bn=class extends Bc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,Kd),t.subVectors(Kd,Jd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},no=-90,io=1,gh=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(no,io,e,t);s.layers=this.layers,this.add(s);let r=new Bn(no,io,e,t);r.layers=this.layers,this.add(r);let o=new Bn(no,io,e,t);o.layers=this.layers,this.add(o);let a=new Bn(no,io,e,t);a.layers=this.layers,this.add(a);let c=new Bn(no,io,e,t);c.layers=this.layers,this.add(c);let l=new Bn(no,io,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===As)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},kc=class extends Jn{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:xo,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xh=class extends Cs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pi,blending:er});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===hi&&(t.minFilter=kn),new gh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},pu=new ne,tx=new ne,nx=new Ct,Ss=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pu.subVectors(n,t).cross(tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nx.getNormalMatrix(e),s=this.coplanarPoint(pu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new Mi,mc=new ne,ha=class{constructor(e=new Ss,t=new Ss,n=new Ss,s=new Ss,r=new Ss,o=new Ss){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=As){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],y=s[10],m=s[11],p=s[12],M=s[13],v=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,m-d,x-p).normalize(),n[1].setComponents(c+r,f+l,m+d,x+p).normalize(),n[2].setComponents(c+o,f+u,m+g,x+M).normalize(),n[3].setComponents(c-o,f-u,m-g,x-M).normalize(),n[4].setComponents(c-a,f-h,m-y,x-v).normalize(),t===As)n[5].setComponents(c+a,f+h,m+y,x+v).normalize();else if(t===Nc)n[5].setComponents(a,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){return vr.center.set(0,0,0),vr.radius=.7071067811865476,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mc.x=s.normal.x>0?e.max.x:e.min.x,mc.y=s.normal.y>0?e.max.y:e.min.y,mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ix(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Vn=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let M=p*f-o;for(let v=0;v<l;v++){let x=v*h-r;g.push(x,-M,0),y.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let v=M+l*p,x=M+l*(p+1),T=M+1+l*(p+1),A=M+1+l*p;d.push(v,x,A),d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(y,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ex=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Rx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Jx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ty=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ny=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,iy=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ay=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,my=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,by=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,Ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Hy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,Yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,uv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hv=`#define DISTANCE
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
}`,fv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,Mv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_v=`#define MATCAP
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
}`,bv=`#define MATCAP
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
}`,Sv=`#define NORMAL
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
}`,wv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Av=`#define PHONG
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
}`,Tv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ev=`#define STANDARD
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
}`,Rv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Cv=`#define TOON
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
}`,Pv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Iv=`uniform float size;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Uv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nv=`uniform float rotation;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ox,alphamap_pars_fragment:ax,alphatest_fragment:cx,alphatest_pars_fragment:lx,aomap_fragment:ux,aomap_pars_fragment:hx,batching_pars_vertex:fx,batching_vertex:dx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:xx,bumpmap_pars_fragment:yx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:bx,color_fragment:Sx,color_pars_fragment:wx,color_pars_vertex:Ax,color_vertex:Tx,common:Ex,cube_uv_reflection_fragment:Rx,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Px,displacementmap_vertex:Ix,emissivemap_fragment:Lx,emissivemap_pars_fragment:Dx,colorspace_fragment:Ux,colorspace_pars_fragment:Nx,envmap_fragment:Fx,envmap_common_pars_fragment:Ox,envmap_pars_fragment:zx,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Jx,envmap_vertex:kx,fog_vertex:Vx,fog_pars_vertex:Hx,fog_fragment:Gx,fog_pars_fragment:Wx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Xx,lights_lambert_fragment:Yx,lights_lambert_pars_fragment:jx,lights_pars_begin:Zx,lights_toon_fragment:Kx,lights_toon_pars_fragment:Qx,lights_phong_fragment:$x,lights_phong_pars_fragment:ey,lights_physical_fragment:ty,lights_physical_pars_fragment:ny,lights_fragment_begin:iy,lights_fragment_maps:sy,lights_fragment_end:ry,logdepthbuf_fragment:oy,logdepthbuf_pars_fragment:ay,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:ly,map_fragment:uy,map_pars_fragment:hy,map_particle_fragment:fy,map_particle_pars_fragment:dy,metalnessmap_fragment:py,metalnessmap_pars_fragment:my,morphinstance_vertex:gy,morphcolor_vertex:xy,morphnormal_vertex:yy,morphtarget_pars_vertex:vy,morphtarget_vertex:My,normal_fragment_begin:_y,normal_fragment_maps:by,normal_pars_fragment:Sy,normal_pars_vertex:wy,normal_vertex:Ay,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:Ey,clearcoat_normal_fragment_maps:Ry,clearcoat_pars_fragment:Cy,iridescence_pars_fragment:Py,opaque_fragment:Iy,packing:Ly,premultiplied_alpha_fragment:Dy,project_vertex:Uy,dithering_fragment:Ny,dithering_pars_fragment:Fy,roughnessmap_fragment:Oy,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:By,shadowmap_pars_vertex:ky,shadowmap_vertex:Vy,shadowmask_pars_fragment:Hy,skinbase_vertex:Gy,skinning_pars_vertex:Wy,skinning_vertex:qy,skinnormal_vertex:Xy,specularmap_fragment:Yy,specularmap_pars_fragment:jy,tonemapping_fragment:Zy,tonemapping_pars_fragment:Jy,transmission_fragment:Ky,transmission_pars_fragment:Qy,uv_pars_fragment:$y,uv_pars_vertex:ev,uv_vertex:tv,worldpos_vertex:nv,background_vert:iv,background_frag:sv,backgroundCube_vert:rv,backgroundCube_frag:ov,cube_vert:av,cube_frag:cv,depth_vert:lv,depth_frag:uv,distanceRGBA_vert:hv,distanceRGBA_frag:fv,equirect_vert:dv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:xv,meshbasic_frag:yv,meshlambert_vert:vv,meshlambert_frag:Mv,meshmatcap_vert:_v,meshmatcap_frag:bv,meshnormal_vert:Sv,meshnormal_frag:wv,meshphong_vert:Av,meshphong_frag:Tv,meshphysical_vert:Ev,meshphysical_frag:Rv,meshtoon_vert:Cv,meshtoon_frag:Pv,points_vert:Iv,points_frag:Lv,shadow_vert:Dv,shadow_frag:Uv,sprite_vert:Nv,sprite_frag:Fv},nt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},ss={basic:{uniforms:ui([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:ui([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:ui([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:ui([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:ui([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:ui([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:ui([nt.points,nt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:ui([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:ui([nt.common,nt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:ui([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:ui([nt.sprite,nt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:ui([nt.common,nt.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:ui([nt.lights,nt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};ss.physical={uniforms:ui([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var gc={r:0,b:0,g:0},Mr=new ni,Ov=new ft;function zv(i,e,t,n,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function y(M){let v=!1,x=g(M);x===null?p(a,c):x&&x.isColor&&(p(x,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===fl)?(u===void 0&&(u=new ct(new _i(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:wo(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Mr.copy(v.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(Mr)),u.material.toneMapped=Gt.getTransfer(x.colorSpace)!==un,(h!==x||f!==x.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ct(new Vn(2,2),new Zt({name:"BackgroundMaterial",uniforms:wo(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(x.colorSpace)!==un,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(gc,am(i)),n.buffers.color.setClear(gc.r,gc.g,gc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:y,addToRenderList:m}}function Bv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,E,R,L,D){let V=!1,G=h(L,R,E);r!==G&&(r=G,l(r.object)),V=d(_,L,R,D),V&&g(_,L,R,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(_,E,R,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,E,R){let L=R.wireframe===!0,D=n[_.id];D===void 0&&(D={},n[_.id]=D);let V=D[E.id];V===void 0&&(V={},D[E.id]=V);let G=V[L];return G===void 0&&(G=f(c()),V[L]=G),G}function f(_){let E=[],R=[],L=[];for(let D=0;D<t;D++)E[D]=0,R[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:L,object:_,attributes:{},index:null}}function d(_,E,R,L){let D=r.attributes,V=E.attributes,G=0,Y=R.getAttributes();for(let j in Y)if(Y[j].location>=0){let re=D[j],ee=V[j];if(ee===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),re===void 0||re.attribute!==ee||ee&&re.data!==ee.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function g(_,E,R,L){let D={},V=E.attributes,G=0,Y=R.getAttributes();for(let j in Y)if(Y[j].location>=0){let re=V[j];re===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(re=_.instanceColor));let ee={};ee.attribute=re,re&&re.data&&(ee.data=re.data),D[j]=ee,G++}r.attributes=D,r.attributesNum=G,r.index=L}function y(){let _=r.newAttributes;for(let E=0,R=_.length;E<R;E++)_[E]=0}function m(_){p(_,0)}function p(_,E){let R=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;R[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),D[_]!==E&&(i.vertexAttribDivisor(_,E),D[_]=E)}function M(){let _=r.newAttributes,E=r.enabledAttributes;for(let R=0,L=E.length;R<L;R++)E[R]!==_[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function v(_,E,R,L,D,V,G){G===!0?i.vertexAttribIPointer(_,E,R,D,V):i.vertexAttribPointer(_,E,R,L,D,V)}function x(_,E,R,L){y();let D=L.attributes,V=R.getAttributes(),G=E.defaultAttributeValues;for(let Y in V){let j=V[Y];if(j.location>=0){let K=D[Y];if(K===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),K!==void 0){let re=K.normalized,ee=K.itemSize,U=e.get(K);if(U===void 0)continue;let q=U.buffer,B=U.type,O=U.bytesPerElement,Z=B===i.INT||B===i.UNSIGNED_INT||K.gpuType===$h;if(K.isInterleavedBufferAttribute){let F=K.data,te=F.stride,X=K.offset;if(F.isInstancedInterleavedBuffer){for(let ue=0;ue<j.locationSize;ue++)p(j.location+ue,F.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ue=0;ue<j.locationSize;ue++)m(j.location+ue);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ue=0;ue<j.locationSize;ue++)v(j.location+ue,ee/j.locationSize,B,re,te*O,(X+ee/j.locationSize*ue)*O,Z)}else{if(K.isInstancedBufferAttribute){for(let F=0;F<j.locationSize;F++)p(j.location+F,K.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let F=0;F<j.locationSize;F++)m(j.location+F);i.bindBuffer(i.ARRAY_BUFFER,q);for(let F=0;F<j.locationSize;F++)v(j.location+F,ee/j.locationSize,B,re,ee*O,ee/j.locationSize*F*O,Z)}}else if(G!==void 0){let re=G[Y];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(j.location,re);break;case 3:i.vertexAttrib3fv(j.location,re);break;case 4:i.vertexAttrib4fv(j.location,re);break;default:i.vertexAttrib1fv(j.location,re)}}}}M()}function T(){I();for(let _ in n){let E=n[_];for(let R in E){let L=E[R];for(let D in L)u(L[D].object),delete L[D];delete E[R]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let E=n[_.id];for(let R in E){let L=E[R];for(let D in L)u(L[D].object),delete L[D];delete E[R]}delete n[_.id]}function b(_){for(let E in n){let R=n[E];if(R[_.id]===void 0)continue;let L=R[_.id];for(let D in L)u(L[D].object),delete L[D];delete R[_.id]}}function I(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function kv(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*f[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Vv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Zn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let I=b===Sa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Es&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ji&&!I)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function Hv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ss,a=new Ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,v=M*4,x=p.clippingState||null;c.value=x,x=u(g,f,v,d);for(let T=0;T!==v;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=d;v!==y;++v,x+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Gv(i){let e=new WeakMap;function t(o,a){return a===zu?o.mapping=xo:a===Bu&&(o.mapping=yo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zu||a===Bu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xh(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ao=class extends Bc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lo=4,Qd=[.125,.215,.35,.446,.526,.582],Ar=20,mu=new Ao,$d=new Ue,gu=null,xu=0,yu=0,vu=!1,br=(1+Math.sqrt(5))/2,so=1/br,ep=[new ne(-br,so,0),new ne(br,so,0),new ne(-so,0,br),new ne(so,0,br),new ne(0,br,-so),new ne(0,br,so),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)],Vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){gu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gu,xu,yu),this._renderer.xr.enabled=vu,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xo||e.mapping===yo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gu=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Sa,format:Zn,colorSpace:ri,depthBuffer:!1},s=tp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wv(r)),this._blurMaterial=qv(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,mu)}_sceneToCubeUV(e,t,n,s){let a=new Bn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor($d),u.toneMapping=tr,u.autoClear=!1;let d=new Tt({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),g=new ct(new _i,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy($d),y=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;xc(s,M*v,p>2?v:0,v,v),u.setRenderTarget(s),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xo||e.mapping===yo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=np());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,mu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ep[(s-r-1)%ep.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ct(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ar-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):Ar;m>Ar&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ar}`);let p=[],M=0;for(let b=0;b<Ar;++b){let I=b/y,S=Math.exp(-I*I/2);p.push(S),b===0?M+=S:b<m&&(M+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[s],T=3*x*(s>v-lo?s-v+lo:0),A=4*(this._cubeSize-x);xc(t,T,A,3*x,2*x),c.setRenderTarget(t),c.render(h,mu)}};function Wv(i){let e=[],t=[],n=[],s=i,r=i-lo+1+Qd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-lo?c=Qd[o-i+lo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,m=2,p=1,M=new Float32Array(y*g*d),v=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let A=0;A<d;A++){let b=A%3*2/3-1,I=A>2?0:-1,S=[b,I,0,b+2/3,I,0,b+2/3,I+1,0,b,I,0,b+2/3,I+1,0,b,I+1,0];M.set(S,y*g*A),v.set(f,m*g*A);let _=[A,A,A,A,A,A];x.set(_,p*g*A)}let T=new lt;T.setAttribute("position",new gt(M,y)),T.setAttribute("uv",new gt(v,m)),T.setAttribute("faceIndex",new gt(x,p)),e.push(T),s>lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function tp(i,e,t){let n=new Cs(i,e,t);return n.texture.mapping=fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qv(i,e,t){let n=new Float32Array(Ar),s=new ne(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function np(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function ip(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function lf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===zu||c===Bu,u=c===xo||c===yo;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Vc(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Vc(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Yv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$o("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jv(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let M=d.array;y=d.version;for(let v=0,x=M.length;v<x;v+=3){let T=M[v+0],A=M[v+1],b=M[v+2];f.push(T,A,A,b,b,T)}}else if(g!==void 0){let M=g.array;y=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let T=v+0,A=v+1,b=v+2;f.push(T,A,A,b,b,T)}}else return;let m=new(rm(f)?zc:rs)(f,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Zv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*y[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Jv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kv(i,e,t){let n=new WeakMap,s=new Qt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let S=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=a.attributes.position.count*v,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*T*4*h),b=new Oc(A,x,T,h);b.type=Ji,b.needsUpdate=!0;let I=v*4;for(let _=0;_<h;_++){let E=m[_],R=p[_],L=M[_],D=x*T*4*_;for(let V=0;V<E.count;V++){let G=V*I;d===!0&&(s.fromBufferAttribute(E,V),A[D+G+0]=s.x,A[D+G+1]=s.y,A[D+G+2]=s.z,A[D+G+3]=0),g===!0&&(s.fromBufferAttribute(R,V),A[D+G+4]=s.x,A[D+G+5]=s.y,A[D+G+6]=s.z,A[D+G+7]=0),y===!0&&(s.fromBufferAttribute(L,V),A[D+G+8]=s.x,A[D+G+9]=s.y,A[D+G+10]=s.z,A[D+G+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:b,size:new He(x,T)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Hc=class extends Jn{constructor(e,t,n,s,r,o,a,c,l,u=fo){if(u!==fo&&u!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fo&&(n=Rr),n===void 0&&u===Mo&&(n=vo),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ti,this.minFilter=c!==void 0?c:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lm=new Jn,sp=new Hc(1,1),um=new Oc,hm=new mh,fm=new kc,rp=[],op=[],ap=new Float32Array(16),cp=new Float32Array(9),lp=new Float32Array(4);function Uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=op[e];t===void 0&&(t=new Int32Array(e),op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;i.uniform2fv(this.addr,e),Gn(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hn(t,e))return;i.uniform3fv(this.addr,e),Gn(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;i.uniform4fv(this.addr,e),Gn(t,e)}}function iM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gn(t,e)}else{if(Hn(t,n))return;lp.set(n),i.uniformMatrix2fv(this.addr,!1,lp),Gn(t,n)}}function sM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gn(t,e)}else{if(Hn(t,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),Gn(t,n)}}function rM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gn(t,e)}else{if(Hn(t,n))return;ap.set(n),i.uniformMatrix4fv(this.addr,!1,ap),Gn(t,n)}}function oM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;i.uniform2iv(this.addr,e),Gn(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;i.uniform3iv(this.addr,e),Gn(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;i.uniform4iv(this.addr,e),Gn(t,e)}}function uM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;i.uniform2uiv(this.addr,e),Gn(t,e)}}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;i.uniform3uiv(this.addr,e),Gn(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;i.uniform4uiv(this.addr,e),Gn(t,e)}}function pM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sp.compareFunction=sm,r=sp):r=lm,t.setTexture2D(e||r,s)}function mM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hm,s)}function gM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fm,s)}function xM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||um,s)}function yM(i){switch(i){case 5126:return $v;case 35664:return eM;case 35665:return tM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return oM;case 35667:case 35671:return aM;case 35668:case 35672:return cM;case 35669:case 35673:return lM;case 5125:return uM;case 36294:return hM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return xM}}function vM(i,e){i.uniform1fv(this.addr,e)}function MM(i,e){let t=Uo(e,this.size,2);i.uniform2fv(this.addr,t)}function _M(i,e){let t=Uo(e,this.size,3);i.uniform3fv(this.addr,t)}function bM(i,e){let t=Uo(e,this.size,4);i.uniform4fv(this.addr,t)}function SM(i,e){let t=Uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wM(i,e){let t=Uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function AM(i,e){let t=Uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function TM(i,e){i.uniform1iv(this.addr,e)}function EM(i,e){i.uniform2iv(this.addr,e)}function RM(i,e){i.uniform3iv(this.addr,e)}function CM(i,e){i.uniform4iv(this.addr,e)}function PM(i,e){i.uniform1uiv(this.addr,e)}function IM(i,e){i.uniform2uiv(this.addr,e)}function LM(i,e){i.uniform3uiv(this.addr,e)}function DM(i,e){i.uniform4uiv(this.addr,e)}function UM(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||lm,r[o])}function NM(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hm,r[o])}function FM(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fm,r[o])}function OM(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||um,r[o])}function zM(i){switch(i){case 5126:return vM;case 35664:return MM;case 35665:return _M;case 35666:return bM;case 35674:return SM;case 35675:return wM;case 35676:return AM;case 5124:case 35670:return TM;case 35667:case 35671:return EM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return IM;case 36295:return LM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return OM}}var yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yM(t.type)}},vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zM(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function up(i,e){i.seq.push(e),i.map[e.id]=e}function BM(i,e,t){let n=i.name,s=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),o=Mu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){up(t,l===void 0?new yh(a,i,e):new vh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Mh(a),up(t,h)),t=h}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);BM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function hp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kM=37297,VM=0;function HM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fp=new Ct;function GM(i){Gt._getMatrix(fp,Gt.workingColorSpace,i);let e=`mat3( ${fp.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(i)){case pl:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+HM(i.getShaderSource(e),o)}else return s}function WM(i,e){let t=GM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qM(i,e){let t;switch(e){case Kg:t="Linear";break;case Qg:t="Reinhard";break;case $g:t="Cineon";break;case e1:t="ACESFilmic";break;case n1:t="AgX";break;case i1:t="Neutral";break;case t1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new ne;function XM(){Gt.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function jM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ZM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ea(i){return i!==""}function pp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(JM,QM)}var KM=new Map;function QM(i,e){let t=Ft[e];if(t===void 0){let n=KM.get(e);if(n!==void 0)t=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}var $M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(i){return i.replace($M,e_)}function e_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function t_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bs&&(e="SHADOWMAP_TYPE_VSM"),e}function n_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xo:case yo:e="ENVMAP_TYPE_CUBE";break;case fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yo:e="ENVMAP_MODE_REFRACTION";break}return e}function s_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hl:e="ENVMAP_BLENDING_MULTIPLY";break;case Zg:e="ENVMAP_BLENDING_MIX";break;case Jg:e="ENVMAP_BLENDING_ADD";break}return e}function r_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function o_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=t_(t),l=n_(t),u=i_(t),h=s_(t),f=r_(t),d=YM(t),g=jM(r),y=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(m=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?Ft.tonemapping_pars_fragment:"",t.toneMapping!==tr?qM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,WM("linearToOutputTexel",t.outputColorSpace),XM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),o=_h(o),o=pp(o,t),o=mp(o,t),a=_h(a),a=pp(a,t),a=mp(a,t),o=gp(o),a=gp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+o,x=M+p+a,T=hp(s,s.VERTEX_SHADER,v),A=hp(s,s.FRAGMENT_SHADER,x);s.attachShader(y,T),s.attachShader(y,A),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function b(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(y).trim(),L=s.getShaderInfoLog(T).trim(),D=s.getShaderInfoLog(A).trim(),V=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,A);else{let Y=dp(s,T,"vertex"),j=dp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+Y+`
`+j)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(L===""||D==="")&&(G=!1);G&&(E.diagnostics={runnable:V,programLog:R,vertexShader:{log:L,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(T),s.deleteShader(A),I=new mo(s,y),S=ZM(s,y)}let I;this.getUniforms=function(){return I===void 0&&b(this),I};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,kM)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=A,this}var a_=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}};function c_(i,e,t,n,s,r,o){let a=new ua,c=new bh,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,_,E,R,L){let D=R.fog,V=L.geometry,G=S.isMeshStandardMaterial?R.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),j=Y&&Y.mapping===fl?Y.image.height:null,K=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ee=re!==void 0?re.length:0,U=0;V.morphAttributes.position!==void 0&&(U=1),V.morphAttributes.normal!==void 0&&(U=2),V.morphAttributes.color!==void 0&&(U=3);let q,B,O,Z;if(K){let ut=ss[K];q=ut.vertexShader,B=ut.fragmentShader}else q=S.vertexShader,B=S.fragmentShader,c.update(S),O=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);let F=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),X=L.isInstancedMesh===!0,ue=L.isBatchedMesh===!0,ce=!!S.map,z=!!S.matcap,Q=!!Y,w=!!S.aoMap,ae=!!S.lightMap,se=!!S.bumpMap,$=!!S.normalMap,oe=!!S.displacementMap,pe=!!S.emissiveMap,ge=!!S.metalnessMap,N=!!S.roughnessMap,C=S.anisotropy>0,W=S.clearcoat>0,he=S.dispersion>0,de=S.iridescence>0,le=S.sheen>0,_e=S.transmission>0,ve=C&&!!S.anisotropyMap,Ie=W&&!!S.clearcoatMap,qe=W&&!!S.clearcoatNormalMap,Ce=W&&!!S.clearcoatRoughnessMap,De=de&&!!S.iridescenceMap,je=de&&!!S.iridescenceThicknessMap,Je=le&&!!S.sheenColorMap,ze=le&&!!S.sheenRoughnessMap,me=!!S.specularMap,we=!!S.specularColorMap,Le=!!S.specularIntensityMap,fe=_e&&!!S.transmissionMap,Ne=_e&&!!S.thicknessMap,Se=!!S.gradientMap,be=!!S.alphaMap,Be=S.alphaTest>0,Pe=!!S.alphaHash,Xe=!!S.extensions,rt=tr;S.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(rt=i.toneMapping);let bt={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:q,fragmentShader:B,defines:S.defines,customVertexShaderID:O,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ue,batchingColor:ue&&L._colorsTexture!==null,instancing:X,instancingColor:X&&L.instanceColor!==null,instancingMorph:X&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ri,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:z,envMap:Q,envMapMode:Q&&Y.mapping,envMapCubeUVHeight:j,aoMap:w,lightMap:ae,bumpMap:se,normalMap:$,displacementMap:f&&oe,emissiveMap:pe,normalMapObjectSpace:$&&S.normalMapType===h1,normalMapTangentSpace:$&&S.normalMapType===Aa,metalnessMap:ge,roughnessMap:N,anisotropy:C,anisotropyMap:ve,clearcoat:W,clearcoatMap:Ie,clearcoatNormalMap:qe,clearcoatRoughnessMap:Ce,dispersion:he,iridescence:de,iridescenceMap:De,iridescenceThicknessMap:je,sheen:le,sheenColorMap:Je,sheenRoughnessMap:ze,specularMap:me,specularColorMap:we,specularIntensityMap:Le,transmission:_e,transmissionMap:fe,thicknessMap:Ne,gradientMap:Se,opaque:S.transparent===!1&&S.blending===ho&&S.alphaToCoverage===!1,alphaMap:be,alphaTest:Be,alphaHash:Pe,combine:S.combine,mapUv:ce&&y(S.map.channel),aoMapUv:w&&y(S.aoMap.channel),lightMapUv:ae&&y(S.lightMap.channel),bumpMapUv:se&&y(S.bumpMap.channel),normalMapUv:$&&y(S.normalMap.channel),displacementMapUv:oe&&y(S.displacementMap.channel),emissiveMapUv:pe&&y(S.emissiveMap.channel),metalnessMapUv:ge&&y(S.metalnessMap.channel),roughnessMapUv:N&&y(S.roughnessMap.channel),anisotropyMapUv:ve&&y(S.anisotropyMap.channel),clearcoatMapUv:Ie&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:qe&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:je&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&y(S.sheenRoughnessMap.channel),specularMapUv:me&&y(S.specularMap.channel),specularColorMapUv:we&&y(S.specularColorMap.channel),specularIntensityMapUv:Le&&y(S.specularIntensityMap.channel),transmissionMapUv:fe&&y(S.transmissionMap.channel),thicknessMapUv:Ne&&y(S.thicknessMap.channel),alphaMapUv:be&&y(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&($||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(ce||be),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:te,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:U,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&Gt.getTransfer(S.map.colorSpace)===un,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(S.emissiveMap.colorSpace)===un,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===at,flipSided:S.side===pi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)_.push(E),_.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(M(_,S),v(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function v(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let _=g[S.type],E;if(_){let R=ss[_];E=Q1.clone(R.uniforms)}else E=S.uniforms;return E}function T(S,_){let E;for(let R=0,L=u.length;R<L;R++){let D=u[R];if(D.cacheKey===_){E=D,++E.usedTimes;break}}return E===void 0&&(E=new o_(i,_,S,r),u.push(E)),E}function A(S){if(--S.usedTimes===0){let _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),S.destroy()}}function b(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:b,programs:u,dispose:I}}function l_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,y,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function a(h,f,d,g,y,m){let p=o(h,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,y,m){let p=o(h,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||u_),n.length>1&&n.sort(f||yp),s.length>1&&s.sort(f||yp)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function h_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new vp,i.set(n,[o])):s>=r.length?(o=new vp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function f_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new Ue};break;case"SpotLight":t={position:new ne,direction:new ne,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function d_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var p_=0;function m_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g_(i){let e=new f_,t=d_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new ne);let s=new ne,r=new ft,o=new ft;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,M=0,v=0,x=0,T=0,A=0,b=0;l.sort(m_);for(let S=0,_=l.length;S<_;S++){let E=l[S],R=E.color,L=E.intensity,D=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=R.r*L,h+=R.g*L,f+=R.b*L;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],L);b++}else if(E.isDirectionalLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Y=E.shadow,j=t.get(E);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=E.shadow.matrix,M++}n.directional[d]=G,d++}else if(E.isSpotLight){let G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(R).multiplyScalar(L),G.distance=D,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[y]=G;let Y=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,Y.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[y]=Y.matrix,E.castShadow){let j=t.get(E);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=V,x++}y++}else if(E.isRectAreaLight){let G=e.get(E);G.color.copy(R).multiplyScalar(L),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=G,m++}else if(E.isPointLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let Y=E.shadow,j=t.get(E);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=E.shadow.matrix,v++}n.point[g]=G,g++}else if(E.isHemisphereLight){let G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(L),G.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==v||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,I.directionalLength=d,I.pointLength=g,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=v,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=b,n.version=p_++)}function c(l,u){let h=0,f=0,d=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let v=l[p];if(v.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function Mp(i){let e=new g_(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function x_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Mp(i),e.set(s,[a])):r>=o.length?(a=new Mp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var wh=class extends ii{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=l1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ah=class extends ii{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function M_(i,e,t){let n=new ha,s=new He,r=new He,o=new Qt,a=new wh({depthPacking:u1}),c=new Ah,l={},u=t.maxTextureSize,h={[Di]:pi,[pi]:Di,[at]:at},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:y_,fragmentShader:v_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xp;let p=this.type;this.render=function(A,b,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(er),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=p!==bs&&this.type===bs,D=p===bs&&this.type!==bs;for(let V=0,G=A.length;V<G;V++){let Y=A[V],j=Y.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let K=j.getFrameExtents();if(s.multiply(K),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,j.mapSize.y=r.y)),j.map===null||L===!0||D===!0){let ee=this.type!==bs?{minFilter:ti,magFilter:ti}:{};j.map!==null&&j.map.dispose(),j.map=new Cs(s.x,s.y,ee),j.map.texture.name=Y.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let re=j.getViewportCount();for(let ee=0;ee<re;ee++){let U=j.getViewport(ee);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),R.viewport(o),j.updateMatrices(Y,ee),n=j.getFrustum(),x(b,I,j.camera,Y,this.type)}j.isPointLightShadow!==!0&&this.type===bs&&M(j,I),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,E)};function M(A,b){let I=e.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Cs(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(b,null,I,f,y,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(b,null,I,d,y,null)}function v(A,b,I,S){let _=null,E=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)_=E;else if(_=I.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let R=_.uuid,L=b.uuid,D=l[R];D===void 0&&(D={},l[R]=D);let V=D[L];V===void 0&&(V=_.clone(),D[L]=V,b.addEventListener("dispose",T)),_=V}if(_.visible=b.visible,_.wireframe=b.wireframe,S===bs?_.side=b.shadowSide!==null?b.shadowSide:b.side:_.side=b.shadowSide!==null?b.shadowSide:h[b.side],_.alphaMap=b.alphaMap,_.alphaTest=b.alphaTest,_.map=b.map,_.clipShadows=b.clipShadows,_.clippingPlanes=b.clippingPlanes,_.clipIntersection=b.clipIntersection,_.displacementMap=b.displacementMap,_.displacementScale=b.displacementScale,_.displacementBias=b.displacementBias,_.wireframeLinewidth=b.wireframeLinewidth,_.linewidth=b.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=i.properties.get(_);R.light=I}return _}function x(A,b,I,S,_){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===bs)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let L=e.update(A),D=A.material;if(Array.isArray(D)){let V=L.groups;for(let G=0,Y=V.length;G<Y;G++){let j=V[G],K=D[j.materialIndex];if(K&&K.visible){let re=v(A,K,S,_);A.onBeforeShadow(i,A,b,I,L,re,j),i.renderBufferDirect(I,null,L,re,A,j),A.onAfterShadow(i,A,b,I,L,re,j)}}}else if(D.visible){let V=v(A,D,S,_);A.onBeforeShadow(i,A,b,I,L,V,null),i.renderBufferDirect(I,null,L,V,A,null),A.onAfterShadow(i,A,b,I,L,V,null)}}let R=A.children;for(let L=0,D=R.length;L<D;L++)x(R[L],b,I,S,_)}function T(A){A.target.removeEventListener("dispose",T);for(let I in l){let S=l[I],_=A.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var __={[Iu]:Lu,[Du]:Fu,[Uu]:Ou,[go]:Nu,[Lu]:Iu,[Fu]:Du,[Ou]:Uu,[Nu]:go};function b_(i,e){function t(){let fe=!1,Ne=new Qt,Se=null,be=new Qt(0,0,0,0);return{setMask:function(Be){Se!==Be&&!fe&&(i.colorMask(Be,Be,Be,Be),Se=Be)},setLocked:function(Be){fe=Be},setClear:function(Be,Pe,Xe,rt,bt){bt===!0&&(Be*=rt,Pe*=rt,Xe*=rt),Ne.set(Be,Pe,Xe,rt),be.equals(Ne)===!1&&(i.clearColor(Be,Pe,Xe,rt),be.copy(Ne))},reset:function(){fe=!1,Se=null,be.set(-1,0,0,0)}}}function n(){let fe=!1,Ne=!1,Se=null,be=null,Be=null;return{setReversed:function(Pe){if(Ne!==Pe){let Xe=e.get("EXT_clip_control");Ne?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let rt=Be;Be=null,this.setClear(rt)}Ne=Pe},getReversed:function(){return Ne},setTest:function(Pe){Pe?F(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Pe){Se!==Pe&&!fe&&(i.depthMask(Pe),Se=Pe)},setFunc:function(Pe){if(Ne&&(Pe=__[Pe]),be!==Pe){switch(Pe){case Iu:i.depthFunc(i.NEVER);break;case Lu:i.depthFunc(i.ALWAYS);break;case Du:i.depthFunc(i.LESS);break;case go:i.depthFunc(i.LEQUAL);break;case Uu:i.depthFunc(i.EQUAL);break;case Nu:i.depthFunc(i.GEQUAL);break;case Fu:i.depthFunc(i.GREATER);break;case Ou:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Pe}},setLocked:function(Pe){fe=Pe},setClear:function(Pe){Be!==Pe&&(Ne&&(Pe=1-Pe),i.clearDepth(Pe),Be=Pe)},reset:function(){fe=!1,Se=null,be=null,Be=null,Ne=!1}}}function s(){let fe=!1,Ne=null,Se=null,be=null,Be=null,Pe=null,Xe=null,rt=null,bt=null;return{setTest:function(ut){fe||(ut?F(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(ut){Ne!==ut&&!fe&&(i.stencilMask(ut),Ne=ut)},setFunc:function(ut,Mt,It){(Se!==ut||be!==Mt||Be!==It)&&(i.stencilFunc(ut,Mt,It),Se=ut,be=Mt,Be=It)},setOp:function(ut,Mt,It){(Pe!==ut||Xe!==Mt||rt!==It)&&(i.stencilOp(ut,Mt,It),Pe=ut,Xe=Mt,rt=It)},setLocked:function(ut){fe=ut},setClear:function(ut){bt!==ut&&(i.clearStencil(ut),bt=ut)},reset:function(){fe=!1,Ne=null,Se=null,be=null,Be=null,Pe=null,Xe=null,rt=null,bt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,M=null,v=null,x=null,T=null,A=null,b=new Ue(0,0,0),I=0,S=!1,_=null,E=null,R=null,L=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Y=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=Y>=1):j.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=Y>=2);let K=null,re={},ee=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),q=new Qt().fromArray(ee),B=new Qt().fromArray(U);function O(fe,Ne,Se,be){let Be=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(fe,Pe),i.texParameteri(fe,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(fe,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Se;Xe++)fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(Ne+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Pe}let Z={};Z[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(go),se(!1),$(Ad),F(i.CULL_FACE),w(er);function F(fe){u[fe]!==!0&&(i.enable(fe),u[fe]=!0)}function te(fe){u[fe]!==!1&&(i.disable(fe),u[fe]=!1)}function X(fe,Ne){return h[fe]!==Ne?(i.bindFramebuffer(fe,Ne),h[fe]=Ne,fe===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ne),fe===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ne),!0):!1}function ue(fe,Ne){let Se=d,be=!1;if(fe){Se=f.get(Ne),Se===void 0&&(Se=[],f.set(Ne,Se));let Be=fe.textures;if(Se.length!==Be.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Xe=Be.length;Pe<Xe;Pe++)Se[Pe]=i.COLOR_ATTACHMENT0+Pe;Se.length=Be.length,be=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,be=!0);be&&i.drawBuffers(Se)}function ce(fe){return g!==fe?(i.useProgram(fe),g=fe,!0):!1}let z={[Sr]:i.FUNC_ADD,[Lg]:i.FUNC_SUBTRACT,[Dg]:i.FUNC_REVERSE_SUBTRACT};z[Ug]=i.MIN,z[Ng]=i.MAX;let Q={[Fg]:i.ZERO,[Og]:i.ONE,[zg]:i.SRC_COLOR,[Cu]:i.SRC_ALPHA,[Wg]:i.SRC_ALPHA_SATURATE,[Hg]:i.DST_COLOR,[kg]:i.DST_ALPHA,[Bg]:i.ONE_MINUS_SRC_COLOR,[Pu]:i.ONE_MINUS_SRC_ALPHA,[Gg]:i.ONE_MINUS_DST_COLOR,[Vg]:i.ONE_MINUS_DST_ALPHA,[qg]:i.CONSTANT_COLOR,[Xg]:i.ONE_MINUS_CONSTANT_COLOR,[Yg]:i.CONSTANT_ALPHA,[jg]:i.ONE_MINUS_CONSTANT_ALPHA};function w(fe,Ne,Se,be,Be,Pe,Xe,rt,bt,ut){if(fe===er){y===!0&&(te(i.BLEND),y=!1);return}if(y===!1&&(F(i.BLEND),y=!0),fe!==Ig){if(fe!==m||ut!==S){if((p!==Sr||x!==Sr)&&(i.blendEquation(i.FUNC_ADD),p=Sr,x=Sr),ut)switch(fe){case ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tr:i.blendFunc(i.ONE,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ed:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",fe);break}else switch(fe){case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ed:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",fe);break}M=null,v=null,T=null,A=null,b.set(0,0,0),I=0,m=fe,S=ut}return}Be=Be||Ne,Pe=Pe||Se,Xe=Xe||be,(Ne!==p||Be!==x)&&(i.blendEquationSeparate(z[Ne],z[Be]),p=Ne,x=Be),(Se!==M||be!==v||Pe!==T||Xe!==A)&&(i.blendFuncSeparate(Q[Se],Q[be],Q[Pe],Q[Xe]),M=Se,v=be,T=Pe,A=Xe),(rt.equals(b)===!1||bt!==I)&&(i.blendColor(rt.r,rt.g,rt.b,bt),b.copy(rt),I=bt),m=fe,S=!1}function ae(fe,Ne){fe.side===at?te(i.CULL_FACE):F(i.CULL_FACE);let Se=fe.side===pi;Ne&&(Se=!Se),se(Se),fe.blending===ho&&fe.transparent===!1?w(er):w(fe.blending,fe.blendEquation,fe.blendSrc,fe.blendDst,fe.blendEquationAlpha,fe.blendSrcAlpha,fe.blendDstAlpha,fe.blendColor,fe.blendAlpha,fe.premultipliedAlpha),o.setFunc(fe.depthFunc),o.setTest(fe.depthTest),o.setMask(fe.depthWrite),r.setMask(fe.colorWrite);let be=fe.stencilWrite;a.setTest(be),be&&(a.setMask(fe.stencilWriteMask),a.setFunc(fe.stencilFunc,fe.stencilRef,fe.stencilFuncMask),a.setOp(fe.stencilFail,fe.stencilZFail,fe.stencilZPass)),pe(fe.polygonOffset,fe.polygonOffsetFactor,fe.polygonOffsetUnits),fe.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(fe){_!==fe&&(fe?i.frontFace(i.CW):i.frontFace(i.CCW),_=fe)}function $(fe){fe!==Cg?(F(i.CULL_FACE),fe!==E&&(fe===Ad?i.cullFace(i.BACK):fe===Pg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),E=fe}function oe(fe){fe!==R&&(G&&i.lineWidth(fe),R=fe)}function pe(fe,Ne,Se){fe?(F(i.POLYGON_OFFSET_FILL),(L!==Ne||D!==Se)&&(i.polygonOffset(Ne,Se),L=Ne,D=Se)):te(i.POLYGON_OFFSET_FILL)}function ge(fe){fe?F(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function N(fe){fe===void 0&&(fe=i.TEXTURE0+V-1),K!==fe&&(i.activeTexture(fe),K=fe)}function C(fe,Ne,Se){Se===void 0&&(K===null?Se=i.TEXTURE0+V-1:Se=K);let be=re[Se];be===void 0&&(be={type:void 0,texture:void 0},re[Se]=be),(be.type!==fe||be.texture!==Ne)&&(K!==Se&&(i.activeTexture(Se),K=Se),i.bindTexture(fe,Ne||Z[fe]),be.type=fe,be.texture=Ne)}function W(){let fe=re[K];fe!==void 0&&fe.type!==void 0&&(i.bindTexture(fe.type,null),fe.type=void 0,fe.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function de(){try{i.compressedTexImage3D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function _e(){try{i.texSubImage3D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function Ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function Ce(){try{i.texStorage3D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function De(){try{i.texImage2D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function je(){try{i.texImage3D.apply(i,arguments)}catch(fe){console.error("THREE.WebGLState:",fe)}}function Je(fe){q.equals(fe)===!1&&(i.scissor(fe.x,fe.y,fe.z,fe.w),q.copy(fe))}function ze(fe){B.equals(fe)===!1&&(i.viewport(fe.x,fe.y,fe.z,fe.w),B.copy(fe))}function me(fe,Ne){let Se=l.get(Ne);Se===void 0&&(Se=new WeakMap,l.set(Ne,Se));let be=Se.get(fe);be===void 0&&(be=i.getUniformBlockIndex(Ne,fe.name),Se.set(fe,be))}function we(fe,Ne){let be=l.get(Ne).get(fe);c.get(Ne)!==be&&(i.uniformBlockBinding(Ne,be,fe.__bindingPointIndex),c.set(Ne,be))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,re={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,M=null,v=null,x=null,T=null,A=null,b=new Ue(0,0,0),I=0,S=!1,_=null,E=null,R=null,L=null,D=null,q.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:te,bindFramebuffer:X,drawBuffers:ue,useProgram:ce,setBlending:w,setMaterial:ae,setFlipSided:se,setCullFace:$,setLineWidth:oe,setPolygonOffset:pe,setScissorTest:ge,activeTexture:N,bindTexture:C,unbindTexture:W,compressedTexImage2D:he,compressedTexImage3D:de,texImage2D:De,texImage3D:je,updateUBOMapping:me,uniformBlockBinding:we,texStorage2D:qe,texStorage3D:Ce,texSubImage2D:le,texSubImage3D:_e,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ie,scissor:Je,viewport:ze,reset:Le}}function _p(i,e,t,n){let s=S_(n);switch(t){case Kp:return i*e;case $p:return i*e;case em:return i*e*2;case nf:return i*e/s.components*s.byteLength;case sf:return i*e/s.components*s.byteLength;case tm:return i*e*2/s.components*s.byteLength;case rf:return i*e*2/s.components*s.byteLength;case Qp:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case of:return i*e*4/s.components*s.byteLength;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vu:case Gu:return Math.max(i,16)*Math.max(e,8)/4;case ku:case Hu:return Math.max(i,8)*Math.max(e,8)/2;case Wu:case qu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ju:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $u:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dc:case ah:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nm:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uh:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S_(i){switch(i){case Es:case jp:return{byteLength:1,components:1};case ca:case Zp:case Sa:return{byteLength:2,components:1};case ef:case tf:return{byteLength:2,components:4};case Rr:case $h:case Ji:return{byteLength:4,components:1};case Jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function w_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,C){return d?new OffscreenCanvas(N,C):la("canvas")}function y(N,C,W){let he=1,de=ge(N);if((de.width>W||de.height>W)&&(he=W/Math.max(de.width,de.height)),he<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let le=Math.floor(he*de.width),_e=Math.floor(he*de.height);h===void 0&&(h=g(le,_e));let ve=C?g(le,_e):h;return ve.width=le,ve.height=_e,ve.getContext("2d").drawImage(N,0,0,le,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+le+"x"+_e+")."),ve}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,C,W,he,de=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let le=C;if(C===i.RED&&(W===i.FLOAT&&(le=i.R32F),W===i.HALF_FLOAT&&(le=i.R16F),W===i.UNSIGNED_BYTE&&(le=i.R8)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(le=i.R8UI),W===i.UNSIGNED_SHORT&&(le=i.R16UI),W===i.UNSIGNED_INT&&(le=i.R32UI),W===i.BYTE&&(le=i.R8I),W===i.SHORT&&(le=i.R16I),W===i.INT&&(le=i.R32I)),C===i.RG&&(W===i.FLOAT&&(le=i.RG32F),W===i.HALF_FLOAT&&(le=i.RG16F),W===i.UNSIGNED_BYTE&&(le=i.RG8)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(le=i.RG8UI),W===i.UNSIGNED_SHORT&&(le=i.RG16UI),W===i.UNSIGNED_INT&&(le=i.RG32UI),W===i.BYTE&&(le=i.RG8I),W===i.SHORT&&(le=i.RG16I),W===i.INT&&(le=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(le=i.RGB8UI),W===i.UNSIGNED_SHORT&&(le=i.RGB16UI),W===i.UNSIGNED_INT&&(le=i.RGB32UI),W===i.BYTE&&(le=i.RGB8I),W===i.SHORT&&(le=i.RGB16I),W===i.INT&&(le=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),W===i.UNSIGNED_INT&&(le=i.RGBA32UI),W===i.BYTE&&(le=i.RGBA8I),W===i.SHORT&&(le=i.RGBA16I),W===i.INT&&(le=i.RGBA32I)),C===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),C===i.RGBA){let _e=de?pl:Gt.getTransfer(he);W===i.FLOAT&&(le=i.RGBA32F),W===i.HALF_FLOAT&&(le=i.RGBA16F),W===i.UNSIGNED_BYTE&&(le=_e===un?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(N,C){let W;return N?C===null||C===Rr||C===vo?W=i.DEPTH24_STENCIL8:C===Ji?W=i.DEPTH32F_STENCIL8:C===ca&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Rr||C===vo?W=i.DEPTH_COMPONENT24:C===Ji?W=i.DEPTH_COMPONENT32F:C===ca&&(W=i.DEPTH_COMPONENT16),W}function T(N,C){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==ti&&N.minFilter!==kn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function A(N){let C=N.target;C.removeEventListener("dispose",A),I(C),C.isVideoTexture&&u.delete(C)}function b(N){let C=N.target;C.removeEventListener("dispose",b),_(C)}function I(N){let C=n.get(N);if(C.__webglInit===void 0)return;let W=N.source,he=f.get(W);if(he){let de=he[C.__cacheKey];de.usedTimes--,de.usedTimes===0&&S(N),Object.keys(he).length===0&&f.delete(W)}n.remove(N)}function S(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let W=N.source,he=f.get(W);delete he[C.__cacheKey],o.memory.textures--}function _(N){let C=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(C.__webglFramebuffer[he]))for(let de=0;de<C.__webglFramebuffer[he].length;de++)i.deleteFramebuffer(C.__webglFramebuffer[he][de]);else i.deleteFramebuffer(C.__webglFramebuffer[he]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[he])}else{if(Array.isArray(C.__webglFramebuffer))for(let he=0;he<C.__webglFramebuffer.length;he++)i.deleteFramebuffer(C.__webglFramebuffer[he]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let he=0;he<C.__webglColorRenderbuffer.length;he++)C.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[he]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let W=N.textures;for(let he=0,de=W.length;he<de;he++){let le=n.get(W[he]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(W[he])}n.remove(N)}let E=0;function R(){E=0}function L(){let N=E;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),E+=1,N}function D(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function V(N,C){let W=n.get(N);if(N.isVideoTexture&&oe(N),N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){let he=N.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(W,N,C);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function G(N,C){let W=n.get(N);if(N.version>0&&W.__version!==N.version){B(W,N,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function Y(N,C){let W=n.get(N);if(N.version>0&&W.__version!==N.version){B(W,N,C);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function j(N,C){let W=n.get(N);if(N.version>0&&W.__version!==N.version){O(W,N,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}let K={[Ui]:i.REPEAT,[ws]:i.CLAMP_TO_EDGE,[Er]:i.MIRRORED_REPEAT},re={[ti]:i.NEAREST,[Qh]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[ta]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},ee={[f1]:i.NEVER,[y1]:i.ALWAYS,[d1]:i.LESS,[sm]:i.LEQUAL,[p1]:i.EQUAL,[x1]:i.GEQUAL,[m1]:i.GREATER,[g1]:i.NOTEQUAL};function U(N,C){if(C.type===Ji&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===kn||C.magFilter===ta||C.magFilter===oo||C.magFilter===hi||C.minFilter===kn||C.minFilter===ta||C.minFilter===oo||C.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,K[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,K[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,K[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,re[C.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,re[C.minFilter]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ee[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ti||C.minFilter!==oo&&C.minFilter!==hi||C.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function q(N,C){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",A));let he=C.source,de=f.get(he);de===void 0&&(de={},f.set(he,de));let le=D(C);if(le!==N.__cacheKey){de[le]===void 0&&(de[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),de[le].usedTimes++;let _e=de[N.__cacheKey];_e!==void 0&&(de[N.__cacheKey].usedTimes--,_e.usedTimes===0&&S(C)),N.__cacheKey=le,N.__webglTexture=de[le].texture}return W}function B(N,C,W){let he=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(he=i.TEXTURE_3D);let de=q(N,C),le=C.source;t.bindTexture(he,N.__webglTexture,i.TEXTURE0+W);let _e=n.get(le);if(le.version!==_e.__version||de===!0){t.activeTexture(i.TEXTURE0+W);let ve=Gt.getPrimaries(Gt.workingColorSpace),Ie=C.colorSpace===Qs?null:Gt.getPrimaries(C.colorSpace),qe=C.colorSpace===Qs||ve===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let Ce=y(C.image,!1,s.maxTextureSize);Ce=pe(C,Ce);let De=r.convert(C.format,C.colorSpace),je=r.convert(C.type),Je=v(C.internalFormat,De,je,C.colorSpace,C.isVideoTexture);U(he,C);let ze,me=C.mipmaps,we=C.isVideoTexture!==!0,Le=_e.__version===void 0||de===!0,fe=le.dataReady,Ne=T(C,Ce);if(C.isDepthTexture)Je=x(C.format===Mo,C.type),Le&&(we?t.texStorage2D(i.TEXTURE_2D,1,Je,Ce.width,Ce.height):t.texImage2D(i.TEXTURE_2D,0,Je,Ce.width,Ce.height,0,De,je,null));else if(C.isDataTexture)if(me.length>0){we&&Le&&t.texStorage2D(i.TEXTURE_2D,Ne,Je,me[0].width,me[0].height);for(let Se=0,be=me.length;Se<be;Se++)ze=me[Se],we?fe&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,ze.width,ze.height,De,je,ze.data):t.texImage2D(i.TEXTURE_2D,Se,Je,ze.width,ze.height,0,De,je,ze.data);C.generateMipmaps=!1}else we?(Le&&t.texStorage2D(i.TEXTURE_2D,Ne,Je,Ce.width,Ce.height),fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce.width,Ce.height,De,je,Ce.data)):t.texImage2D(i.TEXTURE_2D,0,Je,Ce.width,Ce.height,0,De,je,Ce.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){we&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Je,me[0].width,me[0].height,Ce.depth);for(let Se=0,be=me.length;Se<be;Se++)if(ze=me[Se],C.format!==Zn)if(De!==null)if(we){if(fe)if(C.layerUpdates.size>0){let Be=_p(ze.width,ze.height,C.format,C.type);for(let Pe of C.layerUpdates){let Xe=ze.data.subarray(Pe*Be/ze.data.BYTES_PER_ELEMENT,(Pe+1)*Be/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Pe,ze.width,ze.height,1,De,Xe)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,ze.width,ze.height,Ce.depth,De,ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Je,ze.width,ze.height,Ce.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,ze.width,ze.height,Ce.depth,De,je,ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Je,ze.width,ze.height,Ce.depth,0,De,je,ze.data)}else{we&&Le&&t.texStorage2D(i.TEXTURE_2D,Ne,Je,me[0].width,me[0].height);for(let Se=0,be=me.length;Se<be;Se++)ze=me[Se],C.format!==Zn?De!==null?we?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,ze.width,ze.height,De,ze.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Je,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?fe&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,ze.width,ze.height,De,je,ze.data):t.texImage2D(i.TEXTURE_2D,Se,Je,ze.width,ze.height,0,De,je,ze.data)}else if(C.isDataArrayTexture)if(we){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Je,Ce.width,Ce.height,Ce.depth),fe)if(C.layerUpdates.size>0){let Se=_p(Ce.width,Ce.height,C.format,C.type);for(let be of C.layerUpdates){let Be=Ce.data.subarray(be*Se/Ce.data.BYTES_PER_ELEMENT,(be+1)*Se/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Ce.width,Ce.height,1,De,je,Be)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,De,je,Ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,Ce.width,Ce.height,Ce.depth,0,De,je,Ce.data);else if(C.isData3DTexture)we?(Le&&t.texStorage3D(i.TEXTURE_3D,Ne,Je,Ce.width,Ce.height,Ce.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,De,je,Ce.data)):t.texImage3D(i.TEXTURE_3D,0,Je,Ce.width,Ce.height,Ce.depth,0,De,je,Ce.data);else if(C.isFramebufferTexture){if(Le)if(we)t.texStorage2D(i.TEXTURE_2D,Ne,Je,Ce.width,Ce.height);else{let Se=Ce.width,be=Ce.height;for(let Be=0;Be<Ne;Be++)t.texImage2D(i.TEXTURE_2D,Be,Je,Se,be,0,De,je,null),Se>>=1,be>>=1}}else if(me.length>0){if(we&&Le){let Se=ge(me[0]);t.texStorage2D(i.TEXTURE_2D,Ne,Je,Se.width,Se.height)}for(let Se=0,be=me.length;Se<be;Se++)ze=me[Se],we?fe&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,De,je,ze):t.texImage2D(i.TEXTURE_2D,Se,Je,De,je,ze);C.generateMipmaps=!1}else if(we){if(Le){let Se=ge(Ce);t.texStorage2D(i.TEXTURE_2D,Ne,Je,Se.width,Se.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,je,Ce)}else t.texImage2D(i.TEXTURE_2D,0,Je,De,je,Ce);m(C)&&p(he),_e.__version=le.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function O(N,C,W){if(C.image.length!==6)return;let he=q(N,C),de=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let le=n.get(de);if(de.version!==le.__version||he===!0){t.activeTexture(i.TEXTURE0+W);let _e=Gt.getPrimaries(Gt.workingColorSpace),ve=C.colorSpace===Qs?null:Gt.getPrimaries(C.colorSpace),Ie=C.colorSpace===Qs||_e===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let qe=C.isCompressedTexture||C.image[0].isCompressedTexture,Ce=C.image[0]&&C.image[0].isDataTexture,De=[];for(let be=0;be<6;be++)!qe&&!Ce?De[be]=y(C.image[be],!0,s.maxCubemapSize):De[be]=Ce?C.image[be].image:C.image[be],De[be]=pe(C,De[be]);let je=De[0],Je=r.convert(C.format,C.colorSpace),ze=r.convert(C.type),me=v(C.internalFormat,Je,ze,C.colorSpace),we=C.isVideoTexture!==!0,Le=le.__version===void 0||he===!0,fe=de.dataReady,Ne=T(C,je);U(i.TEXTURE_CUBE_MAP,C);let Se;if(qe){we&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,me,je.width,je.height);for(let be=0;be<6;be++){Se=De[be].mipmaps;for(let Be=0;Be<Se.length;Be++){let Pe=Se[Be];C.format!==Zn?Je!==null?we?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be,0,0,Pe.width,Pe.height,Je,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be,me,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be,0,0,Pe.width,Pe.height,Je,ze,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be,me,Pe.width,Pe.height,0,Je,ze,Pe.data)}}}else{if(Se=C.mipmaps,we&&Le){Se.length>0&&Ne++;let be=ge(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,me,be.width,be.height)}for(let be=0;be<6;be++)if(Ce){we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,De[be].width,De[be].height,Je,ze,De[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,De[be].width,De[be].height,0,Je,ze,De[be].data);for(let Be=0;Be<Se.length;Be++){let Xe=Se[Be].image[be].image;we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be+1,0,0,Xe.width,Xe.height,Je,ze,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be+1,me,Xe.width,Xe.height,0,Je,ze,Xe.data)}}else{we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Je,ze,De[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,Je,ze,De[be]);for(let Be=0;Be<Se.length;Be++){let Pe=Se[Be];we?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be+1,0,0,Je,ze,Pe.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Be+1,me,Je,ze,Pe.image[be])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),le.__version=de.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Z(N,C,W,he,de,le){let _e=r.convert(W.format,W.colorSpace),ve=r.convert(W.type),Ie=v(W.internalFormat,_e,ve,W.colorSpace),qe=n.get(C),Ce=n.get(W);if(Ce.__renderTarget=C,!qe.__hasExternalTextures){let De=Math.max(1,C.width>>le),je=Math.max(1,C.height>>le);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,le,Ie,De,je,C.depth,0,_e,ve,null):t.texImage2D(de,le,Ie,De,je,0,_e,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),$(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,de,Ce.__webglTexture,0,se(C)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,de,Ce.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(N,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let he=C.depthTexture,de=he&&he.isDepthTexture?he.type:null,le=x(C.stencilBuffer,de),_e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=se(C);$(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,le,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,le,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,le,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,N)}else{let he=C.textures;for(let de=0;de<he.length;de++){let le=he[de],_e=r.convert(le.format,le.colorSpace),ve=r.convert(le.type),Ie=v(le.internalFormat,_e,ve,le.colorSpace),qe=se(C);W&&$(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ie,C.width,C.height):$(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,Ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=n.get(C.depthTexture);he.__renderTarget=C,(!he.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let de=he.__webglTexture,le=se(C);if(C.depthTexture.format===fo)$(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(C.depthTexture.format===Mo)$(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function X(N){let C=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let he=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),he){let de=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,he.removeEventListener("dispose",de)};he.addEventListener("dispose",de),C.__depthDisposeCallback=de}C.__boundDepthTexture=he}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");te(C.__webglFramebuffer,N)}else if(W){C.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[he]),C.__webglDepthbuffer[he]===void 0)C.__webglDepthbuffer[he]=i.createRenderbuffer(),F(C.__webglDepthbuffer[he],N,!1);else{let de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=C.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),F(C.__webglDepthbuffer,N,!1);else{let he=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(N,C,W){let he=n.get(N);C!==void 0&&Z(he.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&X(N)}function ce(N){let C=N.texture,W=n.get(N),he=n.get(C);N.addEventListener("dispose",b);let de=N.textures,le=N.isWebGLCubeRenderTarget===!0,_e=de.length>1;if(_e||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=C.version,o.memory.textures++),le){W.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[ve]=[];for(let Ie=0;Ie<C.mipmaps.length;Ie++)W.__webglFramebuffer[ve][Ie]=i.createFramebuffer()}else W.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let ve=0;ve<C.mipmaps.length;ve++)W.__webglFramebuffer[ve]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ve=0,Ie=de.length;ve<Ie;ve++){let qe=n.get(de[ve]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&$(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ve=0;ve<de.length;ve++){let Ie=de[ve];W.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ve]);let qe=r.convert(Ie.format,Ie.colorSpace),Ce=r.convert(Ie.type),De=v(Ie.internalFormat,qe,Ce,Ie.colorSpace,N.isXRRenderTarget===!0),je=se(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,De,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,W.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),F(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),U(i.TEXTURE_CUBE_MAP,C);for(let ve=0;ve<6;ve++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ie=0;Ie<C.mipmaps.length;Ie++)Z(W.__webglFramebuffer[ve][Ie],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ie);else Z(W.__webglFramebuffer[ve],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ve=0,Ie=de.length;ve<Ie;ve++){let qe=de[ve],Ce=n.get(qe);t.bindTexture(i.TEXTURE_2D,Ce.__webglTexture),U(i.TEXTURE_2D,qe),Z(W.__webglFramebuffer,N,qe,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),m(qe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ve=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,he.__webglTexture),U(ve,C),C.mipmaps&&C.mipmaps.length>0)for(let Ie=0;Ie<C.mipmaps.length;Ie++)Z(W.__webglFramebuffer[Ie],N,C,i.COLOR_ATTACHMENT0,ve,Ie);else Z(W.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,ve,0);m(C)&&p(ve),t.unbindTexture()}N.depthBuffer&&X(N)}function z(N){let C=N.textures;for(let W=0,he=C.length;W<he;W++){let de=C[W];if(m(de)){let le=M(N),_e=n.get(de).__webglTexture;t.bindTexture(le,_e),p(le),t.unbindTexture()}}}let Q=[],w=[];function ae(N){if(N.samples>0){if($(N)===!1){let C=N.textures,W=N.width,he=N.height,de=i.COLOR_BUFFER_BIT,le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(N),ve=C.length>1;if(ve)for(let Ie=0;Ie<C.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ie=0;Ie<C.length;Ie++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Ie]);let qe=n.get(C[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,W,he,0,0,W,he,de,i.NEAREST),c===!0&&(Q.length=0,w.length=0,Q.push(i.COLOR_ATTACHMENT0+Ie),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Q.push(le),w.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ie=0;Ie<C.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Ie]);let qe=n.get(C[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function se(N){return Math.min(s.maxSamples,N.samples)}function $(N){let C=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function oe(N){let C=o.render.frame;u.get(N)!==C&&(u.set(N,C),N.update())}function pe(N,C){let W=N.colorSpace,he=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==ri&&W!==Qs&&(Gt.getTransfer(W)===un?(he!==Zn||de!==Es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function ge(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=j,this.rebindTextures=ue,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=$}function A_(i,e){function t(n,s=Qs){let r,o=Gt.getTransfer(s);if(n===Es)return i.UNSIGNED_BYTE;if(n===ef)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jp)return i.BYTE;if(n===Zp)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===$h)return i.INT;if(n===Rr)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===Sa)return i.HALF_FLOAT;if(n===Kp)return i.ALPHA;if(n===Qp)return i.RGB;if(n===Zn)return i.RGBA;if(n===$p)return i.LUMINANCE;if(n===em)return i.LUMINANCE_ALPHA;if(n===fo)return i.DEPTH_COMPONENT;if(n===Mo)return i.DEPTH_STENCIL;if(n===nf)return i.RED;if(n===sf)return i.RED_INTEGER;if(n===tm)return i.RG;if(n===rf)return i.RG_INTEGER;if(n===of)return i.RGBA_INTEGER;if(n===Cc||n===Pc||n===Ic||n===Lc)if(o===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ku||n===Vu||n===Hu||n===Gu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ku)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wu||n===qu||n===Xu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wu||n===qu)return o===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yu||n===ju||n===Zu||n===Ju||n===Ku||n===Qu||n===$u||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ju)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ju)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ku)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qu)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$u)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===th)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ih)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oh)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===ah||n===ch)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return o===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nm||n===lh||n===uh||n===hh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Th=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},T_={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Jn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:E_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends Rs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,y=new Eh,m=t.getContextAttributes(),p=null,M=null,v=[],x=[],T=new He,A=null,b=new Bn;b.viewport=new Qt;let I=new Bn;I.viewport=new Qt;let S=[b,I],_=new Th,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let O=v[B];return O===void 0&&(O=new sa,v[B]=O),O.getTargetRaySpace()},this.getControllerGrip=function(B){let O=v[B];return O===void 0&&(O=new sa,v[B]=O),O.getGripSpace()},this.getHand=function(B){let O=v[B];return O===void 0&&(O=new sa,v[B]=O),O.getHandSpace()};function L(B){let O=x.indexOf(B.inputSource);if(O===-1)return;let Z=v[O];Z!==void 0&&(Z.update(B.inputSource,B.frame,l||o),Z.dispatchEvent({type:B.type,data:B.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",V);for(let B=0;B<v.length;B++){let O=x[B];O!==null&&(x[B]=null,v[B].disconnect(O))}E=null,R=null,y.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,M=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let O={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,O),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Cs(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:Es,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let O=null,Z=null,F=null;m.depth&&(F=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,O=m.stencil?Mo:fo,Z=m.stencil?vo:Rr);let te={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Cs(f.textureWidth,f.textureHeight,{format:Zn,type:Es,depthTexture:new Hc(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function V(B){for(let O=0;O<B.removed.length;O++){let Z=B.removed[O],F=x.indexOf(Z);F>=0&&(x[F]=null,v[F].disconnect(Z))}for(let O=0;O<B.added.length;O++){let Z=B.added[O],F=x.indexOf(Z);if(F===-1){for(let X=0;X<v.length;X++)if(X>=x.length){x.push(Z),F=X;break}else if(x[X]===null){x[X]=Z,F=X;break}if(F===-1)break}let te=v[F];te&&te.connect(Z)}}let G=new ne,Y=new ne;function j(B,O,Z){G.setFromMatrixPosition(O.matrixWorld),Y.setFromMatrixPosition(Z.matrixWorld);let F=G.distanceTo(Y),te=O.projectionMatrix.elements,X=Z.projectionMatrix.elements,ue=te[14]/(te[10]-1),ce=te[14]/(te[10]+1),z=(te[9]+1)/te[5],Q=(te[9]-1)/te[5],w=(te[8]-1)/te[0],ae=(X[8]+1)/X[0],se=ue*w,$=ue*ae,oe=F/(-w+ae),pe=oe*-w;if(O.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(pe),B.translateZ(oe),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),te[10]===-1)B.projectionMatrix.copy(O.projectionMatrix),B.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let ge=ue+oe,N=ce+oe,C=se-pe,W=$+(F-pe),he=z*ce/N*ge,de=Q*ce/N*ge;B.projectionMatrix.makePerspective(C,W,he,de,ge,N),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function K(B,O){O===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(O.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let O=B.near,Z=B.far;y.texture!==null&&(y.depthNear>0&&(O=y.depthNear),y.depthFar>0&&(Z=y.depthFar)),_.near=I.near=b.near=O,_.far=I.far=b.far=Z,(E!==_.near||R!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,R=_.far),b.layers.mask=B.layers.mask|2,I.layers.mask=B.layers.mask|4,_.layers.mask=b.layers.mask|I.layers.mask;let F=B.parent,te=_.cameras;K(_,F);for(let X=0;X<te.length;X++)K(te[X],F);te.length===2?j(_,b,I):_.projectionMatrix.copy(b.projectionMatrix),re(B,_,F)};function re(B,O,Z){Z===null?B.matrix.copy(O.matrixWorld):(B.matrix.copy(Z.matrixWorld),B.matrix.invert(),B.matrix.multiply(O.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(O.projectionMatrix),B.projectionMatrixInverse.copy(O.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=So*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let ee=null;function U(B,O){if(u=O.getViewerPose(l||o),g=O,u!==null){let Z=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let F=!1;Z.length!==_.cameras.length&&(_.cameras.length=0,F=!0);for(let X=0;X<Z.length;X++){let ue=Z[X],ce=null;if(d!==null)ce=d.getViewport(ue);else{let Q=h.getViewSubImage(f,ue);ce=Q.viewport,X===0&&(e.setRenderTargetTextures(M,Q.colorTexture,f.ignoreDepthValues?void 0:Q.depthStencilTexture),e.setRenderTarget(M))}let z=S[X];z===void 0&&(z=new Bn,z.layers.enable(X),z.viewport=new Qt,S[X]=z),z.matrix.fromArray(ue.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(ue.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(ce.x,ce.y,ce.width,ce.height),X===0&&(_.matrix.copy(z.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),F===!0&&_.cameras.push(z)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")){let X=h.getDepthInformation(Z[0]);X&&X.isValid&&X.texture&&y.init(e,X,s.renderState)}}for(let Z=0;Z<v.length;Z++){let F=x[Z],te=v[Z];F!==null&&te!==void 0&&te.update(F,O,l||o)}ee&&ee(B,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}let q=new cm;q.setAnimationLoop(U),this.setAnimationLoop=function(B){ee=B},this.dispose=function(){}}},_r=new ni,C_=new ft;function P_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,am(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,_r.copy(x),_r.x*=-1,_r.y*=-1,_r.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),m.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(_r)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let x=v.program;n.uniformBlockBinding(M,x)}function l(M,v){let x=s[M.id];x===void 0&&(g(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(M,T);let A=e.render.frame;r[M.id]!==A&&(f(M),r[M.id]=A)}function u(M){let v=h();M.__bindingPointIndex=v;let x=i.createBuffer(),T=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,b=x.length;A<b;A++){let I=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,_=I.length;S<_;S++){let E=I[S];if(d(E,A,S,T)===!0){let R=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],D=0;for(let V=0;V<L.length;V++){let G=L[V],Y=y(G);typeof G=="number"||typeof G=="boolean"?(E.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,R+D,E.__data)):G.isMatrix3?(E.__data[0]=G.elements[0],E.__data[1]=G.elements[1],E.__data[2]=G.elements[2],E.__data[3]=0,E.__data[4]=G.elements[3],E.__data[5]=G.elements[4],E.__data[6]=G.elements[5],E.__data[7]=0,E.__data[8]=G.elements[6],E.__data[9]=G.elements[7],E.__data[10]=G.elements[8],E.__data[11]=0):(G.toArray(E.__data,D),D+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,x,T){let A=M.value,b=v+"_"+x;if(T[b]===void 0)return typeof A=="number"||typeof A=="boolean"?T[b]=A:T[b]=A.clone(),!0;{let I=T[b];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return T[b]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(M){let v=M.uniforms,x=0,T=16;for(let b=0,I=v.length;b<I;b++){let S=Array.isArray(v[b])?v[b]:[v[b]];for(let _=0,E=S.length;_<E;_++){let R=S[_],L=Array.isArray(R.value)?R.value:[R.value];for(let D=0,V=L.length;D<V;D++){let G=L[D],Y=y(G),j=x%T,K=j%Y.boundary,re=j+K;x+=K,re!==0&&T-re<Y.storage&&(x+=T-re),R.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=Y.storage}}}let A=x%T;return A>0&&(x+=T-A),M.__size=x,M.__cache={},this}function y(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Gc=class{constructor(e={}){let{canvas:t=N1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=tr,this.toneMappingExposure=1;let x=this,T=!1,A=0,b=0,I=null,S=-1,_=null,E=new Qt,R=new Qt,L=null,D=new Ue(0),V=0,G=t.width,Y=t.height,j=1,K=null,re=null,ee=new Qt(0,0,G,Y),U=new Qt(0,0,G,Y),q=!1,B=new ha,O=!1,Z=!1,F=new ft,te=new ft,X=new ne,ue=new Qt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function Q(){return I===null?j:1}let w=n;function ae(k,P){return t.getContext(k,P)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),w===null){let P="webgl2";if(w=ae(P,k),w===null)throw ae(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let se,$,oe,pe,ge,N,C,W,he,de,le,_e,ve,Ie,qe,Ce,De,je,Je,ze,me,we,Le,fe;function Ne(){se=new Yv(w),se.init(),we=new A_(w,se),$=new Vv(w,se,e,we),oe=new b_(w,se),$.reverseDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),pe=new Jv(w),ge=new l_,N=new w_(w,se,oe,ge,$,we,pe),C=new Gv(x),W=new Xv(x),he=new ix(w),Le=new Bv(w,he),de=new jv(w,he,pe,Le),le=new Qv(w,de,he,pe),Je=new Kv(w,$,N),Ce=new Hv(ge),_e=new c_(x,C,W,se,$,Le,Ce),ve=new P_(x,ge),Ie=new h_,qe=new x_(se),je=new zv(x,C,W,oe,le,d,c),De=new M_(x,le,$),fe=new I_(w,pe,$,oe),ze=new kv(w,se,pe),me=new Zv(w,se,pe),pe.programs=_e.programs,x.capabilities=$,x.extensions=se,x.properties=ge,x.renderLists=Ie,x.shadowMap=De,x.state=oe,x.info=pe}Ne();let Se=new Rh(x,w);this.xr=Se,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let k=se.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=se.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(k){k!==void 0&&(j=k,this.setSize(G,Y,!1))},this.getSize=function(k){return k.set(G,Y)},this.setSize=function(k,P,H=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=k,Y=P,t.width=Math.floor(k*j),t.height=Math.floor(P*j),H===!0&&(t.style.width=k+"px",t.style.height=P+"px"),this.setViewport(0,0,k,P)},this.getDrawingBufferSize=function(k){return k.set(G*j,Y*j).floor()},this.setDrawingBufferSize=function(k,P,H){G=k,Y=P,j=H,t.width=Math.floor(k*H),t.height=Math.floor(P*H),this.setViewport(0,0,k,P)},this.getCurrentViewport=function(k){return k.copy(E)},this.getViewport=function(k){return k.copy(ee)},this.setViewport=function(k,P,H,ie){k.isVector4?ee.set(k.x,k.y,k.z,k.w):ee.set(k,P,H,ie),oe.viewport(E.copy(ee).multiplyScalar(j).round())},this.getScissor=function(k){return k.copy(U)},this.setScissor=function(k,P,H,ie){k.isVector4?U.set(k.x,k.y,k.z,k.w):U.set(k,P,H,ie),oe.scissor(R.copy(U).multiplyScalar(j).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(k){oe.setScissorTest(q=k)},this.setOpaqueSort=function(k){K=k},this.setTransparentSort=function(k){re=k},this.getClearColor=function(k){return k.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(k=!0,P=!0,H=!0){let ie=0;if(k){let J=!1;if(I!==null){let Me=I.texture.format;J=Me===of||Me===rf||Me===sf}if(J){let Me=I.texture.type,ye=Me===Es||Me===Rr||Me===ca||Me===vo||Me===ef||Me===tf,Ae=je.getClearColor(),Re=je.getClearAlpha(),Ee=Ae.r,Oe=Ae.g,Te=Ae.b;ye?(g[0]=Ee,g[1]=Oe,g[2]=Te,g[3]=Re,w.clearBufferuiv(w.COLOR,0,g)):(y[0]=Ee,y[1]=Oe,y[2]=Te,y[3]=Re,w.clearBufferiv(w.COLOR,0,y))}else ie|=w.COLOR_BUFFER_BIT}P&&(ie|=w.DEPTH_BUFFER_BIT),H&&(ie|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Ie.dispose(),qe.dispose(),ge.dispose(),C.dispose(),W.dispose(),le.dispose(),Le.dispose(),fe.dispose(),_e.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",jt),Se.removeEventListener("sessionend",sn),hn.stop()};function be(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let k=pe.autoReset,P=De.enabled,H=De.autoUpdate,ie=De.needsUpdate,J=De.type;Ne(),pe.autoReset=k,De.enabled=P,De.autoUpdate=H,De.needsUpdate=ie,De.type=J}function Pe(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Xe(k){let P=k.target;P.removeEventListener("dispose",Xe),rt(P)}function rt(k){bt(k),ge.remove(k)}function bt(k){let P=ge.get(k).programs;P!==void 0&&(P.forEach(function(H){_e.releaseProgram(H)}),k.isShaderMaterial&&_e.releaseShaderCache(k))}this.renderBufferDirect=function(k,P,H,ie,J,Me){P===null&&(P=ce);let ye=J.isMesh&&J.matrixWorld.determinant()<0,Ae=xe(k,P,H,ie,J);oe.setMaterial(ie,ye);let Re=H.index,Ee=1;if(ie.wireframe===!0){if(Re=de.getWireframeAttribute(H),Re===void 0)return;Ee=2}let Oe=H.drawRange,Te=H.attributes.position,Ve=Oe.start*Ee,We=(Oe.start+Oe.count)*Ee;Me!==null&&(Ve=Math.max(Ve,Me.start*Ee),We=Math.min(We,(Me.start+Me.count)*Ee)),Re!==null?(Ve=Math.max(Ve,0),We=Math.min(We,Re.count)):Te!=null&&(Ve=Math.max(Ve,0),We=Math.min(We,Te.count));let Ke=We-Ve;if(Ke<0||Ke===1/0)return;Le.setup(J,ie,Ae,H,Re);let ot,et=ze;if(Re!==null&&(ot=he.get(Re),et=me,et.setIndex(ot)),J.isMesh)ie.wireframe===!0?(oe.setLineWidth(ie.wireframeLinewidth*Q()),et.setMode(w.LINES)):et.setMode(w.TRIANGLES);else if(J.isLine){let Ye=ie.linewidth;Ye===void 0&&(Ye=1),oe.setLineWidth(Ye*Q()),J.isLineSegments?et.setMode(w.LINES):J.isLineLoop?et.setMode(w.LINE_LOOP):et.setMode(w.LINE_STRIP)}else J.isPoints?et.setMode(w.POINTS):J.isSprite&&et.setMode(w.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)et.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))et.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ye=J._multiDrawStarts,it=J._multiDrawCounts,tt=J._multiDrawCount,vt=Re?he.get(Re).bytesPerElement:1,Ot=ge.get(ie).currentProgram.getUniforms();for(let At=0;At<tt;At++)Ot.setValue(w,"_gl_DrawID",At),et.render(Ye[At]/vt,it[At])}else if(J.isInstancedMesh)et.renderInstances(Ve,Ke,J.count);else if(H.isInstancedBufferGeometry){let Ye=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,it=Math.min(H.instanceCount,Ye);et.renderInstances(Ve,Ke,it)}else et.render(Ve,Ke)};function ut(k,P,H){k.transparent===!0&&k.side===at&&k.forceSinglePass===!1?(k.side=pi,k.needsUpdate=!0,ci(k,P,H),k.side=Di,k.needsUpdate=!0,ci(k,P,H),k.side=at):ci(k,P,H)}this.compile=function(k,P,H=null){H===null&&(H=k),p=qe.get(H),p.init(P),v.push(p),H.traverseVisible(function(J){J.isLight&&J.layers.test(P.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),k!==H&&k.traverseVisible(function(J){J.isLight&&J.layers.test(P.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ie=new Set;return k.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Me=J.material;if(Me)if(Array.isArray(Me))for(let ye=0;ye<Me.length;ye++){let Ae=Me[ye];ut(Ae,H,J),ie.add(Ae)}else ut(Me,H,J),ie.add(Me)}),v.pop(),p=null,ie},this.compileAsync=function(k,P,H=null){let ie=this.compile(k,P,H);return new Promise(J=>{function Me(){if(ie.forEach(function(ye){ge.get(ye).currentProgram.isReady()&&ie.delete(ye)}),ie.size===0){J(k);return}setTimeout(Me,10)}se.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Mt=null;function It(k){Mt&&Mt(k)}function jt(){hn.stop()}function sn(){hn.start()}let hn=new cm;hn.setAnimationLoop(It),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(k){Mt=k,Se.setAnimationLoop(k),k===null?hn.stop():hn.start()},Se.addEventListener("sessionstart",jt),Se.addEventListener("sessionend",sn),this.render=function(k,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(P),P=Se.getCamera()),k.isScene===!0&&k.onBeforeRender(x,k,P,I),p=qe.get(k,v.length),p.init(P),v.push(p),te.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),B.setFromProjectionMatrix(te),Z=this.localClippingEnabled,O=Ce.init(this.clippingPlanes,Z),m=Ie.get(k,M.length),m.init(),M.push(m),Se.enabled===!0&&Se.isPresenting===!0){let Me=x.xr.getDepthSensingMesh();Me!==null&&fn(Me,P,-1/0,x.sortObjects)}fn(k,P,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,re),z=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,z&&je.addToRenderList(m,k),this.info.render.frame++,O===!0&&Ce.beginShadows();let H=p.state.shadowsArray;De.render(H,k,P),O===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,J=m.transmissive;if(p.setupLights(),P.isArrayCamera){let Me=P.cameras;if(J.length>0)for(let ye=0,Ae=Me.length;ye<Ae;ye++){let Re=Me[ye];Wt(ie,J,k,Re)}z&&je.render(k);for(let ye=0,Ae=Me.length;ye<Ae;ye++){let Re=Me[ye];rn(m,k,Re,Re.viewport)}}else J.length>0&&Wt(ie,J,k,P),z&&je.render(k),rn(m,k,P);I!==null&&(N.updateMultisampleRenderTarget(I),N.updateRenderTargetMipmap(I)),k.isScene===!0&&k.onAfterRender(x,k,P),Le.resetDefaultState(),S=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],O===!0&&Ce.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function fn(k,P,H,ie){if(k.visible===!1)return;if(k.layers.test(P.layers)){if(k.isGroup)H=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(P);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||B.intersectsSprite(k)){ie&&ue.setFromMatrixPosition(k.matrixWorld).applyMatrix4(te);let ye=le.update(k),Ae=k.material;Ae.visible&&m.push(k,ye,Ae,H,ue.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||B.intersectsObject(k))){let ye=le.update(k),Ae=k.material;if(ie&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),ue.copy(k.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ue.copy(ye.boundingSphere.center)),ue.applyMatrix4(k.matrixWorld).applyMatrix4(te)),Array.isArray(Ae)){let Re=ye.groups;for(let Ee=0,Oe=Re.length;Ee<Oe;Ee++){let Te=Re[Ee],Ve=Ae[Te.materialIndex];Ve&&Ve.visible&&m.push(k,ye,Ve,H,ue.z,Te)}}else Ae.visible&&m.push(k,ye,Ae,H,ue.z,null)}}let Me=k.children;for(let ye=0,Ae=Me.length;ye<Ae;ye++)fn(Me[ye],P,H,ie)}function rn(k,P,H,ie){let J=k.opaque,Me=k.transmissive,ye=k.transparent;p.setupLightsView(H),O===!0&&Ce.setGlobalState(x.clippingPlanes,H),ie&&oe.viewport(E.copy(ie)),J.length>0&&Cn(J,P,H),Me.length>0&&Cn(Me,P,H),ye.length>0&&Cn(ye,P,H),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Wt(k,P,H,ie){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new Cs(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Sa:Es,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gt.workingColorSpace}));let Me=p.state.transmissionRenderTarget[ie.id],ye=ie.viewport||E;Me.setSize(ye.z,ye.w);let Ae=x.getRenderTarget();x.setRenderTarget(Me),x.getClearColor(D),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),z&&je.render(H);let Re=x.toneMapping;x.toneMapping=tr;let Ee=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),O===!0&&Ce.setGlobalState(x.clippingPlanes,ie),Cn(k,H,ie),N.updateMultisampleRenderTarget(Me),N.updateRenderTargetMipmap(Me),se.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Te=0,Ve=P.length;Te<Ve;Te++){let We=P[Te],Ke=We.object,ot=We.geometry,et=We.material,Ye=We.group;if(et.side===at&&Ke.layers.test(ie.layers)){let it=et.side;et.side=pi,et.needsUpdate=!0,gn(Ke,H,ie,ot,et,Ye),et.side=it,et.needsUpdate=!0,Oe=!0}}Oe===!0&&(N.updateMultisampleRenderTarget(Me),N.updateRenderTargetMipmap(Me))}x.setRenderTarget(Ae),x.setClearColor(D,V),Ee!==void 0&&(ie.viewport=Ee),x.toneMapping=Re}function Cn(k,P,H){let ie=P.isScene===!0?P.overrideMaterial:null;for(let J=0,Me=k.length;J<Me;J++){let ye=k[J],Ae=ye.object,Re=ye.geometry,Ee=ie===null?ye.material:ie,Oe=ye.group;Ae.layers.test(H.layers)&&gn(Ae,P,H,Re,Ee,Oe)}}function gn(k,P,H,ie,J,Me){k.onBeforeRender(x,P,H,ie,J,Me),k.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),J.onBeforeRender(x,P,H,ie,k,Me),J.transparent===!0&&J.side===at&&J.forceSinglePass===!1?(J.side=pi,J.needsUpdate=!0,x.renderBufferDirect(H,P,ie,J,k,Me),J.side=Di,J.needsUpdate=!0,x.renderBufferDirect(H,P,ie,J,k,Me),J.side=at):x.renderBufferDirect(H,P,ie,J,k,Me),k.onAfterRender(x,P,H,ie,J,Me)}function ci(k,P,H){P.isScene!==!0&&(P=ce);let ie=ge.get(k),J=p.state.lights,Me=p.state.shadowsArray,ye=J.state.version,Ae=_e.getParameters(k,J.state,Me,P,H),Re=_e.getProgramCacheKey(Ae),Ee=ie.programs;ie.environment=k.isMeshStandardMaterial?P.environment:null,ie.fog=P.fog,ie.envMap=(k.isMeshStandardMaterial?W:C).get(k.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&k.envMap===null?P.environmentRotation:k.envMapRotation,Ee===void 0&&(k.addEventListener("dispose",Xe),Ee=new Map,ie.programs=Ee);let Oe=Ee.get(Re);if(Oe!==void 0){if(ie.currentProgram===Oe&&ie.lightsStateVersion===ye)return Ti(k,Ae),Oe}else Ae.uniforms=_e.getUniforms(k),k.onBeforeCompile(Ae,x),Oe=_e.acquireProgram(Ae,Re),Ee.set(Re,Oe),ie.uniforms=Ae.uniforms;let Te=ie.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Te.clippingPlanes=Ce.uniform),Ti(k,Ae),ie.needsLights=Ge(k),ie.lightsStateVersion=ye,ie.needsLights&&(Te.ambientLightColor.value=J.state.ambient,Te.lightProbe.value=J.state.probe,Te.directionalLights.value=J.state.directional,Te.directionalLightShadows.value=J.state.directionalShadow,Te.spotLights.value=J.state.spot,Te.spotLightShadows.value=J.state.spotShadow,Te.rectAreaLights.value=J.state.rectArea,Te.ltc_1.value=J.state.rectAreaLTC1,Te.ltc_2.value=J.state.rectAreaLTC2,Te.pointLights.value=J.state.point,Te.pointLightShadows.value=J.state.pointShadow,Te.hemisphereLights.value=J.state.hemi,Te.directionalShadowMap.value=J.state.directionalShadowMap,Te.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Te.spotShadowMap.value=J.state.spotShadowMap,Te.spotLightMatrix.value=J.state.spotLightMatrix,Te.spotLightMap.value=J.state.spotLightMap,Te.pointShadowMap.value=J.state.pointShadowMap,Te.pointShadowMatrix.value=J.state.pointShadowMatrix),ie.currentProgram=Oe,ie.uniformsList=null,Oe}function Jt(k){if(k.uniformsList===null){let P=k.currentProgram.getUniforms();k.uniformsList=mo.seqWithValue(P.seq,k.uniforms)}return k.uniformsList}function Ti(k,P){let H=ge.get(k);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function xe(k,P,H,ie,J){P.isScene!==!0&&(P=ce),N.resetTextureUnits();let Me=P.fog,ye=ie.isMeshStandardMaterial?P.environment:null,Ae=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ri,Re=(ie.isMeshStandardMaterial?W:C).get(ie.envMap||ye),Ee=ie.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Oe=!!H.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Te=!!H.morphAttributes.position,Ve=!!H.morphAttributes.normal,We=!!H.morphAttributes.color,Ke=tr;ie.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ke=x.toneMapping);let ot=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=ot!==void 0?ot.length:0,Ye=ge.get(ie),it=p.state.lights;if(O===!0&&(Z===!0||k!==_)){let qt=k===_&&ie.id===S;Ce.setState(ie,k,qt)}let tt=!1;ie.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==it.state.version||Ye.outputColorSpace!==Ae||J.isBatchedMesh&&Ye.batching===!1||!J.isBatchedMesh&&Ye.batching===!0||J.isBatchedMesh&&Ye.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ye.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ye.instancing===!1||!J.isInstancedMesh&&Ye.instancing===!0||J.isSkinnedMesh&&Ye.skinning===!1||!J.isSkinnedMesh&&Ye.skinning===!0||J.isInstancedMesh&&Ye.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ye.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ye.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ye.instancingMorph===!1&&J.morphTexture!==null||Ye.envMap!==Re||ie.fog===!0&&Ye.fog!==Me||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Ce.numPlanes||Ye.numIntersection!==Ce.numIntersection)||Ye.vertexAlphas!==Ee||Ye.vertexTangents!==Oe||Ye.morphTargets!==Te||Ye.morphNormals!==Ve||Ye.morphColors!==We||Ye.toneMapping!==Ke||Ye.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Ye.__version=ie.version);let vt=Ye.currentProgram;tt===!0&&(vt=ci(ie,P,J));let Ot=!1,At=!1,Kt=!1,St=vt.getUniforms(),Yt=Ye.uniforms;if(oe.useProgram(vt.program)&&(Ot=!0,At=!0,Kt=!0),ie.id!==S&&(S=ie.id,At=!0),Ot||_!==k){oe.buffers.depth.getReversed()?(F.copy(k.projectionMatrix),O1(F),z1(F),St.setValue(w,"projectionMatrix",F)):St.setValue(w,"projectionMatrix",k.projectionMatrix),St.setValue(w,"viewMatrix",k.matrixWorldInverse);let An=St.map.cameraPosition;An!==void 0&&An.setValue(w,X.setFromMatrixPosition(k.matrixWorld)),$.logarithmicDepthBuffer&&St.setValue(w,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&St.setValue(w,"isOrthographic",k.isOrthographicCamera===!0),_!==k&&(_=k,At=!0,Kt=!0)}if(J.isSkinnedMesh){St.setOptional(w,J,"bindMatrix"),St.setOptional(w,J,"bindMatrixInverse");let qt=J.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),St.setValue(w,"boneTexture",qt.boneTexture,N))}J.isBatchedMesh&&(St.setOptional(w,J,"batchingTexture"),St.setValue(w,"batchingTexture",J._matricesTexture,N),St.setOptional(w,J,"batchingIdTexture"),St.setValue(w,"batchingIdTexture",J._indirectTexture,N),St.setOptional(w,J,"batchingColorTexture"),J._colorsTexture!==null&&St.setValue(w,"batchingColorTexture",J._colorsTexture,N));let $t=H.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&Je.update(J,H,vt),(At||Ye.receiveShadow!==J.receiveShadow)&&(Ye.receiveShadow=J.receiveShadow,St.setValue(w,"receiveShadow",J.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Yt.envMap.value=Re,Yt.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&P.environment!==null&&(Yt.envMapIntensity.value=P.environmentIntensity),At&&(St.setValue(w,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&Fe(Yt,Kt),Me&&ie.fog===!0&&ve.refreshFogUniforms(Yt,Me),ve.refreshMaterialUniforms(Yt,ie,j,Y,p.state.transmissionRenderTarget[k.id]),mo.upload(w,Jt(Ye),Yt,N)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(mo.upload(w,Jt(Ye),Yt,N),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&St.setValue(w,"center",J.center),St.setValue(w,"modelViewMatrix",J.modelViewMatrix),St.setValue(w,"normalMatrix",J.normalMatrix),St.setValue(w,"modelMatrix",J.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let qt=ie.uniformsGroups;for(let An=0,on=qt.length;An<on;An++){let xi=qt[An];fe.update(xi,vt),fe.bind(xi,vt)}}return vt}function Fe(k,P){k.ambientLightColor.needsUpdate=P,k.lightProbe.needsUpdate=P,k.directionalLights.needsUpdate=P,k.directionalLightShadows.needsUpdate=P,k.pointLights.needsUpdate=P,k.pointLightShadows.needsUpdate=P,k.spotLights.needsUpdate=P,k.spotLightShadows.needsUpdate=P,k.rectAreaLights.needsUpdate=P,k.hemisphereLights.needsUpdate=P}function Ge(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(k,P,H){ge.get(k.texture).__webglTexture=P,ge.get(k.depthTexture).__webglTexture=H;let ie=ge.get(k);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=H===void 0,ie.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,P){let H=ge.get(k);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(k,P=0,H=0){I=k,A=P,b=H;let ie=!0,J=null,Me=!1,ye=!1;if(k){let Re=ge.get(k);if(Re.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(w.FRAMEBUFFER,null),ie=!1;else if(Re.__webglFramebuffer===void 0)N.setupRenderTarget(k);else if(Re.__hasExternalTextures)N.rebindTextures(k,ge.get(k.texture).__webglTexture,ge.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Te=k.depthTexture;if(Re.__boundDepthTexture!==Te){if(Te!==null&&ge.has(Te)&&(k.width!==Te.image.width||k.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(k)}}let Ee=k.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let Oe=ge.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Oe[P])?J=Oe[P][H]:J=Oe[P],Me=!0):k.samples>0&&N.useMultisampledRTT(k)===!1?J=ge.get(k).__webglMultisampledFramebuffer:Array.isArray(Oe)?J=Oe[H]:J=Oe,E.copy(k.viewport),R.copy(k.scissor),L=k.scissorTest}else E.copy(ee).multiplyScalar(j).floor(),R.copy(U).multiplyScalar(j).floor(),L=q;if(oe.bindFramebuffer(w.FRAMEBUFFER,J)&&ie&&oe.drawBuffers(k,J),oe.viewport(E),oe.scissor(R),oe.setScissorTest(L),Me){let Re=ge.get(k.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+P,Re.__webglTexture,H)}else if(ye){let Re=ge.get(k.texture),Ee=P||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Re.__webglTexture,H||0,Ee)}S=-1},this.readRenderTargetPixels=function(k,P,H,ie,J,Me,ye){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ge.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ye!==void 0&&(Ae=Ae[ye]),Ae){oe.bindFramebuffer(w.FRAMEBUFFER,Ae);try{let Re=k.texture,Ee=Re.format,Oe=Re.type;if(!$.textureFormatReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=k.width-ie&&H>=0&&H<=k.height-J&&w.readPixels(P,H,ie,J,we.convert(Ee),we.convert(Oe),Me)}finally{let Re=I!==null?ge.get(I).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(k,P,H,ie,J,Me,ye){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ge.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ye!==void 0&&(Ae=Ae[ye]),Ae){let Re=k.texture,Ee=Re.format,Oe=Re.type;if(!$.textureFormatReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=k.width-ie&&H>=0&&H<=k.height-J){oe.bindFramebuffer(w.FRAMEBUFFER,Ae);let Te=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Te),w.bufferData(w.PIXEL_PACK_BUFFER,Me.byteLength,w.STREAM_READ),w.readPixels(P,H,ie,J,we.convert(Ee),we.convert(Oe),0);let Ve=I!==null?ge.get(I).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,Ve);let We=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await F1(w,We,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Te),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Me),w.deleteBuffer(Te),w.deleteSync(We),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,P=null,H=0){k.isTexture!==!0&&($o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,k=arguments[1]);let ie=Math.pow(2,-H),J=Math.floor(k.image.width*ie),Me=Math.floor(k.image.height*ie),ye=P!==null?P.x:0,Ae=P!==null?P.y:0;N.setTexture2D(k,0),w.copyTexSubImage2D(w.TEXTURE_2D,H,0,0,ye,Ae,J,Me),oe.unbindTexture()},this.copyTextureToTexture=function(k,P,H=null,ie=null,J=0){k.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,k=arguments[1],P=arguments[2],J=arguments[3]||0,H=null);let Me,ye,Ae,Re,Ee,Oe,Te,Ve,We,Ke=k.isCompressedTexture?k.mipmaps[J]:k.image;H!==null?(Me=H.max.x-H.min.x,ye=H.max.y-H.min.y,Ae=H.isBox3?H.max.z-H.min.z:1,Re=H.min.x,Ee=H.min.y,Oe=H.isBox3?H.min.z:0):(Me=Ke.width,ye=Ke.height,Ae=Ke.depth||1,Re=0,Ee=0,Oe=0),ie!==null?(Te=ie.x,Ve=ie.y,We=ie.z):(Te=0,Ve=0,We=0);let ot=we.convert(P.format),et=we.convert(P.type),Ye;P.isData3DTexture?(N.setTexture3D(P,0),Ye=w.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(N.setTexture2DArray(P,0),Ye=w.TEXTURE_2D_ARRAY):(N.setTexture2D(P,0),Ye=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,P.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,P.unpackAlignment);let it=w.getParameter(w.UNPACK_ROW_LENGTH),tt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),vt=w.getParameter(w.UNPACK_SKIP_PIXELS),Ot=w.getParameter(w.UNPACK_SKIP_ROWS),At=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Ke.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ke.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Re),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ee),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Oe);let Kt=k.isDataArrayTexture||k.isData3DTexture,St=P.isDataArrayTexture||P.isData3DTexture;if(k.isRenderTargetTexture||k.isDepthTexture){let Yt=ge.get(k),$t=ge.get(P),qt=ge.get(Yt.__renderTarget),An=ge.get($t.__renderTarget);oe.bindFramebuffer(w.READ_FRAMEBUFFER,qt.__webglFramebuffer),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let on=0;on<Ae;on++)Kt&&w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ge.get(k).__webglTexture,J,Oe+on),k.isDepthTexture?(St&&w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ge.get(P).__webglTexture,J,We+on),w.blitFramebuffer(Re,Ee,Me,ye,Te,Ve,Me,ye,w.DEPTH_BUFFER_BIT,w.NEAREST)):St?w.copyTexSubImage3D(Ye,J,Te,Ve,We+on,Re,Ee,Me,ye):w.copyTexSubImage2D(Ye,J,Te,Ve,We+on,Re,Ee,Me,ye);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else St?k.isDataTexture||k.isData3DTexture?w.texSubImage3D(Ye,J,Te,Ve,We,Me,ye,Ae,ot,et,Ke.data):P.isCompressedArrayTexture?w.compressedTexSubImage3D(Ye,J,Te,Ve,We,Me,ye,Ae,ot,Ke.data):w.texSubImage3D(Ye,J,Te,Ve,We,Me,ye,Ae,ot,et,Ke):k.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,J,Te,Ve,Me,ye,ot,et,Ke.data):k.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,J,Te,Ve,Ke.width,Ke.height,ot,Ke.data):w.texSubImage2D(w.TEXTURE_2D,J,Te,Ve,Me,ye,ot,et,Ke);w.pixelStorei(w.UNPACK_ROW_LENGTH,it),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,tt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,vt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ot),w.pixelStorei(w.UNPACK_SKIP_IMAGES,At),J===0&&P.generateMipmaps&&w.generateMipmap(Ye),oe.unbindTexture()},this.copyTextureToTexture3D=function(k,P,H=null,ie=null,J=0){return k.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,ie=arguments[1]||null,k=arguments[2],P=arguments[3],J=arguments[4]||0),$o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,P,H,ie,J)},this.initRenderTarget=function(k){ge.get(k).__webglFramebuffer===void 0&&N.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?N.setTextureCube(k,0):k.isData3DTexture?N.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?N.setTexture2DArray(k,0):N.setTexture2D(k,0),oe.unbindTexture()},this.resetState=function(){A=0,b=0,I=null,oe.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return As}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};var Wc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qc=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},li=new ne,da=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var bp=new ne,Sp=new Qt,wp=new Qt,L_=new ne,Ap=new ft,vc=new ne,_u=new Mi,Tp=new ft,bu=new Cr,os=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rd,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Lt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vc),this.boundingBox.expandByPoint(vc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vc),this.boundingSphere.expandByPoint(vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_u.copy(this.boundingSphere),_u.applyMatrix4(s),e.ray.intersectsSphere(_u)!==!1&&(Tp.copy(s).invert(),bu.copy(e.ray).applyMatrix4(Tp),!(this.boundingBox!==null&&bu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===s1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sp.fromBufferAttribute(s.attributes.skinIndex,e),wp.fromBufferAttribute(s.attributes.skinWeight,e),bp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=wp.getComponent(r);if(o!==0){let a=Sp.getComponent(r);Ap.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(L_.copy(bp).applyMatrix4(Ap),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ki=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ps=class extends Jn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=ti,u=ti,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ep=new ft,D_=new ft,as=class i{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:D_;Ep.multiplyMatrices(a,t[r]),Ep.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ps(t,e,e,Zn,Ji);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ki),this.bones.push(o),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ni=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ro=new ft,Rp=new ft,Mc=[],Cp=new Lt,U_=new ft,Zo=new ct,Jo=new Mi,Bt=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),Cp.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),Jo.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),e.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ro),Rp.multiplyMatrices(n,ro),Zo.matrixWorld=Rp,Zo.raycast(e,Mc);for(let o=0,a=Mc.length;o<a;o++){let c=Mc[o];c.instanceId=r,c.object=this,t.push(c)}Mc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ps(new Float32Array(s*this.count),s,this.count,nf,Ji));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pr=class extends ii{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xc=new ne,Yc=new ne,Pp=new ft,Ko=new Cr,_c=new Mi,Su=new ne,Ip=new ne,To=class extends yt{constructor(e=new lt,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xc.fromBufferAttribute(t,s-1),Yc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xc.distanceTo(Yc);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;Pp.copy(s).invert(),Ko.copy(e.ray).applyMatrix4(Pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=l){let p=u.getX(y),M=u.getX(y+1),v=bc(this,e,Ko,c,p,M);v&&t.push(v)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(d),p=bc(this,e,Ko,c,y,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=l){let p=bc(this,e,Ko,c,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=bc(this,e,Ko,c,g-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bc(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Xc.fromBufferAttribute(o,s),Yc.fromBufferAttribute(o,r),t.distanceSqToSegment(Xc,Yc,Su,Ip)>n)return;Su.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Su);if(!(c<e.near||c>e.far))return{distance:c,point:Ip.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Lp=new ne,Dp=new ne,Eo=class extends To{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lp.fromBufferAttribute(t,s),Dp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lp.distanceTo(Dp);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jc=class extends To{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pa=class extends ii{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Up=new ft,Ch=new Cr,Sc=new Mi,wc=new ne,cs=class extends yt{constructor(e=new lt,t=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;Up.copy(s).invert(),Ch.copy(e.ray).applyMatrix4(Up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=l.getX(g);wc.fromBufferAttribute(h,m),Np(wc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,y=d;g<y;g++)wc.fromBufferAttribute(h,g),Np(wc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Np(i,e,t,n,s,r,o){let a=Ch.distanceSqToPoint(i);if(a<t){let c=new ne;Ch.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new He:new ne);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new ne,s=[],r=[],o=[],a=new ne,c=new ft;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new ne)}r[0]=new ne,o[0]=new ne;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(zn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(zn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ma=class extends Fi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new He){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ph=class extends ma{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uf(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ac=new ne,wu=new uf,Au=new uf,Tu=new uf,Ir=class extends Fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new ne){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ac.subVectors(s[0],s[1]).add(s[0]),l=Ac);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ac.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ac),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),wu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,y,m),Au.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,y,m),Tu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(wu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Au.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Tu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(wu.calc(c),Au.calc(c),Tu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function N_(i,e){let t=1-i;return t*t*e}function F_(i,e){return 2*(1-i)*i*e}function O_(i,e){return i*i*e}function ra(i,e,t,n){return N_(i,e)+F_(i,t)+O_(i,n)}function z_(i,e){let t=1-i;return t*t*t*e}function B_(i,e){let t=1-i;return 3*t*t*i*e}function k_(i,e){return 3*(1-i)*i*i*e}function V_(i,e){return i*i*i*e}function oa(i,e,t,n,s){return z_(i,e)+B_(i,t)+k_(i,n)+V_(i,s)}var Zc=class extends Fi{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(e,s.x,r.x,o.x,a.x),oa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ih=class extends Fi{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oa(e,s.x,r.x,o.x,a.x),oa(e,s.y,r.y,o.y,a.y),oa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends Fi{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lh=class extends Fi{constructor(e=new ne,t=new ne){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Fi{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,s.x,r.x,o.x),ra(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dh=class extends Fi{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ra(e,s.x,r.x,o.x),ra(e,s.y,r.y,o.y),ra(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends Fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Fp(a,c.x,l.x,u.x,h.x),Fp(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new He().fromArray(s))}return this}},Uh=Object.freeze({__proto__:null,ArcCurve:Ph,CatmullRomCurve3:Ir,CubicBezierCurve:Zc,CubicBezierCurve3:Ih,EllipseCurve:ma,LineCurve:Jc,LineCurve3:Lh,QuadraticBezierCurve:Kc,QuadraticBezierCurve3:Dh,SplineCurve:Qc}),Nh=class extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Uh[s.type]().fromJSON(s))}return this}},$c=class extends Nh{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jc(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Kc(this.currentPoint.clone(),new He(e,t),new He(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Zc(this.currentPoint.clone(),new He(e,t),new He(n,s),new He(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new ma(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},el=class i extends lt{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=zn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new ne,f=new He,d=new ne,g=new ne,y=new ne,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let M=0;M<=t;M++){let v=n+M*u*s,x=Math.sin(v),T=Math.cos(v);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*x,h.y=e[A].y,h.z=e[A].x*T,o.push(h.x,h.y,h.z),f.x=M/t,f.y=A/(e.length-1),a.push(f.x,f.y);let b=c[3*A+0]*x,I=c[3*A+1],S=c[3*A+0]*T;l.push(b,I,S)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let x=v+M*e.length,T=x,A=x+e.length,b=x+e.length+1,I=x+1;r.push(T,A,I),r.push(b,I,A)}this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var mn=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,y=[],m=n/2,p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function M(){let x=new ne,T=new ne,A=0,b=(t-e)/n;for(let I=0;I<=r;I++){let S=[],_=I/r,E=_*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,D=L*c+a,V=Math.sin(D),G=Math.cos(D);T.x=E*V,T.y=-_*n+m,T.z=E*G,h.push(T.x,T.y,T.z),x.set(V,b,G).normalize(),f.push(x.x,x.y,x.z),d.push(L,1-_),S.push(g++)}y.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let _=y[S][I],E=y[S+1][I],R=y[S+1][I+1],L=y[S][I+1];(e>0||S!==0)&&(u.push(_,E,L),A+=3),(t>0||S!==r-1)&&(u.push(E,R,L),A+=3)}l.addGroup(p,A,0),p+=A}function v(x){let T=g,A=new He,b=new ne,I=0,S=x===!0?e:t,_=x===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let E=g;for(let R=0;R<=s;R++){let D=R/s*c+a,V=Math.cos(D),G=Math.sin(D);b.x=S*G,b.y=m*_,b.z=S*V,h.push(b.x,b.y,b.z),f.push(0,_,0),A.x=V*.5+.5,A.y=G*.5*_+.5,d.push(A.x,A.y),g++}for(let R=0;R<s;R++){let L=T+R,D=E+R;x===!0?u.push(D,D+1,L):u.push(D+1,D,L),I+=3}l.addGroup(p,I,x===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tl=class i extends mn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new ne,x=new ne,T=new ne;for(let A=0;A<t.length;A+=3)d(t[A+0],v),d(t[A+1],x),d(t[A+2],T),c(v,x,T,M)}function c(M,v,x,T){let A=T+1,b=[];for(let I=0;I<=A;I++){b[I]=[];let S=M.clone().lerp(x,I/A),_=v.clone().lerp(x,I/A),E=A-I;for(let R=0;R<=E;R++)R===0&&I===A?b[I][R]=S:b[I][R]=S.clone().lerp(_,R/E)}for(let I=0;I<A;I++)for(let S=0;S<2*(A-I)-1;S++){let _=Math.floor(S/2);S%2===0?(f(b[I][_+1]),f(b[I+1][_]),f(b[I][_])):(f(b[I][_+1]),f(b[I+1][_+1]),f(b[I+1][_]))}}function l(M){let v=new ne;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let M=new ne;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let x=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(x,1-T)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){let v=o[M+0],x=o[M+2],T=o[M+4],A=Math.max(v,x,T),b=Math.min(v,x,T);A>.9&&b<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,v){let x=M*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){let M=new ne,v=new ne,x=new ne,T=new ne,A=new He,b=new He,I=new He;for(let S=0,_=0;S<r.length;S+=9,_+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),A.set(o[_+0],o[_+1]),b.set(o[_+2],o[_+3]),I.set(o[_+4],o[_+5]),T.copy(M).add(v).add(x).divideScalar(3);let E=m(T);y(A,_+0,M,E),y(b,_+2,v,E),y(I,_+4,x,E)}}function y(M,v,x,T){T<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ro=class i extends ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xa=class extends $c{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $c().fromJSON(s))}return this}},H_={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,f,d;if(n&&(r=Y_(i,e,r,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let g=t;g<s;g+=t)h=i[g],f=i[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return ya(r,o,t,a,c,d,0),o}};function dm(i,e,t,n,s){let r,o;if(s===s2(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Op(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Op(r,i[r],i[r+1],o);return o&&gl(o,o.next)&&(Ma(o),o=o.next),o}function Lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gl(t,t.next)||Rn(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ya(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Q_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?W_(i,n,s,r):G_(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ma(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=q_(Lr(i),e,t),ya(i,e,t,n,s,r,2)):o===2&&X_(i,e,t,n,s,r):ya(Lr(i),e,t,n,s,r,1);break}}}function G_(i){let e=i.prev,t=i,n=i.next;if(Rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&uo(s,a,r,c,o,l,g.x,g.y)&&Rn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function W_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Rn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,y=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=Fh(d,g,e,t,n),M=Fh(y,m,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&uo(a,u,c,h,l,f,v.x,v.y)&&Rn(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&uo(a,u,c,h,l,f,x.x,x.y)&&Rn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&uo(a,u,c,h,l,f,v.x,v.y)&&Rn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&uo(a,u,c,h,l,f,x.x,x.y)&&Rn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function q_(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!gl(s,r)&&pm(s,n,n.next,r)&&va(s,r)&&va(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ma(n),Ma(n.next),n=i=r),n=n.next}while(n!==i);return Lr(n)}function X_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t2(o,a)){let c=mm(o,a);o=Lr(o,o.next),c=Lr(c,c.next),ya(o,e,t,n,s,r,0),ya(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Y_(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=dm(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(e2(l));for(s.sort(j_),r=0;r<s.length;r++)t=Z_(s[r],t);return t}function j_(i,e){return i.x-e.x}function Z_(i,e){let t=J_(i,e);if(!t)return e;let n=mm(t,i);return Lr(n,n.next),Lr(t,t.next)}function J_(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&uo(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),va(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&K_(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function K_(i,e){return Rn(i.prev,i,e.prev)<0&&Rn(e.next,i,i.next)<0}function Q_(i,e,t,n){let s=i;do s.z===0&&(s.z=Fh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$_(s)}function $_(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Fh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function e2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uo(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function t2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!n2(i,e)&&(va(i,e)&&va(e,i)&&i2(i,e)&&(Rn(i.prev,i,e.prev)||Rn(i,e.prev,e))||gl(i,e)&&Rn(i.prev,i,i.next)>0&&Rn(e.prev,e,e.next)>0)}function Rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gl(i,e){return i.x===e.x&&i.y===e.y}function pm(i,e,t,n){let s=Ec(Rn(i,e,t)),r=Ec(Rn(i,e,n)),o=Ec(Rn(t,n,i)),a=Ec(Rn(t,n,e));return!!(s!==r&&o!==a||s===0&&Tc(i,t,e)||r===0&&Tc(i,n,e)||o===0&&Tc(t,i,n)||a===0&&Tc(t,e,n))}function Tc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ec(i){return i>0?1:i<0?-1:0}function n2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return Rn(i.prev,i,i.next)<0?Rn(i,e,i.next)>=0&&Rn(i,i.prev,e)>=0:Rn(i,e,i.prev)<0||Rn(i,i.next,e)<0}function i2(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mm(i,e){let t=new Oh(i.i,i.x,i.y),n=new Oh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Op(i,e,t,n){let s=new Oh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s2(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var aa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];zp(e),Bp(n,e);let o=e.length;t.forEach(zp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Bp(n,t[c]);let a=H_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function zp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var nl=class i extends lt{constructor(e=new xa([new He(.5,.5),new He(-.5,.5),new He(-.5,-.5),new He(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:r2,v,x=!1,T,A,b,I;p&&(v=p.getSpacedPoints(u),x=!0,f=!1,T=p.computeFrenetFrames(u,!1),A=new ne,b=new ne,I=new ne),f||(m=0,d=0,g=0,y=0);let S=a.extractPoints(l),_=S.shape,E=S.holes;if(!aa.isClockWise(_)){_=_.reverse();for(let z=0,Q=E.length;z<Q;z++){let w=E[z];aa.isClockWise(w)&&(E[z]=w.reverse())}}let L=aa.triangulateShape(_,E),D=_;for(let z=0,Q=E.length;z<Q;z++){let w=E[z];_=_.concat(w)}function V(z,Q,w){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(Q,w)}let G=_.length,Y=L.length;function j(z,Q,w){let ae,se,$,oe=z.x-Q.x,pe=z.y-Q.y,ge=w.x-z.x,N=w.y-z.y,C=oe*oe+pe*pe,W=oe*N-pe*ge;if(Math.abs(W)>Number.EPSILON){let he=Math.sqrt(C),de=Math.sqrt(ge*ge+N*N),le=Q.x-pe/he,_e=Q.y+oe/he,ve=w.x-N/de,Ie=w.y+ge/de,qe=((ve-le)*N-(Ie-_e)*ge)/(oe*N-pe*ge);ae=le+oe*qe-z.x,se=_e+pe*qe-z.y;let Ce=ae*ae+se*se;if(Ce<=2)return new He(ae,se);$=Math.sqrt(Ce/2)}else{let he=!1;oe>Number.EPSILON?ge>Number.EPSILON&&(he=!0):oe<-Number.EPSILON?ge<-Number.EPSILON&&(he=!0):Math.sign(pe)===Math.sign(N)&&(he=!0),he?(ae=-pe,se=oe,$=Math.sqrt(C)):(ae=oe,se=pe,$=Math.sqrt(C/2))}return new He(ae/$,se/$)}let K=[];for(let z=0,Q=D.length,w=Q-1,ae=z+1;z<Q;z++,w++,ae++)w===Q&&(w=0),ae===Q&&(ae=0),K[z]=j(D[z],D[w],D[ae]);let re=[],ee,U=K.concat();for(let z=0,Q=E.length;z<Q;z++){let w=E[z];ee=[];for(let ae=0,se=w.length,$=se-1,oe=ae+1;ae<se;ae++,$++,oe++)$===se&&($=0),oe===se&&(oe=0),ee[ae]=j(w[ae],w[$],w[oe]);re.push(ee),U=U.concat(ee)}for(let z=0;z<m;z++){let Q=z/m,w=d*Math.cos(Q*Math.PI/2),ae=g*Math.sin(Q*Math.PI/2)+y;for(let se=0,$=D.length;se<$;se++){let oe=V(D[se],K[se],ae);F(oe.x,oe.y,-w)}for(let se=0,$=E.length;se<$;se++){let oe=E[se];ee=re[se];for(let pe=0,ge=oe.length;pe<ge;pe++){let N=V(oe[pe],ee[pe],ae);F(N.x,N.y,-w)}}}let q=g+y;for(let z=0;z<G;z++){let Q=f?V(_[z],U[z],q):_[z];x?(b.copy(T.normals[0]).multiplyScalar(Q.x),A.copy(T.binormals[0]).multiplyScalar(Q.y),I.copy(v[0]).add(b).add(A),F(I.x,I.y,I.z)):F(Q.x,Q.y,0)}for(let z=1;z<=u;z++)for(let Q=0;Q<G;Q++){let w=f?V(_[Q],U[Q],q):_[Q];x?(b.copy(T.normals[z]).multiplyScalar(w.x),A.copy(T.binormals[z]).multiplyScalar(w.y),I.copy(v[z]).add(b).add(A),F(I.x,I.y,I.z)):F(w.x,w.y,h/u*z)}for(let z=m-1;z>=0;z--){let Q=z/m,w=d*Math.cos(Q*Math.PI/2),ae=g*Math.sin(Q*Math.PI/2)+y;for(let se=0,$=D.length;se<$;se++){let oe=V(D[se],K[se],ae);F(oe.x,oe.y,h+w)}for(let se=0,$=E.length;se<$;se++){let oe=E[se];ee=re[se];for(let pe=0,ge=oe.length;pe<ge;pe++){let N=V(oe[pe],ee[pe],ae);x?F(N.x,N.y+v[u-1].y,v[u-1].x+w):F(N.x,N.y,h+w)}}}B(),O();function B(){let z=s.length/3;if(f){let Q=0,w=G*Q;for(let ae=0;ae<Y;ae++){let se=L[ae];te(se[2]+w,se[1]+w,se[0]+w)}Q=u+m*2,w=G*Q;for(let ae=0;ae<Y;ae++){let se=L[ae];te(se[0]+w,se[1]+w,se[2]+w)}}else{for(let Q=0;Q<Y;Q++){let w=L[Q];te(w[2],w[1],w[0])}for(let Q=0;Q<Y;Q++){let w=L[Q];te(w[0]+G*u,w[1]+G*u,w[2]+G*u)}}n.addGroup(z,s.length/3-z,0)}function O(){let z=s.length/3,Q=0;Z(D,Q),Q+=D.length;for(let w=0,ae=E.length;w<ae;w++){let se=E[w];Z(se,Q),Q+=se.length}n.addGroup(z,s.length/3-z,1)}function Z(z,Q){let w=z.length;for(;--w>=0;){let ae=w,se=w-1;se<0&&(se=z.length-1);for(let $=0,oe=u+m*2;$<oe;$++){let pe=G*$,ge=G*($+1),N=Q+ae+pe,C=Q+se+pe,W=Q+se+ge,he=Q+ae+ge;X(N,C,W,he)}}}function F(z,Q,w){c.push(z),c.push(Q),c.push(w)}function te(z,Q,w){ue(z),ue(Q),ue(w);let ae=s.length/3,se=M.generateTopUV(n,s,ae-3,ae-2,ae-1);ce(se[0]),ce(se[1]),ce(se[2])}function X(z,Q,w,ae){ue(z),ue(Q),ue(ae),ue(Q),ue(w),ue(ae);let se=s.length/3,$=M.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);ce($[0]),ce($[1]),ce($[3]),ce($[1]),ce($[2]),ce($[3])}function ue(z){s.push(c[z*3+0]),s.push(c[z*3+1]),s.push(c[z*3+2])}function ce(z){r.push(z.x),r.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return o2(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uh[s.type]().fromJSON(s)),new i(n,e.options)}},r2={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new He(r,o),new He(a,c),new He(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new He(o,1-c),new He(l,1-h),new He(f,1-g),new He(y,1-p)]:[new He(a,1-c),new He(u,1-h),new He(d,1-g),new He(m,1-p)]}};function o2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var si=class i extends ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},nr=class i extends ga{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Wn=class i extends lt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new ne,g=new He;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let M=p+m,v=M,x=M+n+1,T=M+n+2,A=M+1;a.push(v,x,A),a.push(x,T,A)}}this.setIndex(a),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fn=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new ne,f=new ne,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],v=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let A=T/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(A+x,1-v),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let v=u[p][M+1],x=u[p][M],T=u[p+1][M],A=u[p+1][M+1];(p!==0||o>0)&&d.push(v,x,A),(p!==n-1||c<Math.PI)&&d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(y,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class i extends lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new ne,h=new ne,f=new ne;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(y,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var kt=class extends ii{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bi=class extends kt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},il=class extends ii{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends ii{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dr=class extends ii{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Rc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function a2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function c2(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function kp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function gm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ir=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zh=class extends ir{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ao,endingEnd:ao}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case co:r=e,a=2*t-n;break;case Uc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case co:o=e,c=2*n-t;break;case Uc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,M=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+M*o[l+T]+v*o[c+T]+x*o[h+T];return r}},rl=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Bh=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rc(t,this.TimeBufferType),this.values=Rc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rc(e.times,Array),values:Rc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&a2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=bo;var sr=class extends Oi{constructor(e,t,n){super(e,t,n)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=_o;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Oi{};ol.prototype.ValueTypeName="color";var Ls=class extends Oi{};Ls.prototype.ValueTypeName="number";var kh=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)xt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ds=class extends Oi{InterpolantFactoryMethodLinear(e){return new kh(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Oi{constructor(e,t,n){super(e,t,n)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=_o;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends Oi{};Us.prototype.ValueTypeName="vector";var Co=class{constructor(e="",t=-1,n=[],s=af){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Li(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(u2(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Oi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=c2(c);c=kp(c,1,u),l=kp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ls(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,y){if(d.length!==0){let m=[],p=[];gm(d,m,p,g),m.length!==0&&y.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)d[f[g].morphTargets[y]]=-1;for(let y in d){let m=[],p=[];for(let M=0;M!==f[g].morphTargets.length;++M){let v=f[g];m.push(v.time),p.push(v.morphTarget===y?1:0)}s.push(new Ls(".morphTargetInfluence["+y+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Us,d+".position",f,"pos",s),n(Ds,d+".quaternion",f,"rot",s),n(Us,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function l2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ls;case"vector":case"vector2":case"vector3":case"vector4":return Us;case"color":return ol;case"quaternion":return Ds;case"bool":case"boolean":return sr;case"string":return rr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function u2(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=l2(i.type);if(i.times===void 0){let t=[],n=[];gm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var $s={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Vh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},h2=new Vh,Ns=class{constructor(e){this.manager=e!==void 0?e:h2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s={},Hh=class extends Error{constructor(e,t){super(e),this.response=t}},_a=class extends Ns{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$s.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_s[e]!==void 0){_s[e].push({onLoad:t,onProgress:n,onError:s});return}_s[e]=[],_s[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=_s[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,y=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:v,value:x})=>{if(v)p.close();else{y+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:d});for(let A=0,b=u.length;A<b;A++){let I=u[A];I.onProgress&&I.onProgress(T)}p.enqueue(x),M()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Hh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{$s.add(e,l);let u=_s[e];delete _s[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=_s[e];if(u===void 0)throw this.manager.itemError(e),l;delete _s[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Gh=class extends Ns{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$s.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=la("img");function c(){u(),$s.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ls=class extends Ns{constructor(e){super(e)}load(e,t,n,s){let r=new Jn,o=new Gh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Po=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},al=class extends Po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eu=new ft,Vp=new ne,Hp=new ne,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vp),Hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hp),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wh=class extends ba{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=So*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cl=class extends Po{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gp=new ft,Qo=new ne,Ru=new ne,qh=class extends ba{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new ne(1,0,0),new ne(-1,0,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,1,0),new ne(0,-1,0)],this._cubeUps=[new ne(0,1,0),new ne(0,1,0),new ne(0,1,0),new ne(0,1,0),new ne(0,0,1),new ne(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qo),Ru.copy(n.position),Ru.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ru),n.updateMatrixWorld(),s.makeTranslation(-Qo.x,-Qo.y,-Qo.z),Gp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gp)}},ll=class extends Po{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xh=class extends ba{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Io=class extends Po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var or=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ul=class extends Ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$s.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return $s.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),$s.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});$s.add(e,c),r.manager.itemStart(e)}};var Yh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){xt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;xt.multiplyQuaternionsFlat(e,o,e,t,e,n),xt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},hf="\\[\\]\\.:\\/",f2=new RegExp("["+hf+"]","g"),ff="[^"+hf+"]",d2="[^"+hf.replace("\\.","")+"]",p2=/((?:WC+[\/:])*)/.source.replace("WC",ff),m2=/(WCOD+)?/.source.replace("WCOD",d2),g2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ff),x2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ff),y2=new RegExp("^"+p2+m2+g2+x2+"$"),v2=["material","materials","bones","map"],jh=class{constructor(e,t,n){let s=n||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f2,"")}static parseTrackName(e){let t=y2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=jh;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ao,endingEnd:ao};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=o1,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case c1:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case af:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===a1;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===r1){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=co,s.endingEnd=co):(e?s.endingStart=this.zeroSlopeAtStart?co:ao:s.endingStart=Uc,t?s.endingEnd=this.zeroSlopeAtEnd?co:ao:s.endingEnd=Uc)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},M2=new Float32Array(1),Lo=class extends Rs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let y=t&&t._propertyBindings[h].binding.parsedPath;g=new Yh(dn.create(n,d,y),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new rl(new Float32Array(2),new Float32Array(2),1,M2),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Co.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=af),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Zh(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Co.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Wp=new ft,Do=class{constructor(e,t,n=0,s=1/0){this.ray=new Cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wp),this}intersectObject(e,t=!0,n=[]){return Jh(e,this,n,t),n.sort(qp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jh(e[s],this,n,t);return n.sort(qp),n}};function qp(i,e){return i.distance-e.distance}function Jh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Jh(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var df={seaLift:[[0,14761],[15017,7381]],seaCrest:[[22654,41641],[64551,20821]],pillarSkin:[[85628,2424],[88308,1212]],pillarGround:[[89776,44160],[134192,22080]],elaRelease:[[156528,5568],[162352,2784]],elaHit:[[165392,17760],[183408,8880]]};var _2="/eden-cues227.wav",b2={pillar:"pillarSkin","225:pillars:ground":"pillarGround","225:sea:release":"seaLift","225:sea:contact":"seaCrest","225:ela:release":"elaRelease","225:ela:contact":"elaHit"},S2={pillarSkin:"pillars",pillarGround:"pillars",seaLift:"sea",seaCrest:"sea",elaRelease:"ela",elaHit:"ela"},w2=Math.max(...Object.values(df).flat().map(([i,e])=>i+e));function xl({context:i,output:e,muted:t,fetchAsset:n=(...r)=>globalThis.fetch(...r),clock:s=()=>globalThis.performance?.now?.()??Date.now()}){let r=!1,o=!1,a=null,c=null,l=null,u=null,h=0,f=-1e10,d=null,g=null,y=!1,m=null,p=new Set,M=new Set,v=()=>!o&&r&&!t();function x(){let R=i();if(!v()||!R||!a||c||u)return u;let L=a;return a=null,u=new Promise((D,V)=>{try{let G=R.decodeAudioData(L,D,V);G?.then&&G.then(D,V)}catch(G){V(G)}}).then(D=>{!o&&D?.numberOfChannels===1&&Math.abs(D.duration-w2/24e3)<.04&&(c=D)}).catch(()=>{}).finally(()=>{u=null}),u}function T(){if(!v()||c||u)return u;if(a)return x();if(l)return l;if(!(h>=2||s()-f<3500))return h++,f=s(),d=typeof AbortController=="function"?new AbortController:null,l=Promise.resolve().then(()=>n(_2,{credentials:"same-origin",cache:"force-cache",signal:d?.signal})).then(R=>{if(!R?.ok)throw Error("optional cue unavailable");return R.arrayBuffer()}).then(R=>{if(!(o||R.byteLength<44||R.byteLength>6e5))return a=R,x()}).catch(()=>{}).finally(()=>{l=null}),l}function A(){return r=!0,T()}function b(R){g=R,y=!!c&&v(),M.clear()}function I(R,L){if(!(!R||!p.has(R))){p.delete(R),m===R&&(m=null);try{let D=i()?.currentTime??0;L&&R.gain.gain.setValueAtTime?(R.gain.gain.cancelScheduledValues(D),R.gain.gain.setValueAtTime(R.gain.gain.value,D),R.gain.gain.linearRampToValueAtTime(0,D+.009),R.node.stop(D+.01)):R.node.stop()}catch{}}}function S(R=!0){for(let L of[...p])I(L,R)}function _(R,L=1){let D=b2[R],V=i();if(!D||!y||S2[D]!==g||!c||!v()||V?.state!=="running"||!e())return!1;if(M.has(D))return!0;let G=L===2?1:0,[Y,j]=df[D][G],K,re,ee;try{return K=V.createBufferSource(),re=V.createGain(),re.gain.value=1,re.connect(e()),K.buffer=c,K.connect(re),m&&m.family===g&&I(m,!0),ee={node:K,gain:re,family:g},K.onended=()=>{p.delete(ee),m===ee&&(m=null);try{K.disconnect(),re.disconnect()}catch{}},K.start(0,Y/24e3,j/24e3),p.add(ee),m=ee,M.add(D),!0}catch{try{K?.disconnect(),re?.disconnect()}catch{}return!1}}function E(){o=!0,d?.abort(),S(!1),a=c=null,M.clear(),g=null}return{stage:A,prime:T,begin:b,play:_,stop:S,close:E,ready:()=>!!c}}function xm(i=!0){let e,t,n=!1,s=!i,r=!1,o=null,a=1,c=!1,l=!1,u=xl({context:()=>e,output:()=>t,muted:()=>s||r||n});function h(){if(!(n||s))try{let y=globalThis.AudioContext||globalThis.webkitAudioContext;if(!y)return;e||(e=new y,t=e.createGain(),t.gain.value=.44,t.connect(e.destination)),e.state==="suspended"&&e.resume()?.catch(()=>{}),u.stage()}catch{}}function f(){u.stop(!1)}function d(y){s=!!y,s?f():h(),t&&(t.gain.value=s?0:.44)}function g(y){r=!!y,r&&f()}return{unlock:h,mute:d,pause:g,speed(y){a=y===2?2:1},begin(y){o=y,c=l=!1,u.begin(y)},sample(y,m){n||s||r||(!c&&y>=Math.max(0,m.contact-.31)&&(c=!0,(o==="sea"||o==="ela")&&u.play("225:"+o+":release",a)),!l&&y>=m.contact&&(l=!0,(o==="sea"||o==="ela")&&u.play("225:"+o+":contact",a)))},stop:f,close(){n||(n=!0,f(),u.close(),e?.close()?.catch(()=>{}))}}}function ym(i,{request:e=requestAnimationFrame,cancel:t=cancelAnimationFrame}={}){let n=!1,s=!1,r=!1,o=null,a=0;function c(){a++,o!==null&&(t(o),o=null)}function l(){if(!n||s||r||o!==null)return;let u=a;o=e(h=>{u!==a||r||(o=null,i(h),l())})}return{start(){r||(n=!0,l())},stop(){n&&(n=!1,c())},suspend(u){r||s===u||(s=u,u?c():l())},dispose(){r||(r=!0,n=!1,c())}}}function vm(i){let e=-1,t=-1,n=null,s=[];return(r,o,a)=>{let c=n!==null&&e===o&&t===a&&s.length===r.length;for(let l=0;c&&l<r.length;l++){let u=r[l],h=s[l];c=h.i===u.i&&h.hidden===u.hidden&&(u.hidden||h.x===u.x&&h.y===u.y)}if(c)return n;e=o,t=a,s.length=r.length;for(let l=0;l<r.length;l++){let u=r[l],h=s[l]??(s[l]={});h.i=u.i,h.x=u.x,h.y=u.y,h.hidden=u.hidden}return n=i(r,o,a)}}function mi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new lt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Mm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][f]);let g=Mm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Mm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new gt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let y=u.getComponent(f,g);a.setComponent(f+h,g,y)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function mf(i,e){if(e===im)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===wa||e===dl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===wa)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var cr=class extends Ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Ff(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=or.extractUrlBase(e);o=or.resolveURL(l,this.path)}else o=or.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new _a(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Am){try{o[Vt.KHR_BINARY_GLTF]=new Of(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Vt.KHR_MATERIALS_UNLIT:o[h]=new Mf;break;case Vt.KHR_DRACO_MESH_COMPRESSION:o[h]=new zf(r,this.dracoLoader);break;case Vt.KHR_TEXTURE_TRANSFORM:o[h]=new Bf;break;case Vt.KHR_MESH_QUANTIZATION:o[h]=new kf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function A2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vf=class{constructor(e){this.parser=e,this.name=Vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ue(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],ri);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Io(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ll(u),l.distance=h;break;case"spot":l=new cl(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Fs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Mf=class{constructor(){this.name=Vt.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ri),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ln))}return Promise.all(s)}},_f=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},bf=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(a,a)}return Promise.all(r)}},Sf=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},wf=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Af=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ri)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ln)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],ri),Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],ri),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ln)),Promise.all(r)}},Pf=class{constructor(e){this.parser=e,this.name=Vt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},If=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=Vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Df=class{constructor(e){this.parser=e,this.name=Vt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Uf=class{constructor(e){this.parser=e,this.name=Vt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Nf=class{constructor(e){this.name=Vt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Ff=class{constructor(e){this.name=Vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==zi.TRIANGLES&&l.mode!==zi.TRIANGLE_STRIP&&l.mode!==zi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let y=new ft,m=new ne,p=new xt,M=new ne(1,1,1),v=new Bt(g.geometry,g.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,y.compose(m,p,M));for(let x in c)if(x==="_COLOR_0"){let T=c[x];v.instanceColor=new Ni(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);yt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Am="glTF",Ta=12,_m={JSON:1313821514,BIN:5130562},Of=class{constructor(e){this.name=Vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Am)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ta,r=new DataView(e,Ta),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===_m.JSON){let l=new Uint8Array(e,Ta+o,a);this.content=n.decode(l)}else if(c===_m.BIN){let l=Ta+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Hf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Hf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=No[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let y=d.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}h(d)},a,l,ri,f)})})}},Bf=class{constructor(){this.name=Vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},kf=class{constructor(){this.name=Vt.KHR_MESH_QUANTIZATION}},yl=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,y=g-l,m=-2*d+3*f,p=d-f,M=1-m,v=p-f+h;for(let x=0;x!==a;x++){let T=o[y+x+a],A=o[y+x+c]*u,b=o[g+x+a],I=o[g+x]*u;r[x]=M*T+v*A+m*b+p*I}return r}},T2=new xt,Vf=class extends yl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return T2.fromArray(r).normalize().toArray(r),r}},zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},No={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bm={9728:ti,9729:kn,9984:Qh,9985:ta,9986:oo,9987:hi},Sm={33071:ws,33648:Er,10497:Ui},gf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},E2={CUBICSPLINE:void 0,LINEAR:bo,STEP:_o},xf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function R2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Di})),i.DefaultMaterial}function Ur(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function C2(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function P2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function I2(i){let e,t=i.extensions&&i.extensions[Vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yf(t.attributes):e=i.indices+":"+yf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yf(i.targets[n]);return e}function yf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Gf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function L2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var D2=new ft,Wf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new A2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ls(this.options.manager):this.textureLoader=new ul(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _a(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ur(r,a,s),Fs(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(or.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=gf[s.type],a=No[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new gt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=gf[s.type],l=No[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(d&&d!==h){let p=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(M);v||(y=new l(a,p*d,s.count*d/u),v=new fa(y,d/u),t.cache.add(M,v)),m=new da(v,c,f%d/u,g)}else a===null?y=new l(s.count*c):y=new l(a,f,s.count*c),m=new gt(y,c,g);if(s.sparse!==void 0){let p=gf.SCALAR,M=No[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,T=new M(o[1],v,s.sparse.count*p),A=new l(o[2],x,s.sparse.count*c);a!==null&&(m=new gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,I=T.length;b<I;b++){let S=T[b];if(m.setX(S,A[b*c]),c>=2&&m.setY(S,A[b*c+1]),c>=3&&m.setZ(S,A[b*c+2]),c>=4&&m.setW(S,A[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=bm[f.magFilter]||kn,u.minFilter=bm[f.minFilter]||hi,u.wrapS=Sm[f.wrapS]||Ui,u.wrapT=Sm[f.wrapT]||Ui,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ti&&u.minFilter!==kn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let m=new Jn(y);m.needsUpdate=!0,f(m)}),t.load(or.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Fs(h,o),h.userData.mimeType=o.mimeType||L2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Vt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new pa,ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Pr,ii.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Vt.KHR_MATERIALS_UNLIT]){let h=s[Vt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ri),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,ln)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=at);let u=r.alphaMode||xf.OPAQUE;if(u===xf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===xf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Tt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Tt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Tt){let h=r.emissiveFactor;a.emissive=new Ue().setRGB(h[0],h[1],h[2],ri)}return r.emissiveTexture!==void 0&&o!==Tt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ln)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Fs(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ur(s,h,r),h})}createUniqueName(e){let t=dn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return wm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=I2(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Vt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=wm(new lt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?R2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let y=u[d],m=o[d],p,M=l[d];if(m.mode===zi.TRIANGLES||m.mode===zi.TRIANGLE_STRIP||m.mode===zi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new os(y,M):new ct(y,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===zi.TRIANGLE_STRIP?p.geometry=mf(p.geometry,dl):m.mode===zi.TRIANGLE_FAN&&(p.geometry=mf(p.geometry,wa));else if(m.mode===zi.LINES)p=new Eo(y,M);else if(m.mode===zi.LINE_STRIP)p=new To(y,M);else if(m.mode===zi.LINE_LOOP)p=new jc(y,M);else if(m.mode===zi.POINTS)p=new cs(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&P2(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fs(p,r),m.extensions&&Ur(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ur(s,h[0],r),h[0];let f=new mt;r.extensions&&Ur(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bn(st.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ao(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new ft;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new as(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],y=d.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],y=h[3],m=h[4],p=[];for(let M=0,v=f.length;M<v;M++){let x=f[M],T=d[M],A=g[M],b=y[M],I=m[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let S=n._createAnimationTracks(x,T,A,b,I);if(S)for(let _=0;_<S.length;_++)p.push(S[_])}return new Co(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,D2)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Ki:l.length>1?u=new mt:l.length===1?u=l[0]:u=new yt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Fs(u,r),r.extensions&&Ur(n,u,r),r.matrix!==void 0){let h=new ft;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new mt;n.name&&(r.name=s.createUniqueName(n.name)),Fs(r,n),n.extensions&&Ur(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof ii||f instanceof Jn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];ar[r.path]===ar.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ar[r.path]){case ar.weights:l=Ls;break;case ar.rotation:l=Ds;break;case ar.position:case ar.scale:l=Us;break;default:switch(n.itemSize){case 1:l=Ls;break;case 2:case 3:default:l=Us;break}break}let u=s.interpolation!==void 0?E2[s.interpolation]:bo,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ar[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Gf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ds?Vf:yl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function U2(i,e,t){let n=e.attributes,s=new Lt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new ne(c[0],c[1],c[2]),new ne(l[0],l[1],l[2])),a.normalized){let u=Gf(No[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new ne,c=new ne;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let y=Gf(No[f.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Mi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function wm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Hf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Gt.workingColorSpace!==ri&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Gt.workingColorSpace}" not supported.`),Fs(i,e),U2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?C2(i,e.targets,t):i})}var Xf={bramble:{file:"bramble223.glb",size:[1.62,1.37,1.58],cast:.82,levels:[0,.19,.42,.66,.82],amp:.53,socket:[-.1349,.39918,.34923],impact:[-7e-4,.52829,.48862]},vine:{file:"vine223.glb",size:[1.07,1.83,1.04],cast:.95,levels:[0,.17,.4,.61,.79],amp:1.05,socket:[-.33919,.33671,.00461]},thistle:{file:"thistle223.glb",size:[1.47,1.63,1.43],cast:1.16,levels:[0,.19,.39,.59,.79],amp:.78,socket:[-.0068,.69325,.3]},venom:{file:"venom223.glb",size:[1.47,1.49,1.43],cast:1.13,levels:[0,.18,.4,.59,.8],amp:.7,socket:[-.16323,.59342,.39328],socket2:[.23312,.54195,.32513]}},N2=Object.freeze(Object.fromEntries(Object.entries(Xf).map(([i,e])=>[i,e.file]))),qf=Object.freeze(Object.keys(Xf)),F2=Object.freeze({bramble:[1.045,.005],vine:[1.16,.019],thistle:[1.08,.011],venom:[1.2,.032]}),Nr=(...i)=>new ne(...i),Tm=i=>Math.max(0,Math.min(1,i)),O2=i=>(i=Tm(i),i*i*(3-2*i));function Yf(i){let e=new Set,t=new Set,n=new Set;return i.traverse(s=>{if(s.isMesh){e.add(s.geometry);for(let r of Array.isArray(s.material)?s.material:[s.material])if(r){t.add(r);for(let o of Object.values(r))o?.isTexture&&n.add(o)}}}),{geometries:e,materials:t,textures:n}}function Ea(i){i.geometries.forEach(t=>t.dispose()),i.materials.forEach(t=>t.dispose());let e=new Set;i.textures.forEach(t=>{t.image?.close&&e.add(t.image),t.dispose()}),e.forEach(t=>t.close())}function z2(i,e){let t=Xf[i],n=e?.scene;if(!n)throw Error(i+": missing scene");let s=Yf(n),r=[],o=new Lt,a=new Lt,c=!1,l=0,u=new Set;try{if(n.updateMatrixWorld(!0),n.traverse(G=>{if(!G.isMesh)return;if(G.isSkinnedMesh||G.morphTargetInfluences?.length)throw Error(i+": expected static source geometry");let Y=G.geometry.clone().applyMatrix4(G.matrixWorld),j=Y.getAttribute("position");if(!j||j.count<3||!Y.attributes.uv)throw Y.dispose(),Error(i+": missing mesh UVs");r.push({g:Y,mat:G.material}),Y.attributes.normal||Y.computeVertexNormals(),Y.computeBoundingBox(),o.union(Y.boundingBox),l+=(Y.index?.count??j.count)/3;for(let K of Array.isArray(G.material)?G.material:[G.material])u.add(K),K?.map&&(c=!0)}),!c||!u.size||!r.length||!Number.isFinite(l)||l<16||l>6e4)throw Error(i+": source texture or geometry budget failed");let[h,f]=F2[i];for(let G of u)G.isMeshStandardMaterial&&G.map&&(G.color.multiplyScalar(h),G.emissiveMap=G.map,G.emissive.setRGB(f,f,f),G.emissiveIntensity=1,G.needsUpdate=!0);let d=o.getSize(Nr()),g=o.getCenter(Nr()),[y,m,p]=t.size,M=.82;if(d.toArray().some(G=>!Number.isFinite(G)||G<=1e-5))throw Error(i+": invalid bounds");let v=Math.min(m/d.y,1.08*y/d.x,1.08*p/d.z)/M,x=d.y*v,T=d.x*v,A=d.z*v,b=g.x,I=g.z,S=o.min.y,_=Nr(t.socket[0]*T,t.socket[1]*x,t.socket[2]*A),E=t.socket2?Nr(t.socket2[0]*T,t.socket2[1]*x,t.socket2[2]*A):null,R={part:0,i:0,err:1/0},L={part:0,i:0,err:1/0},D={part:0,i:0,err:1/0},V=t.impact?Nr(t.impact[0]*T,t.impact[1]*x,t.impact[2]*A):Nr(0,t.cast,.19*A);for(let[G,{g:Y}]of r.entries()){Y.translate(-b,-S,-I),Y.scale(v,v,v);let j=Y.attributes.position,K=new Uint16Array(j.count*4),re=new Float32Array(j.count*4),ee=Nr();for(let U=0;U<j.count;U++){ee.fromBufferAttribute(j,U);let q=Tm(ee.y/x),B=0;for(;B<3&&q>t.levels[B+1];)B++;let O=B?t.levels[B]:.08,Z=O2((q-O)/(t.levels[B+1]-O));K[4*U]=B,K[4*U+1]=B+1,re[4*U]=1-Z,re[4*U+1]=Z;let F=ee.distanceToSquared(_);if(F<R.err&&(R={part:G,i:U,err:F}),E){let X=ee.distanceToSquared(E);X<L.err&&(L={part:G,i:U,err:X})}let te=(ee.x-V.x)**2+3*(ee.y-V.y)**2+.7*(ee.z-V.z)**2;te<D.err&&(D={part:G,i:U,err:te})}Y.setAttribute("skinIndex",new rs(K,4)),Y.setAttribute("skinWeight",new Qe(re,4)),Y.computeBoundingBox(),Y.computeBoundingSphere(),a.union(Y.boundingBox)}return s.geometries.forEach(G=>G.dispose()),s.geometries=new Set(r.map(G=>G.g)),{role:i,spec:t,parts:r,s,H:x,W:T,D:A,socket:R,socket2:E?L:null,hit:D,tris:l,draws:r.reduce((G,Y)=>G+(Array.isArray(Y.mat)?Y.g.groups.length:1),0),box:a}}catch(h){for(let f of r)f.g.dispose();throw Ea(s),h}}function B2(i){let e={},t=new Set,n=!1,s=0;try{for(let o of qf)s++,e[o]=z2(o,i[o])}catch(o){for(let a of Object.values(e))Ea(a.s);for(let a of qf.slice(s))i[a]?.scene&&Ea(Yf(i[a].scene));throw o}function r(o){if(n||!e[o])throw Error("Unknown/closed v223 plant "+o);let a=e[o],c=new mt,l=[],u=[];c.name="v223 "+o+" posed";for(let v=0;v<5;v++){let x=new Ki;x.name=o+"223-"+["foot","stem","core","crown","tip"][v],x.position.y=v?(a.spec.levels[v]-a.spec.levels[v-1])*a.H:0,(v?l[v-1]:c).add(x),l.push(x)}c.updateMatrixWorld(!0);let h=new as(l);for(let[v,x]of a.parts.entries()){let T=new os(x.g,x.mat);T.name=o+"223 surface "+v,T.castShadow=!0,T.receiveShadow=!0,T.bind(h,new ft),T.userData.plant223=!0,T.boundingSphere=x.g.boundingSphere.clone(),T.boundingSphere.radius+=a.H*.7,T.boundingBox=x.g.boundingBox.clone().expandByScalar(a.H*.65),c.add(T),u.push(T)}let f=(v,x)=>{c.updateWorldMatrix(!0,!1),c.updateMatrixWorld(!0);let T=u[v.part];return T.getVertexPosition(v.i,x),x.applyMatrix4(T.matrixWorld)},d=(v,x=!1)=>f(x&&a.socket2?a.socket2:a.socket,v),g=v=>f(a.hit,v),y=!1,m=null;function p(v,x,T,A,b,I,S){let _=a.spec.amp,E=o==="thistle"||o==="venom";m===null&&(m=v),c.rotation.y=m,l[1].rotation.y=Math.atan2(Math.sin(v-m),Math.cos(v-m));let R=Math.sin(x),L=o==="vine"?-1:1;l[1].rotation.x=_*(R*.018-.15*T+.2*A-.11*b+.24*S),l[1].rotation.z=_*(.022*Math.sin(x*.72)+.06*T+.04*I-.13*S),l[2].rotation.x=_*(R*.022-(E?.18:.11)*T+(E?.1:.13)*A-.14*b+.29*S),l[2].rotation.z=_*L*(.022*Math.sin(x*.65)-.063*T+.06*A),l[3].rotation.x=_*(.034*Math.sin(x+.7)+.16*T-.17*A-.14*S),l[3].rotation.y=_*L*(.04*Math.sin(x*.76)+.15*T-.12*A),l[4].rotation.z=_*(.055*Math.sin(x-1.2)+L*(.15*T-.2*A+.09*I)),l[4].scale.set(1+(E?.08:.025)*A-.045*T,1-.042*T,1+.024*A)}let M={group:c,meshes:u,bones:l,drawSocket:d,impact:g,pose:p,skeleton:h,template:a,dispose(){y||(y=!0,c.removeFromParent(),h.dispose(),t.delete(M))}};return t.add(M),M}return{templates:e,create:r,dispose(){if(!n){n=!0;for(let o of Array.from(t))o.dispose();for(let o of Object.values(e))Ea(o.s)}}}}async function Em(i){let e={},t=[];if(await Promise.all(qf.map(async n=>{try{e[n]=await i.loadAsync(N2[n])}catch{t.push(n)}})),t.length){for(let n of Object.values(e))n?.scene&&Ea(Yf(n.scene));return{pack:null,why:"load: "+t.join(",")}}try{return{pack:B2(e),why:""}}catch(n){return{pack:null,why:String(n?.message||n)}}}var Ra=i=>Math.max(0,Math.min(1,i)),vl=2*Math.PI,Ml=2304,us=i=>new Ue(i).toArray(),Dn={bone:us(16767649),cut:us(15910024),earth:us(11766369),dark:us(8480319),cream:us(14863265),bark:us(9398080),leaf:us(9215315),scale:us(7959372),wood:us(14130785),iron:us(9212817)},Fo=i=>{let e=Math.sin(i*43.47+15.3)*9731.61;return e-Math.floor(e)};function Rm(i,e,t,n,s={}){let r=new Float32Array(Ml*3),o=new Float32Array(Ml*4),a=new lt,c=(K,re)=>new gt(K,re).setUsage(Dt);a.setAttribute("position",c(r,3)),a.setAttribute("color",c(o,4)),a.setDrawRange(0,0);let l=new Tt({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1,side:at,forceSinglePass:!0,toneMapped:!1}),u=new ct(a,l);u.name="226 / Samson tooth arc and fracture atmosphere",u.userData.nonSolid=!0,u.frustumCulled=!1,u.renderOrder=4,i.add(u);let h=s.reduced??(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches),f=new ne,d=new ne,g=new ne,y=()=>new ne,m=Array.from({length:13},()=>({near:y(),far:y(),time:-5})),p=y(),M=0,v=0,x=0,T=-1,A=!1,b=-1,I=0;t.getWorldPosition(d);let S=-1,_=null,E=y();e.traverse(K=>{if(!K.isMesh||!K.geometry.attributes.position)return;let re=K.geometry.attributes.position;for(let ee=0;ee<re.count;ee++){f.fromBufferAttribute(re,ee),K.localToWorld(f);let U=f.distanceToSquared(d);S<U&&(S=U,_=K,E.fromBufferAttribute(re,ee))}});function R(K,re,ee,U,q){if(x>=Ml)return;let B=x*3,O=x*4;r[B]=K,r[B+1]=re,r[B+2]=ee,o[O]=U[0],o[O+1]=U[1],o[O+2]=U[2],o[O+3]=Ra(q),x++}function L(K,re,ee){R(K.x,K.y,K.z,re,ee)}function D(K,re,ee,U,q,B,O,Z){let X=Fo(O)*vl,ue=7;for(let ce=0;ce<ue;ce++){let z=X+vl*ce/ue,Q=X+vl*(ce+1)/ue,w=.83+.25*Fo(O+ce%ue),ae=.83+.25*Fo(O+(ce+1)%ue),se=U*Math.cos(z)*w,$=q*Math.sin(z)*w,oe=U*Math.cos(Q)*ae,pe=q*Math.sin(Q)*ae;R(K,re,ee,Z,B),R(K+se*.77,re+$,ee+se*-.64,Z,0),R(K+oe*.77,re+pe,ee+oe*-.64,Z,0)}}function V(K,re,ee,U,q,B,O){if(re<0||re>=O)return;let Z=Ra(re/O),F=Ra((1-Z)*3),te=31+q*47,X=U==="wood",ue=U==="stone",ce=!(X||ue);for(let z=0;z<ee;z++){let Q=Fo(z+te),w=Fo(z+te+71),ae=vl*(z*.6180339+Q*.16),se=B*(.25+.76*Q)*(1-(1-Z)**2),$=Math.cos(ae),oe=Math.sin(ae),pe=K.x+$*se,ge=K.z+oe*se,N=n(pe,ge),C=Math.max(N+.03,K.y+(N+.03-K.y)*Z+4*Z*(1-Z)*(.2+(X?.35:ue?.48:.28)*w)),W=(.6+.6*Q)*F,he=(ce?.074:X?.14:.083)*W,de=(X?.02:.035)*W,le=z*1.7+(z%2===0?1:-1)*Z*(X?3.8:5.4),_e=he*Math.cos(le)*.78,ve=he*Math.sin(le),Ie=he*Math.cos(le)*-.63,qe=ce?z%4===0?Dn.cut:U==="boss"?Dn.scale:z%3===0?Dn.leaf:Dn.bark:X?z%7===0?Dn.iron:Dn.wood:z%3?Dn.cream:Dn.earth;R(pe-_e,C-ve,ge-Ie,qe,F),R(pe+_e,C+ve,ge+Ie,qe,F),R(pe+oe*de,C+de,ge-$*de,qe,.87*F)}}function G(K,re,ee,U){if(re<0||re>.57)return;I++;let q=re/.57,B=1-(1-q)**2,O=(1-q)**1.18*Math.min(1,q*27),Z=U?.83:1;for(let F=0;F<(h?5:12);F++){let te=Fo(F+ee*33+11),X=F*2.4+ee*.91,ue=(.05+B*(.75+.33*te))*Z,ce=K.x+Math.cos(X)*ue,z=K.z+Math.sin(X)*ue,Q=n(ce,z)+(.085+.38*Math.sin(Math.PI*q)*(.5+te));D(ce,Q,z,(.29+.35*q)*(.73+.55*te)*Z,(.14+.22*q)*(.72+.55*te),O*(U?.58:.72),F+ee,U||F%3===0?Dn.earth:Dn.cream)}V(K,re,h?6:14,U?"wood":"stone",ee,U?.9:1,.48)}function Y(){x=M=v=0,b=-1,T=-1,A=!1,I=0,u.visible=!1,a.setDrawRange(0,0)}function j(K,re){if(!re){Y();return}if((K<T-1e-6||re.kind!==b)&&(Y(),b=re.kind),x=I=0,re.kind===0){if(_&&K>=.55&&K<=.867&&K>T+1e-5){t.getWorldPosition(d),g.copy(E),_.localToWorld(g);let ee=m[v];ee.far.copy(g),ee.near.lerpVectors(d,g,.57),ee.time=K,v=(v+1)%m.length,M=Math.min(m.length,M+1)}if(!h&&K>.63&&K<.95){let ee=(v-M+m.length)%m.length;for(let U=1;U<M;U++){let q=m[(ee+U-1)%m.length],B=m[(ee+U)%m.length],O=Ra(1-(K-q.time)/.115)*.5,Z=Ra(1-(K-B.time)/.115)*.5;Z!==0&&(L(q.far,Dn.bone,O),L(q.near,Dn.cut,0),L(B.far,Dn.bone,Z),L(q.near,Dn.cut,0),L(B.near,Dn.cut,0),L(B.far,Dn.bone,Z))}}if(K>=re.contact&&!A){let ee=re.enemy.plantImpact223?.(f);ee?p.copy(ee):p.copy(re.center).y+=re.enemy.castHeight,A=!0}if(A){let ee=K-re.contact;if(V(p,ee,h?5:11,re.enemy.boss224?"boss":"plant",1,.78,.34),ee>=0&&ee<.137){let U=ee/.137,q=(1-U)**1.65,B=p.x,O=p.y,Z=p.z;D(B,O,Z,.16+.24*U,.14+.12*U,.84*q,6,Dn.cut);for(let F=0;F<(h?2:4);F++){let te=[-.57,.54,-.31,.3][F],X=[.31,.48,-.21,-.19][F],ue=.59+.54*U,ce=.77*te*ue,z=-.64*te*ue,Q=(.04+.025*(F===0))*q,w=.77*Q,ae=-.64*Q;R(B-w,O+.01,Z-ae,Dn.bone,.82*q),R(B+w,O-.025,Z+ae,Dn.wood,.75*q),R(B+ce,O+X*ue,Z+z,Dn.cut,.33*q)}}}}else if(re.kind===1){let ee=re.pillars;if(ee)for(let U=0;U<ee.floors.length;U++){let q=ee.floors[U];G(q.contact,K-re.contact-q.delay,U,!1)}}else{let ee=re.gate?.floor;ee&&G(ee.contact,K-re.contact-.145,2,!0)}if(T=K,a.setDrawRange(0,x),u.visible=x>0,x)for(let ee of[a.attributes.position,a.attributes.color])ee.clearUpdateRanges(),ee.addUpdateRange(0,x*ee.itemSize),ee.needsUpdate=!0}return Y(),{frame:j,clear:Y,mesh:u,tipAt(K){return _?_.localToWorld(K.copy(E)):t.getWorldPosition(K)},metrics:()=>({vertices:x,budget:Ml,groundCount:I,matched:A,point:p.toArray(),role:b}),dispose(){Y(),u.removeFromParent(),a.dispose(),l.dispose()}}}var Cm=(i,e,t)=>Math.min(t,Math.max(e,i)),_l=i=>(i=Cm(i,0,1),i*i*(3-2*i));var sw=Object.freeze([-2.65,.28]),k2=Object.freeze([Object.freeze([1.42,.52]),Object.freeze([3.76,.86])]);function Pm(i,e){if(!e)return 1.58;let t=_l(i/.16)*(1-_l((i-(e-.21))/.21));return 1.58+(1.07-1.58)*t}function Im(i,{input:e=0,manual:t=!1,reduced:n=!1,kind:s=null,samson:r=!1,t:o=0,dur:a=1,zoom:c=0}={}){let l=i.aspect,u=l<1,f=r&&(s===1||s===2)?_l(o/(s===1?.4:.31))*(1-_l((o-(s===1?2.04:1.75))/(s===1?.79:.59))):0,d=Cm(e,-.12,.59)*.25,g=(n?-2.18:-2.39)+d,y=g+(n?0:(-2.15+.12*d-g)*f),m=Math.max(10.15,10.8/l)*(u?.9:1),p=Math.max(10.7,13.75/l)*1.06,M=(m+(p-m)*f)*(1-c),v=t?.82:u?.78:.77,T=v+((t?.65:u?.66:.49)-v)*f,A=.14,b=-.06,I=1.41,S=u?1.57:2.16,_=I+(S-I)*f;return i.position.set(A+Math.sin(y)*M,_+T*M,b+Math.cos(y)*M),i.lookAt(A,_,b),i.updateMatrixWorld(),{focus:M*Math.hypot(1,T),distance:M,yaw:y,cy:_}}var Pa=Math.PI*2,bl=i=>Math.max(0,Math.min(1,i)),Jf=i=>i-Math.floor(i),Ca=(i,e)=>Jf(Math.sin(i*127.1+e*311.7)*43758.5453),jf=(i,e,t)=>i+(e-i)*t;function Lm(i,e){let t=Math.floor(i),n=Math.floor(e),s=Jf(i),r=Jf(e),o=s*s*(3-2*s),a=r*r*(3-2*r);return jf(jf(Ca(t,n),Ca(t+1,n),o),jf(Ca(t,n+1),Ca(t+1,n+1),o),a)}var Zf={};function Fr(i){if(Zf[i])return Zf[i];let e=128,t=192,n=new Uint8Array(e*t*4);for(let r=0;r<t;r++)for(let o=0;o<e;o++){let a=o/e,c=r/t,l=Lm(a*5.6,c*7.4),u=Lm(a*40,c*32),h=Ca(o,r),f=(r*e+o)*4,d,g,y;if(i==="cedar"){let m=(a-.47)**2/.026+(c-.56)**2/.039,p=Math.exp(-m*1.27),M=.045*Math.sin(c*Pa+.8)+.024*Math.sin(c*13.4+a*8.4)+.115*p*Math.sin(c*17.7),v=a+M,x=.5+.5*Math.sin(Pa*(v*3.75+.33*l)),T=Math.abs(Math.sin(Pa*(v*17+.24*l+.27*x))),A=Math.exp(-34*T*T),b=h>.93?.065:0,I=Math.exp(-m*8.9),S=.77+.19*x+.09*l-.15*A-.2*I-.07*p+.05*u-b;d=251*S+3,g=231*S+4,y=204*S+2}else{let m=.5+.5*Math.sin(c*79+a*.65+l*4),p=Math.exp(-17*Math.sin(c*24+l*3.2+a*4)**2),M=h>.978&&u>.52?.19:0,v=.83+.085*l+.058*u+.03*m+.033*h-.077*p-M;d=250*v+2,g=240*v+2,y=219*v+2}n[f]=Math.max(0,Math.min(255,d)),n[f+1]=Math.max(0,Math.min(255,g)),n[f+2]=Math.max(0,Math.min(255,y)),n[f+3]=255}let s=new Ps(n,e,t,Zn);return s.name="Samson 226 / "+i,s.colorSpace=ln,s.wrapS=s.wrapT=Ui,s.generateMipmaps=!0,s.minFilter=hi,s.magFilter=kn,s.needsUpdate=!0,Zf[i]=s,s}function Kf(i,e,t,n){let s=[-1.14,-.46,.23,.98],r=Math.min(...s.map(d=>Math.abs(e-d))),o=bl(1-r/.043),a=.5+.5*Math.cos(8*i),c=.0034*Math.sin(i*3+e*4)+.0018*Math.sin(i*9-e*5),l=bl((Math.abs(e)-(t-.32))/.32),u=l*l*(3-2*l),h=Math.abs(Math.cos(4*i)),f=bl((l-.2)/.8)*h;return Math.min(.397,n*(1-.08*(e+t)/(2*t))*(1-.087*a**2-.045*o+.31*u+.043*f)+c)}function Dm(i,e){let t=[],n=[],s=[],r=[],o=[],c=new Ue,l=(e-.35)*.5,u=[-l,l];for(let d of[-1,1])for(let g of[.045,.105,.24,.33])u.push(d*(l-g));for(let d=-l+.12;d<l-.08;d+=.16)u.push(d);let h=[-1.14,-.46,.23,.98];for(let d of h)for(let g of[-.045,-.02,.011,.046])u.push(d+g);u.sort((d,g)=>d-g);for(let d=0;d<u.length;d++)for(let g=0;g<=32;g++){let y=Pa*g/32,m=u[d],p=Math.min(...h.map(R=>Math.abs(m-R))),M=Math.max(0,1-p/.043),v=.5+.5*Math.cos(8*y),x=.0034*Math.sin(y*3+m*4)+.0018*Math.sin(y*9-m*5),T=bl((Math.abs(m)-(l-.32))/.32),A=T*T*(3-2*T),b=Math.abs(Math.cos(4*y)),I=Math.max(0,(T-.2)/.8)*b,S=Kf(y,m,l,i);t.push(Math.cos(y)*S,m,Math.sin(y)*S),s.push(g/32,(m+l)/(2*l));let _=A*(1-b)**2,E=[.99,.84,1.03,.88,1.04][h.filter(R=>m>R).length];if(c.setRGB(.73,.57,.385),c.multiplyScalar(E*(.78+.26*(1-v)+.035*Math.sin(y*9+m*6.3))*(1-.59*M)*(1-.32*_)),r.push(c.r,c.g,c.b),d<u.length-1&&g<32){let R=d*33+g,L=R+32+1;o.push(R,L,R+1,L,L+1,R+1)}}let f=new lt;return f.name="Samson 226 / recessed flutes and horizontal stone courses",f.setAttribute("position",new Qe(t,3)),f.setAttribute("uv",new Qe(s,2)),f.setAttribute("color",new Qe(r,3)),f.setIndex(o),f.computeVertexNormals(),f}function Um(i){let e=i.attributes.position,t=i.attributes.normal,n=[];for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s);Math.abs(t.getY(s))>.8?n.push(r*1.3+.5,a*1.3+.5):n.push(.5+Math.atan2(a,r)/Pa,(o+1.79)/3.58)}return i.setAttribute("uv",new Qe(n,2)),i}var Si=(i=0,e=0,t=0)=>new ne(i,e,t),Sl=()=>new xt,Nm=Si(0,1,0),V2=i=>Math.max(0,Math.min(1,i)),wl=.145;function Fm(i,e,t){let n=Si(0,0,1),s=[],r=[],o=[[],[]],a=Si(),c=Sl(),l=0,u,h,f=[];function d(x,T,A){let b={id:s.length,kind:x,part:T,center:A,points:[],key:new Set};return s.push(b),b}function g(x,T,A){let b=x.attributes.position,I=new Uint16Array(b.count*4),S=new Float32Array(I.length);for(let _=0;_<b.count;_++){I[_*4]=A.id,S[_*4]=1,a.fromBufferAttribute(b,_);let E=[a.x,a.y,a.z].map(R=>Math.round(R*1e4)).join("/");A.key.has(E)||(A.key.add(E),A.points.push(a.clone()))}x.setAttribute("skinIndex",new rs(I,4)),x.setAttribute("skinWeight",new Qe(S,4)),o[T].push(x)}function y(x,T,A,b,I,S){if(T){r.push({g:x.clone(),part:A,center:b});return}let[_,E,R]=S,L=l++,D=A<2?E<3?"brace":"plank":A===3?"crossbar":Math.abs(I.z)>1?"lintel":"post",V=Sl().setFromEuler(I),G=V.clone().invert(),Y=x.attributes.color,j=E*(.165*Math.sin(L*2.39996)),K=Math.min(.2,E*.12);function re(ee,U){let q=ee>0?1:0,B=U>0?1:0;return j+K*[-.82,.53,1.02,-.37][(q+B*2+L)%4]}for(let ee of[!1,!0]){let U=x.clone(),q=U.attributes.position,B=U.attributes.uv,O=U.attributes.normal,Z=U.attributes.color,F=d(D,A,Si(0,ee?(j+E/2)/2:(j-E/2)/2,0).applyQuaternion(V).add(b));for(let te=0;te<q.count;te++){a.fromBufferAttribute(q,te).sub(b).applyQuaternion(G);let X=Si().fromBufferAttribute(O,te).applyQuaternion(G);(ee?a.y<0:a.y>0)&&(a.y=re(a.x,a.z),Math.abs(X.y)<.5?B.setY(te,.5+a.y/E):Z.setXYZ(te,Math.min(1,Y.getX(te)*1.46+.055),Math.min(1,Y.getY(te)*1.32+.038),Math.min(1,Y.getZ(te)*1.13+.016)),a.applyQuaternion(V).add(b),q.setXYZ(te,a.x,a.y,a.z))}U.computeVertexNormals(),g(U,0,F)}if(D==="plank"&&L%2===0){let ee=d("splinter",A,Si(0,j,0).applyQuaternion(V).add(b)),U=.018+L%3*.004,q=.2+L%4*.037,B=[Si(-U,-q*.33,-U),Si(U,-q*.19,-U),Si(.12*U,-q*.5,U),Si(-.3*U,q*.6,0)].map(X=>X.applyQuaternion(V).add(ee.center)),O=new lt,Z=[],F=[],te=[];for(let X of[0,2,1,0,1,3,1,2,3,2,0,3])Z.push(...B[X].toArray()),F.push(.51,.31,.16),te.push(.5,X===3?.82:.18);O.setAttribute("position",new Qe(Z,3)),O.setAttribute("color",new Qe(F,3)),O.setAttribute("uv",new Qe(te,2)),O.computeVertexNormals(),g(O,0,ee)}}function m(){let x=new Map;for(let{g:A,part:b,center:I}of r){let S,_=A.attributes.position.count>250&&b<2,E=b<2&&I.z>0&&(Math.abs(I.y-.57)<.03||Math.abs(I.y-2.99)<.03);if(_||E){let R=_?"ring"+b+"/"+Math.sign(I.z):"strap"+b+"/"+(I.y>2?1:0);S=x.get(R),S||(S=d(_?"ring":"strap",b,I.clone()),x.set(R,S))}else{let R=1/0;for(let L of s)if(L.part===b&&!["ring","strap","splinter"].includes(L.kind)){let D=I.distanceToSquared(L.center);D<R&&(R=D,S=L)}}g(A,1,S)}r.length=0;for(let A of s){new Lt().setFromPoints(A.points).getCenter(A.center);for(let I of A.points)I.sub(A.center);delete A.key}h=s.map(A=>{let b=new Ki;return b.name="broken "+A.kind+" "+A.id,b.position.copy(A.center),i.add(b),b}),i.updateMatrixWorld(!0);let T=new as(h);u=o.map((A,b)=>{let I=new os(mi(A),t[b]);return I.name=b?"fallen gate iron and bronze":"split Gaza gate timbers",I.frustumCulled=!1,I.castShadow=I.receiveShadow=!0,i.add(I),I.bind(T,new ft),A.forEach(S=>S.dispose()),A.length=0,I})}function p(x,T,A,b){let I=-1/0;for(let S of x.points)a.copy(S).applyQuaternion(T),I=Math.max(I,e(A+a.x,b+a.z)-a.y);return I}function M(x,T){let A=!!x.army,b=x.p.clone().addScaledVector(T,A?.04:.32),I=A?x.q.clone():Sl().setFromAxisAngle(Nm,Math.atan2(T.x,T.z)).multiply(Sl().setFromAxisAngle(Si(1,0,0),1.7)),S=Si(),_=-1/0;for(let R of s){let L=R.center.clone().applyQuaternion(I);for(let D of R.points){a.copy(D).applyQuaternion(I).add(L);let V=b.x+a.x,G=b.z+a.z,Y=e(V,G);Y-a.y>_&&(_=Y-a.y,S.set(V,Y,G))}}b.y=_;let E=T.clone().cross(Nm).normalize();return f=s.map((R,L)=>{let D=["ring","splinter"].includes(R.kind),V=R.kind==="ring"||R.kind==="strap",G=L*2.39996,Y=R.center.clone().applyQuaternion(I).add(b),j=R.center.x*.65+.24*Math.sin(G),K=E.clone().multiplyScalar(j*(D?1.25:.76)).addScaledVector(T,.17+.28*(R.center.y/3.72)+.21*Math.sin(G*1.3));D&&K.addScaledVector(E,.41*Math.cos(G)),R.kind==="lintel"&&K.multiplyScalar(.18).addScaledVector(T,-.23);let re=Si(.27*Math.sin(G),1,.3*Math.cos(G)).normalize(),ee=(D?.16:V?.075:.039)+.021*(L%3);return{initial:Y,slide:K,axis:re,spin:(L%2?1:-1)*(D?1.4+.34*(L%3):V?.63:R.kind==="lintel"?.15:.24+.17*(L%4)),amp:ee,settle:.4+.022*(L%5)}}),{p:b,q:I,contact:S,army:A,pile:A?x.point:null,outerRear:!!x.outerRear}}function v(x,T){if(!(!h||!f.length))for(let A=0;A<s.length;A++){let b=s[A],I=f[A],S=h[A],_=Math.min(.054,I.initial.distanceTo(T.contact)*.016),E=V2((x-_)/(I.settle-_)),R=1-(1-E)**2;S.position.copy(I.initial).addScaledVector(I.slide,R*(T.army?.18:1)),T.army&&(S.position.x+=((T.pile.x-I.initial.x)*.86-(T.outerRear?.83:.32))*R,S.position.z+=((T.pile.z-I.initial.z)*.86+.08)*R),S.quaternion.copy(c.setFromAxisAngle(I.axis,I.spin*R*(T.army?.48:1))).multiply(T.q),T.army&&S.quaternion.multiply(c.setFromAxisAngle(n,(-1.44+(b.part===0?.033:b.part===1?-.033:0))*R));let L=p(b,S.quaternion,S.position.x,S.position.z),D=.7,V=E<D?E/D:(E-D)/(1-D),G=4*V*(1-V)*I.amp*(E<D?1:.16);S.position.y=L+Math.max(0,I.initial.y-L)*Math.max(0,1-(E/D)**2)+Math.max(0,G)}}return{capture:y,bake:m,plan:M,draw:v,clear(){f=[]},pieces:s,get meshes(){return u},get bones(){return h}}}var Om=3.72,H2=2.54,Ia=.32,$i=1.12,Al=1.53,zm=2.34,Kn=(...i)=>new ne(...i),lr=()=>new xt,Bm=Kn(0,1,0),km=Kn(1,0,0),La=i=>Math.max(0,Math.min(1,i)),Qi=i=>(i=La(i),i*i*(3-2*i)),Vm=.98,Oo=1.305,Qf=-.365;function Hm(i,e,t,n,s,r){let o=new mt;o.name="GazaGate206",i.add(o);let a=new kt({map:Fr("cedar"),vertexColors:!0,roughness:.91}),c=new kt({vertexColors:!0,roughness:.67,metalness:.42}),l=new mt;i.add(l),l.name="Gaza gate grounded fracture";let u=Fm(l,r,[a,c]),h=[],f=[],d=[12815444,11763273,13736546,11895633,11368258],g=q=>{let B=new mt;return B.name=q,o.add(B),h.push(B),f.push([[],[]]),B},y=g("left leaf"),m=g("right leaf"),p=g("two posts and lintel"),M=g("locking bar");function v(q,B,O,Z,F,te,X,ue=0,ce=0,z=0){let Q=B===0?[O.parameters.width,O.parameters.height,O.parameters.depth]:null;O=O.index?O.toNonIndexed():O,O.rotateX(ue).rotateY(ce).rotateZ(z).translate(F,te,X);let w=new Ue(Z),ae=new Float32Array(O.attributes.position.count*3);for(let se=0;se<ae.length;se+=3)ae[se]=w.r,ae[se+1]=w.g,ae[se+2]=w.b;O.setAttribute("color",new gt(ae,3)),f[h.indexOf(q)][B].push(O),u.capture(O,B,h.indexOf(q),Kn(F,te,X),new ni(ue,ce,z,"ZYX"),Q)}let x=(q,B,O,Z,F,te,X,ue,ce,z=0)=>v(q,B,new _i(X,ue,ce),O,Z,F,te,0,0,z),T=(q,B,O,Z)=>v(q,1,new mn(.03,.037,.042,6),10189138,B,O,Z,Math.PI/2),A=3.37;for(let[q,B]of[y,m].entries()){let O=q?1:-1;for(let Z=0;Z<5;Z++){let F=O*(.034+(Z+.5)*.2);x(B,0,d[(Z+2*q)%5],F,(A+.075)/2,0,.193,A-.075,.17)}for(let Z of[.57,1.97,2.99]){x(B,1,3750451,O*.545,Z,.105,.94,.145,.047),x(B,1,9204305,O*.945,Z,.112,.144,.16,.06);for(let F=0;F<4;F++)T(B,O*(.18+F*.23),Z,.135);if(Z!==1.97){x(B,1,4210484,O*.57,Z,-.108,.82,.135,.042);for(let F=0;F<3;F++)T(B,O*(.34+F*.26),Z,-.14);v(B,1,new mn(.063,.063,.24,8),8087887,O*1.01,Z,-.13)}}x(B,1,7692616,O*.17,1.72,.105,.16,.21,.055),v(B,1,new Is(.081,.018,5,12),11704172,O*.17,1.65,.159),x(B,1,7758920,O*.18,1.73,-.107,.15,.18,.05),v(B,1,new Is(.078,.021,5,12),11111780,O*.18,1.65,-.156),x(B,0,8872764,O*.53,1.84,-.139,.117,2.44,.093,O*.32)}for(let q of[-1.135,1.135]){x(p,0,11569242,q,1.73,0,.27,3.46,.38);for(let B of[.19,2.86,3.35])x(p,1,4538681,q,B,0,.284,.12,.393)}x(p,0,13146469,0,3.53,0,.38,H2,.45,Math.PI/2);for(let q of[-1.125,1.125])T(p,q,3.54,.242),T(p,q,3.54,-.242);x(M,0,11700818,0,Oo,-.259,.19,2.35,.212,Math.PI/2);for(let q of[-.91,.91])x(M,1,6706754,q,Oo,-.259,.075,.22,.225),T(M,q,Oo,-.387);for(let q=0;q<h.length;q++)for(let B=0;B<2;B++){let O=f[q][B];if(!O.length)continue;let Z=mi(O,!1),F=new ct(Z,B?c:a);F.castShadow=F.receiveShadow=!0,h[q].add(F),O.forEach(te=>te.dispose())}u.bake();let b=new Bt(new si(.13,0),new Dr({color:12298118,transparent:!0,opacity:.3,depthWrite:!1}),10);b.frustumCulled=!1,l.add(b);let I=q=>t.getObjectByName("mixamorig"+q),S=["Right","Left"].map(q=>({a:I(q+"Arm"),b:I(q+"ForeArm"),h:I(q+"Hand"),m:I(q+"HandMiddle1")})),_=q=>S[q].h.getWorldPosition(Kn()).lerp(S[q].m.getWorldPosition(Kn()),.6),E=(q,B,O)=>{let Z=q.getWorldPosition(Kn()),F=B.getWorldPosition(Kn()).sub(Z).normalize(),te=O.clone().sub(Z).normalize(),X=q.getWorldQuaternion(lr());q.quaternion.multiply(X.clone().invert().multiply(lr().setFromUnitVectors(F,te)).multiply(X)),q.updateWorldMatrix(!0,!0)};function R(q,B){let{a:O,b:Z,h:F}=S[q],te=F.getWorldQuaternion(lr()),X=O.getWorldPosition(Kn()),ue=Z.getWorldPosition(Kn()),ce=F.getWorldPosition(Kn()),z=B.clone().add(ce.clone().sub(_(q))),Q=z.clone().sub(X),w=X.distanceTo(ue),ae=ue.distanceTo(ce),se=Math.max(Math.abs(w-ae)+1e-4,Math.min(w+ae-1e-4,Q.length()));Q.normalize();let $=(se*se+w*w-ae*ae)/(2*se),oe=ue.clone().sub(X);oe.addScaledVector(Q,-oe.dot(Q)).normalize(),E(O,Z,X.clone().addScaledVector(Q,$).addScaledVector(oe,Math.sqrt(Math.max(0,w*w-$*$)))),E(Z,F,X.clone().addScaledVector(Q,se)),F.quaternion.copy(F.parent.getWorldQuaternion(lr()).invert().multiply(te)),F.updateWorldMatrix(!0,!0)}let L=[Kn(-Vm/2,Oo,Qf),Kn(Vm/2,Oo,Qf)],D=Kn(0,Om,0),V=null;function G(){for(let q of h)q.position.set(0,0,0),q.rotation.set(0,0,0),q.scale.setScalar(1);o.scale.setScalar(1)}function Y(){o.visible=l.visible=!1,V=null,u.clear(),G()}function j(q){let B=q<Ia?.57*Qi(q/Ia):q<.5?.57:q<$i?.57+.96*Qi((q-.5)/.62):1.53+.72*Qi((q-$i)/1.22),Z=(Number.isInteger(V.enemy.root.userData.armySlot215)?-.8*Qi((q-.03)/.25)*(1-Qi((q-.68)/.38)):0)+V.stance+(V.throwYaw-V.stance)*Qi((q-.84)/.28)+(V.yaw-V.throwYaw)*Qi((q-$i)/.45);e.position.copy(s),t.rotation.y=1.58+(Z-1.58)*Qi(q/.24)*(1-Qi((q-(zm-.23))/.23)),n(2,B)}function K(q){let B=_(0),O=_(1),Z=B.clone().lerp(O,.5),F=O.clone().sub(B).normalize(),te=F.clone().cross(Bm).normalize(),X=te.clone().cross(F).normalize(),ue=lr().setFromRotationMatrix(new ft().makeBasis(F,X,te)),ce=-.74*Qi((q-.62)/.5)-.035*Math.sin(Math.PI*La((q-.65)/.46))**2,z=ue.multiply(lr().setFromAxisAngle(km,ce)),Q=Z.clone().sub(Kn(0,Oo,Qf).applyQuaternion(z));for(let w=0;w<2;w++)R(w,L[w].clone().applyQuaternion(z).add(Q));return{p:Q,q:z}}function re(q,B,O){Y(),V={enemy:q,yaw:O,dir:B.clone(),stance:Math.max(2.58,O+.4),throwYaw:Math.max(2.46,O+.22)},j(Ia),V.start=K(Ia),j($i),V.release=K($i);let Z=Number.isInteger(q.root.userData.armySlot215),F=B.clone(),te=lr().setFromAxisAngle(Bm,Z?-.23:Math.atan2(F.x,F.z)),X=te.multiply(lr().setFromAxisAngle(km,Z?3.04:1.79)),ue=q.plantImpact223?.(Kn())??q.root.position.clone().add(Kn(0,q.castHeight,0));return V.point=ue,V.land={q:X,p:ue.clone().sub(D.clone().applyQuaternion(X)),army:Z,point:ue,outerRear:Z&&q.root.userData.armySlot215===3},V.floor=u.plan(V.land,B),j(0),V}let ee=new yt;function U(q){if(!V)return;G(),j(q);let B=V,O=q-Al,Z=q>=Al+wl;if(o.visible=q>=.025&&!Z,l.visible=Z&&q<zm,B.enemy.boss224&&q>$i&&!B.hit224&&(B.enemy.plantImpact223(B.point),B.land.p.copy(B.point).sub(D.clone().applyQuaternion(B.land.q)),O>=0&&(B.hit224=!0,B.floor=u.plan(B.land,B.dir))),q<Ia){o.position.copy(B.start.p),o.quaternion.copy(B.start.q);let F=Qi((q-.025)/.19);o.scale.y=Math.max(.002,F)}else if(q<=$i){let F=K(q);o.position.copy(F.p),o.quaternion.copy(F.q)}else if(O<=0){let F=La((q-$i)/(Al-$i)),te=Kn(0,Om/2,0),X=te.clone().applyQuaternion(B.release.q).add(B.release.p),ue=te.clone().applyQuaternion(B.land.q).add(B.land.p);o.quaternion.copy(B.release.q).slerp(B.land.q,F+.041*F*(1-F)*(2*F-1));let ce=X.lerp(ue,F);ce.y+=(B.land.army?.95:.7)*4*F*(1-F),o.position.copy(ce).sub(te.applyQuaternion(o.quaternion))}else if(!Z){let F=La(O/wl);o.quaternion.copy(B.land.q).slerp(B.floor.q,F),o.position.copy(B.land.p).lerp(B.floor.p,F),o.position.y+=.035*4*F*(1-F)}if(l.visible){let F=q-(Al+wl);u.draw(F,B.floor);let te=La(F/.45);if(b.visible=te<1,b.material.opacity=.32*(1-te)**1.5*Math.min(1,te*14),b.visible){for(let X=0;X<10;X++){let ue=X*2.39996,ce=.15+te*(.6+X%4*.13),z=B.floor.contact.x+Math.cos(ue)*ce,Q=B.floor.contact.z+Math.sin(ue)*ce;ee.position.set(z,r(z,Q)+.04+te*(.09+.05*(X%4)),Q),ee.rotation.set(0,ue,0),ee.scale.set(.47+.98*te,.29+.53*te,.47+.91*te),ee.updateMatrix(),b.setMatrixAt(X,ee.matrix)}b.instanceMatrix.needsUpdate=!0}}o.updateWorldMatrix(!0,!0)}return Y(),{begin:re,frame:U,clear:Y,group:o,fragments:l,fracture:u,palm:_,anchors:L,edge:D,event:()=>V,zoom:(q,B)=>Math.sin(Math.PI*Math.min(1,B))*(q?.035:-.18)}}var $f={ready:[.26,98,42,.12,.21],lift:[.43,73,33,.18,.3],swing:[.25,190,70,.07,.48],throw:[.34,118,41,.14,.45],jaw:[.26,146,49,.55,.27],pillar:[.72,75,28,.66,.47],gate:[.51,104,38,.57,.39],hurt:[.22,116,49,.38,.17],victory:[.72,196,196,.12,.04],defeat:[.56,64,31,.2,.13]};function Gm(i,e=24e3){let[t,n,s,r,o]=$f[i],a=new Float32Array(Math.floor(e*t)),c=54321,l=0,u=0,h=0;for(let f=0;f<a.length;f++){let d=f/e,g=d/t,y=Math.min(1,d/.009),m=Math.pow(1-g,2.5),p=(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296*2-1;l+=(p-l)*.12;let M=p-l*.68,v=l-u;u=l,h+=2*Math.PI*(s+(n-s)*Math.exp(-d*12))/e;let x=i==="pillar"?.21*Math.sin(2*Math.PI*42*d)*Math.exp(-d*4):0,T=i==="victory"?.15*(Math.sin(2*Math.PI*293.66*d)+Math.sin(2*Math.PI*392*d)):0,A=i==="swing"||i==="throw"?Math.sin(Math.PI*g)**1.4:1,b=i==="jaw"?.22*(p-l)*Math.exp(-d*74)+.14*Math.sin(2*Math.PI*(655*d+95*d*d))*Math.exp(-d*47):i==="pillar"?.15*(Math.sin(2*Math.PI*151*d)+.44*Math.sin(2*Math.PI*246*d))*Math.exp(-d*13)+.14*M*Math.exp(-d*29):i==="gate"?.19*Math.sin(2*Math.PI*224*d)*Math.exp(-d*20)+.13*Math.sin(2*Math.PI*412*d)*Math.exp(-d*38)+.075*Math.sin(2*Math.PI*916*d)*Math.exp(-d*19):0,I=y*m*A*(r*(Math.sin(h)*.72+.2*Math.sin(h*2))+o*(.85*l+.25*M+.06*v)+x+T+b);a[f]=f===0?0:Math.tanh(I*.88)*.85}return a}function Wm(){let i=null,e=null,t=!1,n=!1,s=new Map,r=new Map,o=new Set,a=xl({context:()=>i,output:()=>e,muted:()=>t||n}),c=()=>1,l=null,u=null,h=0,f=24e3,d=()=>globalThis.performance?.now?.()??Date.now();function g(){return n||!(globalThis.AudioContext||globalThis.webkitAudioContext)?Promise.resolve():(l||(l=(async()=>{for(let A of Object.keys($f)){if(await new Promise(b=>setTimeout(b,0)),n)return;!s.has(A)&&!r.has(A)&&r.set(A,Gm(A,f))}})().catch(()=>{})),l)}function y(){if(!(n||t))try{let A=globalThis.AudioContext||globalThis.webkitAudioContext;return A?(i||(i=new A,e=i.createGain(),e.gain.value=.67,e.connect(i.destination)),i.state!=="running"&&i.state!=="closed"&&typeof i.resume=="function"&&!u&&(u=Promise.resolve(i.resume()).catch(()=>{}).finally(()=>{u=null})),a.prime(),u):void 0}catch{}}function m(A){if(n||t||!i||i.state!=="running"||!$f[A])return!1;if(a.play(A,c()))return!0;try{if(!s.has(A)){let I=r.get(A)||Gm(A,f),S=i.createBuffer(1,I.length,f);S.getChannelData(0).set(I),s.set(A,S),r.delete(A)}let b=i.createBufferSource();return b.buffer=s.get(A),b.connect(e),o.add(b),b.onended=()=>{o.delete(b),b.disconnect()},b.start(),!0}catch{return!1}}function p(A){let b=++h,I=d(),S=y();return!t&&!n&&g(),m(A)?!0:(S&&S.then(()=>{b===h&&d()-I<=160&&m(A)}),!1)}function M(A){if(h++,t=!!A,t&&a.stop(!1),e&&(e.gain.value=t?0:.67),t)for(let b of o)try{b.stop()}catch{}else y();return t}function v(A,b,I=1){if(n||t||!i||i.state!=="running")return!1;if(a.play(A,I))return!0;try{let S="local220:"+A;if(!s.has(S)){let E=b(A,f),R=i.createBuffer(1,E.length,f);R.getChannelData(0).set(E),s.set(S,R)}let _=i.createBufferSource();return _.buffer=s.get(S),_.playbackRate&&(_.playbackRate.value=Math.min(1.55,Math.max(1,I))),_.connect(e),o.add(_),_.onended=()=>{o.delete(_),_.disconnect()},_.start(),!0}catch{return!1}}function x(){h++,a.stop();for(let A of o)try{A.stop()}catch{}o.clear()}function T(){h++,n=!0,a.close();for(let A of o)try{A.stop()}catch{}o.clear(),i&&i.close().catch(()=>{}),s.clear(),r.clear()}return{stageRecorded227:()=>globalThis.AudioContext||globalThis.webkitAudioContext?a.stage():void 0,beginRecorded227:(A,b)=>{c=b,a.begin(A)},clearRecorded227:()=>a.stop(),prepare:g,unlock:y,gestureCue:p,play:m,setMuted:M,playLocal220:v,stopTransient:x,close:T,muted:()=>t}}var jn=(i=0,e=0,t=0)=>new ne(i,e,t),qm=jn(0,1,0),Xm=(i,e=0,t=1)=>Math.max(e,Math.min(t,i));var G2=[.115,.139],Da=[-1.79,-1.09,-.42,.19,.98,1.79],Ym=2*Math.PI;function W2(i,e){let t=[],n=new Ue(13154202),s=new Ue(15784109),r=new Ue(10061163),o=[],a=[],c=[],l=[];function u(m){let p=[],M=new Set,v=(T,A,b,I,S=!1)=>{if(S){let _=A;A=b,b=_}for(let _ of[T,A,b]){o.push(_.x,_.y,_.z),a.push(I.r,I.g,I.b),c.push(t.length,0,0,0),l.push(1,0,0,0);let E=[_.x,_.y,_.z].map(R=>Math.round(R*1e5)).join(",");M.has(E)||(M.add(E),p.push(_.clone()))}};function x(){let T=p.reduce((A,b)=>A.add(b),jn()).multiplyScalar(1/p.length);t.push({kind:m,center:T,points:p.map(A=>A.sub(T))})}return{tri:v,end:x}}let h=(m,p)=>Kf(m,p,(e-.35)*.5,i),f=(m,p,M)=>Da[m]+(m===0||m===Da.length-1?0:.29*Math.cos(m*2.1)*p+.26*Math.sin(m*2.3)*M+.047*Math.sin(8*p+5*M+m));function d(m,p,M,v,x){let T=p(-1),A=M(-1);for(let b=0;b<v;b++){let I=p(b),S=p(b+1),_=M(b+1),E=M(b);m(I,E,_,x),m(I,_,S,x),m(T,I,S,s),m(A,M(b+1),M(b),s)}m(T,A,M(0),s),m(T,M(0),p(0),s),m(T,p(v),M(v),s),m(T,M(v),A,s)}for(let m=0;m<5;m++)for(let p=0;p<2;p++){let x=function(T,A,b=0){let I=Da[m+A],S=Ym*(T+v)/16,_=h(S,I);return T<0?jn(0,f(m+A,0,0),0):jn(Math.cos(S)*_,f(m+A,Math.cos(S)*_,Math.sin(S)*_),Math.sin(S)*_)},M=u("shaft"),v=(m*3+p*8)%16;d(M.tri,T=>x(T,0),T=>x(T,1),8,n.clone().multiplyScalar(.92+.018*((m+p)%4)));for(let T of[-e/2+.24,-e*.25,e*.25,e/2-.24])if(T>=Da[m]&&T<Da[m+1]){let A=(b,I)=>{let S=Ym*(b+v)/16;return b<0?jn(0,T+I,0):jn(Math.cos(S)*i*1.13,T+I,Math.sin(S)*i*1.13)};d(M.tri,b=>A(b,-.0375),b=>A(b,.0375),8,r)}M.end()}let g=[[.4,0],[.4,.34],[.34,.4],[-.34,.4],[-.4,.34],[-.4,0],[-.4,-.34],[-.34,-.4],[.34,-.4],[.4,-.34],[.4,0]];for(let m of[-1,1])for(let p=0;p<2;p++){let M=u("cap"),v=m*(e/2-.098),x=(T,A)=>{if(T<0)return jn(0,v+A,0);let[b,I]=g[p*5+T];return jn(b,v+A,I)};d(M.tri,T=>x(T,-.098),T=>x(T,.098),5,n.clone().multiplyScalar(.92)),M.end()}for(let m=0;m<6;m++){let p=u("spall"),M=(m+.4)*2.399963,v=jn(.23*Math.cos(M),-1.5+m*.6,.23*Math.sin(M)),x=.06+.013*(m%3),T=v.clone().add(jn(-x,-.55*x,-.65*x)),A=v.clone().add(jn(.72*x,-.36*x,-x)),b=v.clone().add(jn(.39*x,-.43*x,.94*x)),I=v.clone().add(jn(-.19*x,1.1*x,.12*x));p.tri(T,A,b,r),p.tri(T,I,A,s),p.tri(A,I,b,n),p.tri(b,I,T,s),p.end()}let y=new lt;return y.setAttribute("position",new Qe(o,3)),y.setAttribute("color",new Qe(a,3)),y.setAttribute("skinIndex",new rs(c,4)),y.setAttribute("skinWeight",new Qe(l,4)),y.computeVertexNormals(),{pieces:t,g:y}}function jm(i,e,t,n){let{pieces:s,g:r}=W2(t,n);Um(r);let o=new kt({map:Fr("limestone"),vertexColors:!0,roughness:.97,metalness:0}),a=jn(),c=new xt,l=[0,1].map(g=>{let y=new os(r,o);y.name="Samson fractured column "+g,y.frustumCulled=!1,y.receiveShadow=!0,y.castShadow=!0;let m=s.map(A=>{let b=new Ki;return b.position.copy(A.center),y.add(b),b});y.bind(new as(m)),y.visible=!1,i.add(y);let p=new lt,M=new Float32Array(36),v=new Float32Array(12),x=new Float32Array(12);p.setAttribute("position",new gt(M,3).setUsage(Dt)),p.setAttribute("puffSize",new gt(v,1).setUsage(Dt)),p.setAttribute("opacity",new gt(x,1).setUsage(Dt));let T=new cs(p,new Zt({transparent:!0,depthWrite:!1,vertexShader:`
   attribute float puffSize;attribute float opacity;varying float a;
   void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(puffSize*400./max(1.,-mv.z),1.,40.);a=opacity;}`,fragmentShader:"varying float a;void main(){vec2 d=2.*gl_PointCoord-1.;float r=dot(d,d);gl_FragColor=vec4(.79,.68,.49,a*(1.-smoothstep(.08,1.,r)));}"}));return T.frustumCulled=!1,T.visible=!1,i.add(T),{mesh:y,bones:m,cloud:T,data:M,size:v,alpha:x,plans:[]}});function u(g,y,m,p){let M=-1/0;for(let v of g)a.copy(v).applyQuaternion(y),M=Math.max(M,e(m+a.x,p+a.z)-a.y);return M}function h(g,y){let m=l[g],p=y.point.clone().sub(y.position);p.y=0,p.normalize();let M=y.position.clone().addScaledVector(p,y.army?.09:.4+.07*g),v=y.army?y.q.clone():new xt().setFromUnitVectors(qm,p.clone().add(jn(0,-.19-.03*g,0)).normalize()),x=-1/0,T=jn();for(let A of s){let b=A.center.clone().applyQuaternion(v);for(let I of A.points){a.copy(I).applyQuaternion(v).add(b);let S=M.x+a.x,_=M.z+a.z,E=e(S,_);E-a.y>x&&(x=E-a.y,T.set(S,E,_))}}return M.y=x,m.plans=s.map((A,b)=>{let I=A.center.clone().applyQuaternion(v).add(M),S=b*2.399963+g*.82,_=p.clone().cross(qm),E=jn(Math.cos(S),0,Math.sin(S)),R=.16+.065*(b*3%5),L=_.multiplyScalar((b%2?1:-1)*(.29+.075*(b%4))).addScaledVector(p,.22+.085*(b%5)).addScaledVector(E,.12);A.kind==="spall"&&L.multiplyScalar(1.75).addScaledVector(E,.42),y.army&&L.multiplyScalar(.54),y.isolatedRank215&&A.kind==="spall"&&b===s.length-1&&L.multiplyScalar(.35);let D=jn(Math.sin(S*1.7),Math.cos(S),Math.cos(S*.7)).normalize();return{initial:I,lateral:L,spin:D,amplitude:R*(A.kind==="spall"?1.7:A.kind==="cap"?.78:.96),delay:.011*(b%4),spinAmount:(b%2?1:-1)*(.42+b%6*.23),settle:.34+.019*(b%5)}}),{position:M,q:v,contact:T,flat:p,delay:G2[g]}}function f(g,y,m){let p=l[g];if(p.mesh.visible=y>=0,p.cloud.visible=y>=0&&y<.58,!(y<0)){for(let M=0;M<s.length;M++){let v=s[M],x=p.plans[M],T=p.bones[M],A=Xm((y-x.delay)/x.settle),b=1-(1-A)**2;T.position.copy(x.initial).addScaledVector(x.lateral,b),c.setFromAxisAngle(x.spin,x.spinAmount*b),T.quaternion.copy(c).multiply(m.q);let I=u(v.points,T.quaternion,T.position.x,T.position.z),S=.65,_=A<S?4*(A/S)*(1-A/S)*x.amplitude:4*((A-S)/(1-S))*(1-(A-S)/(1-S))*x.amplitude*.18,E=Math.max(0,1-(A/S)**2);T.position.y=I+Math.max(0,x.initial.y-I)*E+Math.max(0,_)}if(p.cloud.visible){for(let M=0;M<12;M++){let v=Xm((y-M%3*.018)/.52),x=M*2.399963+g*.5,T=.06+v*(.62+.15*(M%4)),A=m.contact.x+T*Math.cos(x),b=m.contact.z+T*Math.sin(x);p.data.set([A,e(A,b)+.06+v*(.19+.07*(M%3)),b],M*3),p.size[M]=.2+.7*v,p.alpha[M]=.4*(1-v)**1.7*Math.min(1,v*12)}for(let M of Object.values(p.cloud.geometry.attributes))M.needsUpdate=!0}}}function d(){for(let g of l)g.mesh.visible=g.cloud.visible=!1,g.plans=[]}return{plan:h,draw:f,clear:d,sets:l,pieces:s}}var q2=(i,e,t)=>Math.min(t,Math.max(e,i));var Zm=i=>q2(i-.48,.9,1.26);var Jm=(i,e)=>Math.sin(Math.PI*Math.min(1,e))*(i?.055:-.16);var Tl=.52,ur=1.48,Bo=2.04,El=2.86,pn=(...i)=>new ne(...i),zo=pn(0,1,0),Bi=i=>(i=st.clamp(i,0,1),i*i*(3-2*i)),X2=.32,Y2=3.92,Ua=X2,es=Y2;function Km(i,e,t,n,s,r,o){let a=e.root,c=X=>t.getObjectByName("mixamorig"+X),l=[c("RightHand"),c("LeftHand")],u=[c("RightHandMiddle1"),c("LeftHandMiddle1")],h=X=>l[X].getWorldPosition(pn()).lerp(u[X].getWorldPosition(pn()),.6),f=()=>n.map(X=>({q:X.quaternion.clone(),p:X.position.clone(),s:X.scale.clone()}));function d(X,ue,ce){for(let z=0;z<n.length;z++){let Q=n[z];Q.quaternion.copy(X[z].q).slerp(ue[z].q,ce),Q.position.copy(X[z].p).lerp(ue[z].p,ce),Q.scale.copy(X[z].s).lerp(ue[z].s,ce)}a.updateMatrixWorld(!0)}function g(X,ue,ce){a.updateMatrixWorld(!0);let z=X.getWorldPosition(pn()),Q=ue.getWorldPosition(pn()).sub(z).normalize(),w=ce.clone().sub(z).normalize(),ae=X.getWorldQuaternion(new xt),se=new xt().setFromUnitVectors(Q,w);X.quaternion.multiply(ae.clone().invert().multiply(se).multiply(ae)),a.updateMatrixWorld(!0)}function y(X,ue,ce,z){for(let Q=0;Q<2;Q++){let w=Q?"Left":"Right",ae=c(w+"Arm"),se=c(w+"ForeArm"),$=l[Q],oe=u[Q],pe=ae.getWorldPosition(pn()),ge=pe.distanceTo(se.getWorldPosition(pn())),N=se.getWorldPosition(pn()).distanceTo($.getWorldPosition(pn())),C=pn(...X[Q]).normalize(),W=Math.min(ge+N-.01,(ge+N)*ce),he=(ge*ge-N*N+W*W)/(2*W),de=Math.sqrt(Math.max(0,ge*ge-he*he)),le=pn(...ue[Q]);le.addScaledVector(C,-le.dot(C)).normalize();let _e=pe.clone().addScaledVector(C,he).addScaledVector(le,de),ve=pe.clone().addScaledVector(C,W);g(ae,se,_e),g(se,$,ve),g($,oe,$.getWorldPosition(pn()).add(pn(...z[Q])))}}function m(X){for(let[ue,ce]of["Right","Left"].entries()){let z=pn(ue?1:-1,0,0);for(let Q of["Index","Middle","Ring","Pinky"])for(let[w,ae]of[[1,.37],[2,.48]]){let se=c(ce+"Hand"+Q+w),$=c(ce+"Hand"+Q+(w+1));if(!se||!$)continue;let oe=se.getWorldPosition(pn()),ge=$.getWorldPosition(pn()).sub(oe).normalize().clone().lerp(z,ae*X).normalize();g(se,$,oe.clone().add(ge))}}}let p=t.rotation.y;a.position.copy(r),t.rotation.y=0,s(3,0);let M=f();s(2,.57),y([[-.7,-.63,.32],[.7,-.63,.32]],[[-.4,-.15,-.8],[.4,-.15,-.8]],.93,[[0,-.18,.95],[0,-.18,.95]]),m(.75);let v=f();s(2,.57),y([[-.82,-.46,.32],[.82,-.46,.32]],[[-.3,-.2,-.8],[.3,-.2,-.8]],.88,[[0,.2,.98],[0,.2,.98]]),m(1);let x=f();s(2,1.53),y([[-.8,.43,.41],[.8,.43,.41]],[[-.2,-.6,-.7],[.2,-.6,-.7]],.9,[[0,.7,.72],[0,.7,.72]]),m(1);let T=f();s(2,1.53),y([[-.68,.45,-.15],[.68,.45,-.15]],[[-.3,-.5,-.7],[.3,-.5,-.7]],.8,[[0,.82,.56],[0,.82,.56]]),m(.85);let A=f();s(2,1.53),y([[-.52,.17,.84],[.52,.17,.84]],[[-.42,-.75,-.2],[.42,-.75,-.2]],.97,[[0,.14,.99],[0,.14,.99]]);let b=f();s(2,.57),y([[-.34,-.48,.81],[.34,-.48,.81]],[[-.3,-.4,-.6],[.3,-.4,-.6]],.94,[[0,-.48,.88],[0,-.48,.88]]);let I=f();t.rotation.y=p,d(M,M,0);let S=[[0,M],[.24,v],[Tl,v],[.74,x],[1.08,T],[1.27,A],[ur,b],[1.73,I],[2.1,I],[2.52,M],[El,M]];function _(X){let ue=1;for(;ue<S.length-1&&X>S[ue][0];)ue++;let[ce,z]=S[ue-1],[Q,w]=S[ue];d(z,w,Bi((X-ce)/(Q-ce)));let ae=(pe,ge,N)=>pe<=ge||pe>=N?0:Math.sin(Math.PI*(pe-ge)/(N-ge))**2,se=ae(X,.52,.92),$=ae(X,1.09,1.47),oe=ae(X,1.52,1.97);if(se||$||oe){let pe=(ge,N,C,W)=>{let he=c(ge);he&&he.rotateX(N).rotateY(C).rotateZ(W)};pe("Hips",.055*se-.028*$,.03*$,0),pe("Spine",.085*se-.072*$+.075*oe,-.041*$,.014*se),pe("Spine2",.037*se-.083*$,.047*$,0),pe("LeftUpLeg",-.088*se,0,.024*se),pe("RightUpLeg",-.083*se,0,-.024*se),pe("LeftLeg",.14*se,0,0),pe("RightLeg",.13*se,0,0),pe("Head",-.062*se+.022*$,0,0),a.updateMatrixWorld(!0)}}let E=new kt({color:12231815,roughness:.94,metalness:0}),R=new kt({color:9402718,roughness:.95}),L=Dm(Ua,es),D=new kt({map:Fr("limestone"),vertexColors:!0,roughness:.92,metalness:0});E.map=Fr("limestone"),E.color.set(13744524),R.color.set(8809801);let V=new xa;V.moveTo(-.34,-.4),V.lineTo(.34,-.4),V.lineTo(.4,-.34),V.lineTo(.4,.34),V.lineTo(.34,.4),V.lineTo(-.34,.4),V.lineTo(-.4,.34),V.lineTo(-.4,-.34),V.closePath();let G=new nl(V,{depth:.16,bevelEnabled:!0,bevelThickness:.018,bevelSize:.012,bevelSegments:1,steps:1}).translate(0,0,-.08).rotateX(-Math.PI/2),Y=new mn(Ua*1.13,Ua*1.13,.075,16),j=Array.from({length:2},(X,ue)=>{let ce=new mt;ce.name="samson-final-pillar-"+ue;let z=(w,ae,se)=>{let $=new ct(w,ae);$.position.y=se,$.castShadow=!0,$.receiveShadow=!0,ce.add($)};z(L,D,0),z(G,E,es*.5-.098),z(G,E,-es*.5+.098),z(Y,R,es*.5-.24),z(Y,R,-es*.5+.24),z(Y,E,es*.25),z(Y,E,-es*.25);let Q=new Eo(new lt().setFromPoints([pn(-.18,-.76,.26),pn(-.02,-.42,.32),pn(-.02,-.42,.32),pn(-.12,.08,.3),pn(.16,.3,.28),pn(.03,.84,.32)]),new Pr({color:7956564}));return ce.add(Q),ce.visible=!1,i.add(ce),ce}),K=jm(i,o,Ua,es),re=j.map(()=>{let X=new ct(new Wn(.68,.78,38),new Tt({color:15978392,transparent:!0,opacity:0,side:at,depthWrite:!1}));return X.rotation.x=-Math.PI/2,X.visible=!1,i.add(X),X}),ee=null,U=null;function q(X){U=X}function B(){ee=null,U?.clear(),K.clear();for(let X of[...j,...re])X.visible=!1}let O=(X,ue)=>new xt().setFromAxisAngle(X.clone().cross(zo).normalize(),ue);function Z(X,ue,ce,z){let Q=ue.clone().cross(zo).normalize().multiplyScalar(X?-1:1),w=ce<.8?0:ce<1.08?.12*Bi((ce-.8)/.28):ce<1.27?.12+.18*Bi((ce-1.08)/.19):.3-.68*Bi((ce-1.27)/(ur-1.27)),ae=ce<.74?0:.09*Bi((ce-.74)/.34)+.06*Bi((ce-1.27)/.21),se=new xt().setFromAxisAngle(ue.clone(),X?-ae:ae).multiply(O(ue,w)),$=Q.multiplyScalar(-Ua).addScaledVector(zo,z);return{q:se,position:h(X).sub($.clone().applyQuaternion(se)),offset:$}}function F(X,ue,ce,z){B(),a.position.copy(r);let Q=z;z=Zm(Q),t.rotation.y=z,ce=pn(Math.sin(z),0,Math.cos(z)),_(Tl);let w=ue.filter(de=>de.hp&&de.row===X.row),ae=w.find(de=>de!==X),se=[X,ae||X],$=pn(Math.sin(Q),0,Math.cos(Q)).cross(zo).normalize(),oe=l.map((de,le)=>h(le).y-(o(r.x,r.z)+es*.5)),pe=l.map((de,le)=>Z(le,ce,Tl,oe[le]));_(ur);let ge=l.map((de,le)=>Z(le,ce,ur,oe[le]));if(ae){let de=([_e,ve])=>ge[0].position.distanceToSquared(_e.root.position)+ge[1].position.distanceToSquared(ve.root.position),le=[ae,X];de(le)<de(se)&&(se=le)}let N=ae?Math.abs(ae.root.position.clone().sub(X.root.position).dot($)):1/0,C=ae?.46*(1-Bi((N-.35)/1.2)):0,W=se.map((de,le)=>{let _e=!ae&&de.serpentImpact224?.(pn(),le?"pillarRight":"pillarLeft",$.clone().multiplyScalar(le?-1:1)),ve=_e||de.plantImpact223?.(pn())||de.root.position.clone().add(pn(0,de.castHeight,0));if(!ae&&!_e){let Ce=U?.59:.43;ve.addScaledVector($,le?-Ce:Ce)}let Ie=ve.clone().sub(ge[le].position);Ie.y=-.64,Ie.normalize(),U&&ae?(Ie.y=0,Ie.normalize(),Ie.multiplyScalar(.43),Ie.y=-.903,Ie.normalize()):C&&Ie.applyAxisAngle(zo,le?-C:C);let qe=new xt().setFromUnitVectors(zo,Ie);return{point:ve,q:qe,position:ve.clone().addScaledVector(Ie,-es*.5),army:!!(ae&&U)}}),he=W.map((de,le)=>{if(ae)return K.plan(le,de);let _e=le?-.18:.18;return K.plan(le,{point:de.point.clone().addScaledVector($,_e),position:de.position.clone().addScaledVector($,_e),q:de.q,army:de.army,isolatedRank215:!!U})});return ee={targets:se,grabs:oe,starts:pe,releases:ge,lands:W,floors:he,dir:ce,yaw:z,aimYaw:Q},U&&(ee.outer=U.begin(w,se)),t.rotation.y=1.58,_(0),ee}function te(X){if(!ee)return;U?.frame(X-Bo);let{dir:ue,grabs:ce,starts:z,releases:Q,lands:w,floors:ae,yaw:se,aimYaw:$}=ee;a.position.copy(r);let oe=se+($-se)*Bi((X-ur)/.38)*(1-Bi((X-1.91)/.64));t.rotation.y=1.58+(oe-1.58)*Bi(X/.25)*(1-Bi((X-(El-.28))/.28)),_(X);for(let pe=0;pe<2;pe++){let ge=j[pe],N=X-Bo,C=ae[pe],W=N-C.delay;if(ge.visible=X>.04&&W<0,X<Tl){ge.position.copy(z[pe].position);let le=Bi((X-.04)/.2);ge.position.y-=es*(1-le)*.5,ge.scale.set(1,Math.max(.002,le),1),ge.quaternion.copy(z[pe].q)}else if(X<=ur){let le=Z(pe,ue,X,ce[pe]);ge.position.copy(le.position),ge.quaternion.copy(le.q),ge.scale.setScalar(1)}else if(X<=Bo){let le=st.clamp((X-ur)/(Bo-ur),0,1);ge.position.copy(Q[pe].position).lerp(w[pe].position,le),ge.position.y+=(.64+.075*pe)*4*le*(1-le),ge.quaternion.copy(Q[pe].q).slerp(w[pe].q,le+.055*le*(1-le)*(2*le-1)),ge.scale.setScalar(1)}else{let le=st.clamp(N/C.delay,0,1),_e=.45*le+.55*le*le;ge.position.copy(w[pe].position).lerp(C.position,le),ge.position.y=st.lerp(w[pe].position.y,C.position.y,_e),ge.quaternion.copy(w[pe].q).slerp(C.q,le),ge.scale.setScalar(1)}K.draw(pe,W,C);let he=W>=0&&W<.48,de=X>.06&&X<.73;if(re[pe].visible=he||de,de){let le=(X-.06)/.67,_e=z[pe].position;re[pe].position.set(_e.x,o(_e.x,_e.z)+.055,_e.z),re[pe].scale.setScalar(.58+.6*le),re[pe].material.opacity=.2*Math.sin(Math.PI*le)}if(he){let le=W/.48,_e=C.contact;re[pe].position.set(_e.x,_e.y+.022,_e.z),re[pe].scale.setScalar(.48+2.24*le),re[pe].material.opacity=.28*(1-le)**1.8}}}return{begin:F,frame:te,clear:B,setRowFault215:q,zoom:Jm,columns:j,hands:l,getPalm:h,rubble:K,active:()=>ee}}var j2=[1.52,El,2.34],Z2=[.8,Bo,1.53];var Os=i=>(i=st.clamp(i,0,1),i*i*(3-2*i)),fi=(...i)=>new ne(...i);function Qm(i,e,t,n){let s=t.scene,r=e.root,o=r.position.clone(),a=new Lo(s),c=["Samson_Basic","Samson_Sweep","Samson_Gate","Samson_Idle"].map(O=>{let Z=t.animations.find(te=>te.name===O);if(!Z)throw Error("Missing "+O);let F=a.clipAction(Z);return F.play(),F.enabled=!1,F.paused=!0,F}),l=s.getObjectByName("SamsonJawbone"),u=s.getObjectByName("mixamorigRightHand"),h=s.getObjectByName("mixamorigLeftHand"),f=s.getObjectByName("mixamorigRightArm");if(!l||!u||!h||!f)throw Error("Samson weapon/bone unavailable");let d=[];if(s.traverse(O=>{O.isBone&&d.push(O)}),d.length!==52)throw Error("Samson skeleton incomplete");let g=s.getObjectByName("SamsonBody"),y=new Lt().setFromObject(g,!0);s.scale.multiplyScalar(2.44/(y.max.y-y.min.y)),s.position.y-=new Lt().setFromObject(g,!0).min.y;let m=1.58;s.rotation.y=m;let p=null,M=Wm(),v=new Map(d.map(O=>[O.name,O])),x=(O,Z,F)=>{let te=v.get("mixamorig"+O);te&&te.quaternion.multiply(new xt().setFromAxisAngle(fi(...Z),F))},T=(O,Z,F)=>{let te=v.get("mixamorig"+O);if(!te)return;r.updateMatrixWorld(!0);let X=fi(...Z).applyQuaternion(te.getWorldQuaternion(new xt).invert());te.quaternion.multiply(new xt().setFromAxisAngle(X,F))},A=d.map(O=>({p:O.position.clone(),q:O.quaternion.clone(),s:O.scale.clone()})),b=(O,Z)=>{for(let te=0;te<d.length;te++){let X=d[te],ue=A[te];X.position.copy(ue.p),X.quaternion.copy(ue.q),X.scale.copy(ue.s)}c.forEach((te,X)=>{te.enabled=O===X});let F=c[O];F.time=st.clamp(Z,0,F.getClip().duration-1e-4),a.update(0);for(let te=0;te<d.length;te++){let X=d[te],ue=A[te];ue.p.copy(X.position),ue.q.copy(X.quaternion),ue.s.copy(X.scale)}r.updateMatrixWorld(!0)},I=Km(i,e,s,d,b,o,n),S=Rm(i,l,u,n),_=M.close,E=!1;M.close=()=>{E||(E=!0,S.dispose()),_()};let R=Hm(i,r,s,b,o,n),L=()=>{I.clear(),R.clear(),S.clear(),l.visible=!0};function D(O){if(p)return;r.position.copy(o),s.rotation.y=m,l.visible=!0,b(3,O%c[3].getClip().duration);let Z=Math.sin(O*2.2);x("Spine2",[1,0,0],.015*Z),x("Head",[0,0,1],.018*Math.sin(O*.8)),r.updateMatrixWorld(!0)}function V(O){if(O<0||O>=.54||p)return;b(3,0);let Z=Math.sin(Math.PI*Math.min(1,O/.54))*(1-O/.54),F=[Math.cos(m),0,-Math.sin(m)];T("Spine",F,-.32*Z),T("Spine2",F,-.23*Z),T("Head",F,.19*Z),T("RightUpLeg",F,.1*Z),T("LeftUpLeg",F,.1*Z),r.updateMatrixWorld(!0)}function G(O,Z){r.position.copy(o),s.rotation.y=m;let F=Os(Z/(O?.65:1));if(O){b(3,0);let te=[Math.cos(m),0,-Math.sin(m)];T("Spine2",te,-.12*F),T("Head",te,-.1*F),T("RightArm",te,-.72*F),T("RightForeArm",te,-.38*F)}else{b(2,.57*F);let te=[Math.cos(m),0,-Math.sin(m)];T("Spine",te,.24*F),T("Spine2",te,.19*F),T("Head",te,.21*F),l.visible=F<.84}r.updateMatrixWorld(!0)}function Y(O){return M.play(O)}function j(O,Z,F,te){Z>=F&&!p[O]&&(p[O]=!0,Y(te))}function K(O,Z,F,te){let X=O<Z?O/Z:(O-Z)/(F-Z),ue=Math.sin(Math.PI*st.clamp(X,0,1)),ce=te.clone().cross(fi(0,1,0)).normalize(),z=O<Z?1:-1;for(let[Q,w]of[["Right",1],["Left",-1]]){let ae=Math.sin(X*2*Math.PI)*ue*w*z;for(let[se,$]of[["UpLeg",.22*ae],["Leg",-.28*Math.max(0,ae)],["Foot",.1*ae]]){let oe=s.getObjectByName("mixamorig"+Q+se),pe=ce.clone().applyQuaternion(oe.getWorldQuaternion(new xt).invert());oe.quaternion.multiply(new xt().setFromAxisAngle(pe,$))}}r.updateMatrixWorld(!0)}function re(O,Z){if(!Z)return;r.updateMatrixWorld(!0);let F=O.clone().cross(fi(0,1,0)).normalize();F.applyQuaternion(f.getWorldQuaternion(new xt).invert()),f.quaternion.multiply(new xt().setFromAxisAngle(F,Z)),r.updateMatrixWorld(!0)}function ee(O,Z,F){let te=r.getWorldPosition(fi()),X=u.getWorldPosition(fi()),ue=-1/0,ce=null;return l.traverse(z=>{if(!z.isMesh||!z.geometry?.attributes?.position)return;let Q=z.geometry.attributes.position,w=fi();for(let ae=0;ae<Q.count;ae++){w.fromBufferAttribute(Q,ae).applyMatrix4(z.matrixWorld);let se=w.clone().sub(te),$=w.distanceTo(X);if($<.24)continue;let oe=se.dot(Z),pe=Math.abs(w.y-(O.y+F.castHeight)),ge=oe-1.6*pe+.08*$;ge>ue&&(ue=ge,ce=w.clone())}}),ce}function U(O,Z,F=[]){L(),r.position.copy(o),M.gestureCue(O===1?"ready":"swing");let te=Z.plantImpact223?.(fi()),X=te?te.clone().sub(fi(0,Z.castHeight,0)):Z.root.position.clone(),ue=X.clone().sub(o);ue.y=0,ue.normalize(),O===0&&Z.root.userData.plantRole223==="bramble"&&X.addScaledVector(ue,.16);let ce=Math.atan2(ue.x,ue.z);s.rotation.y=ce;let z=Z2[O],Q=j2[O];if(O===1){let $=I.begin(Z,F,ue,ce);return p={kind:O,enemy:Z,contact:z,dur:Q,center:X,dir:ue,yaw:ce,end:o.clone(),pillars:$},p}if(O===2){let $=R.begin(Z,ue,ce);return p={kind:O,enemy:Z,contact:z,dur:Q,center:X,dir:ue,yaw:ce,end:$.point.clone(),gate:$},p}b(O,z);let w=X.clone().addScaledVector(ue,-1.35);w.y=o.y;let ae=null,se=0;if(O!==2){let $=r.getWorldPosition(fi()),oe=ee(X,ue,Z);if(oe){let pe=oe.y-(X.y+Z.castHeight),ge=Math.max(.65,oe.distanceTo(f.getWorldPosition(fi())));se=st.clamp(-Math.asin(st.clamp(pe/ge,-.6,.6)),-.42,.42),re(ue,se),oe=ee(X,ue,Z)}if(oe){let pe=oe.clone().sub($);if(pe.dot(ue)<.7){let W=Math.atan2(pe.x,pe.z),he=Math.atan2(Math.sin(ce-W),Math.cos(ce-W)),de=st.clamp(he,-.72,.72);s.rotation.y=ce+de,r.updateMatrixWorld(!0),pe.applyAxisAngle(fi(0,1,0),de)}let N=pe.dot(ue),C=Math.hypot(pe.x,pe.z);N>.35&&C>.82&&C<2.4&&(w=X.clone().sub(pe),w.y=o.y,ae=pe)}}return p={kind:O,enemy:Z,contact:z,dur:Q,center:X,dir:ue,yaw:s.rotation.y,end:w,localHit:ae,pitch:se,other:O===1?F.find($=>$!==Z&&$.hp&&$.row===Z.row):null},r.position.copy(o),b(O,0),p}function q(O,Z=!1){if(!p)return;if(p.kind===1){let _e=Z?p.contact:st.clamp(O,0,p.dur);I.frame(_e),S.frame(_e,p),j("liftCue",_e,.75,"lift"),j("throwCue",_e,1.48,"throw"),l.visible=_e>p.dur-.13;return}if(p.kind===2){let _e=Z?p.contact:st.clamp(O,0,p.dur);R.frame(_e),S.frame(_e,p),j("throwCue",_e,$i,"throw"),l.visible=_e>p.dur-.12;return}let{kind:F,contact:te,dur:X,center:ue,dir:ce,end:z,yaw:Q,enemy:w,releasePoint:ae,other:se,pitch:$}=p,oe=Z?te:st.clamp(O,0,X),pe=oe-te,ge=F===2?0:pe<0?Os(Number.isInteger(w.root.userData.armySlot215)?(oe/te)**2.15:oe/te):pe<.11?1:1-Os((pe-.11)/(X-te-.11));if(r.position.copy(o).lerp(z,ge),Number.isInteger(w.root.userData.armySlot215)&&w.root.userData.armySlot215%3!==2&&oe<te){let _e=Math.sin(Math.PI*Os((oe-.46)/.34));r.position.x-=.44*_e*_e,r.position.z-=.82*_e*_e}r.position.y=o.y,s.rotation.y=m+(Q-m)*Os(oe/.18)*(1-Os((oe-(X-.2))/.2));let N=c[F].getClip(),C=oe<=te?oe:te+(N.duration-te)*Os((oe-te)/(X-te)),W=(_e,ve)=>oe>_e&&oe<ve?Math.sin(Math.PI*(oe-_e)/(ve-_e))**2:0,he=W(.06,.765),de=W(.55,.785),le=W(.852,1.43);if(b(F,C-.048*he),K(oe,te,X,ce),x("Hips",[0,1,0],.125*he-.078*de-.07*le),x("Spine2",[0,1,0],-.195*he+.115*de+.102*le),x("Spine",[1,0,0],.09*he-.056*de+.085*le),x("LeftUpLeg",[1,0,0],-.096*he+.073*le),x("LeftLeg",[1,0,0],.135*he-.09*le),x("LeftShoulder",[0,0,1],.18*he-.16*le),he||de||le){T("Spine2",[0,1,0],-.25*he+.12*de+.18*le),T("RightArm",[0,1,0],-.4*he+.17*de+.19*le);let _e=S.tipAt(fi()).sub(f.getWorldPosition(fi())),ve=_e.cross(fi(0,1,0));if(ve.lengthSq()>1e-4){ve.normalize();let Ie=[ve.x,0,ve.z];T("RightArm",Ie,.89*he+.29*de-.23*le),T("RightForeArm",Ie,.19*he+.09*de)}T("Head",[0,1,0],.16*he-.06*de)}r.updateMatrixWorld(!0),re(ce,$*(oe<=te?Os(oe/te):1-Os((oe-te)/(X-te)))),l.visible=!0,S.frame(oe,p)}function B(){p=null,L(),r.position.copy(o),s.rotation.y=m,b(3,0)}return{begin:U,frame:q,finish:B,idle:D,react:V,terminal:G,cue:Y,sound:M,accents226:S,weapon:l,hand:u,clips:c,rig:s,home:o,lastStrength:I,gazaGate:R,active:()=>p}}var ko=(i=0,e=0,t=0)=>new ne(i,e,t),Na=i=>new Ue(i),td=[ko(-.129,-.02,0),ko(.129,-.02,0)];function hr(i,e,t=0){return ko(.132*i,-.07+.049*i*i+.068*(1-.66*i*i)*e*e-t,.067*(1-.6*i*i)*e)}function ed(i,e,t=0){if(i.index){let r=i;i=i.toNonIndexed(),r.dispose()}let n=i.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++){let o=1+t*(.7*Math.sin(331*n.getX(r)+163*n.getY(r))+.3*Math.cos(227*n.getZ(r)));s.set([e.r*o,e.g*o,e.b*o],3*r)}return i.deleteAttribute("uv"),i.setAttribute("color",new gt(s,3)),i}function $m(){let i=Na(7948334),e=Na(10975050),t=Na(12688490),n=[],s=(a,c,l,u)=>u.push(...a.toArray(),...c.toArray(),...l.toArray());for(let a of[0,.006]){let c=[];for(let u=0;u<12;u++)for(let h=0;h<6;h++){let f=u/6-1,d=h/3-1,g=hr(f,d,a),y=hr(f+1/6,d,a),m=hr(f+1/6,d+1/3,a),p=hr(f,d+1/3,a);s(g,y,m,c),s(g,m,p,c)}let l=new lt;l.setAttribute("position",new Qe(c,3)),l.computeVertexNormals(),n.push(ed(l,a?i:e,.16))}function r(a,c,l,u){let h=c.clone().sub(a),f=new mn(l,l,h.length(),4,1);f.applyQuaternion(new xt().setFromUnitVectors(ko(0,1,0),h.normalize())),f.translate(...a.clone().lerp(c,.5).toArray()),n.push(ed(f,u))}for(let a of[-1,1]){for(let u=0;u<12;u++){let h=u/6-1;if(r(hr(h,a),hr(h+1/6,a),.0042,i),u>0&&u<11){let f=hr(h,a*.85),d=hr(h+.088,a*.85);f.y+=.0028,d.y+=.0028,r(f,d,.0018,t)}}let c=td[a<0?0:1],l=new Is(.009,.0032,4,8);l.rotateX(Math.PI/2),l.translate(...c.toArray()),n.push(ed(l,i))}let o=mi(n);return n.forEach(a=>a.dispose()),o.computeBoundingSphere(),o}function e0(){let i=new si(.086,2),e=i.attributes.position,t=new Float32Array(e.count*3),n=Na(10263175),s=Na(13223340);for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),c=e.getZ(r),l=Math.sin(53*o+11*a-33*c)*.6+Math.sin(91*a+39*c)*.32,u=1+l*.065,h=.41+.18*Math.sin(110*o+64*a)+.21*Math.sin(157*c-91*o)+.1*Math.cos(317*a+111*c);e.setXYZ(r,o*u,a*u,c*u),t.set([n.r+(s.r-n.r)*h,n.g+(s.g-n.g)*h,n.b+(s.b-n.b)*h],r*3)}return i.setAttribute("color",new gt(t,3)),i.computeVertexNormals(),i}function t0(i,e,t,n){let s=n===1,r=s?1.64:1.04,o=2*Math.PI*r*(.32*t+.68*t**1.7-1),a=Math.sin(o),c=Math.cos(o);return ko().addScaledVector(i,(s?.43:.33)*a+.04).addScaledVector(e,(s?.37:.28)*c+.09).addScaledVector(ko(0,1,0),.13+(s?.26:.15)*c+.07*a)}var J2=2.05,nd=Object.freeze([1.48,1.82,2.34]),n0=Object.freeze([.97,1.23,1.38]),Fa=Object.freeze([.53,.85,.79]),wi=(i=0,e=0,t=0)=>new ne(i,e,t),hs=()=>new xt,Mn=wi(0,1,0),i0=Math.PI*2,fr=i=>Math.min(1,Math.max(0,i)),id=i=>(i=fr(i),i*i*(3-2*i)),s0=st.lerp,dt=(i,e,t)=>id((i-e)/(t-e)),pt=i=>i.getWorldPosition(wi()),r0=i=>i.toLowerCase().replace(/[^a-z0-9]/g,"").replace(/^.*(?:mixamorig\d*|bip01|armature)/,"");function o0(i,e,t){i.position.addVectors(e,t).multiplyScalar(.5);let n=t.clone().sub(e),s=n.length();i.scale.set(1,Math.max(1e-5,s),1),s>1e-8&&i.quaternion.setFromUnitVectors(Mn,n.multiplyScalar(1/s))}function a0(i,e,t,n,s,r){let o=i.clone().lerp(e,t),a=Math.sin(Math.PI*t);return o.y+=n*a,o.addScaledVector(s,r*a)}function c0(i,e,t,n=()=>0,s={}){if(!t?.scene||!e?.root)throw Error("David needs the original rigged GLB and a live battle root");let r=e.root,o=t.scene,a=[],c=new Map;o.traverse(P=>{P.isBone&&(a.push(P),c.set(r0(P.name),P)),P.isMesh&&(P.castShadow=!0,P.frustumCulled=!1)});let l=(...P)=>{for(let H of P){let ie=r0(H);if(c.has(ie))return c.get(ie)}return null},u=l("RightArm","RightUpperArm","upperarmR"),h=l("RightForeArm","RightLowerArm","lowerarmR"),f=l("RightHand","handR"),d=l("LeftArm","LeftUpperArm","upperarmL"),g=l("LeftForeArm","LeftLowerArm","lowerarmL"),y=l("LeftHand","handL"),m=l("Hips","pelvis"),p=l("Spine","spine01"),M=l("Spine2","Chest","spine03","Spine1"),v=l("Head");if(![u,h,f,d,g,y,m,v].every(Boolean))throw Error("David humanoid skeleton lacks required arm/hand/head joints; refusing to pose a placeholder");let x=new mt;x.name="David212 \xB7 rig placement",r.add(x),x.add(o),r.updateMatrixWorld(!0);let T=a.map(P=>[P,P.position.clone(),P.quaternion.clone(),P.scale.clone()]),A=()=>{for(let[P,H,ie,J]of T)P.position.copy(H),P.quaternion.copy(ie),P.scale.copy(J)},b=r.position.clone(),I=new Lt().setFromObject(o,!0),S=I.max.y-I.min.y;if(!(S>1e-6&&Number.isFinite(S)))throw Error("David rig has no measurable height");x.scale.setScalar(J2/S),r.updateMatrixWorld(!0);let _=new Lt().setFromObject(o,!0);x.position.y+=b.y-_.min.y;let E=pt(m);x.position.x+=b.x-E.x,x.position.z+=b.z-E.z,r.updateMatrixWorld(!0);let R=Mn.clone().cross(pt(u).sub(pt(d)).setY(0).normalize()),L=Math.atan2(R.x,R.z),D=1.58,V=x.position.clone();function G(P){A(),x.position.copy(V),x.rotation.set(0,P-L,0),r.updateMatrixWorld(!0)}if(!r.getObjectByName("mixamorigSpine1")){let P=new yt;P.name="mixamorigSpine1",(l("Spine1")||M||p||m).add(P)}let Y=s.allies||[],j=null,K=!1,re=null,ee=!1;function U(P){Y=P||[]}function q(P,H,ie){if(!P||!ie)return;P.updateWorldMatrix(!0,!1);let J=P.getWorldQuaternion(hs()),Me=hs().setFromAxisAngle(H,ie).multiply(J),ye=P.parent.getWorldQuaternion(hs()).invert();P.quaternion.copy(ye.multiply(Me)),P.updateWorldMatrix(!1,!0)}function B(P,H,ie){let J=pt(P),Me=pt(H).sub(J),ye=ie.clone().sub(J);if(Me.lengthSq()<1e-12||ye.lengthSq()<1e-12)return;let Ae=P.getWorldQuaternion(hs()),Re=hs().setFromUnitVectors(Me.normalize(),ye.normalize()).multiply(Ae);P.quaternion.copy(P.parent.getWorldQuaternion(hs()).invert().multiply(Re)),P.updateWorldMatrix(!1,!0)}function O(P,H,ie,J,Me){if(!P||!H||!ie)return;let ye=pt(P),Ae=pt(H),Re=pt(ie),Ee=ye.distanceTo(Ae),Oe=Ae.distanceTo(Re);if(Math.min(Ee,Oe)<1e-6)return;let Te=J.clone().sub(ye),Ve=st.clamp(Te.length(),Math.abs(Ee-Oe)+1e-4,Ee+Oe-1e-4),We=Te.normalize(),Ke=Me.clone().sub(ye);Ke.addScaledVector(We,-Ke.dot(We)),Ke.lengthSq()<1e-5&&Ke.copy(Mn).addScaledVector(We,-We.y),Ke.normalize();let ot=(Ee*Ee-Oe*Oe+Ve*Ve)/(2*Ve),et=Math.sqrt(Math.max(0,Ee*Ee-ot*ot));B(P,H,ye.clone().addScaledVector(We,ot).addScaledVector(Ke,et)),B(H,ie,ye.clone().addScaledVector(We,Ve))}let Z=["Left","Right"].map(P=>[l(P+"UpLeg",P+"UpperLeg"),l(P+"Leg",P+"LowerLeg"),l(P+"Foot")]),F=["Index","Middle","Ring","Pinky","Thumb"],te=F.map(P=>[1,2,3].map(H=>l("RightHand"+P+H,"Right"+P+H))).filter(P=>P.some(Boolean)),X=[l("RightHandIndex1","RightIndex1"),l("RightHandMiddle1","RightMiddle1"),l("RightHandThumb1","RightThumb1")],ue=()=>{let P=pt(f),H=X[1]||X[0];return H?P.lerp(pt(H),.69):P.addScaledVector(P.clone().sub(pt(h)).normalize(),.064)};function ce(P){let[H,ie,J]=X;if(!H||!ie)return;let Me=pt(ie).sub(pt(f)).normalize(),ye=pt(H).sub(pt(ie)).normalize(),Ae=Me.clone().cross(ye).normalize();J&&Ae.dot(pt(J).sub(pt(f)))<0&&Ae.negate();for(let Re of te)for(let Ee=0;Ee<2;Ee++){let Oe=Re[Ee],Te=Re[Ee+1];if(!Oe||!Te)continue;let Ve=pt(Te).sub(pt(Oe)).normalize(),We=Ve.clone().cross(Ae);We.lengthSq()>.01&&q(Oe,We.normalize(),(.35+.08*Ee)*(1-P*.86))}}let z=new mt;z.name="David212 \xB7 leather sling",i.add(z);let Q=new Set,w=(P,H,ie=z)=>{let J=new ct(P,H);return ie.add(J),Q.add(P),Q.add(H),J},ae=new kt({color:7950388,roughness:.94}),se=new kt({color:11305563,roughness:.89}),$=new kt({vertexColors:!0,roughness:.8}),oe=new mn(.014,.016,1,6,1),pe=Array.from({length:2},()=>Array.from({length:3},()=>w(oe,ae))),ge=w($m(),new kt({vertexColors:!0,side:at,roughness:.9}));ge.name="David227 \xB7 stitched leather cradle",ge.castShadow=!0;let N=new mt;N.name="David227 \xB7 measured palm socket",z.add(N);let C=w(new Is(.016,.0038,4,10),se,N),W=l("RightHandThumb2")||X[2],he=l("RightHandRing1")||X[1],de=l("RightHandRing2")||he;C.name="David227 \xB7 retained finger loop";let le=F.map(P=>[1,2,3].map(H=>l("LeftHand"+P+H,"Left"+P+H))),_e=w(e0(),$,i);_e.name="David212 \xB7 one sling stone",_e.scale.set(1.14,.88,.89),_e.visible=!1;let ve=new mt;ve.name="David212 \xB7 single projectile trail",i.add(ve);let Ie=new Tt({color:12695970,transparent:!0,opacity:.14,depthWrite:!1}),qe=Array.from({length:3},()=>w(new mn(.011,.022,1,5),Ie,ve));ve.visible=!1;let Ce=new yt;Ce.name="David227 \xB7 contact marker (non-rendered)",Ce.visible=!1,i.add(Ce);let De=null;function je(P){let H=wi(Math.sin(P),0,Math.cos(P)),ie=H.clone().cross(Mn);return[H,ie]}function Je(P,H,ie,J,Me="idle",ye=0){ee=!1;let Ae=H===null?1:Fa[H],Re=H===null?1:nd[H],Ee=H===null?0:fr(P/Ae),Oe=H===null?0:dt(P,Ae+.12,Re),Te=H===2?1.14:H===1?1.03:1,Ve=H===null?0:dt(P,0,Ae*.34)*(1-dt(P,Re-.31,Re)),We=D+Math.atan2(Math.sin(J-D),Math.cos(J-D))*Ve;G(We);let[Ke,ot]=je(We),et=Z.map($e=>$e[2]?{p:pt($e[2]),q:$e[2].getWorldQuaternion(hs())}:null),Ye=H===null?0:Math.sin(Math.PI*Ee)**.72,it=H===null?0:id(Ee**4)*(1-Oe),tt=H===null&&Me==="idle"?.5+.5*Math.sin(P*2.1):.5,vt=Me==="hurt"?Math.sin(Math.PI*fr(ye/.44))*(1-fr(ye/.44)):0,Ot=Me==="ko"?id(ye/.68):0,At=H===1,Kt=H===null?0:dt(P,Ae*.61,Ae+.04)*(1-dt(P,Ae+.16,Re-.04)),St=H===null?0:Math.sin(Math.PI*Ee)**.88,Yt=(-(At?.116:.073)*Ye+.062*it+(At?.111:.065)*Kt)*Te-.046*vt,$t=-(At?.074:.039)*Ye-.023*it+.005*(tt-.5)-.16*Ot;q(m,Mn,-(At?.5:.31)*St+(At?.39:.25)*Kt),x.position.addScaledVector(Ke,Yt),x.position.y+=$t,r.updateMatrixWorld(!0),q(p,ot,(At?.23:.14)*Ye-(At?.29:.18)*Kt+.36*vt+.55*Ot),q(M,Mn,(-(At?.51:.32)*St+(At?.44:.26)*Kt)*Te),q(v,Mn,(At?.28:.16)*St-(At?.19:.1)*Kt),q(v,ot,-.055*Ye+.04*it-.12*vt-.08*Ot);for(let $e=0;$e<2;$e++)if(et[$e]){let[ht,Et,Ht]=Z[$e],_t=et[$e].p.clone();if(H!==null&&$e===0){let en=dt(P,.06,Ae*.81)*(1-dt(P,Ae+.26,Re-.1)),In=P>0&&P<Ae*.81?Math.sin(Math.PI*dt(P,.04,Ae*.81)):Math.sin(Math.PI*dt(P,Ae+.26,Re-.1));_t.addScaledVector(Ke,(At?.235:.116)*en).addScaledVector(ot,-.045*en),_t.y+=(At?.085:.046)*In+n(_t.x,_t.z)-n(et[$e].p.x,et[$e].p.z)}let Tn=pt(ht).addScaledVector(Ke,.9).addScaledVector(ot,$e?.09:-.09);O(ht,Et,Ht,_t,Tn),Ht.quaternion.copy(Ht.parent.getWorldQuaternion(hs()).invert().multiply(et[$e].q)),Ht.updateWorldMatrix(!1,!0)}let qt=pt(u),An=pt(d),on=qt.distanceTo(pt(h))+pt(h).distanceTo(pt(f)),xi=An.distanceTo(pt(g))+pt(g).distanceTo(pt(y)),Qn=($e,ht,Et,Ht,_t)=>$e.clone().addScaledVector(ot,ht*_t).addScaledVector(Mn,Et*_t).addScaledVector(Ke,Ht*_t),Ei=Qn(qt,.14,-.77,.18,on),ms=Qn(An,-.12,-.72,.26,xi);Ei.addScaledVector(Mn,.016*(tt-.5)),ms.addScaledVector(Mn,-.012*(tt-.5));let ke=Ei,Ze=ms;if(H!==null){let $e=dt(P,0,Ae*.62),ht=dt(P,Ae*.68,Ae+.045),Et=dt(P,Ae+.1,Re-.06),Ht=i0*(At?1.64:1.04)*(.32*Ee+.68*Ee**1.7-1),_t=$e*(1-ht);ke=Ei.clone().lerp(Qn(qt,.46,.49,-.34,on),$e).addScaledVector(Ke,(At?.2:.115)*Math.sin(Ht)*_t).addScaledVector(ot,.102*Math.cos(Ht)*_t).addScaledVector(Mn,.072*Math.cos(Ht)*_t).lerp(Qn(qt,.04,.2,.96,on),ht).lerp(Ei,Et);let Tn=dt(P,Ae-.012,Ae+.13)*(1-dt(P,Ae+.16,Re-.12));ke.addScaledVector(ot,-(At?.24:.15)*Tn).addScaledVector(Mn,-.12*Tn),Ze=ms.clone().lerp(Qn(An,-.38,.02,.64,xi),$e).lerp(Qn(An,-.29,-.4,-.14,xi),ht).lerp(ms,Et)}return Ot&&(ke.lerp(Qn(qt,.26,-.6,.19,on),Ot),Ze.lerp(Qn(An,-.34,-.59,.28,xi),Ot)),O(u,h,f,ke,Qn(qt,.79,-.47,-.39,on)),O(d,g,y,Ze,Qn(An,-.77,-.42,-.24,xi)),ce(H===null?0:dt(P,Ae-.02,Ae+.08)*(1-Oe)),r.updateMatrixWorld(!0),{f:Ke,r:ot,p:ue(),q:Ee,release:Ae,dur:Re,returning:Oe}}function ze(P,H,ie){let J=P.p,[Me,ye]=[P.f,P.r],Ae=wi(0,-.43,0).addScaledVector(ye,.075).addScaledVector(Me,.08);if(ie===null)return J.clone().add(Ae).addScaledVector(Me,.025*Math.sin(H*2));let Re=fr(H/P.release),Ee=dt(H,0,P.release*.39),Oe=t0(Me,ye,Re,ie),Te=H<=P.release?0:dt(H,P.release,P.release+.35);return J.clone().add(Ae.lerp(Oe,Ee*(1-Te))).addScaledVector(Me,.085*Math.sin(H*13)*Te*(1-P.returning))}function me(P,H,ie,J){let Me=P.p;N.position.copy(Me),ge.position.copy(H);let ye=Me.clone().sub(H).normalize(),Ae=P.r.clone().addScaledVector(ye,-P.r.dot(ye)).normalize(),Re=Ae.clone().cross(ye);ge.quaternion.setFromRotationMatrix(new ft().makeBasis(Ae,ye,Re)),ge.updateMatrixWorld(!0);let Ee=J===null?0:dt(ie,P.release,P.release+.09)*(1-dt(ie,P.dur-.39,P.dur-.08)),Oe=he?pt(he).lerp(pt(de),.35):Me.clone().addScaledVector(P.r,-.019),Te=de?pt(de).sub(pt(he)).normalize():P.f;C.position.copy(Oe).sub(Me),Te.lengthSq()>.01&&C.quaternion.setFromUnitVectors(wi(0,0,1),Te);let Ve=W&&X[0]?pt(W).lerp(pt(X[0]),.54):Me.clone().addScaledVector(P.r,.019);for(let We=0;We<2;We++){let Ke=We?1:-1,ot=We?Ve:Oe,et=ge.localToWorld(td[We].clone());We&&Ee&&ot.lerp(et.clone().addScaledVector(P.f,-.19-.065*Math.cos(ie*16)).addScaledVector(P.r,.14*Ee).addScaledVector(Mn,-.28),Ee);let Ye=[ot];for(let it=1;it<3;it++){let tt=it/3,vt=ot.clone().lerp(et,tt);vt.y-=(J===null?.052:.019+.025*P.returning)*Math.sin(Math.PI*tt),vt.addScaledVector(P.r,Ke*.018*Math.sin(Math.PI*tt)),Ye.push(vt)}Ye.push(et);for(let it=0;it<3;it++)o0(pe[We][it],Ye[it],Ye[it+1])}}let we=new mt;we.name="David212 \xB7 Goliath sword",i.add(we),we.visible=!1;let Le=1.38,fe=[],Ne=new Ue(11453896),Se=new Ue(6782336),be=new Ue(11769436);function Be(P,H,ie=0,J=0,Me=0){let ye=P.index?P.toNonIndexed():P;ye.translate(ie,J,Me);let Ae=[];for(let Re=0;Re<ye.attributes.position.count;Re++)Ae.push(H.r,H.g,H.b);ye.setAttribute("color",new Qe(Ae,3)),ye!==P&&P.dispose(),fe.push(ye)}let Pe=[],Xe=[],rt=[[.075,.079],[.26,.116],[.85,.097],[1.15,.079],[Le,0]];for(let P=1;P<rt.length;P++){let[H,ie]=rt[P-1],[J,Me]=rt[P];for(let ye of[-1,1])for(let Ae of[-1,1]){let Re=[0,H,ye*.031],Ee=[0,J,J===Le?0:ye*.031],Oe=[Ae*ie,H,0],Te=[Ae*Me,J,0],Ve=ye===Ae?Ne:Se;for(let We of[Re,Oe,Ee,Oe,Te,Ee])Pe.push(...We),Xe.push(Ve.r,Ve.g,Ve.b)}}let bt=new lt;bt.setAttribute("position",new Qe(Pe,3)),bt.setAttribute("color",new Qe(Xe,3)),bt.computeVertexNormals(),fe.push(bt),Be(new mn(.038,.035,.275,8),new Ue(5979692),0,-.092,0),Be(new _i(.37,.075,.065),be,0,.071);for(let P of[-.155,.155])Be(new Fn(.047,7,4),be,P,.074);Be(new nr(.072,0),be,0,-.246);for(let P of[-.19,-.13,-.07,-.01])Be(new mn(.04,.04,.015,8),new Ue(9860427),0,P);for(let P of fe)P.deleteAttribute("uv");let ut=w(mi(fe),new kt({vertexColors:!0,side:at,roughness:.63,metalness:.37}),we);fe.forEach(P=>P.dispose()),ut.name="David212 \xB7 ancient sword visible edge",ut.castShadow=!0;let Mt=new yt;Mt.name="David212 \xB7 actual blade tip",Mt.position.y=Le,we.add(Mt);let It=new yt;It.position.y=-.176,we.add(It);let jt=l("LeftHandMiddle1","LeftMiddle1");function sn(){let P=pt(y);return jt?P.lerp(pt(jt),.69):P.clone().addScaledVector(P.clone().sub(pt(g)).normalize(),.064)}function hn(P){return Math.sin(Math.PI*(Y.length===5?Math.pow(P,.64):P))}function fn(P,H){let ie=b.clone().lerp(H.stop,P);return ie.addScaledVector(H.side,hn(P)*H.bend),ie.y=b.y+n(ie.x,ie.z)-n(b.x,b.z),ie}function rn(P,H,ie=!1){ee=!1;let J=.91*dt(H,.22,1.065)+.09*dt(H,.92,1.34),Me=dt(H,1.59,2.31),ye=J*(1-Me),Ae=dt(H,.035,.31)*(1-dt(H,.63,.97)),Re=dt(H,.31,.96)*(1-dt(H,1.12,1.36)),Ee=dt(H,.81,1.13)*(1-dt(H,1.57,1.78)),Oe=dt(H,1.09,1.37)*(1-dt(H,1.59,1.99)),Te=dt(H,1.38,1.52)*(1-dt(H,1.56,1.91)),Ve=dt(H,1.57,1.97);if(ie)r.position.copy(b);else{r.position.copy(fn(ye,P));let Nt=.045*Te;r.position.x+=Math.sin(P.yaw)*Nt,r.position.z+=Math.cos(P.yaw)*Nt,r.position.y=b.y+n(r.position.x,r.position.z)-n(b.x,b.z)}let We=D+Math.atan2(Math.sin(P.yaw-D),Math.cos(P.yaw-D))*dt(H,.035,.39)*(1-dt(H,1.92,2.31));G(We);let[Ke,ot]=je(We),et=Z.map(Nt=>Nt[2]?{p:pt(Nt[2]),q:Nt[2].getWorldQuaternion(hs())}:null),Ye=H>=.22&&H<1.25?(H-.22)/1.03:H>=1.59&&H<2.31?(H-1.59)/.72:-1,it=Ye<0?0:Math.sin(Math.PI*Ye),tt=Ye<0?0:Ye*i0*1.94,vt=H>1.58?-1:1,Ot=dt(H,1.21,1.48)*(1-dt(H,1.57,1.96)),At=dt(H,1.055,1.3)*(1-dt(H,1.62,1.98)),Kt=dt(H,1.11,1.39)*(1-dt(H,1.64,1.99));x.position.y+=.037*it*Math.abs(Math.sin(tt))-.076*Ae+.033*Re-.036*Ee-.073*Ot,x.position.addScaledVector(Ke,-.033*Ae+.061*Oe+.038*Te),r.updateMatrixWorld(!0),q(m,Mn,-.16*Re+.2*At),q(p,ot,-.11*it+.13*Ae+.13*Re-.25*Oe-.105*Te),q(M,Mn,-.22*Re+.21*Kt),q(M,ot,.115*Re-.125*Kt),q(v,Mn,.13*Re-.1*At),q(v,ot,-.07*Re+.12*Oe);for(let Nt=0;Nt<2;Nt++){if(!et[Nt])continue;let[xn,yn,vn]=Z[Nt],{p:Un,q:Ci}=et[Nt],Wr=Math.sin(tt+Nt*Math.PI),Pi=Un.clone().addScaledVector(Ke,vt*.31*it*Wr*(1-.92*Ee));if(Pi.y+=it*.17*Math.max(0,Math.cos(tt+Nt*Math.PI))*(1-Ee),Pi.addScaledVector(Ke,(Nt?-.115:.15)*Ee).addScaledVector(ot,(Nt?.031:-.031)*Ee),!ie&&P.stop){let Ws=dt(H,1.035,1.16)*(1-dt(H,1.54,1.66)),Rt=P.stop.clone().sub(r.position).setY(0);Rt.clampLength(0,Nt?.16:.29),Pi.addScaledVector(Rt,Ws)}Pi.y+=n(Pi.x,Pi.z)-n(Un.x,Un.z),O(xn,yn,vn,Pi,pt(xn).addScaledVector(Ke,.9).addScaledVector(ot,Nt?.08:-.08)),vn.quaternion.copy(vn.parent.getWorldQuaternion(hs()).invert().multiply(Ci)),vn.updateWorldMatrix(!1,!0)}let St=dt(H,.46,.95)*(1-dt(H,1.11,1.32));if(St>0)for(let[Nt,xn]of[[l("LeftShoulder"),d],[l("RightShoulder"),u]]){if(!Nt)continue;let yn=pt(Nt),vn=pt(xn),Un=vn.clone().sub(yn).normalize().cross(Mn);Un.lengthSq()>1e-4&&q(Nt,Un.normalize(),.55*St)}let Yt=pt(u),$t=pt(d),qt=Yt.distanceTo(pt(h))+pt(h).distanceTo(pt(f)),An=$t.distanceTo(pt(g))+pt(g).distanceTo(pt(y)),on=(Nt,xn,yn,vn,Un)=>Nt.clone().addScaledVector(ot,xn*Un).addScaledVector(Mn,yn*Un).addScaledVector(Ke,vn*Un),xi=dt(H,.045,.41),Qn=dt(H,.42,.985),Ei=fr((H-1.105)/(P.contact-1.105)),ms=Ei*Ei*(2.25-1.25*Ei),ke=on(Yt,-.08,-.74,.22,qt).lerp(on(Yt,-.22,-.15,.46,qt),xi).lerp(on(Yt,-.27,1.01,.105,qt),Qn).lerp(on(Yt,-.4,-.25,.64,qt),ms).addScaledVector(Ke,.078*Te).addScaledVector(Mn,-.092*Te).lerp(on(Yt,-.24,-.14,.4,qt),Ve).lerp(on(Yt,.08,-.76,.2,qt),dt(H,1.98,2.3));O(u,h,f,ke,on(Yt,.77,-.14-.33*(1-Qn),-.23,qt)),q(f,Ke,-.115*xi+.077*Kt),ce(0);let Ze=ue(),$e=ie?Ke:P.cut,ht=$e.clone().setY(0);ht.lengthSq()<.01&&ht.copy(Ke),ht.normalize();let Et=Math.asin(st.clamp($e.y,-1,1)),Ht=Math.max(0,H-P.contact),_t=s0(1.84,Et,ms)-.142*(1-Math.exp(-12*Ht))*(1-dt(H,1.62,1.88));_t=s0(_t,1.41,dt(H,1.54,1.95));let Tn=ht.clone().multiplyScalar(Math.cos(_t)).addScaledVector(Mn,Math.sin(_t)).addScaledVector(ot,.055*Qn*(1-Ei)).normalize(),en=wi(0,.985,-.17);if(Y.length===5){let Nt=1-dt(H,.64,.94)+dt(H,1.9,2.14);if(P.plant223&&!ie&&H<.84){let xn=null,yn=1.52;for(let vn of Y){if(vn===e||!vn?.hp)continue;let Un=pt(vn.root),Ci=Math.hypot(Ze.x-Un.x,Ze.z-Un.z);Ci<yn&&(yn=Ci,xn=Un)}if(xn&&yn>1e-5){let vn=.65*(1-dt(H,.56,.84))*(1-dt(yn,.8,1.52));en.x+=vn*(Ze.x-xn.x)/yn,en.z+=vn*(Ze.z-xn.z)/yn}}Tn.lerp(en.normalize(),Nt).normalize()}else Tn.lerp(en.normalize(),1-dt(H,.39,.9)).normalize();we.scale.setScalar(1),we.position.copy(Ze),we.quaternion.setFromUnitVectors(Mn,Tn),we.rotateY(.29+.14*Re-.16*Kt),we.updateMatrixWorld(!0);let In=It.getWorldPosition(wi()),qi=on($t,-.12,-.74,.22,An),On=dt(H,.075,.36)*(1-dt(H,1.98,2.26)),an=on($t,-.81,-.41,-.11,An);O(d,g,y,qi,an);function Ri(){for(let Nt=0;Nt<5;Nt++){let xn=sn(),yn=In.clone().sub(xn).multiplyScalar(On),vn=pt(y).add(yn);O(d,g,y,vn,an)}}if(Ri(),(H<P.contact-.052||H>P.contact+.015)&&On>.95)for(let Nt=0;Nt<2;Nt++){let xn=sn().sub(In);if(xn.lengthSq()<64e-6)break;O(u,h,f,pt(f).add(xn),on(Yt,.78,-.38,-.24,qt)),Ze.copy(ue()),we.position.copy(Ze),we.updateMatrixWorld(!0),In.copy(It.getWorldPosition(wi())),Ri()}if(On>.001){let Nt=sn();for(let xn of le)for(let yn=0;yn<2;yn++){let vn=xn[yn],Un=xn[yn+1];if(!vn||!Un)continue;let Ci=pt(vn),Wr=pt(Un).sub(Ci).normalize(),Pi=Nt.clone().sub(Ci).addScaledVector(Tn,-.035).normalize(),Ws=Wr.cross(Pi);Ws.lengthSq()>5e-4&&q(vn,Ws.normalize(),(.43+.095*yn)*On)}}return r.updateMatrixWorld(!0),{hand:Ze,axis:Tn}}function Wt(P,H){let ie=P.yaw,J=rn(P,P.contact,!0),Me=J.hand.clone().sub(b),ye=Y.filter(Ve=>Ve!==e&&Ve?.root&&Ve.hp!==0).map(Ve=>pt(Ve.root)),Ae=H.filter(Ve=>Ve!==P.enemy&&Ve?.root&&Ve.hp!==0).map(Ve=>pt(Ve.root)),Re=-1e9;for(let Ve of P.army?[0,-.34,.34,-.65,.65,-.9,.9,-1.12,1.12,-1.37,1.37,-1.6,1.6]:[0,-.34,.34,-.65,.65,-.9,.9,-1.12,1.12]){let We=ie+Ve,Ke=je(We)[0],ot=Me.clone().applyAxisAngle(Mn,Ve),et=P.aim.clone(),Ye=b.y+ot.y;for(let vt=0;vt<3;vt++){let Ot=P.aim.y-Ye,At=Math.sqrt(Math.max(.15,Le**2-Ot**2));et.copy(P.aim).addScaledVector(Ke,-At).sub(ot),et.y=b.y,Ye=b.y+ot.y+n(et.x,et.z)-n(b.x,b.z)}let it=P.aim.clone().sub(wi(et.x+ot.x,Ye,et.z+ot.z)).normalize(),tt=et.clone().sub(b).setY(0).normalize().cross(Mn);for(let vt of P.army?[0,-.58,.58,-1.1,1.1,-1.55,1.55,-1.9,1.9,-2.28,2.28]:Y.length===5?[-1.55,-1.7]:[0,-.44,.44,-.88,.88,-1.28,1.28]){let Ot=10,At=10;for(let St=0;St<=22;St++){let Yt=b.clone().lerp(et,St/22).addScaledVector(tt,vt*hn(St/22));for(let $t of ye)Ot=Math.min(Ot,Math.hypot(Yt.x-$t.x,Yt.z-$t.z));for(let $t of Ae)At=Math.min(At,Math.hypot(Yt.x-$t.x,Yt.z-$t.z))}for(let St=0;St<10;St++){let Yt=et.clone().lerp(P.aim,St/10);for(let $t of Ae)At=Math.min(At,Math.hypot(Yt.x-$t.x,Yt.z-$t.z))}let Kt=18*Math.min(0,Ot-(Y.length===5?1.63:1.36))+24*Math.min(0,At-1.64)-.52*Math.abs(Ve)-.34*Math.abs(vt);Kt>Re&&(Re=Kt,Object.assign(P,{yaw:We,stop:et.clone(),cut:it,side:tt,bend:vt,walkClearance:Ot,neighborClearance:At}))}}let Ee=rn(P,P.contact,!0).hand.sub(b),Oe=je(P.yaw)[0];function Te(){let Ve=b.y+Ee.y;for(let We=0;We<5;We++){let Ke=P.aim.y-Ve,ot=Math.sqrt(Math.max(.15,Le**2-Ke**2));P.stop.copy(P.aim).addScaledVector(Oe,-ot).sub(Ee),P.stop.y=b.y,Ve=b.y+Ee.y+n(P.stop.x,P.stop.z)-n(b.x,b.z)}P.cut.copy(P.aim).sub(wi(P.stop.x+Ee.x,Ve,P.stop.z+Ee.z)).normalize()}Te(),(P.enemy.boss224||P.plant223)&&(P.track224=()=>{P.enemy.plantImpact223(P.aim).addScaledVector(P.cut,P.enemy.boss224?.004:.0025),Te()}),we.visible=!1,r.position.copy(b)}function Cn(P,H){P.track224&&H>=P.contact-.27&&(P.track224(),H>=P.contact&&(P.track224=null));let ie=rn(P,H);z.visible=!1,_e.visible=ve.visible=!1,we.visible=H>=.045&&H<2.2;let J=dt(H,.045,.16)*(1-dt(H,2.04,2.2));we.scale.setScalar(Math.max(1e-5,J)),we.updateMatrixWorld(!0),Ce.visible=!1,H>=P.contact&&H<P.contact+.17&&(De=Mt.getWorldPosition(wi()),Ce.position.copy(De))}function gn(){r.position.copy(b),we.visible=!1,we.scale.setScalar(1),j=null,De=null,_e.visible=ve.visible=Ce.visible=!1,z.visible=!K,ee=!1}function ci(P=0){if(K||j)return;if(z.visible=!0,!re){let ie=Je(0,null,0,D);re={joints:a.map(J=>[J,J.position.clone(),J.quaternion.clone(),J.scale.clone()]),mp:x.position.clone(),mq:x.quaternion.clone(),ch:M?.quaternion.clone(),hd:v.quaternion.clone(),f:ie.f,r:ie.r}}if(!ee){for(let[ie,J,Me,ye]of re.joints)ie.position.copy(J),ie.quaternion.copy(Me),ie.scale.copy(ye);x.position.copy(re.mp),x.quaternion.copy(re.mq),ee=!0}M&&(M.quaternion.copy(re.ch),M.rotateX(.008*Math.sin(P*2.1))),v.quaternion.copy(re.hd),v.rotateZ(.012*Math.sin(P*.91));let H={p:ue(),r:re.r,f:re.f};me(H,ze(H,P,null),P,null)}function Jt(P){if(K||j||P<0||P>=.44)return;let H=Je(0,null,0,D,"hurt",P);me(H,ze(H,0,null),0,null)}function Ti(P,H){if(K||j)return;let ie=Je(0,null,0,D,P?"idle":"ko",H);me(ie,ze(ie,0,null),0,null),z.visible=P||H<.76}function xe(P,H,ie=[]){if(K||!Number.isInteger(P)||P<0||P>2||!H?.root)return null;gn();let J=H.plantImpact223?.(wi())??pt(H.root).add(wi(0,H.castHeight??1,0)),Me=J.clone().sub(b).setY(0).normalize(),ye=Math.atan2(Me.x,Me.z);if(P===2)return j={kind:P,enemy:H,plant223:!!H.getPlantRig223?.(),army:ie.length>2,yaw:ye,aim:J,cut:Me.clone(),contact:n0[2],dur:nd[2],release:Fa[2],stop:b.clone(),side:Me.clone().cross(Mn),bend:0},Wt(j,ie),Fe(0),j;let Ae=Je(Fa[P],P,0,ye),Re=ze(Ae,Fa[P],P),Ee=Me.clone().cross(Mn),Oe=Array.from(new Set([0,.58,-.58,1.02,-1.02])),Te=[P===1?.28:.46,.82,1.12,1.48],Ve=Y.filter(Ke=>Ke!==e&&Ke?.root&&Ke.hp!==0).map(Ke=>pt(Ke.root)),We;for(let Ke of Te)for(let ot of Oe){let et=1e4;for(let it=0;it<=18;it++){let tt=a0(Re,J,it/18,Ke,Ee,ot);for(let vt of Ve){let Ot=st.clamp(tt.y,vt.y+.4,vt.y+2.22);et=Math.min(et,Math.hypot(tt.x-vt.x,tt.z-vt.z,tt.y-Ot)-.53)}}let Ye=Math.min(0,et-.17)*25-Math.abs(ot)*.26-Ke*.22;(!We||Ye>We.score)&&(We={height:Ke,bend:ot,gap:et,score:Ye})}return j={kind:P,enemy:H,yaw:ye,launch:Re.clone(),aim:J.clone(),right:Ee,flight:We,contact:n0[P],dur:nd[P],release:Fa[P]},Fe(0),j}function Fe(P,H=!1){if(K||!j)return;let ie=j,J=ie.kind;if(P=H?ie.contact:st.clamp(P,0,ie.dur),J===2){Cn(ie,P);return}let Me=Je(P,J,0,ie.yaw),ye=ze(Me,P,J);z.visible=!0,me(Me,ye,P,J);let Ae=fr((P-ie.release)/(ie.contact-ie.release)),Re=P>=ie.contact;!ie.contact223&&ie.enemy?.plantImpact223?.(ie.aim)&&Re&&(ie.contact223=!0);let Ee=Te=>a0(ie.launch,ie.aim,fr(Te),ie.flight.height,ie.right,ie.flight.bend),Oe=P<ie.release?ye:Ee(Ae);_e.position.copy(Oe),_e.rotation.set(P*4.5,P*8,0),_e.visible=P<ie.contact+.042,ve.visible=P>ie.release+.008&&P<ie.contact+.025;for(let Te=0;Te<qe.length;Te++){let Ve=Ee(Ae-Te*.034),We=Ee(Ae-(Te+1)*.034);o0(qe[Te],We,Ve)}Ce.visible=!1,Re&&P<ie.contact+.22&&(Ce.position.copy(ie.aim),De=ie.aim.clone())}function Ge(){K||(gn(),ci(0))}function k(){K||(Ge(),K=!0,we.removeFromParent(),z.removeFromParent(),_e.removeFromParent(),ve.removeFromParent(),Ce.removeFromParent(),Q.forEach(P=>P.dispose()),x.removeFromParent())}return Ge(),{rig:o,mount:x,hand:f,head:v,sword:we,swordContact:Mt,swordMesh:ut,leftGrip:It,leftPalm:sn,leftHand:y,sling:z,stone:_e,trail:ve,pouch:ge,grip:N,cords:pe,spark:Ce,palm:ue,loop:C,retention:he,retention2:de,pinchThumb:W,setAllies:U,begin:xe,frame:Fe,finish:Ge,idle:ci,react:Jt,terminal:Ti,dispose:k,active:()=>j,impactPoint:()=>De?.clone()||null}}function l0(i,e=24e3){let t=i==="shofar",n=t?.56:.52,s=new Float32Array(Math.ceil(n*e)),r=0,o=682734,a=0,c=0;for(let l=0;l<s.length;l++){let u=l/e,h=u/n,f=Math.min(1,u/.018,(n-u)/.055),d=2*Math.PI;o=Math.imul(o,1664525)+1013904223>>>0;let g=o/2147483648-1;if(a+=.12*(g-a),c+=.045*(g-c),t){let y=204+30*Math.min(1,u/.19)+4*Math.sin(u*29);r+=d*y/e;let m=Math.sin(r)+.37*Math.sin(r*2+.11)+.19*Math.sin(r*3)+.06*Math.sin(4*r);s[l]=f*(.2+.09*Math.sin(Math.PI*h))*(m*.66+a*.13)}else{let y=(1-h)**1.4,m=Math.sin(d*(55*u+1.8*(1-Math.exp(-u*8))))*Math.exp(-u*8);s[l]=f*y*(m*.34+c*.9+Math.sin(d*282*u)*a*.36+Math.sin(d*650*u)*a*.18+g*.12*Math.exp(-u*15))}}return s}var Or=Math.PI,Ow=Or*2,zw=new ne(0,1,0),K2=new xt().setFromAxisAngle(new ne(1,0,0),-Or/2),Rl=i=>Math.max(0,Math.min(1,i)),Q2=i=>(i=Rl(i),i*i*(3-2*i)),Ai=(i,e,t)=>Q2((i-e)/(t-e));function $2(){let i=[],e=[[-.46,-.41],[-.33,-.5],[.36,-.5],[.5,-.36],[.48,.34],[.34,.5],[-.37,.49],[-.5,.33]],t=(r,o,a)=>[e[r][0]*a,o,e[r][1]*a],n=(r,o,a)=>i.push(...r,...o,...a);for(let r=0;r<8;r++){let o=(r+1)%8;for(let[a,c,l,u]of[[-.5,-.37,.86,1],[-.37,.31,1,.96],[.31,.5,.96,.79]]){let h=t(r,a,l),f=t(o,a,l),d=t(r,c,u),g=t(o,c,u);n(h,d,f),n(f,d,g)}n([0,.5,0],t(o,.5,.79),t(r,.5,.79)),n([0,-.5,0],t(r,-.5,.86),t(o,-.5,.86))}let s=new lt;return s.setAttribute("position",new Qe(i,3)),s.computeVertexNormals(),s}var eb=Object.freeze([[-.32,-.45,.75],[-.1,-.45,.75],[-.32,-.45,.75],[1.62,.45,.75],[1.62,.36,.75],[1.4,.36,.75]]),Oa=[[-.36,.13,.32,.26],[-.02,.13,.32,.26],[.33,.13,.34,.26],[-.31,.39,.39,.245],[.1,.39,.4,.255],[.41,.39,.19,.25],[-.38,.63,.29,.235],[-.045,.63,.33,.235],[.28,.63,.29,.235]];function u0(i,e,{allies:t=[],foes:n=[]}={}){let s=new mt;s.name="Joshua 220 / staged signs",i.add(s);let r=[],o=U=>(r.push(U),U),a=U=>o(new Tt(U)),c=(U=0,q=0,B=0)=>new ne(U,q,B),l=new xt,u=new yt,h=new ne,f=(U,q,B,O)=>{let Z=new Bt(q,B,O);return Z.name=U,Z.frustumCulled=!1,Z.instanceMatrix.setUsage(Dt),Z.count=0,Z.visible=!1,s.add(Z),Z},d=Math.max(1,Math.min(6,n.length||6)),g=f("Jericho / dry-laid coping and foundations",o($2()),o(new kt({color:16777215,roughness:.96,flatShading:!0})),d*Oa.length),y=[13279600,12029281,13872509,12292196,14135684,12558707,15256992,14071946,14861208];for(let U=0;U<g.instanceMatrix.count;U++)g.setColorAt(U,new Ue(y[U%Oa.length]).multiplyScalar(1-.045*Math.sin(U*2.13)));let m=a({color:13545348,transparent:!0,opacity:0,depthWrite:!1}),p=f("Jericho / dust at the foot of the fallen wall",o(new si(1,0)),m,d*3),M=a({color:16176033,side:at,transparent:!0,opacity:0,depthWrite:!1}),v=f("Jericho / successive horn call and crowd response",o(new Wn(.94,1,25,1,.21*Or,1.58*Or)),M,d*2),x=a({color:16240249,side:at,transparent:!0,opacity:0,depthWrite:!1}),T=f("Gibeon / daylight rings at living allies",o(new Wn(.88,1,28)),x,Math.max(1,t.length)*2),A=new lt,b=[],I=[],S=[],_=[];for(let U=0;U<2;U++){for(let[B,O]of[[-1,-1],[1,-1],[1,1],[-1,1]])b.push(B,O,0),I.push(B,O),S.push(U);let q=4*U;_.push(q,q+1,q+2,q,q+2,q+3)}A.setAttribute("position",new Qe(b,3)),A.setAttribute("uv",new Qe(I,2)),A.setAttribute("luminary",new Qe(S,1)),A.setIndex(_),o(A);let E=o(new Zt({uniforms:{alpha:{value:0},progress:{value:0},aspect:{value:1}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`attribute float luminary;varying vec2 disc;varying float moon;uniform float progress,aspect;
 void main(){disc=uv;moon=luminary;float portrait=1.-smoothstep(.82,1.14,aspect);
 float x=mix(mix(.625,-.725,luminary),mix(.80,-.70,luminary),portrait);
 float y=mix(mix(.45,.40,luminary),mix(.575,.625,luminary),portrait);
 vec2 center=vec2(x+(progress-1.)*.072,y+(progress-1.)*.056);
 float r=mix(.076,.050,luminary)*mix(1.,.84,portrait);
 gl_Position=vec4(center+vec2(position.x*r/max(.32,aspect),position.y*r),.99,1.);}`,fragmentShader:`varying vec2 disc;varying float moon;uniform float alpha;
 void main(){float d=length(disc),glow=pow(max(0.,1.-d),2.);
 float solid=1.-smoothstep(.44,.47,d),edge=1.-smoothstep(.013,.035,abs(d-.59));
 float sun=solid*.91+glow*.40+edge*.20;
 float cres=(1.-smoothstep(.62,.66,d))*smoothstep(.54,.60,length(disc-vec2(.27,.16)));
 float milky=(1.-smoothstep(.60,.66,d))*.12;
 float a=mix(sun,cres*.84+milky+glow*.08,moon)*alpha;
 vec3 c=mix(mix(vec3(1.,.68,.29),vec3(1.,.94,.70),solid),vec3(.86,.92,.92),moon);
 gl_FragColor=vec4(c,clamp(a,0.,1.));}`})),R=new ct(A,E);R.name="Gibeon sun and Aijalon moon / stopped sky",R.frustumCulled=!1,R.renderOrder=6,R.visible=!1,R.onBeforeRender=(U,q,B)=>{E.uniforms.aspect.value=B.aspect||1},s.add(R);let L=(U,q,B,O,Z,F,te,X,ue=0,ce=0,z=0)=>{u.position.set(B,O,Z),u.rotation.set(z,ue,ce,"YXZ"),u.scale.set(F,te,X),u.updateMatrix(),U.setMatrixAt(q,u.matrix)},D=(U,q,B,O,Z,F,te=1,X=0)=>{u.position.set(B,O,Z),u.quaternion.copy(K2),X&&u.rotateZ(X),u.scale.set(F*te,F,1),u.updateMatrix(),U.setMatrixAt(q,u.matrix)},V=(U,q)=>{U.count=q,U.visible=q>0,U.instanceMatrix.needsUpdate=!0};function G(){for(let U of[g,p,v,T])U.visible=!1,U.count=0;R.visible=!1,E.uniforms.alpha.value=0}function Y(U){G();let q=U.foes,B=n.map(Z=>Z.root.position),O=t.map(Z=>Z.root.position);U.wallSites=q.map((Z,F)=>{let te=Z.root.position,X=null,ue=n.length===6?eb[n.indexOf(Z)]:null,ce=ue?[ue,...[0,.22,-.22,.48,-.48,.75,-.75,.97,-.97].map(z=>[.65+z,0,.75])]:[0,.22,-.22,.48,-.48,.75,-.75,.97,-.97].map(z=>[.65+z,0,.75]);for(let[z,Q,w]of ce){let ae=Math.sin(z),se=Math.cos(z),$=se,oe=-ae,pe=te.x+ae*w+$*Q,ge=te.z+se*w+oe*Q,N=5,C=8;for(let he of[-.55,0,.55])for(let de of[-.1,.46]){let le=pe+$*he+ae*de,_e=ge+oe*he+se*de;N=Math.min(N,e(le,_e));for(let ve of B)ve!==te&&(C=Math.min(C,Math.hypot(le-ve.x,_e-ve.z)));for(let ve of O)C=Math.min(C,Math.hypot(le-ve.x,_e-ve.z))}let W=Math.min(0,N+.09)*55+Math.min(0,C-.82)*12-Math.abs(z-.65)*.45+(ue&&z===ue[0]&&Q===ue[1]&&w===ue[2]&&N>=-.09&&C>=.82?100:0);(!X||W>X.score)&&(X={unit:Z,n:F,x:pe,z:ge,tx:$,tz:oe,dx:ae,dz:se,yaw:z,score:W})}return X.fallHeights=Oa.map(([z,Q,w,ae],se)=>{let $=Q/.63,oe=z*.37+.045*Math.sin(se*1.8+F),pe=.1+.3*$,ge=X.x+X.tx*(z+oe)+X.dx*pe,N=X.z+X.tz*(z+oe)+X.dz*pe;u.position.set(ge,0,N),u.rotation.set(.7+.52*$,X.yaw,.25*Math.sin(se*1.78+.61*F),"YXZ"),u.scale.set(w,ae,.227),u.updateMatrix();let C=g.geometry.attributes.position,W=-1/0;for(let he=0;he<C.count;he++)h.fromBufferAttribute(C,he).applyMatrix4(u.matrix),W=Math.max(W,e(h.x,h.z)-h.y);return W-e(ge,N)}),X})}function j(U,q){let B=0,O=0,Z=0,F=Ai(U,.1,.49),te=1-Ai(U,2.17,2.57),X=q.contact;for(let ue of q.wallSites){let ce=ue.unit.root.position;for(let Q=0;Q<Oa.length;Q++){let[w,ae,se,$]=Oa[Q],oe=(Q<3?.13:Q<6?.067:0)+.014*((Q+ue.n)%3),pe=Rl((U-X-oe)/.58),ge=1-Math.pow(1-pe,2.8),N=ae/.63,C=(.1+.3*N)*ge,W=(w*.37+.045*Math.sin(Q*1.8+ue.n))*ge,he=.018*Math.sin(U*57+ue.n+Q*.42)*Ai(U,.77,1.12)*(1-Ai(U,X,X+.14)),de=ue.x+ue.tx*(w+W+he)+ue.dx*C,le=ue.z+ue.tz*(w+W+he)+ue.dz*C,_e=F*te,ve=(.7+.52*N)*ge,Ie=.25*Math.sin(Q*1.78+.61*ue.n)*ge,qe=ae*(1-ge)+(ue.fallHeights[Q]+.002)*ge+.055*Math.sin(Or*pe);_e>.002&&L(g,B++,de,e(de,le)+qe*_e,le,se*_e,$*_e,.227*_e,ue.yaw,Ie,ve)}let z=Rl((U-X-.055)/.71);if(z>0&&z<1)for(let Q=0;Q<3;Q++){let w=ue.x+ue.tx*(Q-1)*(.22+.21*z)+ue.dx*.2*z,ae=ue.z+ue.tz*(Q-1)*(.22+.21*z)+ue.dz*.2*z,se=(.11+.17*z)*(1+.17*Math.sin(Q+ue.n));L(p,O++,w,e(w,ae)+.11+.13*z,ae,se,.095+.075*z,se*.75,ue.n+Q*2)}for(let Q=0;Q<2;Q++){let w=(U-(Q?.73:.39))/(Q?.83:.77);if(w>0&&w<1){let ae=Q?Ai(U,.73,X):0,se=st.lerp(ue.x-ue.dx*.22,ce.x,ae),$=st.lerp(ue.z-ue.dz*.22,ce.z,ae),oe=.13+.61*w;Q&&(ue.hitIndex=Z);let pe=Math.atan2(-(ce.z-$),ce.x-se)-Or+Q*.1;D(v,Z++,se,e(se,$)+.035,$,oe,1.1,pe)}}}V(g,B),V(p,O),V(v,Z),m.opacity=.32*Math.sin(Or*Rl((U-X-.055)/.71)),M.opacity=.36*Ai(U,.39,.52)*(1-Ai(U,1.32,1.59))}function K(U){return U.wallSites.map(q=>(v.getMatrixAt(q.hitIndex,u.matrix),c().setFromMatrixPosition(u.matrix)))}function re(U,q){let B=Ai(U,.34,.74)*(1-Ai(U,1.91,2.4));R.visible=B>.002,E.uniforms.alpha.value=B,E.uniforms.progress.value=Ai(U,.34,q.contact);let O=0,Z=Ai(U,q.contact-.04,q.contact+.22)*(1-Ai(U,2.02,2.43)),F=Ai(U,q.contact,2.22),te=q.allies.find(X=>X.hp!==0&&X!==t[3])||q.allies.find(X=>X.hp!==0);if(Z>.01){for(let X of q.allies)if(X.hp!==0){let ue=X.root.position,ce=X===te;for(let z=0;z<(ce?2:1);z++){let Q=new Ue(ce?16777215:9737364);T.setColorAt(O,Q),D(T,O++,ue.x,e(ue.x,ue.z)+.033+z*.006,ue.z,(z?.47:ce?.31:.285)+F*(z?.13:ce?.06:.045),1.05)}}}T.instanceColor&&(T.instanceColor.needsUpdate=!0),x.opacity=.5*Z,V(T,O)}function ee(){G(),s.removeFromParent();for(let U of[g,p,v,T])U.dispose();r.forEach(U=>U.dispose())}return{start:Y,wall:j,impact:K,daylight:re,clear:G,dispose:ee,pool:s,stones:g,dust:p,echoes:v,blessing:T,sky:R}}var ki=(...i)=>new ne(...i),sd=i=>Math.min(1,Math.max(0,i)),kw=st.lerp,tb=i=>(i=sd(i),i*i*(3-2*i)),fs=(i,e,t)=>tb((i-e)/(t-e)),nb=[7780805,15005951,12031342,7230276,14864559].map(i=>new Ue(i));function h0(i){let e=fs(i,.88,1.11)*(1-fs(i,1.54,1.78)),t=fs(i,.67,1.05)*(1-fs(i,1.05,1.29)),n=fs(i,1.015,1.27)*(1-fs(i,1.36,1.68)),s=fs(i,1.1,1.32)*(1-fs(i,1.4,1.75)),r=fs(i,1.39,1.62)*(1-fs(i,2.14,2.47));return{brace:e,draw:t,hip:n,shoulder:s,recover:r}}function f0(i,e,{compact:t=!1,reduced:n=!1}={}){let s=new lt,r=new Float32Array(1080*3),o=new Float32Array(1080*4),a=new gt(r,3).setUsage(Dt),c=new gt(o,4).setUsage(Dt);s.setAttribute("position",a),s.setAttribute("color",c),s.setDrawRange(0,0);let l=new Tt({vertexColors:!0,transparent:!0,side:at,forceSinglePass:!0,depthWrite:!1,toneMapped:!1}),u=new ct(s,l);u.name="Joshua 227 / silver blade, dry splinters",u.frustumCulled=!1,u.renderOrder=5,u.visible=!1,u.raycast=()=>{},i.add(u);let h=Array.from({length:6},()=>({at:-1/0,t:ki(),h:ki()})),f=ki(),d=ki(),g=ki(),y=ki(),m=ki(0,1,0),p=ki(),M=ki(),v=ki(),x=ki(),T=ki(),A=0,b=0,I=-1/0,S=!1,_=!1,E=!1,R=0;function L(){u.visible=!1,s.setDrawRange(0,0),S=!1,I=-1/0,b=0,R=0;for(let ee of h)ee.at=-1/0}function D(ee){L(),_=!!ee.enemy?.serpentImpact224&&ee.enemy?.bossVisual224!==!1&&ee.enemy?.root?.children?.some(U=>U.name==="serpentBoss224")}function V(ee,U,q){if(A>=1080)return;let B=A++,O=B*4,Z=nb[U];ee.toArray(r,B*3),o[O]=Z.r,o[O+1]=Z.g,o[O+2]=Z.b,o[O+3]=q}function G(ee,U,q,B,O,Z,F){V(ee,O,Z),V(U,O,Z),V(q,O,F),V(ee,O,Z),V(q,O,F),V(B,O,F)}function Y(ee,U,q,B,O,Z,F){M.copy(ee).addScaledVector(F,q),v.copy(ee).addScaledVector(F,-q),x.copy(U).addScaledVector(F,q*.14),T.copy(U).addScaledVector(F,-q*.14),G(M,v,T,x,B,O,Z)}let j=Array.from({length:11},(ee,U)=>{let q=U*2.399963+.4;return[.2+U*.043,Math.cos(q),Math.sin(q),.7+.18*(U%5),.023+U%4*.008]});function K(ee,U,q,B){if(E)return;if(ee+1e-5<I&&L(),ee>=U.contact-.155&&ee<=U.contact+.095&&ee!==I){let F=h[b++%h.length];F.at=ee,F.h.copy(q),F.t.copy(B)}I=ee,A=0;let O=h.filter(F=>ee>=F.at&&ee-F.at<.118).sort((F,te)=>F.at-te.at);if(!n)for(let F=1;F<O.length;F++){let te=O[F-1],X=O[F],ue=(1-(ee-te.at)/.118)**1.8,ce=(1-(ee-X.at)/.118)**1.8;X.t.distanceToSquared(te.t)>.92||X.t.distanceToSquared(te.t)<.001||(M.copy(te.h).lerp(te.t,.66),v.copy(X.h).lerp(X.t,.66),G(te.t,M,v,X.t,0,.31*ue,.53*ce),M.copy(te.h).lerp(te.t,.9),v.copy(X.h).lerp(X.t,.91),G(te.t,M,v,X.t,1,.55*ue,.72*ce))}let Z=ee-U.contact;if(Z>=0&&!S&&(S=!0,f.copy(Z<.031?B:U.aim),d.copy(B).sub(q).normalize(),y.copy(d).setY(0).normalize(),y.lengthSq()<.5&&y.set(1,0,0),g.crossVectors(m,y).normalize()),S&&Z>=0&&Z<.43){let F=(1-sd(Z/.099))**1.7;if(F>.003)for(let te=0;te<4;te++){let X=.62+te*1.57,ue=Math.cos(X),ce=Math.sin(X);p.copy(f).addScaledVector(y,-.032);let z=.23+te%2*.1;d.copy(p).addScaledVector(g,z*ue*(.74+.26*F)).addScaledVector(m,z*ce),Y(p,d,.033*F,te%2?0:1,.98*F,.025,y)}for(let te=0;te<(n?3:t?7:11);te++){let[X,ue,ce,z,Q]=j[te],w=sd((Z-.012)/(X+.12));if(w<=0||w>=1)continue;let ae=y.x*.16+g.x*ue*.44,se=y.z*.16+g.z*ce*.44;p.copy(f).addScaledVector(y,-.04),p.x+=ae*w*z,p.z+=se*w*z,p.y=Math.max(e(p.x,p.z)+.025,f.y+Math.sin(Math.PI*w)*(.14+.25*z)-w*w*.61);let $=.88*(1-w)**1.28,oe=Q*(.7+(1-w)*.4),pe=_?4:2+(te%3===0?1:0);M.copy(p).addScaledVector(g,-oe),v.copy(p).addScaledVector(y,oe),x.copy(p).addScaledVector(m,oe*2.2),V(M,pe,$),V(v,pe,$),V(x,pe,$*.92)}}u.visible=A>0,s.setDrawRange(0,A),a.needsUpdate=c.needsUpdate=!0,R=Math.max(R,A)}function re(){E||(E=!0,L(),u.removeFromParent(),s.dispose(),l.dispose())}return{start:D,frame:K,clear:L,dispose:re,mesh:u,contact:ee=>S?ee.copy(f):null,stats:()=>({peakVertices:R})}}var ib=2.44,Pl=Object.freeze([1.32,1.4,1.14]),Il=Object.freeze([2.65,2.62,2.46]),ts=(i=0,e=0,t=0)=>new ne(i,e,t),dr=()=>new xt,oi=ts(0,1,0),sb=ts(0,0,1),rb=Math.PI*2,Cl=i=>st.clamp(i,0,1),p0=i=>(i=Cl(i),i*i*(3-2*i)),di=(i,e,t)=>p0((i-e)/(t-e)),nn=i=>i.getWorldPosition(ts()),za=i=>{let e=ts(Math.sin(i),0,Math.cos(i));return[e,e.clone().cross(oi)]},ob=(i,e,t,n,s,r,o=1)=>i.clone().addScaledVector(e,n*o).addScaledVector(oi,s*o).addScaledVector(t,r*o),d0=i=>i.toLowerCase().replace(/[^a-z0-9]/g,"").replace(/^.*(?:mixamorig[0-9]*|bip01|armature)/,""),ab=(i,e=1.58)=>e+Math.atan2(Math.sin(i-e),Math.cos(i-e)),cb=15121536;function lb(i){let e=[];function t(a,c){if(a.index){let f=a;a=a.toNonIndexed(),f.dispose()}a.deleteAttribute("uv");let l=new Ue(c),u=a.attributes.position.count,h=new Float32Array(u*3);for(let f=0;f<u;f++)h[3*f]=l.r,h[3*f+1]=l.g,h[3*f+2]=l.b;a.setAttribute("color",new gt(h,3)),e.push(a)}let n=[[.055,.059],[.18,.07],[.65,.058],[.81,.043],[i,0]],s=[];for(let a=1;a<n.length;a++)for(let c of[-1,1])for(let l of[-1,1]){let[u,h]=n[a-1],[f,d]=n[a],g=[0,u,c*.018],y=[0,f,f===i?0:c*.018],m=[l*h,u,0],p=[l*d,f,0];for(let M of[g,m,y,y,m,p])s.push(...M)}let r=new lt;r.setAttribute("position",new Qe(s,3)),r.computeVertexNormals(),t(r,10333873),t(new _i(.25,.043,.06).translate(0,.04,0),11372881),t(new mn(.032,.029,.19,7).translate(0,-.067,0),6702385),t(new nr(.05,0).translate(0,-.17,0),11111512);let o=mi(e);return e.forEach(a=>a.dispose()),o}function m0(i,e,t,n=()=>0,{allies:s=[],foes:r=[],echoFactory:o=u0,polish227:a=!1}={}){if(!t?.scene||!e?.root)throw Error("Joshua requires his own skinned GLB and a battle root");let c=r.length>2,l=c?r.length:2,u=t.scene,h=e.root,f=new mt,d=h.position.clone(),g=[],y=new Map;u.traverse(me=>{me.isBone&&(g.push(me),y.set(d0(me.name),me)),me.isMesh&&(me.frustumCulled=!1,me.castShadow=!0)});let m=me=>y.get(d0(me)),p=["Left","Right"].map(me=>["UpLeg","Leg","Foot"].map(we=>m(me+we))),M=["Left","Right"].map(me=>["Arm","ForeArm","Hand"].map(we=>m(me+we))),v=m("Hips"),x=m("Spine2")||m("Spine1"),T=m("Spine"),A=m("Head");if(![v,x,A,...p.flat(),...M.flat()].every(Boolean))throw Error("Joshua GLB lacks required weighted humanoid arm/leg/head rig");h.add(f),f.add(u),h.updateMatrixWorld(!0);let b=new Lt().setFromObject(u,!0),I=b.max.y-b.min.y;if(!Number.isFinite(I)||I<.001)throw Error("Joshua GLB has invalid size");f.name="Joshua220 / adult rig",f.scale.setScalar(ib/I),h.updateMatrixWorld(!0);let S=new Lt().setFromObject(u,!0);f.position.y+=d.y-S.min.y;let _=nn(v);f.position.x+=d.x-_.x,f.position.z+=d.z-_.z,h.updateMatrixWorld(!0);let E=oi.clone().cross(nn(M[1][0]).sub(nn(M[0][0])).setY(0).normalize()),R=Math.atan2(E.x,E.z),L=f.position.clone(),D=g.map(me=>[me,me.quaternion.clone()]);if(!h.getObjectByName("mixamorigSpine1")){let me=new yt;me.name="mixamorigSpine1",(m("Spine1")||x).add(me)}function G(me,we,Le){if(!me||!Le)return;let fe=dr().setFromAxisAngle(we,Le).multiply(me.getWorldQuaternion(dr()));me.quaternion.copy(me.parent.getWorldQuaternion(dr()).invert().multiply(fe)),me.updateWorldMatrix(!1,!0)}function Y(me,we,Le){let fe=nn(me),Ne=nn(we).sub(fe),Se=Le.clone().sub(fe);if(Ne.lengthSq()<1e-12||Se.lengthSq()<1e-12)return;let be=dr().setFromUnitVectors(Ne.normalize(),Se.normalize()).multiply(me.getWorldQuaternion(dr()));me.quaternion.copy(me.parent.getWorldQuaternion(dr()).invert().multiply(be)),me.updateWorldMatrix(!1,!0)}function j([me,we,Le],fe,Ne){let Se=nn(me),be=nn(we),Be=nn(Le),Pe=Se.distanceTo(be),Xe=be.distanceTo(Be);if(Pe*Xe<1e-9)return;let rt=fe.clone().sub(Se),bt=st.clamp(rt.length(),Math.abs(Pe-Xe)+1e-5,Pe+Xe-1e-5),ut=rt.normalize(),Mt=Ne.clone().sub(Se);Mt.addScaledVector(ut,-ut.dot(Mt)),Mt.lengthSq()<1e-7&&Mt.copy(oi).addScaledVector(ut,-ut.y),Mt.normalize();let It=(Pe*Pe-Xe*Xe+bt*bt)/(2*bt),jt=Math.sqrt(Math.max(0,Pe*Pe-It*It));Y(me,we,Se.clone().addScaledVector(ut,It).addScaledVector(Mt,jt)),Y(we,Le,Se.addScaledVector(ut,bt))}let K=M[1][2],re=m("RightHandMiddle1")||m("RightHandIndex1"),ee=()=>re?nn(K).lerp(nn(re),.68):nn(K).addScaledVector(nn(K).sub(nn(M[1][1])).normalize(),.058);function U(){let me=m("RightHandIndex1"),we=m("RightHandMiddle1");if(!me||!we)return;let Le=nn(K),fe=nn(we).sub(Le).normalize(),Ne=nn(me).sub(nn(we)).normalize(),Se=fe.clone().cross(Ne).normalize(),be=m("RightHandThumb1");be&&Se.dot(nn(be).sub(Le))<0&&Se.negate();for(let Be of["Index","Middle","Ring","Pinky","Thumb"])for(let Pe of[1,2]){let Xe=m("RightHand"+Be+Pe),rt=m("RightHand"+Be+(Pe+1));if(!Xe||!rt)continue;let bt=nn(rt).sub(nn(Xe)).normalize().cross(Se);bt.lengthSq()>.04&&G(Xe,bt.normalize(),.44)}}let q=new mt;q.name="Joshua220 / pooled presentation",i.add(q);let B=[],O=me=>(B.push(me),me),Z=(me,we={})=>O(new kt({color:me,...we})),F=me=>O(new Tt({color:me,transparent:!0,opacity:0,side:at,depthWrite:!1})),te=.92,X=new ct(O(lb(te)),Z(16777215,{vertexColors:!0,metalness:.32,roughness:.62,side:at}));q.add(X),X.castShadow=!0,X.name="Joshua220 / commander blade";let ue=new yt;ue.position.y=te,X.add(ue);let ce=a?f0(i,n,{compact:Number(globalThis.innerWidth)<600,reduced:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches===!0}):null,z=o(i,n,{allies:s,foes:r}),Q=O(new Wn(.88,1,28)),w=new ct(Q,F(cb));q.add(w),w.name="Joshua220 / selected sword contact";let ae=me=>me.setY(d.y+n(me.x,me.z)-n(d.x,d.z)),se=null,$=!1,oe=!1,pe=null,ge=!1,N=[],C=()=>{w.visible=!1,z.clear(),ce?.clear(),N=[]},W=me=>me.plantImpact223?.(ts())??nn(me.root).add(ts(0,me.castHeight??1,0));function he(me){return me.filter(we=>we&&we!==e&&we.root&&we.hp!==0).map(we=>nn(we.root))}function de(me,we){let Le=d.clone().lerp(me.stop,we).addScaledVector(me.side,me.bend*Math.sin(Math.PI*we));return ae(Le)}function le(me,we,Le,fe="idle",Ne=0,Se=!1){ge=!1;let be=me>=0?Pl[me]:0,Be=me>=0?Il[me]:1,Pe=me===0&&a?h0(we):null,Xe=me===0?di(we,.62,1.07)*(1-di(we,be-.23,be)):me===1?di(we,0,.61)*(1-di(we,be-.25,be)):me===2?di(we,.03,.67)*(1-di(we,.84,be)):0,rt=me>=0?di(we,be-(me===0?.22:.3),be)*(1-di(we,me===2?1.85:be+.16,Be-.05)):0,bt=me>=0?di(we,0,.27)*(1-di(we,Be-.44,Be-.04)):0,ut=1.58+(ab(Le?.yaw??1.58)-1.58)*bt,[Mt,It]=za(ut),jt=me===0?di(we,.09,1.13)*(1-di(we,1.55,2.55)):0;me===0&&!Se?h.position.copy(de(Le,jt)):h.position.copy(d);for(let[Me,ye]of D)Me.quaternion.copy(ye);f.position.copy(L),f.rotation.set(0,ut-R,0),h.updateMatrixWorld(!0);let sn=p.map(Me=>[nn(Me[2]),Me[2].getWorldQuaternion(dr())]),hn=me===0&&!Se,fn=we>1.55,rn=hn?we>.09&&we<1.13?(we-.09)/1.04:we>1.55&&we<2.55?we-1.55:-1:-1,Wt=rn<0?0:Math.sin(Math.PI*rn)**.66,Cn=Le?.stop?Math.hypot(Le.stop.x-d.x,Le.stop.z-d.z)+Math.abs(Le.bend||0)*.43:0,gn=Math.max(1,Math.round(Cn/2.25)),ci=rn<0?0:di(rn,0,1),Jt=rn<0?0:rb*gn*ci,Ti=fn?-1:1,xe=fe==="hurt"?Math.sin(Math.PI*Cl(Ne/.43))*(1-Cl(Ne/.43)):0,Fe=fe==="ko"?p0(Ne/.68):0;f.position.y+=.078*Wt*Math.abs(Math.sin(Jt))-.052*Xe-.035*rt-.18*Fe-(Pe?.brace??0)*.045,f.position.addScaledVector(Mt,(me===0?.055:0)*rt-.05*xe+.032*(Pe?.hip??0)),h.updateMatrixWorld(!0),G(v,oi,Pe?-.23*Pe.draw+.27*Pe.hip+Wt*.07*Math.sin(Jt):(-.19*Xe+.15*rt)*(me===0?1:.55)+Wt*.075*Math.sin(Jt)),G(T,It,.11*Xe-.16*rt+.3*xe+.65*Fe+(me===0?.11*Wt*Ti:0)-(Pe?.shoulder??0)*.045),G(x,oi,Pe?-.31*Pe.draw+.28*Pe.shoulder-.1*Wt*Math.sin(Jt):-.22*Xe+.18*rt-.11*Wt*Math.sin(Jt)),G(A,oi,.13*Xe-.13*rt),G(A,It,-.12*xe+.19*Fe+(me===2?-.34*rt:0)),p.forEach((Me,ye)=>{let[Ae,Re]=sn[ye],Ee=Math.sin(Jt+ye*Math.PI),Oe=Ae.clone();if(Ae.addScaledVector(Mt,Ti*.36*Wt*Ee),Ae.y+=.22*Wt*Math.max(0,Math.cos(Jt+ye*Math.PI)),Pe&&Le?.fixedFootStop&&!Se&&Pe.brace>.001){let Te=za(Le.yaw)[0],Ve=Te.clone().cross(oi),We=Oe.sub(h.position).add(Le.fixedFootStop);We.addScaledVector(Te,ye?-.155:.235),We.addScaledVector(Ve,ye?.047:-.038),We.y=n(We.x,We.z)+Math.max(.045,We.y-n(Le.fixedFootStop.x,Le.fixedFootStop.z))-.006,Ae.lerp(We,Pe.brace*(ye?.92:1))}j(Me,Ae,nn(Me[0]).addScaledVector(Mt,.8).addScaledVector(It,ye?.1:-.1)),Me[2].quaternion.copy(Me[2].parent.getWorldQuaternion(dr()).invert().multiply(Re)),Me[2].updateWorldMatrix(!1,!0)});let Ge=(Me,ye,Ae,Re)=>{let Ee=M[Me],Oe=nn(Ee[0]),Te=nn(Ee[1]),Ve=Oe.distanceTo(Te)+Te.distanceTo(nn(Ee[2])),We=ot=>ob(Oe,It,Mt,...ot,Ve),Ke=We(ye).lerp(We(Ae),Xe).lerp(We(Re),rt);j(Ee,Ke,We([Me?.83:-.83,-.29,-.29]))};Ge(0,[-.16,-.75+.19*Wt,.2+.19*Wt*Math.sin(Jt)],me===0?[-.38,-.18,.44]:me===1?[-.35,.25,.48]:[-.48,.22,.41],me===0?[-.45,-.5,-.13]:me===1?[-.64,.2,.54]:[-.6,.53,.24]),Ge(1,[.16,-.75+.13*Wt,.2-.12*Wt*Math.sin(Jt)],me===0?[.39,.19,-.11]:me===1?[.39,.17,.27]:[.38,.39,.27],me===0?[-.14,c&&Le.enemy.row===0?-.55:-.25,.85]:me===1?[.38,-.16,.72]:[.38,.78,.32]),U();let k=ee(),P=ts().addScaledVector(Mt,.52).addScaledVector(It,.75).addScaledVector(oi,.42).normalize(),H=ts().addScaledVector(It,.48).addScaledVector(Mt,-.31).addScaledVector(oi,.82).normalize(),ie=me===0&&!Se&&Le?.cut?Le.cut:me===2?ts().addScaledVector(Mt,.13).addScaledVector(It,.12).addScaledVector(oi,.98).normalize():ts().addScaledVector(Mt,.88).addScaledVector(oi,.25).normalize(),J=P.lerp(H,me===0?Xe:me===2?Xe*.85:Xe*.45).normalize().lerp(ie,me>=0?rt:0).normalize();if(me===0&&!Se){let Me=Pe?.recover??di(we,1.46,1.62)*(1-di(we,2.22,2.56));J.lerp(oi,Me*.96).normalize()}return X.position.copy(k),X.quaternion.setFromUnitVectors(oi,J),X.rotateY(.3+(Pe?.draw??0)*.31-(Pe?.shoulder??0)*.2),X.updateWorldMatrix(!1,!0),{hand:k,axis:J}}function _e(me,we){let Le=he(s),fe=he(we.filter(Xe=>Xe!==me.enemy)),Ne=me.yaw,Se=le(0,me.contact,me,"idle",0,!0).hand.sub(d),be=-1e9;function Be(Xe,rt){let bt=za(Xe)[0],ut=d.clone(),Mt=d.y;for(let It=0;It<8;It++){let jt=me.aim.y-(Mt+rt.y),sn=Math.sqrt(Math.max(.03,te*te-jt*jt));ut.copy(me.aim).sub(rt).addScaledVector(bt,-sn),Mt=ae(ut).y}return{stop:ut,cut:me.aim.clone().sub(ut.clone().setY(c?Mt:ut.y).add(rt)).normalize(),side:ut.clone().sub(d).setY(0).normalize().cross(oi)}}for(let Xe of[0,-.41,.41,-.8,.8,-1.18,1.18,-1.52,1.52]){let rt=Ne+Xe,{stop:bt,cut:ut,side:Mt}=Be(rt,Se.clone().applyAxisAngle(oi,Xe));for(let It of[0,-.58,.58,-1.1,1.1,-1.65,1.65,-2.2,2.2]){let jt=8,sn=8;for(let fn=0;fn<=22;fn++){let rn=fn/22,Wt=d.clone().lerp(bt,rn).addScaledVector(Mt,Math.sin(Math.PI*rn)*It);for(let Cn of Le)jt=Math.min(jt,Math.hypot(Wt.x-Cn.x,Wt.z-Cn.z));for(let Cn of fe)sn=Math.min(sn,Math.hypot(Wt.x-Cn.x,Wt.z-Cn.z))}for(let fn=0;fn<=8;fn++){let rn=bt.clone().lerp(me.aim,fn/8);for(let Wt of fe)sn=Math.min(sn,Math.hypot(rn.x-Wt.x,rn.z-Wt.z));for(let Wt of Le)jt=Math.min(jt,Math.hypot(rn.x-Wt.x,rn.z-Wt.z))}let hn=25*Math.min(0,jt-1.37)+23*Math.min(0,sn-1.5)-.35*Math.abs(Xe)-.3*Math.abs(It);hn>be&&(be=hn,Object.assign(me,{yaw:rt,stop:bt.clone(),cut:ut.clone(),side:Mt.clone(),bend:It,allyClearance:jt,otherClearance:sn}))}}let Pe=le(0,me.contact,me,"idle",0,!0).hand.sub(d);Object.assign(me,Be(me.yaw,Pe)),a&&(me.fixedFootStop=me.stop.clone()),me.enemy.getPlantRig223?.()&&(me.track223=()=>{me.enemy.plantImpact223(me.aim);let Xe=Be(me.yaw,Pe);me.stop.copy(Xe.stop),me.cut.copy(Xe.cut)})}function ve(me){let we=se;return we?me===0?[nn(ue)]:me===1?z.impact(we):we.allies.filter(Le=>Le.hp>0).map(Le=>{let fe=nn(Le.root);return fe.y=n(fe.x,fe.z)+.033,fe}):[]}function Ie(me,we=!1){if($||!se)return;let Le=se,fe=Le.kind;if(me=we?Le.contact:st.clamp(me,0,Le.dur),N=[],Le.track223&&me>=Le.contact-.27&&(Le.track223(),me>=Le.contact&&(Le.track223=null)),le(fe,me,Le),fe===0&&ce)ce.frame(me,Le,X.position,nn(ue)),w.visible=!1;else if(fe===0){if(w.visible=me>=Le.contact&&me<Le.contact+.18,w.visible){let Ne=Cl((me-Le.contact)/.18);w.position.copy(Le.aim),w.quaternion.setFromUnitVectors(sb,Le.cut),w.scale.setScalar(.095+.24*Ne),w.material.opacity=.7*(1-Ne)}}else fe===1?z.wall(me,Le):z.daylight(me,Le);Math.abs(me-Le.contact)<1e-5&&(N=ve(fe))}function qe(me,we,Le=r){if($||!Number.isInteger(me)||me<0||me>2||!we?.root)return null;C();let fe=W(we),Ne=fe.clone().sub(d),Se=Math.atan2(Ne.x,Ne.z);return se={kind:me,enemy:we,aim:fe,yaw:Se,contact:Pl[me],dur:Il[me],allies:s.filter(be=>be?.root&&be.hp!==0).slice(0,5),foes:Le.filter(be=>be?.root&&be.hp!==0).slice(0,l),origin:d.clone().add(ts(0,1.6,0)),stop:d.clone(),side:za(Se)[1],cut:za(Se)[0],bend:0},me===0?(_e(se,Le),ce?.start(se)):z.start(se),Ie(0),se}function Ce(me=0){if(!($||se)){if(oe=!1,pe||(le(-1,0,null),pe={bones:g.map(we=>[we,we.quaternion.clone()]),mount:f.position.clone(),q:f.quaternion.clone(),ch:x.quaternion.clone(),hd:A.quaternion.clone(),bladeQ:X.quaternion.clone()}),!ge){for(let[we,Le]of pe.bones)we.quaternion.copy(Le);f.position.copy(pe.mount),f.quaternion.copy(pe.q),X.quaternion.copy(pe.bladeQ),ge=!0}x.quaternion.copy(pe.ch),x.rotateX(.011*Math.sin(me*1.9)),A.quaternion.copy(pe.hd),A.rotateY(.014*Math.sin(me*.76)),X.visible=!0,X.position.copy(ee())}}function De(){$||(h.position.copy(d),se=null,C(),ge=!1,Ce(0))}function je(me){!$&&!se&&me>=0&&me<.43&&le(-1,0,null,"hurt",me)}function Je(me,we){if(!($||se)){if(me){Ce(we);return}we>=.7&&oe||(le(-1,0,null,"ko",we),X.visible=we<.66,we>=.7&&(oe=!0))}}function ze(){$||(De(),$=!0,q.removeFromParent(),f.removeFromParent(),z.dispose(),ce?.dispose(),B.forEach(me=>me.dispose()))}return De(),{begin:qe,frame:Ie,finish:De,idle:Ce,react:je,terminal:Je,dispose:ze,polish227:a,edge:ce,rig:u,mount:f,head:A,hand:K,palm:ee,effects:q,blade:X,bladeContact:ue,rite:z,flare:w,active:()=>se,impactPoints:()=>N.map(me=>me.clone()),impactPoint:()=>N[0]?.clone()||null}}var ub=["\uC9C0\uD718\uAD00\uC758 \uAC80\uACA9","\uC5EC\uB9AC\uACE0 \uC131\uBCBD \uBD95\uAD34","\uD0DC\uC591\uC774 \uBA48\uCD98 \uB0A0"];var Ba={name:"\uC5EC\uD638\uC218\uC544",cuePcm220:l0,skills:ub,durations:Il,contacts:Pl,create:m0,hit({kind:i,enemy:e,foes:t,allies:n,state:s,damage:r,signal:o}){if(i===2){n[3].hp>0&&!s.sun220&&!s.bonus220&&(s.sun220={wave:s.wave,round:s.round},o("sunArmed220"));return}for(let a of i===1?t:[e])a.hp>0&&r(a,i===1?16:14)}},Zw=["M8 39L17 27M11 27L21 35M16 28L32 8L40 5L38 13L21 32","M5 37H41M8 34V15H17V21H23V14H32V20H39V33M25 14L20 24L26 27L21 36","M28 22A8 8 0 1 1 12 22A8 8 0 1 1 28 22M20 5V10M20 34V39M3 22H8M31 22H36M8 10L11 13M30 30L33 33M37 8Q32 13 38 17Q28 18 30 10Z"].map(i=>'<path d="'+i+'"/>');var Bs=i=>Math.max(0,Math.min(1,i)),hb=i=>(i=Bs(i),i*i*(3-2*i)),zs=(i,e,t)=>hb((i-e)/(t-e)),ks=(i,e,t)=>i+(e-i)*t,fb=5.02,Vi=8.42,ds=4.6,g0=Math.PI*2;function db(){let i=[[-.5,-.37],[-.38,-.5],[.38,-.48],[.5,-.34],[.49,.37],[.36,.5],[-.4,.49],[-.5,.34]],e=[],t=[],n=[],s=new Ue,r=(c,l,u)=>[i[c][0]*u,l,i[c][1]*u],o=(c,l,u,h,f)=>{e.push(...c,...l,...u);for(let d of[c,l,u]){let g=h*(.985+.027*Math.sin(4*d[0]+d[1]+2*d[2]));s.setRGB(g,g*.994,g*.982),t.push(s.r,s.g,s.b),n.push((f%2?d[2]:d[0])*1.7+.4,d[1]+.5)}};for(let c=0;c<8;c++){let l=(c+1)%8;for(let[u,h,f,d,g]of[[-.5,-.4,.89,1,.75],[-.4,.37,1,.975,.95],[.37,.5,.975,.85,1.04]]){let y=r(c,u,f),m=r(l,u,f),p=r(c,h,d),M=r(l,h,d);o(y,p,m,g,c),o(m,p,M,g+.012,c)}o([0,.5,0],r(l,.5,.85),r(c,.5,.85),1.04,c),o([0,-.5,0],r(c,-.5,.89),r(l,-.5,.89),.7,c)}let a=new lt;for(let[c,l,u]of[["position",e,3],["color",t,3],["uv",n,2]])a.setAttribute(c,new Qe(l,u));return a.computeVertexNormals(),a}function pb(){let e=new Uint8Array(16384),t=22474;for(let s=0;s<64;s++)for(let r=0;r<64;r++){t=Math.imul(t,1664525)+1013904223>>>0;let o=t/4294967296,a=.88+.105*o+.028*Math.sin(g0*(3*s+1.15*Math.sin(g0*r/64))/64)-(o>.966?.18:0),c=(s*64+r)*4;e.set([255*Math.min(1,a),253*Math.min(1,a),247*Math.min(1,a),255],c)}let n=new Ps(e,64,64,Zn);return n.colorSpace=ln,n.wrapS=n.wrapT=Ui,n.magFilter=kn,n.minFilter=hi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function mb(){let e=new Uint8Array(36864),t=(o,a)=>{let c=Math.sin(o*91.517+a*67.187+4.29)*15973.517;return c-Math.floor(c)},n=o=>o*o*(3-2*o),s=(o,a)=>{let c=Math.floor(o),l=Math.floor(a),u=n(o-c),h=n(a-l);return ks(ks(t(c,l),t(c+1,l),u),ks(t(c,l+1),t(c+1,l+1),u),h)};for(let o=0;o<9216;o++){let a=o%96,c=Math.floor(o/96),l=s(a*.118,c*.084),u=s(a*.34,c*.27),h=t(a,c),f=Math.pow(.5+.5*Math.sin(c*.43+l*1.24),5),d=h>.976?.12+.16*s(a*.18+5,c*.1):0,g=Bs(.82+l*.12+u*.083+h*.079-.074*f-d);e.set([Math.round(g*255),Math.round(g*(244+5*l)),Math.round(g*(233+9*u)),255],4*o)}let r=new Ps(e,96,96,Zn);return r.colorSpace=ln,r.wrapS=r.wrapT=Ui,r.magFilter=kn,r.minFilter=hi,r.generateMipmaps=!0,r.needsUpdate=!0,r}var ka=i=>{let e=7.85+.68*i;return[14.22-.93*i+.28*Math.sin(Math.PI*i/Vi),e]};function Va(i,e=0){let[t,n]=ka(i),[s,r]=ka(i-.001),[o,a]=ka(i+.001),c=Math.atan2(-(a-r),o-s);return[t+Math.sin(c)*e,n+Math.cos(c)*e,c]}function gb(i){let e=[],t=11229,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=(l,u,h,f,d,g,y,m="course")=>e.push({u:l,y:u,w:h,h:f,d,off:g,tone:y,type:m,i:e.length,noise:n(),r2:n(),r3:n()}),r=(l,u,h,f,d,g,y,m,p,M)=>{let v=u-l,x=Math.ceil(v/y),T=Array.from({length:x},(I,S)=>.8+.4*n());p%2&&x>2&&(T[0]*=.62,T[x-1]*=1.23);let A=v/T.reduce((I,S)=>I+S,0),b=l;for(let I=0;I<x;I++){let S=T[I]*A;s(b+S/2,h,S-.017,f-.012,d,g,m,M),b+=S}},o=.77;for(let l=0;l<9;l++){let u=l===0?.65:.525,h=l===0?u/2:.65+(l-.5)*u,f=1.04-.29*(h/fb),d=l<5?o:l===5?.5:l===6?.23:0;d?(r(0,ds-d,h,u,f,0,1.22,0,l,"curtain"),r(ds+d,Vi,h,u,f,0,1.22,0,l,"curtain")):r(0,Vi,h,u,f,0,1.24,0,l,"curtain")}let a=.65+8*.525;r(0,Vi,a+.13,.27,.97,0,1.05,2,0,"wall walk");for(let l=.32;l<Vi;l+=.94)s(l,a+.48,.565,.44,.74,0,2,"parapet");for(let[l,u]of[[.16,!1],[ds-1.15,!0],[ds+1.12,!0],[Vi-.15,!1]]){for(let h=0;h<9;h++){let f=.605,d=(h+.5)*f,g=(u?1.1:1.16)-h*.018;s(l,d,g,f-.009,.53+.13*(1-h/8),.49,1,"battered pier")}s(l,5.54,1.25,.23,.95,.36,2,"pier coping");for(let h of[-.32,.32])s(l+h,5.86,.53,.42,.85,.36,2,"tower parapet")}s(ds,4.12,1.83,.39,.24,.48,2,"gate lintel");let c=-1/0;for(let l=-.43;l<=Vi+.43;l+=.12)for(let u of[-.63,0,.9]){let[h,f]=Va(l,u);c=Math.max(c,i(h,f))}c+=.035;for(let l=0;l<11;l++){let u=(l+.5)*Vi/11,[h,f]=Va(u),d=i(h,f),g=Math.max(.13,c-d+.11);s(u,-g/2,Vi/11+.035,g,1.08,0,1,"terrace footing")}for(let l=0;l<3;l++){let u=.8+l*1.52,h=1.54;for(let[f,d]of[[0,ds-.88],[ds+.88,Vi]]){let g=Math.ceil((d-f)/1.32);for(let y=0;y<g;y++){let m=f+(y+.5)*(d-f)/g;s(m,u,(d-f)/g+.06,h,.53,-.16,1,"earthen core")}}}return e.forEach(l=>{l.base=c;let u=l.u,h=ka(u-.01),f=ka(u+.01);l.rowWidth=l.w,l.w*=Math.hypot(f[0]-h[0],f[1]-h[1])/.02}),e}function x0(i,e,{polish227:t=!1}={}){let n=new mt;n.name="Jericho 221 / joined city curtain and corbelled gate",i.add(n);let s=db(),r=t?mb():pb(),o=new kt({roughness:.95,metalness:0,map:r,vertexColors:!0,...t?{transparent:!0,bumpMap:r,bumpScale:.041}:{}}),a=gb(e),c=a.length,l=[[12689784,13216386,13349002,14533530,12032632],[11374188,12229747,12755324,13743243],[13941906,14731938,14007188]],u=new Bt(s,o,c);u.name="Jericho 221 / battered limestone curtain, gate and towers",u.frustumCulled=!1,u.instanceMatrix.setUsage(Dt),n.add(u);let h=new si(1,t?1:0),f=new Tt({color:13216902,transparent:!0,opacity:0,depthWrite:!1}),d=new Bt(h,f,22);d.name="Jericho 221 / ochre collapse dust at the foundations",d.frustumCulled=!1,d.instanceMatrix.setUsage(Dt),n.add(d);let g=new Ro(.5),y=new kt({color:12625282,roughness:.99,flatShading:!0}),m=new Bt(g,y,36);m.name="Jericho 221 / splintered marl and limestone fragments",m.frustumCulled=!1,m.instanceMatrix.setUsage(Dt),n.add(m);let p=[];if(t){for(let F of a)if(!(F.type==="earthen core"||F.type==="terrace footing"||F.y<.37))for(let[te,X]of[ds-1.18,ds+1.09,1.48,7.3].entries()){let ue=z=>X+.125*Math.sin(z*1.82+te*.82)+.075*Math.sin(z*4.11+te*1.4)+z/6*(.18-.1*(te%2)),ce=[.43,-.02,-.46].map(z=>(ue(F.y+z*F.h)-F.u)/F.rowWidth);if(!(Math.max(...ce)<-.46||Math.min(...ce)>.46))for(let z of[-1,1])p.push({p:F,x:ce,face:z,delay:.045*te+.45*(1-F.y/6)})}}let M=new lt,v=new Float32Array(p.length*12*3),x=new Float32Array(p.length*12*3);M.setAttribute("position",new gt(v,3).setUsage(Dt)),M.setAttribute("color",new gt(x,3)),M.setDrawRange(0,0);let T=new Tt({side:at,transparent:!0,opacity:0,vertexColors:!0,forceSinglePass:!0,depthWrite:!1}),A=new ct(M,T);A.name="Jericho 227 / fractures across live masonry",A.visible=!1,A.frustumCulled=!1,A.raycast=()=>{},t&&n.add(A);let b=new Map;for(let F of p){let te=F.p.i;b.has(te)||b.set(te,[]),b.get(te).push(F)}let I=new Ue(3087381),S=new Ue(8147509),_=new Ue(13936236),E=new ne,R=new yt,L=new ne,D=new ni,V=new xt;function G(F,te,X,ue,ce,z,Q,w){D.set(X,ue,ce,"YXZ"),V.setFromEuler(D);let ae=-1e3;for(let se of[-1,1])for(let $ of[-1,1])for(let oe of[-1,1])L.set(se*.47*z,oe*.5*Q,$*.46*w).applyQuaternion(V),ae=Math.max(ae,e(F+L.x,te+L.z)-L.y);return ae}for(let F of a){let[te,X,ue]=Va(F.u,F.off);F.x=te,F.z=X,F.yaw=ue,F.standing=F.base+F.y;let ce=Bs(F.y/6),z=(F.noise-.5)*(.35+1.14*ce),Q=-(.1+3.65*ce)+.45*(F.r3-.5),w=null;for(let pe of[1,.65,.27,0,-.25]){let[ge,N,C]=Va(F.u+z,F.off+Q*pe),W=10;for(let he of[-.57,0,.57])for(let de of[-.52,0,.52])W=Math.min(W,e(ge+he,N+de));if((!w||W>w.ok)&&(w={fx:ge,fz:N,rot:C,ok:W}),W>=-.045)break}let{fx:ae,fz:se,rot:$}=w;F.fx=ae,F.fz=se,F.fry=$+(F.r2-.5)*.62,F.frx=(F.noise-.5)*1.42,F.frz=(F.r3-.5)*.84,F.fy=G(ae,se,F.frx,F.fry,F.frz,F.w,F.h,F.d);let oe=Math.abs(F.u-ds)/Vi;F.delay=t?.089*oe+(.094+.024*F.r2)*(1-ce)+.08*Bs(oe*2)+.027*F.noise:.18*(1-ce)+.062*oe+.027*F.noise,u.setColorAt(F.i,new Ue(l[F.tone][Math.floor(F.r3*l[F.tone].length)]).multiplyScalar(F.type==="earthen core"?.74:1))}let Y=s.attributes.position,j=[...new Set(Array.from({length:Y.count},(F,te)=>[Y.getX(te),Y.getY(te),Y.getZ(te)].join(",")))].map(F=>F.split(",").map(Number)),K=[];for(let F of a.slice().sort((te,X)=>te.y-X.y)){D.set(F.frx,F.fry,F.frz,"YXZ"),V.setFromEuler(D);let te=1/0,X=-1/0,ue=-1/0;for(let z of j)L.fromArray(z),L.x*=F.w,L.y*=F.h,L.z*=F.d,L.applyQuaternion(V),te=Math.min(te,L.y),X=Math.max(X,L.y),ue=Math.max(ue,e(F.fx+L.x,F.fz+L.z)-L.y);let ce=ue+.001;for(let z of K)Math.abs(F.fx-z.x)<.3*(F.d+z.d)&&Math.abs(F.fz-z.z)<.32*(F.w+z.w)&&(ce=Math.max(ce,Math.min(ue+1.12,z.peak-te-.03)));F.fy=ce,K.push({x:F.fx,z:F.fz,d:F.d,w:F.w,peak:F.fy+X})}let re=a.find(F=>F.type==="parapet"&&Math.abs(F.u-3.14)<.001);re&&(re.fy-=.104);let ee=(F,te,X,ue,ce,z,Q,w,ae,se,$)=>{R.position.set(X,ue,ce),R.rotation.set(z,Q,w,"YXZ"),R.scale.set(ae,se,$),R.updateMatrix(),F.setMatrixAt(te,R.matrix)};function U(F,te){F.count=te,F.visible=te>0,F.instanceMatrix.needsUpdate=!0}function q(){for(let F of[u,d,m])F.visible=!1,F.count=0;f.opacity=0,A.visible=!1,M.setDrawRange(0,0),T.opacity=0}function B(){q()}function O(F,te){let X=zs(F,.075,.54),ue=1-zs(F,t?2.36:2.22,2.58),ce=X*ue,z=te.contact??1.4;if(ce<.002){q();return}t&&(o.opacity=1-zs(F,2.37,2.6));let Q=zs(F,.8,1.01)*(1-zs(F,z+.085,z+.36)),w=0,ae=(N,C,W,he)=>{E.set(N,C,W).applyMatrix4(R.matrix),E.toArray(v,w*3),he.toArray(x,w*3),w++},se=0;for(let N of a){let C=Bs((F-z-N.delay)/(.49+.06*N.r2)),W=t?C*C*(2-C):C*C*(3-2*C),he=.023*Math.sin(48*F+N.u*.6)*zs(F,.98,z)*(1-zs(F,z,z+.15)),de=t?.1*(N.y/6)*zs(F,.97+N.delay*.27,z+.11)*(1-W):0,le=t?Math.sin(Math.PI*C)*(.07+.19*(N.y/6)):0,_e=ks(N.x,N.fx,W),ve=ks(N.z,N.fz,W),Ie=e(_e,ve),qe=ks(N.standing,N.fy,W)-de+Math.sin(Math.PI*C)*(.035+.065*(N.y/6))+le,Ce=(N.r2-.5)*.42*Math.sin(Math.PI*C);if(ee(u,se++,_e,Ie+(qe-Ie)*ce,ve,N.frx*W+Ce,ks(N.yaw,N.fry,W),N.frz*W+he,N.w*ue,N.h*ce,N.d*ue),t&&Q>.002)for(let De of b.get(N.i)||[]){let je=De.face*.506,Je=zs(F,.82+De.delay*.48,1.21+De.delay*.2);if(Je<.01)continue;let[ze,me,we]=De.x.map(be=>st.clamp(be,-.43,.43)),Le=.02+.026*Je*(1-C),fe=.43,Ne=ks(.43,-.02,Je),Se=ks(.43,-.46,Je);for(let[be,Be,Pe,Xe]of[[ze,fe,me,Ne],[me,Ne,we,Se]])ae(be-Le,Be,je,S),ae(be+Le,Be,je,I),ae(Pe-Le*.67,Xe,je,_),ae(be+Le,Be,je,I),ae(Pe+Le*.65,Xe,je,I),ae(Pe-Le*.67,Xe,je,S)}}A.visible=w>0,T.opacity=Q*.88,M.setDrawRange(0,w),w&&(M.attributes.position.needsUpdate=M.attributes.color.needsUpdate=!0),U(u,se);let $=0,oe=Bs((F-z-.08)/.71);if(oe>0&&F<2.55)for(let N=0;N<36;N++){let C=a[(N*11+3)%c],W=t?Bs((F-z-.035-.085*(N%4))/(.47+.06*(N%4))):oe;if(W<=0)continue;let he=N*2.39996,de=(.15+(t?.66:.3)*C.r2)*W,le=C.fx+Math.cos(he)*de,_e=C.fz+Math.sin(he)*de,ve=.07+.13*C.noise,Ie=t?Math.max(0,4*W*(1-W))*(.11+.69*C.noise):Math.sin(Math.PI*oe)*(.19+.78*C.noise),qe=W*N*.13,Ce=W*(C.r2-.5),De=t?G(le,_e,qe,he,Ce,ve*1.6,ve,ve*1.16)+Ie:e(le,_e)+ve*.58+C.r2*.06+Ie;ee(m,$++,le,De,_e,qe,he,Ce,ve*1.6*ue,ve*ue,ve*1.16*ue)}U(m,$);let pe=Bs((F-z-.07)/(t?1.11:.9));f.opacity=(t?.225:.32)*Math.sin(Math.PI*pe);let ge=0;if(f.opacity>.006)for(let N=0;N<22;N++){let C=t?Bs((F-z-.05-.045*(N%5))/(.91+.027*(N%4))):pe;if(C<=0)continue;let W=t?N%3:0,[he,de,le]=Va(N*Vi/21,.23+Math.sin(N*3.571)*C*.37-(W===2?.47*C:0)),_e=(.28+(t?.71:.43)*C)*(1+.16*Math.cos(N*5));ee(d,ge++,he,e(he,de)+.13+(W===1?.17:.36)*C,de,0,le+N*.13,0,_e,.15+(W===1?.1:.24)*C,_e*.8)}U(d,ge)}q();function Z(){q(),n.removeFromParent();for(let F of[u,d,m])F.dispose();for(let F of[s,r,o,h,f,g,y,M,T])F.dispose()}return{start:B,frame:O,clear:q,dispose:Z,stones:u,dust:d,chips:m,split:A,root:n,layout:a}}var y0=(i,e,t)=>Math.max(e,Math.min(t,i)),Ll=(i,e,t)=>{let n=y0((i-e)/(t-e),0,1);return n*n*(3-2*n)};function xb(i){return Number.isFinite(i)||(i=0),{alpha:Ll(i,.55,.74)*(1-Ll(i,1.64,1.91)),settled:1,retreat:0,flow:1.14}}function yb(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=i/e<.93,n=Math.min(i*(t?.195:.175),e*(t?.159:.257)),s=i*(t?.571:.559),r=Math.max(n+17,e*(t?.338:.388)),o=n*(t?.204:.171);return{sunX:s,sunY:r,sunR:n,moonR:o,moonX:i*(t?.199:.224),moonY:e*(t?.281:.326),detail:Ll(n,66,146)}}function vb(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=i/e<.93,n=Math.min(i*(t?.236:.213),e*(t?.163:.284)),s=i*(t?.554:.546),r=Math.max(n+Math.min(64,e*.2),e*(t?.336:.37)),o=n*(t?.163:.158);return{sunX:s,sunY:r,sunR:n,moonR:o,moonX:i*(t?.172:.817),moonY:e*(t?.229:.246),detail:Ll(n,70,170)}}var Mb=`
attribute float luminary;
uniform vec2 viewport;
uniform vec3 sun,moon;
uniform float settled,retreat;
varying vec2 surface;
varying float satellite;
void main(){
 satellite=luminary;
 if(luminary>1.5){
  surface=uv*.5+.5;
  gl_Position=vec4(surface.x*2.-1.,1.-surface.y*2.,.996,1.);
  return;
 }
 vec3 body=mix(sun,moon,luminary);
 vec2 shift=mix(vec2(-.077,.069),vec2(.096,.053),luminary)*(1.-settled)
            +vec2(.024,-.035)*retreat;
 float radius=body.z*(1.-.044*retreat);
 float spread=mix(1.69,1.16,luminary);
 surface=uv*spread;
 vec2 pixel=body.xy+(surface+shift)*radius;
 gl_Position=vec4(pixel.x*2./viewport.x-1.,1.-pixel.y*2./viewport.y,.995,1.);
}
`,_b=`
uniform float alpha,flow,detail,aa,refine;uniform vec2 viewport;uniform vec3 sun,moon;

varying vec2 surface;
varying float satellite;

vec2 hash2(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.xx+q.yz)*q.zy);
}
float smoothNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash2(i).x,hash2(i+vec2(1,0)).x,f.x),
  mix(hash2(i+vec2(0,1)).x,hash2(i+vec2(1,1)).x,f.x),f.y);
}
// Distance to adjacent, disordered convection cells. A thin darker lane
// between the bright granules is driven by F2-F1, not by overlaid dots.
vec3 granules(vec2 p){
 vec2 i=floor(p),f=fract(p);
 float nearD=16.,nextD=16.,vary=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
  vec2 g=vec2(float(x),float(y)),r=hash2(i+g);
  vec2 off=g+(.15+.70*r)-f;float dist=dot(off,off);
  if(dist<nearD){nextD=nearD;nearD=dist;vary=r.x;}
  else nextD=min(nextD,dist);
 }
 return vec3(nearD,nextD-nearD,vary);
}
vec2 region(vec2 p,vec2 c,vec2 shape,float width){
 vec2 q=(p-c)*shape;
 float d=length(q)+width*.24*(smoothNoise(q*97.+c*811.)-.5);
 return vec2(1.-smoothstep(width*.27,width*.73,d),1.-smoothstep(width*.65,width*1.80,d));
}
// Three rare plasma loops touch down near the limb at both ends. Smooth,
// uneven arch and fine inner threads rather than evenly spaced rays.
float thread(vec2 p,float angle,float w,float h,float phase){
 vec2 n=vec2(cos(angle),sin(angle));vec2 v=p-n;
 vec2 q=vec2(dot(v,vec2(-n.y,n.x)),dot(v,n));
 float u=q.x/w;if(abs(u)>=1.12||q.y<-.025||q.y>h+.066)return 0.;
 float k=max(0.,1.-u*u),shape=pow(k,.84);
 float arch=h*shape-.42*q.x*q.x+sin(u*4.1+phase)*.018*k;
 float grain=.26+.74*smoothNoise(vec2(q.x*67.+phase,q.y*103.));
 float d=abs(q.y-arch);
 float ridge=exp(-d*83.)*.54+exp(-d*29.)*.27;
 return ridge*grain*(1.-smoothstep(.81,1.10,abs(u)));
}
// Smooth cumulus lobes with lit caps, progressively flattened near the
// horizon. The sun disk itself stays a separate opaque foreground body.
float fine227(vec2 p,float warp){
 return .62*smoothNoise(p*67.+vec2(warp*5.,9.2))+.38*smoothNoise(p*129.+vec2(11.,warp*6.));
}
float cloud227(vec2 p){
  vec2 drift=vec2(smoothNoise(p*.43+6.14),smoothNoise(p*.39+21.2));
  vec2 q=p+drift*1.19;
  return .52*smoothNoise(q)+.258*smoothNoise(q*2.08+3.1)+.145*smoothNoise(q*4.15+7.5)+.077*smoothNoise(q*8.27-11.);
}
void main(){
 if(satellite>1.5){
  vec2 at=surface*viewport;
  float x=surface.x,y=surface.y;
  float airDepth=pow(clamp(y,0.,1.),1.43);
  vec3 zenith=vec3(.105,.255,.424),high=vec3(.27,.49,.653),yellow=vec3(.995,.759,.490);
  vec3 air=mix(zenith,high,smoothstep(.02,.61,y));
  air=mix(air,yellow,smoothstep(.27,.93,y)*.81);
  vec2 drift=(at-sun.xy)/max(1.,sun.z);
  float ray=exp(-length(drift*vec2(.38,.61))*.74);
  air=mix(air,vec3(.982,.843,.688),ray*.36);
  // Three heights of veiled clouds move neither as scanlines nor as a texture
  // married to the disk. Uneven lobes, transparent wisps and depth layering.
  if(refine<.5){
  vec2 domain=vec2(x*(5.3+.45*viewport.x/viewport.y),y*7.);
  domain+=vec2(.74*smoothNoise(vec2(x*3.7,y*4.2)),.36*smoothNoise(vec2(x*5.1+2.,y*5.6)));
  float mass=.54*smoothNoise(domain+vec2(5.3,11.1))+.27*smoothNoise(domain*2.12+2.6)+.13*smoothNoise(domain*3.91-15.1)+.06*smoothNoise(domain*8.15);
  float relief=.53*smoothNoise(domain+vec2(5.52,11.43))+.30*smoothNoise(domain*2.19+vec2(2.73,2.9))+.17*smoothNoise(domain*4.0-15.3);
  float cloud=smoothstep(.473,.708,mass)*(.42+.58*smoothNoise(vec2(x*4.1+22.2,y*6.1)))*smoothstep(.06,.32,y)*(1.-smoothstep(.64,.82,y));
  float silver=clamp(.46+2.6*(mass-relief)+.30*ray,0.,1.);
  vec3 shadow=mix(vec3(.35,.44,.555),vec3(.57,.511,.462),airDepth);
  vec3 illuminated=mix(vec3(.781,.859,.913),vec3(.997,.908,.73),ray*.76+airDepth*.14);
  air=mix(air,mix(shadow,illuminated,silver),cloud*.87);
  }
  if(refine>.5){
   vec2 uvc=vec2(x*(6.55+.87*viewport.x/viewport.y),y*6.8);
   float a1=cloud227(uvc*1.05+vec2(17.33,3.2));
   float splitH=.54- .092*exp(-abs(x-.14)*6.7) -.062*exp(-abs(x-.89)*8.3);
   float pocket=smoothstep(splitH-.15,splitH+.20,y)*(1.-smoothstep(.83,1.,y));
   float billow=smoothstep(.464,.768,a1*pocket+ .10*pow(pocket,3.));
   float aft=cloud227(uvc*1.07+vec2(17.43,3.47));
   float light=clamp(.37+2.49*(a1-aft)+ray*.44,0.,1.);
   vec3 sky=mix(vec3(.078,.185,.329),vec3(.463,.635,.728),smoothstep(.02,.71,y));
   sky=mix(sky,vec3(.986,.750,.475),smoothstep(.27,.95,y)*.62);
   sky=mix(sky,vec3(.994,.765,.478),ray*ray*.64);
   float skyGap=1.-smoothstep(.42,.69,billow);
   float stream=pow(.5+.5*sin(atan(drift.y,drift.x)*11.+ .55*sin(x*17.)),3.);
   sky=mix(sky,vec3(.969,.849,.642),skyGap*ray*stream*.12*clamp(drift.y+1.15,0.,1.));
   vec3 baseCloud=mix(vec3(.385,.404,.469),vec3(.691,.603,.535),airDepth);
   vec3 edgeCloud=mix(vec3(.824,.863,.868),vec3(.997,.892,.709),pow(ray,.69));
   sky=mix(sky,mix(baseCloud,edgeCloud,light),billow*.94);
   float upper=.18*smoothstep(.51,.78,cloud227(uvc*.70+vec2(81.,24.)))*(1.-smoothstep(.40,.64,y));
   air=mix(sky,vec3(.807,.832,.842),upper);
  }
  // Distant ridges are visually below both astronomical objects. Increasing
  // desaturation/contrast with distance avoids a foreground-prop silhouette.
  float p1=.790-.067*smoothNoise(vec2(x*5.3+14.22,4.7))-.023*smoothNoise(vec2(x*14.9+8.3,3.1))-.010*smoothNoise(vec2(x*39.1+2.7,2.0));
  float p2=.863-.086*smoothNoise(vec2(x*7.1+9.29,4.7))-.024*smoothNoise(vec2(x*20.7+15.4,3.1))-.013*smoothNoise(vec2(x*57.4+8.4,9.8));
  float p3=.958-.073*smoothNoise(vec2(x*6.4+3.0,4.1))-.028*smoothNoise(vec2(x*17.5+1.37,6.1))-.018*smoothNoise(vec2(x*51.2+7.4,9.4));
  float haze=.54*exp(-abs(y-p1)*19.)*smoothstep(.65,.81,y);
  air=mix(air,vec3(.891,.733,.585),haze);
  air=mix(air,mix(vec3(.458,.491,.536),vec3(.581,.528,.501),ray*.65),smoothstep(p1-.002,p1+.002,y));
  air=mix(air,vec3(.295,.38,.446),smoothstep(p2-.00175,p2+.00175,y));
  air=mix(air,vec3(.161,.243,.30),smoothstep(p3-.00145,p3+.00145,y));
  gl_FragColor=vec4(air,alpha);return;
 }
 // Local y increases upwards for a familiar astronomical orientation.
 vec2 p=surface*vec2(1,-1);float r=length(p);
 if(satellite>.5){
  if(r>1.09)discard;
  float mu=sqrt(max(0.,1.-r*r));
  vec3 normal=vec3(p,mu);
  float lit=smoothstep(-.12,.12,dot(normal,vec3(.89,.17,-.43)));
  float maria=smoothNoise(p*4.3+vec2(3.4,6.9));
  float highland=smoothNoise(p*18.5+2.1)*.24+smoothNoise(p*43.7+29.)*.08;
  float albedo=.78+highland-maria*.25;
  vec3 c=mix(vec3(.49,.55,.56),vec3(.86,.88,.80),lit)*albedo;
  float op=(.10+.56*lit)*(1.-smoothstep(1.-aa,1.+aa,r));
  gl_FragColor=vec4(c,op*alpha);return;
 }
 if(r>1.67)discard;
 float d=max(0.,r-1.),edge=1.-smoothstep(1.-aa,1.+aa,r);
 float phase=atan(p.y,p.x);
 float stream=.39+.61*pow(.5+.5*sin(phase*11.+.92*sin(phase*5.+.4)+.28*sin(phase*19.)),2.);
 stream*=.68+.32*sin(phase*(refine>.5?3.:3.1)+.3+sin(phase*6.));
 float hot=exp(-d*21.)*.46+.19*exp(-d*8.)*stream;
 if(refine>.5)hot+=.10*exp(-d*6.85) + .164*exp(-d*3.7)*pow(max(stream,0.),1.7);
 float dust=.14*exp(-d*d*12.)*(1.-smoothstep(.27,.64,d))*(.67+.33*stream);
 // Never use a full-screen exposure hit. Only these feathered edges and the
 // inherited ground cue carry the light beyond the photospheric disk.
 float prominence=0.;
 if(r>.978&&d<.29){
  prominence=max(thread(p,.98,.151,.104,1.9),thread(p,2.88,.127,.152,.36));
  prominence=max(prominence,thread(p,5.48,.133,.074,3.3)*.71);
  if(detail>.38)prominence=max(prominence,thread(p,2.94,.107,.196,2.3)*.42);
 }
 float outside=(hot+dust+prominence*.59)*(1.-smoothstep(.56,.67,d));
 vec3 aura=mix(vec3(1.,.67,.24),vec3(.99,refine>.5?.414:.255,.073),clamp(prominence*(refine>.5?.94:1.54),0.,1.));
 vec3 day=vec3(.96,.69,.28);
 if(r<1.+aa){
  float mu=sqrt(max(0.,1.-r*r));
  // The spherical-cap sampling compresses granules toward the limb without
  // revealing a UV seam or a flat pattern pasted onto a yellow circle.
  vec2 q=p*(asin(min(r,.9997))/max(r,.002));
  vec2 broad=vec2(smoothNoise(q*4.8+vec2(14.,6.)),smoothNoise(q*4.7+vec2(-17.,9.)));
  vec3 cells=granules(q*mix(18.8,27.5,detail)+(broad-.5)*2.14+vec2(.082,-.044)*flow);
  float lane=smoothstep(.012,.46,cells.y);
  float core=1.-smoothstep(.022,.48,cells.x);
  // Soft, irregular hot cells. They dissolve into shorter convection wisps
  // instead of tracing hard orange cracks between every polygon.
  float cell=.43*core+.13*lane+.23*cells.z;
  float foil=smoothNoise(q*38.+vec2(-broad.y,broad.x)*4.91);
  float fold=smoothNoise(vec2(q.x*19.+broad.y*4.32,q.y*28.+broad.x*7.19));
  float base=.44*cell+.19*broad.x+.18*broad.y+.19*fold;
  float contrast=.81+.19*sqrt(mu);
  float waves=base*.86+.14*foil;
  if(detail>.002){float fine=smoothNoise(q*89.+vec2(broad.x*9.,flow*.059));waves=mix(waves,base*.74+.17*foil+.09*fine,detail);}
  waves*=contrast;
  float intensity=clamp(.203+waves*.98+.10*mu,0.,1.);
  if(refine>.5){
   float arc=smoothNoise(q*10.3+vec2(19.58,2.12));
   float honey=abs(.5-fine227(q, broad.y));
   intensity=clamp(.185+waves*.941+.12*mu+.102*(arc-.44)-.105*honey,0.,1.);
  }
  float faculae=pow(clamp((broad.y-.49)*2.18,0.,1.),2.4);
  intensity+=faculae*.132*(.59+.41*lane);
  float limb=.55+.45*pow(mu,.63);
  vec3 ember=vec3(.93,.35,.081),ochre=vec3(1.,.677,.246),gold=vec3(1.,.901,.587),white=vec3(1.,.974,.847);
  day=mix(ember,ochre,smoothstep(.13,.55,intensity));
  day=mix(day,gold,smoothstep(.39,.77,intensity));
  day=mix(day,white,smoothstep(.69,.96,intensity));
  day*=vec3(1.,.70+.30*limb,.55+.45*limb)*(.71+.29*limb);
  vec2 spot=region(p,vec2(-.344,.223),vec2(.91,1.2),.044);
  spot=max(spot,region(p,vec2(-.278,.269),vec2(1.05,1.39),.027));
  spot=max(spot,region(p,vec2(.372,-.288),vec2(.86,1.03),.046));
  spot=max(spot,region(p,vec2(.433,-.32),vec2(1.12,.94),.022));
  day=mix(day,day*vec3(.75,.54,.39),spot.y*.57);
  day=mix(day,vec3(.59,.26,.083)*limb,spot.x*.76);
  if(refine>.5){
   vec2 ring=region(p,vec2(-.40,.29),vec2(1.2,.97),.032);
   ring=max(ring,region(p,vec2(.31,-.218),vec2(1.25,1.2),.022));
   day=mix(day,vec3(.66,.285,.089)*limb,ring.x*.61);
   day=mix(day,vec3(1.,.753,.339),smoothstep(.86,1.,r)*.165);
  }
 }
 float op=mix(outside,1.,edge)*alpha;
 if(op<.002)discard;
 gl_FragColor=vec4(mix(aura,day,edge),clamp(op,0.,1.));
}
`;function v0(i,{polish227:e=!1}={}){let t=new mt;t.name="Gibeon sun and Aijalon moon / stopped sky",i.add(t);let n=new lt,s=[],r=[],o=[],a=[];for(let[v,x]of[2,0,1].entries()){for(let[A,b]of[[-1,1],[1,1],[1,-1],[-1,-1]])s.push(A,b,0),r.push(A,b),o.push(x);let T=v*4;a.push(T,T+1,T+2,T,T+2,T+3)}for(let[v,x,T]of[["position",3,s],["uv",2,r],["luminary",1,o]])n.setAttribute(v,new Qe(T,x));n.setIndex(a);let c={viewport:{value:new He(1146,760)},sun:{value:new ne},moon:{value:new ne},settled:{value:0},retreat:{value:0},alpha:{value:0},flow:{value:0},detail:{value:0},aa:{value:.016},refine:{value:+e}},l=new Zt({vertexShader:Mb,fragmentShader:_b,uniforms:c,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,side:at,forceSinglePass:!0}),u=new ct(n,l);u.name="Gibeon / photosphere and sparse prominences",u.frustumCulled=!1,u.renderOrder=6,t.add(u);let h=new He,f=0,d=0,g=!1;function y(v,x){if(!(v>0&&x>0)||f===v&&d===x)return;f=v,d=x;let T=(e?vb:yb)(v,x);c.viewport.value.set(v,x),c.sun.value.set(T.sunX,T.sunY,T.sunR),c.moon.value.set(T.moonX,T.moonY,T.moonR),c.detail.value=T.detail,c.aa.value=y0(1/T.sunR,.004,.028)}y(f||1146,d||760),u.onBeforeRender=(v,x,T)=>{let A=v.getSize?.(h);A&&A.x>0&&A.y>0?y(A.x,A.y):T?.aspect>0&&y(T.aspect*d,d)};function m(v){if(g)return;let x=xb(v);c.alpha.value=x.alpha,c.settled.value=x.settled,c.retreat.value=x.retreat,c.flow.value=x.flow,t.visible=x.alpha>.002}function p(){t.visible=!1,c.alpha.value=c.settled.value=c.retreat.value=c.flow.value=0}function M(){g||(g=!0,p(),t.removeFromParent(),n.dispose(),l.dispose())}return p(),{frame:m,clear:p,dispose:M,group:t,mesh:u,setView:y}}var Vs=(...i)=>new ne(...i),bb=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},M0=(i,e,t)=>bb((i-e)/(t-e)),Sb=i=>M0(i,1.64,1.956)*(1-M0(i,2.135,2.455)),wb="daylight227:r3";function _0(i,e,t){let n=new Map,s=new Map,r=new Ue(16371842);for(let Y of t)Y?.root?.traverse(j=>{if(j.isSkinnedMesh)for(let K of Array.isArray(j.material)?j.material:[j.material])K?.isMeshStandardMaterial&&(n.has(K)||n.set(K,new Set),n.get(K).add(Y))});let o=[];for(let[Y,j]of n){if(j.size!==1)continue;let K=j.values().next().value,re={value:0},ee=Y.onBeforeCompile,U=Y.customProgramCacheKey,q=U.call(Y);s.has(K)||s.set(K,[]),s.get(K).push(re),Y.onBeforeCompile=function(B,O){ee.call(this,B,O),B.uniforms.joshuaRim227=re,B.fragmentShader=`uniform float joshuaRim227;
`+B.fragmentShader.replace("#include <opaque_fragment>",`float joshuaEdge227 = pow(clamp(1.-abs(dot(normal, normalize(vViewPosition))),0.,1.),2.45);
float joshuaShoulder227 = smoothstep(-.48,.95, normal.y);
outgoingLight += vec3(1., .68, .29) * joshuaRim227 * (joshuaEdge227*.77+joshuaShoulder227*.065);
#include <opaque_fragment>`)},Y.customProgramCacheKey=function(){return q+"|"+wb},Y.needsUpdate=!0,o.push([Y,ee,U])}let a=new lt,c=new Float32Array(216),l=new Float32Array(288),u=new gt(c,3).setUsage(Dt),h=new gt(l,4).setUsage(Dt);a.setAttribute("position",u),a.setAttribute("color",h),a.setDrawRange(0,0);let f=new Tt({side:at,vertexColors:!0,transparent:!0,forceSinglePass:!0,toneMapped:!1,depthWrite:!1}),d=new ct(a,f);d.name="Gibeon 227 / one companion shafts",d.visible=!1,d.frustumCulled=!1,d.raycast=()=>{},d.renderOrder=5,i.add(d);let g=Vs(),y=Vs(),m=Vs(),p=Vs(),M=Vs(),v=Vs(),x=Vs(),T=null,A=!1,b=0,I=0;function S(){if(A=!1,T)for(let Y of s.get(T)||[])Y.value=0;T=null,b=0,d.visible=!1,a.setDrawRange(0,0)}function _(Y){S(),Y.kind===2&&(T=Y.allies.find(j=>j.hp!==0&&j!==t[3])??Y.allies.find(j=>j.hp!==0)??null,A=!!T)}function E(Y,j){let K=I++;Y.toArray(c,K*3),l.set([r.r,r.g,r.b,j],K*4)}function R(Y,j,K,re,ee,U,q,B){p.copy(Y).addScaledVector(B,-ee),M.copy(Y).addScaledVector(B,ee),v.copy(j).addScaledVector(B,-U),x.copy(j).addScaledVector(B,U),p.y+=K,M.y+=K,v.y+=re,x.y+=re,E(p,q*.037),E(M,q*.031),E(x,q*.24),E(p,q*.037),E(x,q*.24),E(v,q*.23)}let L=Vs(1,0,0),D=Vs(0,0,1);function V(Y){let j=A&&T?.hp!==0?Sb(Y):0;if(b=j,T)for(let K of s.get(T)||[])K.value=.97*j;if(j<=.003){d.visible=!1,a.setDrawRange(0,0);return}T.root.getWorldPosition(g),g.y=e(g.x,g.z),I=0;for(let K=0;K<3;K++){let re=K-1,ee=K===1?.15:.075;m.set(g.x+.53+re*.3,g.y,g.z+.22+re*.065),y.set(g.x+re*.22,g.y,g.z+.035+re*.035),R(m,y,K===1?3.17:2.82,.28,ee*.58,ee,(K===1?.63:.31)*j,L),R(m,y,K===1?3.12:2.78,.28,ee*.6,ee,(K===1?.52:.26)*j,D)}d.visible=!0,a.setDrawRange(0,I),u.needsUpdate=h.needsUpdate=!0}function G(){S(),d.removeFromParent(),a.dispose(),f.dispose();for(let[Y,j,K]of o)Y.onBeforeCompile=j,Y.customProgramCacheKey=K,Y.needsUpdate=!0}return{start:_,frame:V,clear:S,dispose:G,beam:d,recipient:()=>T,power:()=>b}}var sA={...Ba,create:(i,e,t,n,s)=>Ba.create(i,e,t,n,{...s,echoFactory:S0})},b0={...Ba,create:(i,e,t,n,s)=>Ba.create(i,e,t,n,{...s,polish227:!0,echoFactory:(r,o,a)=>S0(r,o,{...a,polish227:!0})})},Dl=Math.PI,Ab=i=>Math.max(0,Math.min(1,i)),Tb=i=>(i=Ab(i),i*i*(3-2*i)),zr=(i,e,t)=>Tb((i-e)/(t-e)),Eb=new xt().setFromAxisAngle(new ne(1,0,0),-Dl/2),Rb=new Ue(16777215),Cb=new Ue(9737364),Pb=Object.freeze([[-.32,-.45,.75],[-.1,-.45,.75],[-.32,-.45,.75],[1.62,.45,.75],[1.62,.36,.75],[1.4,.36,.75]]);function S0(i,e,{allies:t=[],foes:n=[],polish227:s=!1}={}){let r=new mt;r.name="Joshua 221 / Jericho and Gibeon",i.add(r);let o=x0(r,e,{polish227:s}),a=v0(r,{polish227:s}),c=s?_0(r,e,t):null,l=[],u=R=>(l.push(R),R),h=(R=0,L=0,D=0)=>new ne(R,L,D),f=new yt,d=R=>u(new Tt(R)),g=(R,L,D,V)=>{let G=new Bt(L,D,V);return G.name=R,G.frustumCulled=!1,G.instanceMatrix.setUsage(Dt),G.count=0,G.visible=!1,r.add(G),G},y=Math.max(1,Math.min(6,n.length||6)),m=d({color:16176033,side:at,transparent:!0,opacity:0,depthWrite:!1}),p=g("Jericho / successive horn call and crowd response",u(new Wn(.94,1,25,1,.21*Dl,1.58*Dl)),m,y*2),M=d({color:16240249,side:at,transparent:!0,opacity:0,depthWrite:!1}),v=g("Gibeon / daylight rings at living allies",u(new Wn(.88,1,28)),M,Math.max(1,t.length)*2);m.forceSinglePass=M.forceSinglePass=!0;let x=(R,L,D,V,G,Y,j=1,K=0)=>{f.position.set(D,V,G),f.quaternion.copy(Eb),K&&f.rotateZ(K),f.scale.set(Y*j,Y,1),f.updateMatrix(),R.setMatrixAt(L,f.matrix)},T=(R,L)=>{R.count=L,R.visible=L>0,R.instanceMatrix.needsUpdate=!0};function A(){o.clear(),a.clear(),c?.clear();for(let R of[p,v])R.visible=!1,R.count=0}function b(R){if(A(),c?.start(R),R.kind!==1)return;o.start(R);let L=R.foes,D=n.map(G=>G.root.position),V=t.map(G=>G.root.position);R.wallSites=L.map((G,Y)=>{let j=G.root.position,K=null,re=n.length===6?Pb[n.indexOf(G)]:null,ee=re?[re,...[0,.22,-.22,.48,-.48,.75,-.75,.97,-.97].map(U=>[.65+U,0,.75])]:[0,.22,-.22,.48,-.48,.75,-.75,.97,-.97].map(U=>[.65+U,0,.75]);for(let[U,q,B]of ee){let O=Math.sin(U),Z=Math.cos(U),F=Z,te=-O,X=j.x+O*B+F*q,ue=j.z+Z*B+te*q,ce=5,z=8;for(let w of[-.55,0,.55])for(let ae of[-.1,.46]){let se=X+F*w+O*ae,$=ue+te*w+Z*ae;ce=Math.min(ce,e(se,$));for(let oe of D)oe!==j&&(z=Math.min(z,Math.hypot(se-oe.x,$-oe.z)));for(let oe of V)z=Math.min(z,Math.hypot(se-oe.x,$-oe.z))}let Q=Math.min(0,ce+.09)*55+Math.min(0,z-.82)*12-Math.abs(U-.65)*.45+(re&&U===re[0]&&q===re[1]&&B===re[2]&&ce>=-.09&&z>=.82?100:0);(!K||Q>K.score)&&(K={unit:G,n:Y,x:X,z:ue,tx:F,tz:te,dx:O,dz:Z,yaw:U,score:Q})}return K})}function I(R,L){o.frame(R,L);let D=0,V=L.contact;for(let G of L.wallSites){let Y=G.unit.root.position;for(let j=0;j<2;j++){let K=(R-(j?.73:.39))/(j?.83:.77);if(K>0&&K<1){let re=j?zr(R,.73,V):0,ee=st.lerp(G.x-G.dx*.22,Y.x,re),U=st.lerp(G.z-G.dz*.22,Y.z,re),q=.13+.61*K;j&&(G.hitIndex=D);let B=Math.atan2(-(Y.z-U),Y.x-ee)-Dl+j*.1;x(p,D++,ee,e(ee,U)+.035,U,q,1.1,B)}}}T(p,D),m.opacity=.36*zr(R,.39,.52)*(1-zr(R,1.32,1.59))}function S(R){return R.wallSites.map(L=>(p.getMatrixAt(L.hitIndex,f.matrix),h().setFromMatrixPosition(f.matrix)))}function _(R,L){a.frame(R),c?.frame(R);let D=0,V=zr(R,L.contact-.04,L.contact+.22)*(1-zr(R,2.02,2.43)),G=zr(R,L.contact,2.22),Y=c?.recipient()??L.allies.find(j=>j.hp!==0&&j!==t[3])??L.allies.find(j=>j.hp!==0);if(V>.01){for(let j of L.allies)if(j.hp!==0&&(!s||j===Y)){let K=j.root.position,re=j===Y;for(let ee=0;ee<(re?2:1);ee++)v.setColorAt(D,re?Rb:Cb),x(v,D++,K.x,e(K.x,K.z)+.033+ee*.006,K.z,(ee?.47:re?.31:.285)+G*(ee?.13:re?.06:.045),1.05)}}v.instanceColor&&(v.instanceColor.needsUpdate=!0),M.opacity=.5*V*(s?zr(R,1.61,1.955):1),T(v,D)}function E(){A(),o.dispose(),a.dispose(),c?.dispose(),r.removeFromParent(),p.dispose(),v.dispose(),l.forEach(R=>R.dispose())}return{start:b,wall:I,impact:S,daylight:_,clear:A,dispose:E,pool:r,fort:o,solar:a,focus:c,stones:o.stones,dust:o.dust,echoes:p,blessing:v,sky:a.group}}var gi=(i=0,e=0,t=0)=>new ne(i,e,t),Ib=gi(0,1,0),Nl=i=>Math.min(1,Math.max(0,i)),Ul=i=>(i=Nl(i),i*i*(3-2*i)),Lb=Math.PI*2,Db=[12007239,8962676,14592106,10466678,12299927,14320242,13232886,13943937,9471164,15382942];function w0(i,e,{reduced:t=!1}={}){let n=new mt,s=[],r=_=>(s.push(_),_);i.add(n),n.name="\uC6D0\uBCF8 \uC2A4\uD1A0\uB9AC \xB7 \uD310\uC815 \uAE30\uBC18 \uC5F0\uCD9C";let o=new yt,a=new Ue,c=gi(),l=gi(),u=gi(),h=gi(),f=gi(),d=new xt().setFromAxisAngle(gi(1,0,0),-Math.PI/2),g=(_,E,R)=>{let L=r(new Tt({transparent:!0,opacity:.84,side:at,depthWrite:!1,toneMapped:!1})),D=new Bt(r(E),L,R);return D.name=_,D.frustumCulled=!1,D.visible=!1,D.count=0,D.renderOrder=4,D.raycast=()=>{},n.add(D),D},y=g("\uC0DD\uC874 \uB300\uC0C1\uACFC \uC2DC\uC804\uC790 \uC0AC\uC774\uC758 \uADA4\uC801",new mn(.62,1,1,5),40),m=g("\uBC1C\uBC11\uC758 \uBCF4\uD638\xB7\uB099\uACFC\xB7\uCE58\uC720",new Wn(.76,1,22),18),p=g("\uAE30\uB150\uC11D\uACFC \uC528\uC557\xB7\uC7AC\uC559",new si(1,0),30),M=[y,m,p],v=new xt;function x(_,E,R,L,D,V,G){let Y=_.count;Y>=_.instanceMatrix.count||(o.position.copy(E),o.quaternion.copy(R),o.scale.set(L,D,V),o.updateMatrix(),_.setMatrixAt(Y,o.matrix),_.setColorAt(Y,a.setHex(G)),_.count++)}function T(_,E,R,L,D){return D.copy(_).lerp(E,L),D.y+=Math.sin(L*Math.PI)*R,D}function A(_,E,R,L){let D=f.copy(E).sub(_).length();D<1e-5||(o.quaternion.setFromUnitVectors(Ib,f.divideScalar(D)),u.copy(E).add(_).multiplyScalar(.5),x(y,u,o.quaternion,R,D,R,L))}function b(_,E,R,L,D,V,G,Y=10){for(let j=0;j<Y;j++)T(_,E,R,L+(D-L)*j/Y,l),T(_,E,R,L+(D-L)*(j+1)/Y,h),A(l,h,V*(1-j/(Y+2)*.6),G)}function I(){M.forEach(_=>{_.count=0,_.visible=!1})}function S(_,E,R){if(I(),!_)return;let L=_.v,D=_.event,V=e[_.slot],G=E/_.contact,Y=Nl((E-_.dur)/.66),j=e.filter(re=>re.hp>0),K=V.root.position.clone().add(gi(0,1.22,0));if(E<_.dur&&["jordan","support"].includes(L)&&G>.14){let re=Ul((G-.14)/.84),ee=L==="jordan"?.76:.56,U=Nl((_.dur-E)/.28);for(let q=0;q<j.length;q++){let B=j[q],O=B.root.position.clone();O.y+=.055,x(m,O,d,ee*re,ee*re,1,L==="jordan"?8897197:14992768)}if(L==="jordan")for(let q=0;q<12;q++){let B=q*Lb/12,O=j[q%j.length].root.position,Z=ee*(.69+.18*(q%3));c.copy(O),c.x+=Math.cos(B)*Z,c.z+=Math.sin(B)*Z,c.y+=.07+.1*re,x(p,c,v,.095*U,.182*U*re,.085*U,11182993)}}if(E<_.dur&&["plague","duo","staff"].includes(L)&&_.dest.length&&G>.15&&G<1.32){let re=Ul((G-.15)/.85),ee=L==="plague"?Db[D.plague]||13609846:L==="duo"?9033935:15122570;for(let U of _.dest){let q=U.plantImpact223(gi()),B=K.clone();L==="plague"&&B.copy(q).add(gi(-.36,2.2,-.14)),b(B,q,L==="duo"?.4:.12,Math.max(0,re-.35),re,L==="staff"?.036:.055,ee,5),t||(T(B,q,.12,re,c),x(p,c,v,.073,.1,.073,ee))}}if(Y>0&&Y<1&&D.counter){let re=R.get(D.counter.source),ee=e[D.counter.slot];if(re&&ee?.root&&ee.hp){let U=re.skin?.drawSocket(gi())||re.plantImpact223(gi()),q=ee.root.getWorldPosition(gi()).add(gi(0,1.28,0)),B=Ul((Y-.1)/.48),O=Y>.6;if(re.boss224&&D.counter.kind==="fruit")q.y+=.66,x(p,q,v,.16,.18,.16,12796998),O&&(c.copy(ee.root.position),c.y+=.09,x(m,c,d,.64,.64,1,14385791));else if(re.boss224){if(D.counter.kind==="coil"&&O)for(let Z of D.counters.filter(F=>F.kind==="attack")){let F=e[Z.slot];if(!F?.hp)continue;c.copy(F.root.position),c.y+=.045;let te=.24+.89*Nl((Y-.56)/.44);x(m,c,d,te,te,1,14007439)}}else{let Z=re.kind==="vine"||re.kind==="bramble",F=re.kind==="venom"?11695561:Z?7496249:15253112,te=O&&Z?1-Ul((Y-.61)/.37):B;b(U,q,Z?.37:.11,Z?0:Math.max(0,te-.17),te,Z?.043:.072,F,Z?10:3)}}}for(let re of M)re.visible=re.count>0,re.visible&&(re.instanceMatrix.needsUpdate=!0,re.instanceColor&&(re.instanceColor.needsUpdate=!0))}return{frame:S,clear:I,dispose(){I(),n.removeFromParent(),M.forEach(_=>_.dispose()),s.forEach(_=>_.dispose())}}}var Br=(...i)=>new ne(...i),A0=i=>Math.max(0,Math.min(1,i)),Ub=(i,e,t)=>{let n=A0((i-e)/(t-e));return n*n*(3-2*n)},Nb=`
varying vec3 localP,viewN,eye;
void main(){localP=position;vec4 m=modelViewMatrix*vec4(position,1.);viewN=normalize(normalMatrix*normal);eye=-m.xyz;gl_Position=projectionMatrix*m;}`,Fb=`
uniform float strength,opening,beat,hitAge,layer;
uniform vec3 strike;
varying vec3 localP,viewN,eye;
void main(){
 float h=max(0.,localP.y);
 float reveal=1.-smoothstep(opening-.035,opening+.055,h);
 float edge=pow(1.-abs(dot(normalize(viewN),normalize(eye))),2.45);
 float b=atan(localP.z,localP.x);
 float az=pow(abs(sin(b*4.+h*2.4)),38.0);
 float arcs=az*smoothstep(.04,.26,h)*(1.-smoothstep(.73,.995,h));
 float bands=pow(abs(sin(13.5*asin(clamp(h,0.,1.)))),38.)*.53;
 float rim=exp(-h*65.)*.92;
 vec3 shellDir=normalize(vec3(localP.x,localP.y*.95,localP.z));
 float sep=acos(clamp(dot(shellDir,normalize(strike)), -1.,1.));
 float pulse=clamp(1.-hitAge/.36,0.,1.);
 float d1=(sep-hitAge*5.6)/.12,d2=(sep-max(0.,hitAge-.05)*4.6)/.14;
 float shock=exp(-d1*d1)*pulse;
 float echo=exp(-d2*d2)*pulse*.35;
 float glint=exp(-sep*sep*35.)*pulse*pulse;
 float seams=max(arcs*.89,bands*.31);
 float body=layer<.5?(.021+edge*.20+seams*.20+rim*.36):(.010+edge*.105+seams*.060+rim*.17);
 float a=reveal*strength*clamp(body+shock*.47+echo*.19+glint*.30,0.,.61);
 vec3 amber=vec3(.97,.69,.26),light=vec3(1.,.91,.62);
 float lit=clamp(edge*.58+rim+seams*.47+shock+glint+beat*.035,0.,1.);
 vec3 shade=mix(amber,light,lit);
 gl_FragColor=vec4(shade,a);
 #include <colorspace_fragment>
}`;function T0(i,e,t,{compact:n=!1,reduced:s=!1}={}){let r=new mt;r.name="Aaron 228 / one persistent personal ward",i.add(r);let o=new Fn(1,n?24:36,n?12:18,0,Math.PI*2,0,Math.PI/2),a=o.attributes.position;for(let U=0;U<a.count;U++)a.setY(U,Math.pow(Math.max(0,a.getY(U)),1/3));o.computeVertexNormals();let c=U=>{let q={strength:{value:0},opening:{value:0},beat:{value:0},hitAge:{value:9},strike:{value:Br(0,.46,1)},layer:{value:U}},B=new Zt({vertexShader:Nb,fragmentShader:Fb,uniforms:q,transparent:!0,depthWrite:!1,side:Di,toneMapped:!1}),O=new ct(o,B);return O.name=U?"Aaron 228 / inner gold canopy":"Aaron 228 / grounded gold canopy",O.visible=!1,O.frustumCulled=!1,O.renderOrder=3+U*.1,O.raycast=()=>{},O.userData.nonSolid=!0,r.add(O),O},l=c(0),u=c(1),h=Br(),f=Br(),d=Br(),g=Br(),y=new Lt,m=null,p=null,M=null,v=null,x=-1/0,T=-1/0,A=null,b=0,I=!1,S=0,_=-1,E=new Map,R=[[.88,2.78,.9],[1.04,2.84,1.03],[.79,2.39,.79],[.99,2.81,.97],[.91,2.73,.93]];function L(U){let q=E.get(U);return q||(q=Br(...R[t.indexOf(U)]||[.94,2.8,.94]),E.set(U,q)),q}let D=()=>{m=null,r.visible=!1,l.visible=u.visible=!1};function V(){p=v=M=A=null,x=T=-1/0,b=0,I=!1,_=-1,E.clear(),D()}function G(U,q,B,O){if(!U?.hp||!U.root||B<.002||q<.002){D();return}m=U;let Z=E.get(U)||L(U);U.root.getWorldPosition(g),g.y=e(g.x,g.z)+.028;for(let F of[l,u]){F.position.copy(g),F.scale.copy(Z).multiplyScalar(F===u?.963:1),F.visible=F===l||!n||B>.62;let te=F.material.uniforms;te.strength.value=B,te.opening.value=q,te.beat.value=s?0:.5+.5*Math.sin(O*4.2),te.hitAge.value=A===U?Math.max(0,O-T):9,te.strike.value.copy(d.lengthSq()>.1?d:Br(0,.4,1))}r.visible=!0}function Y(U,q){M=U?.hp&&q>.001?{unit:U,open:q}:null,!p&&!I&&(M?G(U,q+.039,.78*q,S):D())}function j(){M=null,!p&&!I&&D()}function K(U,q){let B=q.clock;if(U.type==="wave"||U.type==="end"){V(),_=q.wave;return}U.type==="protection"&&U.unit?.hp&&(p=U.unit,v=q.ward,x=B,T=-1/0,A=null,I=!1,L(p)),U.type==="personalGuard"&&U.unit?.hp&&U.absorbed>0&&(A=U.unit,b=U.absorbed,T=B,I=!q.ward||q.ward.unit!==U.unit,d.set(0,.4,1)),U.type==="enemyHit215"&&U.unit===A&&B===T&&U.attacker?.root&&(U.attacker.root.getWorldPosition(f),U.unit.root.getWorldPosition(h),d.copy(f).sub(h),d.y=0,d.lengthSq()>1e-5&&d.normalize(),d.y=.39)}function re(U){if(S=U.clock,_>=0&&U.wave!==_||U.phase==="won"||U.phase==="lost"){V(),_=U.wave;return}_=U.wave;let q=U.ward?.unit?.hp>0&&U.ward.amount>0&&U.ward.hits>0?U.ward.unit:null;if(q&&(v!==U.ward||p!==q)&&(p=q,v=U.ward,x=S,T=-1/0,A=null,I=!1,L(p)),q){let B=.62+.38*A0(U.ward.amount/24);G(q,1.05,B,S);return}if(I&&A?.hp&&S-T<.29){p=null,G(A,1.06,(1-Ub(S-T,.055,.29))*.77,S);return}p=null,v=null,I=!1,M?.unit?.hp?G(M.unit,M.open+.039,.78*M.open,S):D()}let ee=()=>{V(),r.removeFromParent(),o.dispose(),l.material.dispose(),u.material.dispose()};return V(),{group:r,outer:l,inner:u,previewAt:Y,clearPreview:j,event:K,update:re,clear:V,dispose:ee,recipient:()=>m,shielded:()=>p,absorption:()=>({unit:A,at:T,amount:b,broken:I})}}var qn=(...i)=>new ne(...i),kr=qn(0,1,0),Ob=qn(0,0,1),zb=i=>Math.max(0,Math.min(1,i)),Vr=(i,e,t)=>{let n=zb((i-e)/(t-e));return n*n*(3-2*n)},Ha=Math.PI,E0=2*Ha;function R0(i){let e=[],t=[],n=[],s=new Ue,r=6,o=6;for(let c=0;c<=r;c++)for(let l=0;l<=o;l++){let u=c/r,h=l/o*2-1,f=Math.sin(Ha*Math.pow(u,.83)),d=(i?.6:.31)*Math.pow(Math.max(0,f),i?.7:.96),g=i?.09*u+.25*h*h*f+.1*Math.pow(u,3):.11*f*(1-Math.abs(h))+.07*Math.sin(u*Ha*.8)+.12*u*u;if(e.push(h*d,u,g),i?(s.set(16772834).lerp(new Ue(15116459),.31*Math.pow(Math.abs(h),3)*Math.sin(Ha*u)+.25*(1-u)**3),s.lerp(new Ue(16777191),.2*Math.sin(u*Ha))):s.set(7509584).lerp(new Ue(12044151),.42*(1-Math.abs(h))+.15*u),t.push(s.r,s.g,s.b),c<r&&l<o){let y=c*(o+1)+l;n.push(y,y+1,y+o+1,y+o+1,y+1,y+o+2)}}let a=new lt;return a.setAttribute("position",new Qe(e,3)),a.setAttribute("color",new Qe(t,3)),a.setIndex(n),a.computeVertexNormals(),a}function C0(i,e,{compact:t=!1}={}){let n=new mt;n.name="Aaron 228 / physical almond branches",i.add(n);let s=[],r=O=>(s.push(O),O),o=O=>r(new kt({roughness:.86,metalness:0,...O})),a=(O,Z,F,te)=>{let X=new Bt(r(Z),F,te);return X.name=O,X.count=0,X.visible=!1,X.frustumCulled=!1,X.instanceMatrix.setUsage(Dt),X.userData.nonSolid=!0,n.add(X),X},c=e.map((O,Z)=>({start:O.clone(),bend:qn((Z%2?-1:1)*(.065+.014*Z),.085,Z%2?.046:-.057),end:qn((Z%2?-1:1)*(.16+.019*Z),.18+Z%3*.06,Z%2?.135:-.128),delay:Z*.028}));c.push({start:e[2].clone().add(qn(.025,-.11,.018)),bend:qn(.1,.09,.11),end:qn(.2,.25,.19),delay:.1},{start:e[1].clone().add(qn(-.023,-.078,0)),bend:qn(.055,.09,-.1),end:qn(.16,.1,-.23),delay:.13});let l=new Lt;for(let O of c)l.expandByPoint(O.start),l.expandByPoint(O.start.clone().add(O.bend)),l.expandByPoint(O.start.clone().add(O.end));l.expandByScalar(.16);let u=c.length,h=a("Aaron 228 / growing twig segments",new mn(.71,1,1,7,1),o({color:7362109}),u*3),f=a("Aaron 228 / swelling almond buds",new Fn(1,9,6),o({color:13216396}),u),d=a("Aaron 228 / five folded petals",R0(!0),o({color:16777215,vertexColors:!0,side:at}),u*5),g=a("Aaron 228 / veined green leaf pairs",R0(!1),o({color:16777215,vertexColors:!0,side:at}),u*3),y=a("Aaron 228 / pale floral stamens",new Fn(1,6,4),o({color:13214796}),u*(t?7:10)),m=a("Aaron 228 / three developing almonds",new Fn(1,9,6),o({color:16777215}),u),p=[h,f,d,g,y,m],M=new yt,v=new xt,x=qn(),T=qn(),A=qn(),b=qn(),I=qn(),S=qn(),_=qn(),E=qn(),R=qn(),L=new Ue(16777215),D=new Ue(12098150),V=new Ue(9547364),G=new Ue,Y=0,j=0,K=(O,Z,F)=>F.copy(O.start).addScaledVector(O.bend,2*Z*(1-Z)).addScaledVector(O.end,Z*Z);function re(O,Z,F,te,X){M.position.copy(F),M.quaternion.copy(te),M.scale.copy(X),M.updateMatrix(),O.setMatrixAt(Z,M.matrix)}function ee(O,Z){O.visible=Z>0,O.count=Z,Z&&(O.instanceMatrix.needsUpdate=!0)}function U(){for(let O of p)ee(O,0);n.visible=!1,Y=j=0}function q(O){let Z=1-Vr(O,1.97,2.34),F=0,te=0,X=0,ue=0,ce=0,z=0;if(n.visible=Z>.001,!n.visible){U();return}for(let Q=0;Q<c.length;Q++){let w=c[Q],ae=Vr(O,.25+w.delay,.85+w.delay*.5)*Z;if(ae<.003)continue;for(let ge=0;ge<3;ge++){K(w,ae*ge/3,T),K(w,ae*(ge+1)/3,A),_.subVectors(A,T);let N=_.length(),C=(1-ge*.24)*(.014+Q%3*.0015);N>3e-4&&(x.copy(T).lerp(A,.5),v.setFromUnitVectors(kr,_.normalize()),re(h,F++,x,v,S.set(C,N+.001,C)))}let se=Vr(O,.35+w.delay,.78+w.delay*.4)*Z,$=Vr(O,.72+w.delay,1.38+w.delay*.4)*Z,oe=Vr(O,.48+w.delay,1.1+w.delay*.5)*Z;if(K(w,ae,b),R.copy(w.end).normalize(),R.y+=.38,R.normalize(),E.crossVectors(R,Ob).normalize(),E.lengthSq()<.1&&E.set(1,0,0),se>.003&&re(f,te++,b,v.setFromUnitVectors(kr,R),S.set(.026,.038,.024).multiplyScalar(se*(1-.54*$))),$>.002){for(let ge=0;ge<5;ge++){let N=ge*E0/5+.47*Q;_.crossVectors(R,E).multiplyScalar(Math.sin(N)).addScaledVector(E,Math.cos(N)).multiplyScalar(.84).addScaledVector(R,1-.67*$).normalize(),v.setFromUnitVectors(kr,_),x.copy(b).addScaledVector(R,.01).addScaledVector(_,.01*$),re(d,X++,x,v,S.set(1.02,.92,1).multiplyScalar((.128+.013*(Q%3))*$))}re(y,ce++,x.copy(b).addScaledVector(R,.023*$),v.setFromUnitVectors(kr,R),S.set(.025,.022,.024).multiplyScalar($));for(let ge=0;ge<(t?6:9);ge++){let N=ge*E0/(t?6:9);_.crossVectors(R,E).multiplyScalar(Math.sin(N)).addScaledVector(E,Math.cos(N)),x.copy(b).addScaledVector(R,.038*$).addScaledVector(_,.019*$),re(y,ce++,x,v,S.set(.009,.015,.009).multiplyScalar($))}}if(oe>.002)for(let ge=0;ge<3;ge++){K(w,ae*(.36+.21*ge),x);let N=.9+ge*2.2+Q*.61;_.set(Math.sin(N),.24+.16*Math.cos(N),Math.cos(N)).normalize(),v.setFromUnitVectors(kr,_),re(g,ue++,x,v,S.set(1,1,1).multiplyScalar((.105+.018*(ge%2))*oe))}let pe=Vr(O,.98+w.delay,1.58+w.delay*.2)*Z;Q%2===0&&pe>.002&&(K(w,ae*.79,x).addScaledVector(kr,-.042*pe),v.setFromUnitVectors(kr,_.set(.26,-1,.2).normalize()),re(m,z,x,v,S.set(.045,.072,.04).multiplyScalar(pe)),m.setColorAt(z++,G.copy(V).lerp(D,Vr(O,1.37,1.83)*.64)))}m.instanceColor&&(m.instanceColor.needsUpdate=!0);for(let[Q,w]of p.entries())ee(w,[F,te,X,ue,ce,z][Q]);Y=O,j=te}U();function B(){U(),n.removeFromParent(),p.forEach(O=>O.dispose()),s.forEach(O=>O.dispose())}return{group:n,bounds228:l,wood:h,bud:f,petals:d,leaves:g,centers:y,fruits:m,frame:q,clear:U,dispose:B,sites:c,stats:()=>({time:Y,buds:j})}}var _n=(...i)=>new ne(...i),Fl=_n(0,1,0),P0=_n(1,0,0),I0=i=>Math.max(0,Math.min(1,i)),Hr=(i,e,t)=>{let n=I0((i-e)/(t-e));return n*n*(3-2*n)},rd=Math.PI*2,Bb=[14330712,16574127,8306037,15069101,16112864,16774619].map(i=>new Ue(i));function L0(i,e,{compact:t=!1,reduced:n=!1}={}){let s=t?7008:9936,r=new lt,o=new Float32Array(s*3),a=new Float32Array(s*4),c=new gt(o,3).setUsage(Dt),l=new gt(a,4).setUsage(Dt);r.setAttribute("position",c),r.setAttribute("color",l),r.setDrawRange(0,0);let u=new Tt({vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1,side:at,forceSinglePass:!0}),h=new ct(r,u);h.name="Aaron 228 / living ribbons and almond petals",h.frustumCulled=!1,h.visible=!1,h.renderOrder=5,h.raycast=()=>{},h.userData.nonSolid=!0,i.add(h);let f=0,d=0,g=[],y=!1,m=_n(),p=[],M=_n(),v=_n(),x=_n(),T=_n(),A=_n(),b=_n(),I=_n(),S=_n(),_=_n(),E=_n(),R=_n(),L=_n(),D=_n(),V=_n(),G=_n(),Y=_n(),j=_n(),K=_n(),re=_n(),ee=_n(0,1,0);function U(ce,z,Q){if(f>=s)return;ce.toArray(o,f*3);let w=f++*4,ae=Bb[z];a[w]=ae.r,a[w+1]=ae.g,a[w+2]=ae.b,a[w+3]=I0(Q)}function q(ce,z,Q,w,ae,se,$){U(ce,ae,se),U(z,ae,se),U(Q,ae,$),U(ce,ae,se),U(Q,ae,$),U(w,ae,$)}function B(ce,z,Q,w,ae,se,$){S.copy(ce).addScaledVector(Q,w),_.copy(ce).addScaledVector(Q,-w),E.copy(z).addScaledVector(Q,w*.82),R.copy(z).addScaledVector(Q,-w*.82),q(S,ce,z,E,ae,se*.13,$*.09),q(ce,_,R,z,ae,se*.13,$*.09),S.copy(ce).addScaledVector(Q,w*.25),_.copy(ce).addScaledVector(Q,-w*.25),E.copy(z).addScaledVector(Q,w*.19),R.copy(z).addScaledVector(Q,-w*.19),q(S,_,R,E,ae===2?3:1,se*.89,$*.88)}function O(ce,z,Q,w){L.copy(ce).addScaledVector(x,-z*.42),D.copy(ce).addScaledVector(ee,z*.76),V.copy(ce).addScaledVector(x,z*.46),G.copy(ce).addScaledVector(ee,-z*.52),U(L,Q,w*.48),U(D,Q,w),U(ce,5,w),U(D,Q,w),U(V,Q,w*.48),U(ce,5,w),U(V,Q,w*.5),U(G,Q,w*.5),U(ce,5,w),U(G,Q,w*.5),U(L,Q,w*.48),U(ce,5,w)}function Z(ce,z,Q,w,ae,se){let $=w?.bend??0,oe=w?.height??.4,pe=Math.sin(Math.PI*ce);se.copy(M).lerp(v,ce);let ge=Math.sin((ce*2.1+Q*.69)*rd+.7*z-ae*1.9);return se.addScaledVector(Fl,pe*(oe+.14*(Q-1)+.07*ge)),se.addScaledVector(x,pe*($+.18*ge+(Q-1)*.11)),se}function F(ce,z,Q,w,ae,se,$){let oe=t?18:24;for(let pe=0;pe<oe;pe++){if($&&pe%4===3)continue;let ge=pe*rd/oe+$*.37,N=(pe+1)*rd/oe+$*.37;L.set(ce.x+Math.cos(ge)*(Q-w),0,ce.z+Math.sin(ge)*(Q-w)),D.set(ce.x+Math.cos(ge)*Q,0,ce.z+Math.sin(ge)*Q),V.set(ce.x+Math.cos(N)*Q,0,ce.z+Math.sin(N)*Q),G.set(ce.x+Math.cos(N)*(Q-w),0,ce.z+Math.sin(N)*(Q-w));for(let C of[L,D,V,G])C.y=e(C.x,C.z)+.035+$*.008;q(L,D,V,G,ae,se*.8,se*.85)}}function te(){f=0,r.setDrawRange(0,0),h.visible=!1,g=[],p=[],m.set(0,0,0)}function X(ce,z,{source:Q,other:w,patient:ae}){if(y)return;f=0,g=[],p=[],m.copy(Q);let se=z.beneficiaries.filter(C=>C?.hp>0),$=z.kind===2,oe=z.kind===1,pe=$?.68:oe?.3:.18,ge=1-Hr(ce,z.contact+.035,z.contact+($?.45:oe?.35:.28)),N=Hr(ce,pe,pe+.13);for(let C of se){let W=z.beneficiaries.indexOf(C),he=ae(C),de=z.routes[W],le=Hr(ce,pe,z.contact),_e={unit:C,dst:he.clone(),from:Q.clone(),head:null};g.push(_e);for(let ve=0;ve<(n?1:oe?2:3);ve++){M.copy(oe&&ve===1&&w?w:Q),v.copy(he);let Ie=_n().subVectors(v,M);x.copy(Ie).setY(0),x.lengthSq()<.001?x.copy(P0):x.normalize().cross(Fl);let qe=Hr(ce,pe+ve*.055,z.contact),Ce=Math.max(0,qe-($?.54:.62));if(ve===0&&(_e.head=Z(qe,W,ve,de,ce,_n())),qe>0&&ge>.003){let De=t?9:13;for(let je=0;je<De;je++){let Je=st.lerp(Ce,qe,je/De),ze=st.lerp(Ce,qe,(je+1)/De),me=Z(Je,W,ve,de,ce,T),we=Z(ze,W,ve,de,ce,A),Le=1-je/De;if(re.subVectors(we,me),re.lengthSq()<1e-6)continue;re.normalize(),b.crossVectors(re,Fl).normalize(),b.lengthSq()<.1&&b.copy(P0),I.crossVectors(b,re).normalize();let fe=(.34+.65*Math.sin(Math.PI*(je+.35)/De))*ge*N,Ne=(ve===0?.079:.05)*(1-.38*Le);B(me,we,b,Ne,$?2:0,fe,fe*.94),B(me,we,I,Ne*.63,$?2:0,fe*.61,fe*.57)}}}if(le>=.9999&&p.push(C),C.root.getWorldPosition(Y),!oe&&ce>=z.contact-.055&&ce<z.contact+($?.56:.34)){let ve=Hr(ce,z.contact-.055,z.contact+.22),Ie=(1-Hr(ce,z.contact+.15,z.contact+($?.56:.34)))*Hr(ce,z.contact-.055,z.contact+.015);if(F(Y,ce,($?.35:.26)+ve*($?.38:.2),$?.045:.032,$?3:1,Ie*.83,0),$&&F(Y,ce,.27+ve*.27,.027,2,Ie*.53,1),$&&!n)for(let qe=0;qe<(t?4:7);qe++){let Ce=qe*1.83+W*.79,De=(ce-z.contact+.055)/(.4+.045*(qe%3));De<0||De>=1||(K.copy(he),K.x+=Math.cos(Ce)*(.18+.3*De),K.z+=Math.sin(Ce)*(.15+.23*De),K.y+=.45+.16*Math.sin(Ce)-.38*De*De,x.set(Math.cos(Ce+ce*2),.13,Math.sin(Ce+ce*2)).normalize(),ee.set(-x.x*.21,1,-x.z*.21).normalize(),O(K,.073+.021*(qe%3),qe%2?4:5,(1-De)*Ie*.72))}}}if($&&!n)for(let C=0;C<(t?9:15);C++){let W=(ce-.91-.055*C)/(.88+.12*(C%4));if(W<0||W>1)continue;let he=C*2.399966,de=.19+.32*W,le=W*W*.65;K.copy(m).addScaledVector(Fl,.14+.08*(C%3)-le),K.x+=Math.cos(he+W*.7)*de,K.z+=Math.sin(he+W*.7)*de,K.y=Math.max(e(K.x,K.z)+.035,K.y),x.set(Math.cos(he+ce*3),.26,Math.sin(he+ce*3)).normalize(),ee.set(.12,1,.09).normalize(),O(K,.083+.025*(C%4),4,Math.sin(Math.PI*W)*.94)}h.visible=f>0,r.setDrawRange(0,f),c.needsUpdate=l.needsUpdate=!0,d=Math.max(d,f)}function ue(){y||(y=!0,te(),h.removeFromParent(),r.dispose(),u.dispose())}return{mesh:h,frame:X,clear:te,dispose:ue,targets:()=>g.map(ce=>({...ce})),arrivals:()=>p.slice(),stats:()=>({peak:d,capacity:s})}}var kb=2.39,od=Object.freeze([.75,1.1,1.55]),ad=Object.freeze([1.45,1.9,2.38]),Pt=(i=0,e=0,t=0)=>new ne(i,e,t),Pn=()=>new xt,bn=Pt(0,1,0),Vb=2*Math.PI,Ga=i=>Math.min(1,Math.max(0,i)),U0=i=>(i=Ga(i),i*i*(3-2*i)),zt=(i,e,t)=>U0((i-e)/(t-e)),Ut=i=>i.getWorldPosition(Pt()),D0=i=>i.toLowerCase().replace(/[^a-z0-9]/g,"").replace(/^.*(?:mixamorig\d*|armature|bip01)/,""),Vo=i=>{let e=Pt(Math.sin(i),0,Math.cos(i));return[e,e.clone().cross(bn)]},Hb=(i,e,t,n,s,r,o=1)=>i.clone().addScaledVector(e,n*o).addScaledVector(bn,s*o).addScaledVector(t,r*o),Gb=Pn().setFromAxisAngle(Pt(1,0,0),-Math.PI/2),ns=[Pt(-.12,.66,.035),Pt(.114,.78,-.02),Pt(-.043,.94,.01),Pt(.17,.88,.01)];function Wb(){let i=[],e=(r,o,a,c)=>{let l=o.clone().sub(r),u=new mn(c,a,l.length(),7,1);u.applyQuaternion(Pn().setFromUnitVectors(bn,l.normalize())),u.translate(...r.clone().add(o).multiplyScalar(.5).toArray()),i.push(u)},t=[Pt(.018,-.99,.02),Pt(-.015,-.69,-.012),Pt(-.009,-.28,.006),Pt(0,0,0),Pt(-.017,.31,.012),Pt(.015,.52,-.014),Pt(.021,.67,.002),ns[2]],n=[.028,.033,.035,.039,.033,.037,.029,.015];for(let r=0;r<t.length-1;r++)e(t[r],t[r+1],n[r],n[r+1]);e(t[5],ns[0],.022,.01),e(t[6],ns[1],.018,.01),e(ns[1],ns[3],.013,.007);let s=mi(i);return i.forEach(r=>r.dispose()),s}function N0(i,e,t,n=()=>0,{allies:s=[],presentation228:r=null}={}){if(!t?.scene||!e?.root)throw Error("Aaron requires his own skinned source GLB");let o=e.root,a=t.scene,c=new mt,l=[],u=new Map,h=o.position.clone(),f=xe=>u.get(D0(xe));a.traverse(xe=>{xe.isBone&&(l.push(xe),u.set(D0(xe.name),xe)),xe.isMesh&&(xe.castShadow=!0,xe.frustumCulled=!1)});let d=(xe,Fe)=>["Left","Right"].map(Ge=>xe.map(k=>f(Ge+k))),g=d(["Arm","ForeArm","Hand"]),y=d(["UpLeg","Leg","Foot"]),m=f("Head"),p=f("Hips"),M=f("Spine2")||f("Spine1"),v=f("Spine");if(![m,p,M,...g.flat(),...y.flat()].every(Boolean))throw Error("Aaron source lacks a poseable head and paired arm/leg joints");o.add(c),c.name="Aaron214 / grounded priest",c.add(a),o.updateMatrixWorld(!0);let x=new Lt().setFromObject(a,!0),T=x.max.y-x.min.y;if(!Number.isFinite(T)||T<.001)throw Error("Aaron source has no measurable skin");c.scale.setScalar(kb/T),o.updateMatrixWorld(!0);let A=new Lt().setFromObject(a,!0),b=Ut(p);c.position.add(Pt(h.x-b.x,h.y-A.min.y,h.z-b.z)),o.updateMatrixWorld(!0);let I=bn.clone().cross(Ut(g[1][0]).sub(Ut(g[0][0])).setY(0).normalize()),S=Math.atan2(I.x,I.z),_=c.position.clone(),E=l.map(xe=>[xe,xe.quaternion.clone()]);if(!o.getObjectByName("mixamorigSpine1")){let xe=new yt;xe.name="mixamorigSpine1",(f("Spine1")||M).add(xe)}let R=g[1][2],L=f("RightHandMiddle1")||f("RightHandIndex1"),D=()=>L?Ut(R).lerp(Ut(L),.68):Ut(R).addScaledVector(Ut(R).sub(Ut(g[1][1])).normalize(),.062);function V(xe,Fe,Ge){if(!xe||!Ge)return;let k=Pn().setFromAxisAngle(Fe,Ge).multiply(xe.getWorldQuaternion(Pn()));xe.quaternion.copy(xe.parent.getWorldQuaternion(Pn()).invert().multiply(k)),xe.updateWorldMatrix(!1,!0)}function G(xe,Fe,Ge){let k=Ut(xe),P=Ut(Fe).sub(k),H=Ge.clone().sub(k);if(P.lengthSq()<1e-13||H.lengthSq()<1e-13)return;let ie=Pn().setFromUnitVectors(P.normalize(),H.normalize()).multiply(xe.getWorldQuaternion(Pn()));xe.quaternion.copy(xe.parent.getWorldQuaternion(Pn()).invert().multiply(ie)),xe.updateWorldMatrix(!1,!0)}function Y([xe,Fe,Ge],k,P){let H=Ut(xe),ie=Ut(Fe),J=Ut(Ge),Me=H.distanceTo(ie),ye=ie.distanceTo(J),Ae=k.clone().sub(H),Re=st.clamp(Ae.length(),Math.abs(Me-ye)+1e-5,Me+ye-1e-5),Ee=Ae.normalize(),Oe=P.clone().sub(H);Oe.addScaledVector(Ee,-Ee.dot(Oe)),Oe.lengthSq()<1e-8&&Oe.copy(bn).addScaledVector(Ee,-Ee.y);let Te=(Me*Me-ye*ye+Re*Re)/(2*Re),Ve=Math.sqrt(Math.max(0,Me*Me-Te*Te));G(xe,Fe,H.clone().addScaledVector(Ee,Te).addScaledVector(Oe.normalize(),Ve)),G(Fe,Ge,H.addScaledVector(Ee,Re))}function j(xe){if(!L)return;let Fe=f("RightHandIndex1");if(!Fe)return;let Ge=Ut(L).sub(Ut(R)).normalize().cross(Ut(Fe).sub(Ut(L)).normalize()).normalize(),k=f("RightHandThumb1");k&&Ge.dot(Ut(k).sub(Ut(R)))<0&&Ge.negate();for(let P of["Thumb","Index","Middle","Ring","Pinky"])for(let H of[1,2]){let ie=f("RightHand"+P+H),J=f("RightHand"+P+(H+1));if(ie&&J){let Me=Ut(J).sub(Ut(ie)).normalize().cross(Ge);Me.lengthSq()>.01&&V(ie,Me.normalize(),.49*xe)}}}let K=new mt;K.name="Aaron214 / living ally support only",i.add(K);let re=[],ee=xe=>(re.push(xe),xe),U=new mt;U.name="Aaron214 / almond staff",K.add(U);let q=new ct(ee(Wb()),ee(new kt({color:7360826,roughness:.9})));q.castShadow=!0,U.add(q);let B=ee(new Fn(1,7,5)),O=ee(new Fn(1,8,4)),Z=ee(new Fn(1,7,4)),F=new Bt(B,ee(new kt({color:12829308,roughness:.72})),4),te=new Bt(O,ee(new kt({color:16771031,roughness:.87})),20),X=new Bt(Z,ee(new kt({color:7704922,roughness:.83})),8);for(let xe of[F,te,X])U.add(xe),xe.frustumCulled=!1,xe.instanceMatrix.setUsage(Dt);F.name="Aaron214 / four buds physically on twig tips",te.name="Aaron214 / five papery petals per almond blossom",X.name="Aaron214 / green growth";let ue=ee(new Wn(.86,1,24)),ce=ee(new Tt({color:10995584,transparent:!0,opacity:0,depthWrite:!1,side:at})),z=ee(new Tt({color:15388549,transparent:!0,opacity:0,depthWrite:!1,side:at})),Q=new Bt(ue,ce,5),w=new Bt(ee(new nr(1,0)),z,10);for(let xe of[Q,w])K.add(xe),xe.frustumCulled=!1,xe.instanceMatrix.setUsage(Dt);Q.name="Aaron214 / exact living recipient",w.name="Aaron214 / paired support lights";let ae=new Bt(ee(new Fn(1,8,5)),ee(new kt({color:11965009,roughness:.8})),4);ae.name="Aaron214 / four ripening almonds",U.add(ae);let se=ee(new Tt({color:15453329,transparent:!0,opacity:0,depthWrite:!1,blending:Tr})),$=new Bt(ee(new mn(1,1,1,5,1)),se,16),oe=ee(new Tt({color:15390880,transparent:!0,opacity:0,depthWrite:!1,side:at})),pe=new ct(ee(new Fn(1,16,9,0,Math.PI*1.5,.23,Math.PI-.42)),oe),ge=ee(new Tt({color:13428391,transparent:!0,opacity:0,depthWrite:!1,side:at})),N=new Bt(ee(new Wn(.79,1,16)),ge,10);pe.name="Aaron214 / shield on selected living ally only",$.name="Aaron214 / paired supportive light paths",N.name="Aaron214 / reciprocal travelling healing ripples";for(let xe of[ae,$,N])xe.frustumCulled=!1,xe.instanceMatrix.setUsage(Dt);K.add(pe,$,N);let C=new yt,W=(xe,Fe,Ge,k,P)=>{C.position.copy(Ge),C.quaternion.copy(k),C.scale.copy(P),C.updateMatrix(),xe.setMatrixAt(Fe,C.matrix)},he=[16765835,14993822,11193207],de=[15841398,15784874,16244908],le=Pt(.045,.994,-.04).normalize(),_e=Pn().setFromUnitVectors(bn,le),ve=new yt;ve.name="Aaron214 / real tip of the bare almond twig",ve.position.copy(ns[2]),U.add(ve);let Ie=Pt(.0015,-.84,.004),qe=Pt(0,-.99,0),Ce=new yt;Ce.position.copy(qe),U.add(Ce);let De=r?T0(i,n,s,r):null,je=r?C0(U,ns,r):null,Je=r?L0(i,n,r):null,ze=null,me=!1,we=!1,Le=null,fe=!1,Ne=[],Se=()=>{je?.clear(),Je?.clear(),De?.clearPreview();for(let xe of[F,te,X,ae,Q,w,$,N])xe.visible=!1,xe.count=0;pe.visible=!1,Ne=[]};function be(xe,Fe,Ge,k="idle",P=0){fe=!1;for(let[it,tt]of E)it.quaternion.copy(tt);let H=xe<0?1:od[xe],ie=xe<0?1:ad[xe],J=xe<0?0:zt(Fe,.04,H-.16)*(1-zt(Fe,H+.14,ie-.04)),Me=xe<0?0:zt(Fe,H-.22,H)*(1-zt(Fe,H+.14,ie-.04)),ye=xe<0?0:zt(Fe,.03,.29)*(1-zt(Fe,.3,H-.1)),Ae=1.58+(Ge?.yawOff??0)*J,[Re,Ee]=Vo(Ae);c.position.copy(_),c.rotation.set(0,Ae-S,0),o.updateMatrixWorld(!0);let Oe=y.map(it=>[Ut(it[2]),it[2].getWorldQuaternion(Pn())]),Te=k==="fallback",Ve=Te?Fe>.035&&Fe<.64?(Fe-.035)/.605:Fe>.88&&Fe<1.36?(Fe-.88)/.48:-1:-1,We=Ve<0?0:Math.sin(Math.PI*Ve),Ke=Ve<0?0:Ve*Math.PI,ot=k==="hurt"?Math.sin(Math.PI*Ga(P/.41))*(1-Ga(P/.41)):0,et=k==="ko"?U0(P/.65):0,Ye=Te?.19*We:0;c.position.y+=Ye-.028*ye-.15*et,c.position.addScaledVector(Re,.032*Me-.047*ot),o.updateMatrixWorld(!0),V(p,bn,-.11*ye+.09*J),V(v,Ee,.06*ye-.09*J+.31*ot+.52*et),V(M,bn,-.07*ye+.08*Me),V(m,Ee,.07*ye-.07*J+.12*et),y.forEach((it,tt)=>{let[vt,Ot]=Oe[tt];We&&(vt.addScaledVector(Re,(Fe>.88?-1:1)*(tt?.021:-.021)*We),vt.y+=Ye+(tt?.008:.003)*We),Y(it,vt,Ut(it[0]).addScaledVector(Re,.7).addScaledVector(Ee,tt?.1:-.1)),it[2].quaternion.copy(it[2].parent.getWorldQuaternion(Pn()).invert().multiply(Ot)),it[2].updateWorldMatrix(!1,!0)});for(let it=0;it<2;it++){let tt=g[it],vt=Ut(tt[0]),Ot=Ut(tt[1]),At=vt.distanceTo(Ot)+Ot.distanceTo(Ut(tt[2])),Kt=qt=>Hb(vt,Ee,Re,...qt,At),St=it?[.43,-.66,.31]:[-.17,-.76,.22],Yt=it?xe===1?[.43,.38,.39]:xe===2?[.42,-.37,.43]:[.41,-.64,.3]:xe===1?[-.44,.38,.42]:xe===2?[-.3,.12,.65]:[-.35,.04,.8],$t=Kt(St).lerp(Kt(Yt),J);if(Te){let qt=zt(Fe,.05,.36),An=zt(Fe,.48,.75),on=zt(Fe,.89,1.39);$t=Kt(St).lerp(Kt(it?[.59,-.16,.14]:[-.33,-.35,.34]),qt).lerp(Kt(it?[.31,-.25,.78]:[-.51,-.39,-.22]),An).lerp(Kt(St),on)}$t.addScaledVector(bn,.035*Me-.1*et),Y(tt,$t,Kt(it?[.87,-.37,-.23]:[-.87,-.38,-.13]))}return j(xe===1?1-J:1),{p:D(),up:J,arrival:Me}}function Be(xe){let Fe=zt(xe,.26,.79)*(1-zt(xe,1.98,2.33)),Ge=zt(xe,.74,1.46)*(1-zt(xe,1.98,2.33)),k=zt(xe,.5,1.13)*(1-zt(xe,1.98,2.33));F.visible=Fe>.001,te.visible=Ge>.001,X.visible=k>.001,F.count=4,te.count=20,X.count=8;for(let H=0;H<4;H++){let ie=ns[H];W(F,H,ie,Pn(),Pt(.026,.045,.027).multiplyScalar(Fe));for(let J=0;J<5;J++){let Me=J*Vb/5+.6*H,ye=Pt(Math.cos(Me),.32+.09*(H%2),Math.sin(Me)).normalize(),Ae=.044*Ge,Re=ie.clone().addScaledVector(ye,Ae);W(te,H*5+J,Re,Pn().setFromUnitVectors(bn,ye),Pt(.034,.055,.018).multiplyScalar(Ge))}for(let J=0;J<2;J++){let Me=H*1.6+Math.PI*J,ye=Pt(Math.cos(Me),-.3,Math.sin(Me)).normalize(),Ae=ie.clone().add(Pt(0,-.068,0)).addScaledVector(ye,.044*k);W(X,H*2+J,Ae,Pn().setFromUnitVectors(bn,ye),Pt(.026,.065,.014).multiplyScalar(k))}}let P=zt(xe,1.08,1.55)*(1-zt(xe,1.98,2.33));ae.visible=P>.001,ae.count=4;for(let H=0;H<4;H++){let ie=ns[H],J=Pt(-.016*(H%2?1:-1),-.073,.027);W(ae,H,ie.clone().add(J),Pn().setFromAxisAngle(Pt(0,0,1),.36*(H%2?1:-1)),Pt(.03,.049,.025).multiplyScalar(P))}for(let H of[F,te,X,ae])H.instanceMatrix.needsUpdate=!0}function Pe(xe){let Fe=xe.root.getObjectByName("mixamorigSpine1")||xe.root.getObjectByName("mixamorigSpine");return Fe?Ut(Fe):Ut(xe.root).addScaledVector(bn,.95)}let Xe=f("LeftHandMiddle1"),rt=()=>Xe?Ut(g[0][2]).lerp(Ut(Xe),.68):Ut(g[0][2]);function bt(xe,Fe,Ge,k,P,H){return xe.clone().lerp(Fe,Ge).addScaledVector(bn,Math.sin(Math.PI*Ge)*H).addScaledVector(k,P*Math.sin(Math.PI*Ge))}function ut(xe,Fe,Ge){let k=Fe.clone().sub(xe).setY(0),P=k.lengthSq()>.001?k.normalize().cross(bn):Pt(0,0,1),H=null,ie=s.filter(J=>J!==e&&J!==Ge&&J?.hp>0&&J.root).map(J=>Ut(J.root));for(let J of[.3,.79,1.37])for(let Me of[0,-.6,.6,-1,1]){let ye=9;for(let Re=1;Re<12;Re++){let Ee=bt(xe,Fe,Re/12,P,Me,J);for(let Oe of ie){let Te=st.clamp(Ee.y,Oe.y+.23,Oe.y+2.3);ye=Math.min(ye,Math.hypot(Ee.x-Oe.x,Ee.y-Te,Ee.z-Oe.z))}}let Ae=-9*Math.max(0,.57-ye)-J*.18-Math.abs(Me)*.19;(!H||Ae>H.score)&&(H={side:P,bend:Me,height:J,score:Ae})}return H}function Mt(xe,Fe){let Ge=Fe.contact,k=Fe.beneficiaries[0];if(!(k?.hp!==0&&k?.root)){pe.visible=$.visible=!1;return}let H=Pe(k),ie=k===e,J=Vo(1.58)[0],Me=J.clone().cross(bn),ye=zt(xe,.27,Ge),Ae=1-zt(xe,Ge+.13,Ge+.53);$.visible=ye>.002&&Ae>.002,$.count=16,se.opacity=.44*Ae*zt(xe,.26,.6);let Re=[rt(),D()];for(let Ee=0;Ee<2;Ee++){let Oe=Ee?1:-1,Te=H.clone().addScaledVector(Me,Oe*.3).addScaledVector(bn,.14).addScaledVector(J,.1),Ve=Fe.routes[0],We=Ke=>bt(Re[Ee],Te,Ke,Ve.side,(ie?.19:.11)*Oe+Ve.bend,Ve.height);for(let Ke=0;Ke<8;Ke++){let ot=ye*Ke/8,et=ye*(Ke+1)/8,Ye=We(ot),it=We(et),tt=it.clone().sub(Ye),vt=tt.length(),Ot=.018+.008*Math.sin(Ke*Math.PI/8);W($,Ee*8+Ke,Ye.add(it).multiplyScalar(.5),vt>1e-5?Pn().setFromUnitVectors(bn,tt.multiplyScalar(1/vt)):Pn(),Pt(Ot,Math.max(1e-5,vt),Ot))}}if($.instanceMatrix.needsUpdate=!0,pe.visible=xe>Ge-.12&&xe<Ge+.58,pe.visible){let Ee=zt(xe,Ge-.12,Ge),Oe=1-zt(xe,Ge+.25,Ge+.58);oe.opacity=.15*Ee*Oe,pe.position.copy(H).addScaledVector(bn,.04).addScaledVector(J,.12),pe.rotation.y=1.58,pe.scale.set(.6*Ee,.79*Ee,.51*Ee)}}function It(xe,Fe){let Ge=Ut(ve),k=Fe.beneficiaries.filter(ie=>ie.hp!==0),P=zt(xe,.75,Fe.contact),H=1-zt(xe,Fe.contact+.1,Fe.contact+.27);N.visible=xe>.75&&H>.002,N.count=k.length*2,ge.opacity=(.38+.27*P)*H,k.forEach((ie,J)=>{let Me=Pe(ie),ye=Fe.routes[Fe.beneficiaries.indexOf(ie)],Ae=Me.clone().sub(Ge),Re=Ae.lengthSq()>.001?Pn().setFromUnitVectors(Pt(0,0,1),Ae.normalize()):Pn();for(let Ee=0;Ee<2;Ee++){let Oe=Ee?zt(xe,.89,Fe.contact):P,Te=bt(Ge,Me,Oe,ye.side,ye.bend,ye.height),Ve=(.051+.079*Oe)*(Ee?.68:1);W(N,J*2+Ee,Te,Re,Pt(Ve,Ve,1))}}),N.instanceMatrix.needsUpdate=!0}function jt(xe,Fe){let Ge=Ga((xe-Fe.contact+.19)/.6),k=xe>Fe.contact-.19&&xe<Fe.contact+.43,P=Fe.beneficiaries.filter(J=>J.hp!==0);Q.visible=w.visible=k;let H=P.length;Q.count=H,w.count=2*H,ce.opacity=.66*Math.sin(Math.PI*Ge),z.opacity=.8*Math.sin(Math.PI*Ge);let ie=(Fe.kind===1?.52:.43)+.27*Ge;for(let J=0;J<H;J++){let Me=P[J],ye=Ut(Me.root);ye.y=n(ye.x,ye.z)+.034,W(Q,J,ye,Gb,Pt(ie,ie,1));let Ae=Pe(Me);for(let Re=0;Re<2;Re++){let Ee=Re?1:-1,Oe=Ae.clone().add(Pt(Ee*(.19-.06*Ge),-.19+.31*Ge,Re?.05:-.05));W(w,J*2+Re,Oe,Pn().setFromAxisAngle(bn,(Ge+Re)*Math.PI),Pt(.026,.072,.026).multiplyScalar(.5+.5*Math.sin(Math.PI*Ge)))}}Q.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0}function sn(xe){U.position.copy(xe),U.quaternion.copy(_e)}function hn(xe=0){if(!(me||ze)){if(we=!1,Le||(be(-1,0,null),Le={r:l.map(Fe=>[Fe,Fe.quaternion.clone()]),p:c.position.clone(),q:c.quaternion.clone(),ch:M.quaternion.clone(),h:m.quaternion.clone()}),!fe){for(let[Fe,Ge]of Le.r)Fe.quaternion.copy(Ge);c.position.copy(Le.p),c.quaternion.copy(Le.q),fe=!0}M.quaternion.copy(Le.ch),M.rotateX(.009*Math.sin(xe*1.9)),m.quaternion.copy(Le.h),m.rotateZ(.01*Math.sin(xe*1.03)),U.visible=!0,sn(D())}}function fn(xe,Fe=!1){if(me||!ze)return;let Ge=ze,k=Ge.kind;if(xe=Fe?Ge.contact:st.clamp(xe,0,Ge.dur),Ge.fallback){Wt(xe,Ge);return}let P=be(k,xe,Ge);if(U.visible=!0,k===1){let H=zt(xe,0,.26)*(1-zt(xe,Ge.dur-.32,Ge.dur-.025)),ie=zt(xe,.03,.33)*(1-zt(xe,Ge.dur-.39,Ge.dur-.04));U.quaternion.copy(_e).slerp(Ge.plantQ,ie);let J=Ge.plantFoot.clone().sub(qe.clone().applyQuaternion(U.quaternion));U.position.copy(P.p).lerp(J,H)}else sn(P.p);if(Je){let H=Ge.beneficiaries[0];if(k===1&&!r.teamWard&&De.previewAt(H,zt(xe,.65,Ge.contact)),k===2&&je.frame(xe),Je.frame(xe,Ge,{source:k===2?Ut(ve):rt(),other:k===1?D():null,patient:Pe}),Ne=[],Math.abs(xe-Ge.contact)<1e-5){for(let ie of Ge.beneficiaries)if(ie.hp>0){let J=Ut(ie.root);J.y=n(J.x,J.z)+.034,Ne.push(J)}}return}if(k===2?(Be(xe),It(xe,Ge)):k===1&&Mt(xe,Ge),jt(xe,Ge),Ne=[],Math.abs(xe-Ge.contact)<1e-5){let H=new ft;for(let ie=0;ie<Q.count;ie++)Q.getMatrixAt(ie,H),Ne.push(Pt().setFromMatrixPosition(H))}}function rn(xe,Fe=[]){if(me||!xe?.root||s.some(ye=>ye!==e&&ye?.hp>0))return null;gn();let Ge=xe.plantImpact223?.(Pt())??Ut(xe.root).add(Pt(0,xe.castHeight??1,0)),k=Ge.clone().sub(h),P=Math.atan2(k.x,k.z),H=Fe.filter(ye=>ye!==xe&&ye.hp>0&&ye.root).map(ye=>Ut(ye.root)),ie=ns[2].distanceTo(Ie),J={kind:0,fallback:!0,enemy:xe,aim:Ge,dur:ad[0],contact:od[0],beneficiaries:[],stop:h.clone(),side:Pt(),bend:0,yawOff:0,cut:bn.clone()},Me=-1e9;for(let ye of[0,-.42,.42,-.85,.85,-1.24,1.24,-1.56,1.56]){let Ae=P+ye,Re=Vo(Ae)[0],Ee=Math.atan2(Math.sin(Ae-1.58),Math.cos(Ae-1.58)),Oe=be(0,.75,{yawOff:Ee},"fallback").p.sub(h),Te=h.clone(),Ve=h.y;for(let ot=0;ot<9;ot++){let et=Ge.y-Ve-Oe.y,Ye=Math.sqrt(Math.max(.006,ie*ie-et*et));Te.copy(Ge).sub(Oe).addScaledVector(Re,-Ye),Ve=h.y+n(Te.x,Te.z)-n(h.x,h.z),Te.y=Ve}let We=Te.clone().sub(h).setY(0).normalize().cross(bn),Ke=Ge.clone().sub(Te.clone().add(Oe)).normalize();for(let ot of[0,-.52,.52,-1,1,-1.55,1.55,-2.1,2.1]){let et=9;for(let it=0;it<=20;it++){let tt=it/20,vt=h.clone().lerp(Te,tt).addScaledVector(We,Math.sin(Math.PI*tt)*ot);for(let Ot of H)et=Math.min(et,Math.hypot(vt.x-Ot.x,vt.z-Ot.z))}for(let it=0;it<=10;it++){let tt=Te.clone().lerp(Ge,it/10);for(let vt of H)et=Math.min(et,Math.hypot(tt.x-vt.x,tt.z-vt.z))}let Ye=27*Math.min(0,et-1.65)-.39*Math.abs(ye)-.33*Math.abs(ot);Ye>Me&&(Me=Ye,Object.assign(J,{yawOff:Ee,stop:Te.clone(),cut:Ke.clone(),side:We.clone(),bend:ot,otherGap:et}))}}if(xe.boss224){let ye=be(0,J.contact,J,"fallback").p.sub(h),Ae=Vo(1.58+J.yawOff)[0];J.track224=()=>{xe.plantImpact223(J.aim).addScaledVector(J.cut,.004);let Re=h.y;for(let Ee=0;Ee<7;Ee++){let Oe=J.aim.y-Re-ye.y,Te=Math.sqrt(Math.max(.006,ie*ie-Oe*Oe));J.stop.copy(J.aim).sub(ye).addScaledVector(Ae,-Te),Re=h.y+n(J.stop.x,J.stop.z)-n(h.x,h.z),J.stop.y=Re}J.cut.copy(J.aim).sub(J.stop.clone().add(ye)).normalize()}}return ze=J,fn(0),ze}function Wt(xe,Fe){Fe.track224&&xe>=Fe.contact-.22&&(Fe.track224(),xe>=Fe.contact&&(Fe.track224=null));let Ge=zt(xe,.035,.64)*(1-zt(xe,.88,1.36)),k=h.clone().lerp(Fe.stop,Ge).addScaledVector(Fe.side,Math.sin(Math.PI*Ge)*Fe.bend);k.y=h.y+n(k.x,k.z)-n(h.x,h.z),o.position.copy(k);let P=be(0,xe,Fe,"fallback"),H=zt(xe,.01,.2)*(1-zt(xe,1.18,1.41)),ie=Ie.clone().multiplyScalar(H),J=ns[2].clone().sub(ie).normalize(),Me=J.clone().applyQuaternion(_e),[ye,Ae]=Vo(1.58+Fe.yawOff),Re=Pt().addScaledVector(bn,.85).addScaledVector(Ae,.38).addScaledVector(ye,-.23).normalize(),Ee=zt(xe,.04,.36),Oe=zt(xe,.46,.75),Te=zt(xe,.81,.99),Ve=Me.lerp(Re,Ee).normalize().lerp(Fe.cut,Oe).normalize().lerp(bn,Te).normalize().lerp(J.clone().applyQuaternion(_e),zt(xe,1.28,1.44)).normalize();U.visible=!0,U.quaternion.setFromUnitVectors(J,Ve),U.position.copy(P.p).sub(ie.applyQuaternion(U.quaternion)),U.updateWorldMatrix(!1,!0),Ne=[];let We=xe>=Fe.contact&&xe<Fe.contact+.14;if(Q.visible=We,Q.count=We?1:0,w.visible=!1,w.count=0,ce.color.setHex(15849377),ce.opacity=We?.59*(1-zt(xe,Fe.contact,Fe.contact+.14)):0,We){let Ke=Ga((xe-Fe.contact)/.14);W(Q,0,Fe.aim,Pn().setFromUnitVectors(Pt(0,0,1),Fe.cut),Pt(.1+.14*Ke,.1+.14*Ke,1)),Q.instanceMatrix.needsUpdate=!0}Math.abs(xe-Fe.contact)<1e-5&&(Ne=[Ut(ve)])}function Cn(xe,Fe,Ge=s){if(me||!Number.isInteger(xe)||xe<0||xe>2)return null;gn();let k=Ge.filter(Te=>Te?.root&&Te.hp!==0).slice(0,5);if(!k.length)return null;let P=k.includes(Fe)?Fe:k.reduce((Te,Ve)=>Ve.hp/(Ve.max||100)<Te.hp/(Te.max||100)?Ve:Te),H=Ut(P.root),ie=H.sub(h),J=ie.lengthSq()>.001?Math.atan2(ie.x,ie.z):1.58,Me=Math.atan2(Math.sin(J-1.58),Math.cos(J-1.58)),ye=D(),Ae=qe.clone().applyQuaternion(_e).add(ye);ye.y+=n(Ae.x,Ae.z)+.002-Ae.y,ze={kind:xe,ally:P,beneficiaries:xe===2||xe===1&&r?.teamWard?k:[P],yawOff:st.clamp(Me,-.88,.88)*(xe===0?1:.36),plant:ye,contact:od[xe],dur:ad[xe]};let[Re,Ee]=Vo(1.58);ze.plantFoot=ye.clone().add(qe.clone().applyQuaternion(_e)),ze.plantQ=Pn().setFromUnitVectors(bn,Pt().addScaledVector(bn,.82).addScaledVector(Re,-.49).addScaledVector(Ee,.31).normalize());let Oe=xe===2?Ut(ve):D();return ze.routes=ze.beneficiaries.map(Te=>ut(Oe,Pe(Te),Te)),ce.color.setHex(he[xe]),z.color.setHex(de[xe]),fn(0),ze}function gn(){me||(ze=null,Se(),o.position.copy(h),fe=!1,hn(0))}function ci(xe){if(!me&&!ze&&xe>=0&&xe<.41){let Fe=be(-1,0,null,"hurt",xe);U.visible=!0,sn(Fe.p)}}function Jt(xe,Fe){if(!me&&!ze){if(xe){hn(Fe);return}if(Fe>=.72&&we)return;let Ge=be(-1,0,null,"ko",Fe);sn(Ge.p),U.visible=Fe<.7,Fe>=.72&&(we=!0)}}function Ti(){if(!me){gn(),me=!0,De?.dispose(),je?.dispose(),Je?.dispose(),K.removeFromParent(),c.removeFromParent();for(let xe of[F,te,X,ae,Q,w,$,N])xe.dispose();re.forEach(xe=>xe.dispose())}}return gn(),{...De?{presentation228:{gold:De,branch:je,light:Je}}:{},begin:Cn,beginFallback:rn,frame:fn,finish:gn,reset:gn,idle:hn,react:ci,terminal:Jt,dispose:Ti,rig:a,mount:c,head:m,hand:R,palm:D,staff:U,staffFoot:Ce,staffContact:ve,fallbackImpactPoint:()=>ze?.fallback?Ut(ve):null,buds:F,flowers:te,leaves:X,fruit:ae,rings:Q,signs:w,shield:pe,supportBeams:$,healWaves:N,chestPoint:Pe,effects:K,active:()=>ze,impactPoint:()=>Ne[0]?.clone()||null,impactPoints:()=>Ne.map(xe=>xe.clone()),recipients:()=>ze?.beneficiaries.slice()||[]}}var qb=[[0,0],[.015,.095],[.085,.255],[.23,.43],[.31,.61],[.29,.76],[.1,.89],[-.22,.985],[-.49,1.055],[-.68,1.064],[-.77,1.005],[-.75,.936],[-.61,.861],[-.37,.784],[-.055,.746],[.32,.728],[.75,.681],[1.17,.617],[1.51,.518],[1.78,.369],[1.97,.18],[2.05,0]],Xb=[[.53,0],[.46,.14],[.52,.308],[.77,.482],[1.02,.579],[1.39,.656],[1.77,.675],[2.19,.591],[2.54,.411],[2.69,.19],[2.74,0]];function F0(i=!1){let e=[],t=[],n=[],s=[],r=[],o=[];for(let[c,l,u]of[[0,qb,i?42:56],[1,Xb,i?17:22]]){let h=l.length;for(let f=0;f<=u;f++)for(let d=0;d<=h;d++){let g=d%h,[y,m]=l[g],p=f/u,[M,v]=l[(g+h-1)%h],[x,T]=l[(g+1)%h],A=Math.hypot(x-M,T-v)||1;if(e.push(p,m,y),t.push(p,m),n.push(d/h),s.push((T-v)/A,(x-M)/A),r.push(c),f&&d){let b=e.length/3-1,I=h+1;o.push(b-I-1,b-1,b,b-I-1,b,b-I)}}}let a=new lt;return a.setAttribute("position",new Qe(e,3)),a.setAttribute("uv",new Qe(t,2)),a.setAttribute("bank",new Qe(n,1)),a.setAttribute("crossSlope",new Qe(s,2)),a.setAttribute("stratum",new Qe(r,1)),a.setIndex(o),a}function cd(i,e,t,n,s,r,o,a,c,l=.4,u=.2){let h=(I,S,_)=>st.smoothstep(_,I,S),f=s>0?1:0,d=r-e*l-.027*f,g=h(0,.123,e)*(1-h(.88,1,e)),y=h(-.034,.116,d),m=h(.058,u,d),p=m*(1-h(.17,.39,d)),M=(y*.3+m*.7)*(.22+.78*g**.47),v=Math.sin(17*e-r*5.3+.34*s)+.34*Math.sin(38*e-r*11.1),x=h(.61,.99,t),T=x*(.12+.29*p)*Math.sin(14*e-r*6.1),A=x*x*(.34+.21*Math.sin(e*22-r*6+s)),b=o+.18*f+.16*Math.sin(e*4.8+.55*s);return i.set(c*e+x*.16*Math.sin(e*23-r*8)*g,(t*(a-.99*f)+.33*v*x)*M-.027,s*(b+(n*(.53+1.17*M+.11*Math.sin(e*9.8-r*4))+T-x*.19*p+A)*g))}function O0(i,e){return`
 attribute float bank,stratum;attribute vec2 crossSlope;
 uniform float time,extent,side,gap,rise,recede,wallHeight;
 varying vec2 sheet;varying vec3 normalView;varying vec3 viewRay;varying float bankV,water,lipRoll,turn,layerV,surfacePitch;
 float front(float u){return u*${i}+step(0.,side)*.027+stratum*(.081+.047*u);}
 float rim(float u){return smoothstep(.0,.123,u)*(1.-smoothstep(.88,1.,u));}
 vec3 shaped(float u,float h,float thick){
  float t=time-front(u);
  float swell=smoothstep(-.034,.116,t);
  float crown=smoothstep(.058,${e},t);
  float roll=crown*(1.-smoothstep(.17,.39,t))*(1.-recede);
  float caps=rim(u);
  float nearWall=step(0.,side);
  float power=rise*(swell*.30+crown*.70)*(.22+.78*pow(caps,.47));
  float peak=sin(17.*u-time*5.3+.34*side)+.34*sin(38.*u-time*11.1);
  float hood=smoothstep(.61,.99,h);
  float sink=recede*smoothstep(.52,1.03,h)*.39;
  float bankWidth=gap+.18*nearWall+.16*sin(u*4.8+.55*side)+.62*recede;
  float pitch=hood*(.12+.29*roll)*sin(14.*u-time*6.1);
  // The fold gains a rounded shoulder before it spills forwards; the
  // broadening is outward, so it cannot eat into the safe central corridor.
  float shoulder=hood*hood*(.34+.21*sin(u*22.-time*6.+side));
  // The deep base spreads outward while the original leading lip retains
  // its exact position (including the CPU peeled-drop witness). The rear
  // shoulder runs later and slightly forward, then loses height first.
  float outerSpread=smoothstep(.0,1.44,thick)*(1.-smoothstep(.33,.80,h));
  float squeeze=(.34+.27*sin(10.3*u-time*4.7+side*.78))*outerSpread;
  float undertowRoll=stratum*smoothstep(.18,.59,h)*(.32*sin(19.6*u-time*8.8)+.15*sin(35.*u-time*12.));
  float drawDown=1.-stratum*(.185*recede+.10*smoothstep(.41,.68,t));
  float y=(h*(wallHeight-.99*nearWall)*drawDown-sink+.33*peak*hood+undertowRoll)*power-.027;
  float z=bankWidth+(thick*(.53+1.17*power+.11*sin(u*9.8-time*4.)) +pitch
    -hood*.19*roll + shoulder + h*.29*recede+squeeze*power+stratum*(.21*recede+.18*sin(u*13.-time*5.2)))*caps;
  float lag=stratum*(.33*sin(u*5.+side)-.60+.72*smoothstep(.07,.48,t));
  return vec3(extent*u+((hood*.16*sin(u*23.-time*8.))+lag)*caps,y,side*z);
 }
 void main(){
  float u=position.x,h=position.y,z=position.z;float t=time-front(u);
  vec3 p=shaped(u,h,z);
  // Normals follow the actual bent cross section and the traveling crest,
  // not the old undeformed thin wall. Two finite tangents are vertex-only.
  vec3 along=shaped(u+.002,h,z)-shaped(u-.002,h,z);
  vec3 across=shaped(u,h+.008*crossSlope.x,z+.008*crossSlope.y)-p;
  vec3 n=cross(along,across)*side;
  n=normalize(n+vec3(0.,.0000001,0.));
  vec4 v=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*v;
  sheet=vec2(u,h);bankV=bank;normalView=normalize(normalMatrix*n);viewRay=-v.xyz;layerV=stratum;surfacePitch=abs(n.y);
  water=rim(u)*smoothstep(-.03,.073,t);
  lipRoll=smoothstep(.06,.21,t)*(1.-smoothstep(.24,.44,t))*(1.-recede);
  turn=smoothstep(.08,.24,t);
 }
`}var z0=`
 uniform float time,fade,side,impact;
 varying vec2 sheet;varying vec3 normalView;varying vec3 viewRay;varying float bankV,water,lipRoll,turn,layerV,surfacePitch;
 float ripple(float a,float b){return sin(a+1.5*sin(b));}
 float speck(vec2 p){p=fract(p*vec2(.1273,.1137));p+=dot(p,p.yx+23.71);return fract(p.x*p.y);}
 float eddy(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(speck(i),speck(i+vec2(1,0)),f.x),mix(speck(i+vec2(0,1)),speck(i+vec2(1,1)),f.x),f.y);
 }
 void main(){
  float x=sheet.x,h=sheet.y,b=bankV;
  float face=abs(dot(normalize(normalView),normalize(viewRay)));
  float skim=pow(1.-clamp(face,0.,1.),2.7);
  float lower=smoothstep(.013,.22,h);
  float shelf=smoothstep(.18,.57,h)*(1.-smoothstep(.79,1.09,h));
  float slope=(.50+.50*ripple(x*27.+h*9.-time*4.30,x*8.-h*14.+time*2.4));
  float surge=pow(.50+.50*ripple(x*44.+h*23.-time*7.,x*17.-h*8.),2.7);
  float trails=pow(max(.0,sin(x*78.+h*15.-time*7.)*sin(x*61.-h*37.+time*3.9)),4.);
  float roil=smoothstep(-.05,.86,ripple(x*22.-h*32.+time*7.,x*11.+h*8.));
  float top=smoothstep(.76,1.04,h);
  float film=1.-smoothstep(.23,.44,b);
  // Several slanted currents refract across the broad upper shoulder.
  // The same alpha ceiling is retained; thickness reads from sky-facing
  // ridges, deep hue on vertical turns and the separated rear shelf.
  float deepTurn=smoothstep(.49,.80,b)*(1.-smoothstep(.945,1.,b));
  float surface=smoothstep(.16,.92,surfacePitch);
  float ebb=smoothstep(.81,.997,.5+.5*ripple(x*39.-h*37.+time*7.7,x*13.+h*19.));
  float lens=smoothstep(.34,.87,.5+.5*ripple(x*28.+h*21.-time*6.5,h*23.-x*12.));
  float longRoll=.52+.48*ripple(x*19.-h*16.-time*4.9,x*22.+h*13.);
  float dens=(.23+.24*shelf+.13*skim+.085*surge+.075*deepTurn*(1.-surface))*lower;
  float backRamp=smoothstep(.068,.25,h)*(1.-smoothstep(.80,.94,h));
  float channel=smoothstep(.09,.39,h)*(1.-smoothstep(.53,.77,h));
  float inlet=channel*(.49+.51*lens)*(1.-.43*surface);
  float foamWake=eddy(vec2(x*37.-time*4.1,.42*b*33.-h*13.+time*5.1));
  float density=mix(dens,(.103+.18*longRoll+.065*surface+.138*inlet)*backRamp,layerV);
  vec3 dark=vec3(.0017,.039,.074), jade=vec3(.009,.24,.30), lagoon=vec3(.046,.50,.57);
  vec3 seaCore=mix(dark,jade,(.30+.60*slope+.12*lens)*(.57+.43*shelf));
  vec3 shoulderLight=mix(vec3(.003,.086,.13),vec3(.043,.42,.435),.50*longRoll+.43*lens);
  shoulderLight=mix(shoulderLight,vec3(.0035,.055,.084),inlet*.42);
  vec3 c=mix(seaCore,shoulderLight,deepTurn*(.31+.45*surface)+layerV*.26);
  float gloss=surface*(.38*lens+.17*ebb)*(1.-.24*layerV);
  c=mix(c,lagoon,clamp(.25*surge*film+.22*skim+.19*trails+gloss,0.,1.));
  c*=.68+.32*lower+.13*roil;
  // White aeration is confined to the moving lip and broken thin threads,
  // leaving the two heavier bodies visibly colored through the collision.
  vec2 bed=vec2(x*29.-time*5.72,h*11.+time*3.36);
  float clumps=eddy(bed+vec2(5.1*roil,2.7*slope));
  float cells=eddy(bed*2.65+vec2(clumps*7.1,-clumps*1.92));
  float crest=1.018+.12*(clumps-.5)+.062*sin(x*32.-time*10.+side);
  float ribbon=1.-smoothstep(.019,.130,abs(h-crest+(.49-b)*.15));
  float overturn=smoothstep(.271,.372,b)*(1.-smoothstep(.60,.731,b));
  float granular=smoothstep(.31,.76,clumps*.56+cells*.44);
  float turned=overturn*ribbon*(.58+.48*granular+.15*lipRoll+.34*impact);
  // Local ragged foam breaks through the coherent sheet for the instant the
  // lip spills. Do not extend the high white into the blue-green body.
  float tumble=smoothstep(.79,.965,h)*(1.-smoothstep(1.013,1.178,h))*overturn;
  float bubbles=smoothstep(.36,.82,cells*.59+clumps*.41);
  float air=smoothstep(.73,1.025,h)*pow(cells,1.6)*granular*(.44+.32*lipRoll);
  float splash=smoothstep(.58,.90,h)*(1.-smoothstep(.96,1.12,h))*pow(granular,2.2)*trails*.23;
  float spray=tumble*bubbles*(.20+.37*impact+.24*lipRoll);
  float cap0=clamp(turned+air+splash+spray+.093*skim*turn,0.,1.);
  float curledFoam=surface*deepTurn*granular*ebb*smoothstep(.38,.61,h);
  float shoulderTop=smoothstep(.32,.53,b)*(1.-smoothstep(.73,.89,b));
  float shelfLip=(1.-smoothstep(.024,.17,abs(h-.631+.114*(clumps-.52))))*shoulderTop;
  float shoals=smoothstep(.34,.76,foamWake*.49+cells*.51);
  float saddle=smoothstep(.25,.60,h)*shoulderTop*shoals;
  float slid=pow(saddle,2.0)*smoothstep(.39,.93,roil)*(.24+.16*impact);
  float backFoam=shelfLip*(.10+.48*pow(granular,1.8)+.26*shoals)+slid+curledFoam*.23;
  float cap=mix(clamp(cap0+curledFoam*.16,0.,1.),backFoam,layerV);
  c=mix(c,mix(vec3(.90,1.,.985),vec3(.66,.91,.89),layerV),cap*.91);
  float a=water*fade*(density+cap*(.34+.13*impact))*(.99-.27*step(0.,side));
  gl_FragColor=vec4(c,clamp(a,0.,.79));
  #include <colorspace_fragment>
 }`;function B0(i,e=!1){let t=e?24:36,n=6,s=[],r=[],o=[],a=[];for(let y of[-1,1])for(let m=0;m<=t;m++)for(let p=0;p<=n;p++){let M=m/t,v=p/n,x=s.length/3;if(s.push(M,0,y*v),r.push(M,v),o.push(y),m&&p){let T=n+1;a.push(x-T-1,x-1,x,x-T-1,x,x-T)}}let c=new lt;c.setAttribute("position",new Qe(s,3).setUsage(Dt)),c.setAttribute("uv",new Qe(r,2)),c.setAttribute("bankSide",new Qe(o,1)),c.setIndex(a);let l=new ct(c,new Zt({transparent:!0,depthWrite:!1,side:at,forceSinglePass:!0,toneMapped:!1,uniforms:{since:{value:0},wet:{value:0},amount:{value:0}},vertexShader:`attribute float bankSide;varying vec2 tex;varying float wall;void main(){
   tex=uv;wall=bankSide;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`uniform float since,wet,amount;varying vec2 tex;varying float wall;
  void main(){
   float u=tex.x,v=tex.y;
   float front=smoothstep(u*.46-.015,u*.46+.14,since);
   float footprint=smoothstep(.0,.07,u)*(1.-smoothstep(.88,1.,u));
   float q=v+.048*sin(u*29.-since*11.+wall);
   float current=.55+.45*sin(41.*u-49.*since+3.6*sin(v*10.2+u*8.));
   float surge=smoothstep(.20,.52,since)*(1.-smoothstep(1.21,1.55,since));
   float bank=.43+.48*surge+.10*current;
   float inside=smoothstep(.005,.105,q)*(1.-smoothstep(bank-.23,bank,q));
   float fracture=sin(17.*u+7.*v+4.4*sin(u*9.1+since*7.)-since*4.);
   float tongue=1.-smoothstep(.033,.096,abs(q-(bank-.12+.13*fracture)));
   float wakes=1.-smoothstep(.018,.091,abs(q-.35-.10*fracture+.08*current));
   float wash=sin(21.*u-17.*v-since*11.+sin(10.*u+v*5.));
   float beat=sin(u*193.+26.*v-since*8.1)*sin(v*111.-u*122.-since*4.);
   float fleck=smoothstep(.13,.83,beat*.28+.72*wash);
   float foam=(tongue*.69+wakes*.26)*inside*fleck;
   float d=wet*front*footprint*inside;
   vec3 c=mix(mix(vec3(.008,.102,.155),vec3(.032,.27,.28),current),vec3(.65,.91,.89),foam+amount*.064);
   gl_FragColor=vec4(c,d*(.17+.49*foam+.16*current));
   #include <colorspace_fragment>
  }`}));l.name="sea-wash226",l.frustumCulled=!1,l.visible=!1;let u=c.attributes.position,h=c.attributes.uv,f=new ne;function d(y,m,p,M){l.position.copy(y),l.rotation.y=m,l.updateMatrixWorld();for(let v=0;v<u.count;v++){let x=h.getX(v),T=h.getY(v),A=o[v],b=M[A>0?1:0],I=p*x,S=A*(b-.63+3.85*T+.16*Math.sin(6*x+A*.42));f.set(I,0,S).applyMatrix4(l.matrixWorld),u.setXYZ(v,I,i(f.x,f.z)-y.y+.052,S)}u.needsUpdate=!0}function g(y,m){let p=l.material.uniforms,M=1-st.smoothstep(m,.34,1.075);p.since.value=y,p.wet.value=st.smoothstep(y,.025,.21)*M,p.amount.value=1-st.smoothstep(m,0,.22),l.visible=p.wet.value>.003}return{mesh:l,reset:d,frame:g}}var Yb=Math.PI*2,kl=i=>Math.min(1,Math.max(0,i)),Xa=i=>(i=kl(i),i*i*(3-2*i)),ai=(i,e,t)=>Xa((i-e)/(t-e)),ps=(...i)=>new ne(...i),Wa=.25,Ol=.59;var qa=6.2,jb=2,Zb=.2,Jb=.4,ld="Moses_Staff_Prop_GripOrigin",Ya=[.215,.374,0],Vl=[0,-1.1945,0],Kb={transparent:!0,depthTest:!0,depthWrite:!1,forceSinglePass:!0,side:at,toneMapped:!1},ud="#include <colorspace_fragment>",Qb="varying vec2 sheet;void main(){sheet=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function zl(i,e,t){return new Zt({...Kb,uniforms:i,vertexShader:e,fragmentShader:t})}function Bl(i,e,t,n){let s=new ct(e,t);return s.name=n,s.visible=!1,i.add(s),s}function $b(i,e,t){let n=[],s=[],r=[];for(let a=0;a<e;a++)for(let c=0;c<=i;c++)for(let l=0;l<=1;l++)if(n.push(...t(c/i,l,a)),s.push(c/i,l),c&&l){let u=n.length/3-1;r.push(u-3,u-1,u,u-3,u,u-2)}let o=new lt;return o.setAttribute("position",new Qe(n,3)),o.setAttribute("uv",new Qe(s,2)),o.setIndex(r),o}var k0=1.94;function eS(i){let e=[1.19,1.52,1.78,1.41,1.98,1.66,2.13],t=[.03,1.79,3.26,4.68,2.57,.83,5.57];return $b(i?42:58,i?5:7,(n,s,r)=>{let o=Math.sin(Math.PI*n)**.52,a=s-.5,c=n+.039*Math.sin(n*5.7+r*1.2)*o,l=.58+.24*Math.sin(n*8.3+r*.88)+.18*Math.cos(n*21.3-r),u=c*Yb*e[r]+t[r]+.22*Math.sin(c*12+r)+a*(.31+.62*l)*o,h=(.095+.46*n**.83+.072*o)*(.81+.16*Math.sin(r*2.57+n*7.55))+.042*Math.sin(n*15.8+r*2.13)+a*(.14+.18*l)*o,f=.094*o*Math.sin(n*7.9+r*.41),d=.067*o*Math.cos(n*9.21+r*.59),g=(n-1)*k0+.16*o*Math.cos(u*.54)+a*(.13+.38*l)*o;return[f+h*Math.cos(u),d+h*Math.sin(u),g]})}var tS=`
 varying vec2 sheet;uniform float phase,pressure,burst,pinch;
 void main(){
  sheet=uv;vec3 p=position;
  float wake=1.-sheet.x;
  float column=1.+pressure*(.47*sheet.x-.21*wake)-pinch*(.25+.39*sheet.x)+burst*(.67+.24*sheet.x);
  float twist=wake*(.49*sin(phase*.78)+.29*sin(sheet.x*9.-phase*.53)+burst*1.03);
  float c=cos(twist),s=sin(twist);
  p.xy=mat2(c,-s,s,c)*p.xy*column;
  p.x+=.14*wake*sin(sheet.x*9.-phase*.82)*pressure;
  p.z*=1.+pressure*.19-pinch*.18-burst*.55;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,nS=`
 varying vec2 sheet;uniform float fade,phase,pressure,burst,pinch;
 void main(){
  float rim=sin(3.14159*sheet.y);
  float endFade=smoothstep(0.,.20,sheet.x)*(1.-smoothstep(.92,1.,sheet.x));
  float flow=.5+.5*sin(sheet.x*32.-phase*4.1+sheet.y*3.);
  float weave=sin(sheet.x*29.+sheet.y*9.1-phase*4.7+sin(sheet.x*13.-sheet.y*5.));
  float waveThread=.43+.57*smoothstep(-.09,.79,weave);
  float streak=smoothstep(.27,.91,rim);
  vec3 deep=vec3(.033,.29,.37),aqua=vec3(.15,.75,.86),ivory=vec3(.82,.98,.98);
  vec3 col=mix(deep,aqua,.38+.46*flow);
  col=mix(col,ivory,streak*(.26+.36*flow+.13*pressure+.26*pinch));
  gl_FragColor=vec4(col,fade*endFade*rim*waveThread*(.54+.46*flow)*(1.-.38*burst*step(.59,flow)));
  ${ud}
 }`,iS=`
 varying vec2 sheet;
 uniform float fade,phase,sea;
 void main(){
  vec2 p=sheet*2.-1.; float r=length(p);
  float t=atan(p.y,p.x);
  float rip=r+.021*sin(t*11.+phase*7.)+.014*cos(t*7.-phase*11.);
  float edge=1.-smoothstep(.018,.063,abs(rip-.91));
  float next=(1.-smoothstep(.016,.06,abs(rip-.69)))*.48;
  float wake=(1.-smoothstep(.03,.09,abs(rip-.51)))*.16;
  float breaks=.63+.37*cos(t*3.+phase*4.)*cos(t*5.);
  vec3 color=mix(vec3(.73,1.,.73),vec3(.33,.85,1.),sea);
  color=mix(color,vec3(.95,1.,.98),edge*.56);
  gl_FragColor=vec4(color,(edge+next+wake)*fade*breaks);
  ${ud}
 }`,sS=`
 attribute float strength; attribute float size;
 uniform float pixels;varying float alpha;
 void main(){
  vec4 v=modelViewMatrix*vec4(position,1.);alpha=strength;
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(size*pixels/max(1.,-v.z),1.,21.);
 }`,rS=`
 varying float alpha;uniform float sea;
 void main(){
  vec2 p=(gl_PointCoord-.5)*2.;
  float r=length(p*vec2(1.2,.70)); if(r>1.)discard;
  vec3 air=vec3(.69,1.,.69), water=vec3(.29,.80,.97);
  float core=1.-smoothstep(.05,.72,r);
  gl_FragColor=vec4(mix(mix(air,water,sea),vec3(.94,1.,1.),core),alpha*(1.-smoothstep(.22,.99,r)));
  ${ud}
 }`;function V0(i,e,{compact:t=!1}={}){let n=new mt,s=new yt;n.name="eden-spell-pool190",i.add(n);let r=zl({fade:{value:0},phase:{value:0},pressure:{value:0},burst:{value:0},pinch:{value:0}},tS,nS);r.blending=Tr;let o=Bl(n,eS(t),r,"wind-vortex"),a=Bl(n,new Vn(2,2),zl({fade:{value:0},phase:{value:0},sea:{value:0}},Qb,iS),"spell-ripple"),c=new mt;c.name="red-sea-parting",c.visible=!1,n.add(c);let l=F0(t),u=B0(e,t);n.add(u.mesh);let h=[-1,1].map(w=>{let ae=Bl(c,l,zl(Object.fromEntries(Object.entries({time:0,extent:1,side:w,gap:jb,rise:0,recede:0,wallHeight:qa,impact:0,fade:0}).map(([se,$])=>[se,{value:$}])),O0(Jb,Zb),z0),"water-wall-"+w);return ae.visible=!0,ae.frustumCulled=!1,ae}),f=new Zt({transparent:!0,depthWrite:!1,side:at,blending:Tr,toneMapped:!1,uniforms:{time:{value:0},fade:{value:0}},vertexShader:"varying vec2 beamUV;void main(){beamUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time,fade;varying vec2 beamUV;
  void main(){
   float y=beamUV.y;
   float ray=.5+.5*sin(beamUV.x*48.+time*3.+y*9.);
   vec3 blue=vec3(.31,.78,.97),gold=vec3(1.,.84,.56);
   vec3 color=mix(blue,gold,smoothstep(.24,.96,y));
   float alpha=fade*(.045+.08*ray)*(.5+.5*sin(3.14159*y));
   gl_FragColor=vec4(color,alpha);
   #include <colorspace_fragment>
  }`}),d=Bl(c,new mn(.055,.72,1,24,1,!0),f,"sea-heaven-beam");d.frustumCulled=!1;let g=t?36:56,y=new Float32Array(g*3),m=new Float32Array(g),p=new Float32Array(g),M=new lt;M.setDrawRange(0,0),M.setAttribute("position",new gt(y,3).setUsage(Dt)),M.setAttribute("size",new gt(m,1).setUsage(Dt)),M.setAttribute("strength",new gt(p,1).setUsage(Dt));let v=zl({pixels:{value:1},sea:{value:0}},sS,rS),x=new cs(M,v);x.name="spell-particles",x.frustumCulled=!1,x.visible=!1,n.add(x);let T=new Bt(new si(1,1),new il({color:10349559,specular:16777215,shininess:85,emissive:472900,transparent:!0,opacity:.76,depthWrite:!1}),t?16:24);T.name="sea-impact-spray",T.frustumCulled=!1,T.visible=!1,n.add(T);let A=t?6:9;for(let w=0;w<T.count;w++)T.setColorAt(w,new Ue(w>=T.count-A?[14286847,15532027,12447477][w%3]:[7657967,14744575,10284799][w%3]));let b=Array.from({length:g},(w,ae)=>[ae*2.399963,(ae*83+13)%127/127,(ae*19+11)%61/61]),I=[],S=ps(),_=ps(),E=ps(),R=ps(),L=ps(),D=ps(),V=ps(),G=ps(0,0,1),Y=ps(),j=ps(),K=null,re=!1,ee=!1,U=5,q=-1;function B(w){K=w.getObjectByName(ld)||null}function O(w,ae,se){return K?K.localToWorld(se.fromArray(w)):se.copy(ae)}function Z(){o.visible=a.visible=c.visible=x.visible=T.visible=u.mesh.visible=!1,d.visible=!1,M.setDrawRange(0,0),re=ee=!1,q=-1,I.length=0}function F(w){return w.plantImpact223?.(_)??_.copy(w.root.position).addScaledVector(yt.DEFAULT_UP,w.castHeight)}function te(w,ae,se,$,oe){if(a.visible=oe>0,!a.visible)return;a.position.copy(w),ae?a.rotation.set(-Math.PI/2,0,0):a.quaternion.setFromUnitVectors(G,E),a.scale.setScalar($);let pe=a.material.uniforms;pe.fade.value=oe,pe.phase.value=se,pe.sea.value=ae?1:0}function X(w,ae,se,$,oe,pe){y[w*3]=ae,y[w*3+1]=se,y[w*3+2]=$,m[w]=oe,p[w]=pe}function ue(w,ae){if(x.visible=w>0,M.setDrawRange(0,w),w){for(let se of Object.values(M.attributes))se.needsUpdate=!0;v.uniforms.sea.value=ae?1:0}}function ce(w,ae,se,$){let oe=w-ae,pe=o.material.uniforms;if(pe.phase.value=w*5.1,pe.burst.value=pe.pinch.value=0,F(se),w<Wa){O(Ya,$,L),q=w;let N=w/Wa;o.visible=N>.055,o.position.copy(L),E.subVectors(_,L).normalize(),o.quaternion.setFromUnitVectors(G,E),o.rotateZ(.42+N*N*5.2),o.scale.set(.16+.56*Xa(N),.16+.56*Xa(N),.29+.27*N),pe.fade.value=.94*Xa(N),pe.pressure.value=.18*Xa(N);return}re||(re=!0,O(Ya,$,R),q>=0&&R.lerpVectors(L,R,kl((Wa-q)/(w-q))));let ge=kl((w-Wa)/(ae-Wa));if(E.subVectors(_,R),E.y+=.33*Math.PI*Math.cos(Math.PI*ge),E.normalize(),oe<0){o.visible=!0,o.position.lerpVectors(R,_,ge),o.position.y+=.33*Math.sin(Math.PI*ge);let N=Math.sin(ge*Math.PI)*.19*(1-ge);o.quaternion.setFromUnitVectors(G,E),o.rotateY(N),o.rotateZ(5.62+ge*(10.8+ge*7.3));let C=ai(ge,.02,.56),W=ai(ge,.74,1),he=R.distanceTo(_),de=Math.min(1.36,(he*ge+1.05)/k0);o.scale.set(.72+.42*C-.13*W,.72+.41*C-.15*W,de),pe.fade.value=.94+.04*C,pe.pressure.value=.18+.81*C-.35*W,pe.pinch.value=W*.43;let le=t?8:13;for(let _e=0;_e<le;_e++){let[ve,Ie,qe]=b[_e],Ce=-.32-1.49*Ie,De=ve+w*(6.7+2*qe),je=.19+.31*(1-Ie);j.set(Math.cos(De)*je,Math.sin(De)*je,Ce).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position);let Je=ai(ge,.055,.26)*(1-.28*W);X(_e,j.x,j.y,j.z,.037+.052*qe,Je*(.35+.47*Ie))}ue(le,!1)}else{o.visible=oe<.1,o.position.copy(_),o.quaternion.setFromUnitVectors(G,E),o.rotateZ(23.72+13*oe-29*oe*oe);let N=ai(oe,0,.1);if(pe.fade.value=.98*(1-N),pe.pressure.value=.6*(1-N),pe.burst.value=N,pe.pinch.value=.43*(1-ai(oe,.013,.067)),o.scale.set(1.01+.19*N,.98+.17*N,1.36-.61*N),oe<.49){te(_,!1,oe,.32+oe*4.5,.94*(1-ai(oe,.055,.35)));let C=t?24:38;for(let W=0;W<C;W++){let[he,de,le]=b[W],_e=(.056*(1-de)+oe)*(1.9+2.93*de),ve=he+oe*(6.7+2*le),Ie=_.x+Math.cos(ve)*_e+E.x*oe*.78,qe=_.y+Math.sin(ve)*_e*.56+oe*.31,Ce=_.z+Math.sin(ve+le)*_e*.82+E.z*oe*.78;X(W,Ie,qe,Ce,.067+de*.052,(.48+.48*le)*(1-ai(oe,.07+de*.09,.34+le*.14)))}ue(C,!1)}else a.visible=!1,ue(0,!1)}}function z(w,ae,se,$){let oe=w-ae;if(w<Ol){T.visible=!1;return}if(!ee){ee=!0,O(Vl,$,D),S.set(D.x,e(D.x,D.z)+.032,D.z),V.set(0,0,0);let W=0;for(let he of se)he.hp&&(V.add(he.root.position),W++);W?V.multiplyScalar(1/W):V.set(S.x+5,S.y,S.z),V.sub(S),V.y=0,U=st.clamp(V.length()+4.1,7.5,15.5),c.rotation.y=-Math.atan2(V.z,V.x),c.position.copy(S),u.reset(S,c.rotation.y,U,h.map(he=>he.material.uniforms.gap.value));for(let he of se)he.hp&&I.push(he.root.position)}let pe=w-Ol;u.frame(pe,oe),Y.copy(S),te(Y,!0,pe,.19+pe*3.4,.92*(1-ai(pe,.26,.72)));let ge=ai(pe,.035,.315),N=ai(oe,.24,.94),C=oe<0?0:1-ai(oe,.02,.22);if(c.visible=ge>.003&&N<1,d.visible=c.visible&&ge>.16,d.position.set(U*.62,qa*.5,0),d.scale.y=qa+1,d.material.uniforms.time.value=pe,d.material.uniforms.fade.value=ge*(1-N)*.34,c.visible)for(let W of h){let he=W.material.uniforms;he.time.value=pe,he.extent.value=U,he.rise.value=ge*(1-N*.96),he.recede.value=N,he.impact.value=C,he.fade.value=1-N}if(oe>=0&&oe<.78&&I.length){let W=t?36:56,he=t?13:20;c.updateWorldMatrix(!0,!1);for(let de=0;de<W;de++){let[le,_e,ve]=b[de];if(de>=W-he){let ze=de%2?1:-1,me=Math.max(0,oe-.033*ve),we=.13+.72*_e;cd(Y,we,.947+.086*ve,-.62-.14*_e,ze,ae-Ol,h[ze>0?1:0].material.uniforms.gap.value,qa,U),Y.x+=me*(.37+.64*Math.sin(le)),Y.y+=me*(1.28+1.27*ve-12.8*me),Y.z+=ze*me*(.21+.64*_e),Y.applyMatrix4(c.matrixWorld);let Le=e(Y.x,Y.z);X(de,Y.x,Y.y,Y.z,.11+.135*ve,Y.y>Le+.034?(1-ai(me,.19,.57))*(.78+.2*ve):0);continue}let Ie=I[de%I.length],qe=Math.max(0,oe-.065*ve),Ce=qe*(.8+3.1*_e),De=Ie.x+Math.cos(le)*Ce,je=Ie.z+Math.sin(le)*Ce,Je=e(De,je)+.24+(8.5+10*ve)*qe-13.2*qe*qe;X(de,De,Je,je,.24+_e*.26,Je>.035?(1-ai(qe,.16,.56+ve*.16))*.98:0)}ue(W,!0)}else ue(0,!0);if(oe>=0&&oe<.81&&I.length){_.set(0,0,0);for(let W of I)_.add(W);_.multiplyScalar(1/I.length),_.y=e(_.x,_.z)+.035,te(_,!0,oe,.52+oe*4.4,.97*(1-ai(oe,.26,.81)))}T.visible=oe>=0&&oe<.62&&I.length>0;for(let W=0;W<T.count;W++){let[he,de,le]=b[W],_e=.025*(W*17%7),ve=kl((oe-_e)/.58),Ie=T.visible&&oe>=_e&&oe<_e+.58;if(W>=T.count-A&&I.length){let we=W%2?1:-1,Le=Math.max(0,oe-.085*de),fe=.17+.62*le;cd(Y,fe,1.03-.1*le,-.75+.14*de,we,ae-Ol,h[we>0?1:0].material.uniforms.gap.value,qa,U),Y.x+=Le*(.3+1.19*Math.sin(he)),Y.y+=Le*(1.12+1.31*de)-Le*Le*(9.8+1.7*le),Y.z+=we*Le*(.27+.73*le),Y.applyMatrix4(c.matrixWorld);let Ne=e(Y.x,Y.z),Se=T.visible&&oe>=.085*de&&Y.y>Ne+.045?(.028+.052*le)*(1-ai(Le,.22,.51)):0;s.position.copy(Y),s.rotation.set(.19+Le*.66,de*3,he+Le*.42),s.scale.set(Se*.75,Se*(1.95+.56*ai(Le,.09,.32)),Se*.8),s.updateMatrix(),T.setMatrixAt(W,s.matrix);continue}let qe=I[W%I.length],Ce=he+Math.floor(W/I.length)*.73,De=.3+2.1*ve,je=qe.x+Math.cos(Ce)*De,Je=qe.z+Math.sin(Ce)*De,ze=e(je,Je)+.18+(9+6*le)*ve-11*ve*ve;s.position.set(je,ze,Je),s.rotation.set(he+ve*7,de+ve*9,le+ve*6);let me=Ie?(.045+.08*le)*(1-.3*ve):0;s.scale.set(me*.8,me*1.5,me*.8),s.updateMatrix(),T.setMatrixAt(W,s.matrix)}T.instanceMatrix.needsUpdate=!0}function Q(w,ae,se,$,oe,pe,ge,N){v.uniforms.pixels.value=ge/(2*Math.tan(N*Math.PI/360)),w===0?ce(ae,se,oe,pe.position):w===1&&z(ae,se,$,pe.position)}return{attach:B,clear:Z,renderFrame:Q}}var hd=.84,fd=.9,Hs=1.58,ja=1.84,X0=2.24;var H0=Math.PI*2,wn=(...i)=>new ne(...i),oS=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},Sn=(i,e,t)=>oS((i-e)/(t-e)),G0=wn(0,1,0),W0=wn(0,0,1),aS=wn(0,.018,.37),cS=[Ya,[.186,.458,0],[.103,.492,0],[.024,.435,0],[0,.33,0],Vl].map(i=>wn(...i)),lS=new Ir(cS),q0=i=>.61*Sn(i,1.015,1.346)+.39*Sn(i,1.412,Hs),uS=`
 varying vec2 band; varying vec3 norm;
 void main(){
  norm=normalize(normalMatrix*normal);band=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,hS=`
 uniform float age; varying vec2 band;varying vec3 norm;
 void main(){
  float u=band.x,v=band.y;
  float born=smoothstep(.90+u*.11,1.04+u*.11,age);
  float woodBack=smoothstep(1.677+(1.-u)*.067,1.84,age);
  float life=born*(1.-woodBack);
  float seam=max(0.,1.-abs(life-.48)*2.7);
  float side=abs(v-.5)*2.;
  float crown=smoothstep(.50,.91,side);
  float belly=1.-smoothstep(.31,.49,side);
  float grain=.67+.33*sin(v*61.+.64*sin(u*70.));
  float checker=sin(132.*u+v*21.)*sin(v*93.-u*19.);
  float scales=smoothstep(.4,.92,checker);
  float diamond=1.-smoothstep(.70,1.,abs(fract(u*8.5+.25)-.5)*2.8+(1.-side)*7.);
  float scutes=smoothstep(.4,.75,cos(u*188.+v*5.));
  vec3 olives=mix(vec3(.058,.12,.033),vec3(.27,.43,.096),crown);
  olives=mix(olives,vec3(.83,.54,.068),diamond*crown);
  olives=mix(olives,vec3(.80,.68,.34)*(.84+.16*scutes),belly);
  vec3 wood=mix(vec3(.104,.041,.015),vec3(.47,.22,.068),grain);
  vec3 col=mix(wood,olives*(.83+.17*scales),life);
  float edge=seam*smoothstep(.44,.84,cos(u*61.+v*54.));
  col=mix(col,vec3(.86,.59,.12),edge*.89);
  float lambert=dot(normalize(norm),normalize(vec3(-.38,.56,.61)));
  col*=.66+.38*smoothstep(-.43,.70,lambert);
  col+=vec3(.12,.14,.062)*pow(max(0.,lambert),3.)*life;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`;function Y0(i){let e=[];function t(s,r,o,a,c,l,u,h=0,f=0){let d=f?new Fn(1,12,7):new si(1,1);d.scale(c,l,u),d.rotateZ(h),d.translate(r,o,a),d.deleteAttribute("uv");let g=new Ue(s),y=new Float32Array(d.attributes.position.count*3);for(let m=0;m<y.length;m+=3)g.toArray(y,m);d.setAttribute("color",new gt(y,3)),e.push(d.index?d.toNonIndexed():d)}i(t);let n=mi(e,!1);for(let s of e)s.dispose();return n}var fS=()=>Y0(i=>{i(5665596,0,.013,.08,.176,.104,.235),i(7439176,0,.013,.229,.124,.072,.136),i(4610353,0,.02,.293,.097,.058,.079),i(12688208,0,.089,.113,.052,.029,.15);for(let e of[-1,1])i(2240546,e*.113,.069,.145,.07,.055,.08,e*.32),i(12951627,e*.14,.079,.16,.041,.042,.052,e*.27),i(16758075,e*.157,.084,.167,.026,.033,.04,e*.39,1),i(2431761,e*.179,.086,.175,.009,.027,.019,e*.32,1),i(16772818,e*.182,.1,.18,.007,.008,.008,0,1),i(2368293,e*.077,.04,.317,.011,.011,.013),i(16768939,e*.072,-.023,.252,.011,.058,.015,e*.14);i(5319973,0,-.051,.174,.115,.026,.156)}),dS=()=>Y0(i=>{i(13806693,0,-.034,.167,.117,.038,.164),i(15652507,0,-.046,.23,.093,.028,.099),i(10176826,0,-.005,.185,.082,.019,.132)});function pS(i,e){let t=(i+1)*(e+1),n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),o=[];for(let c=0;c<=i;c++)for(let l=0;l<=e;l++){let u=c*(e+1)+l;r[u*2]=c/i,r[u*2+1]=l/e,c&&l&&o.push(u-e-2,u-e-1,u,u-e-2,u,u-1)}let a=new lt;return a.setAttribute("position",new gt(n,3).setUsage(Dt)),a.setAttribute("normal",new gt(s,3).setUsage(Dt)),a.setAttribute("uv",new gt(r,2)),a.setIndex(o),a}var mS="varying vec2 flashUv;void main(){flashUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",gS=`
 uniform float flash,bite,phase;varying vec2 flashUv;
 void main(){
  vec2 d=flashUv*2.-1.;float r=length(d),a=atan(d.y,d.x);
  float scrape=.12*sin(a*5.+phase*6.)+.04*sin(a*9.-phase*8.);
  float track=1.-smoothstep(.015,.061,abs(r-(.26+.62*phase+scrape)));
  float sparks=pow(abs(cos(a*4.5)),19.)*smoothstep(.24,.54,r)*(1.-smoothstep(.57,.98,r));
  float jaw=abs(abs(d.y)-(.29+.47*phase-.25*abs(d.x)));
  float fang=(1.-smoothstep(.025,.12,jaw))*smoothstep(.08,.24,abs(d.x))*(1.-smoothstep(.39,.72,abs(d.x)));
  float strike=(1.-smoothstep(.08,.41,length(d*vec2(.83,1.42))))*(1.-phase);
  float amount=mix(track*.69+sparks*.48,fang*.95+strike*.67+track*.28,bite);
  vec3 c=mix(vec3(.81,.56,.20),vec3(.57,.92,.20),bite);
  c=mix(c,vec3(.97,1.,.77),.42*fang+.35*strike);
  gl_FragColor=vec4(c,min(1.,amount*flash));
  #include <colorspace_fragment>
 }`;function j0(i,e,{compact:t=!1}={}){let n=new mt;n.name="staff-snake191",n.visible=!1,i.add(n);let s=48,r=t?12:16,o=Float32Array.from({length:r+1},(W,he)=>Math.cos(he*H0/r)),a=Float32Array.from({length:r+1},(W,he)=>Math.sin(he*H0/r)),c=new ct(pS(s,r),new Zt({side:at,toneMapped:!1,uniforms:{age:{value:0}},vertexShader:uS,fragmentShader:hS}));c.name="snake-spine",c.frustumCulled=!1,n.add(c);let l=new mt;l.name="snake-head",n.add(l);let u=new sl({vertexColors:!0});l.add(new ct(fS(),u));let h=new ct(dS(),u);h.name="snake-jaw",l.add(h),h.geometry.translate(0,.026,-.088),h.position.set(0,-.026,.088);let f=new ct(new Vn(2,2),new Zt({side:at,transparent:!0,forceSinglePass:!0,depthWrite:!1,toneMapped:!1,uniforms:{flash:{value:0},bite:{value:0},phase:{value:0}},vertexShader:mS,fragmentShader:gS}));f.name="snake-contact",f.visible=!1,i.add(f);let d=Array.from({length:s+1},()=>wn()),g=new Float32Array(s+1),y=d.map((W,he)=>lS.getPointAt(he/s)),m=d.map((W,he)=>{let de=he/s;return{u:de,tail:de**1.11,neck:Math.exp(-21*de*de),sway:Math.sin(Math.PI*de),lag:.123*de*de}}),p=wn(),M=wn(),v=wn(),x=wn(),T=wn(),A=wn(),b=wn(),I=wn(),S=wn(),_=wn(),E=wn(),R=wn(),L=wn(),D=wn(),V=wn(),G=wn(),Y=wn(),j=wn(),K=wn(),re=wn(),ee=new ft,U=new Do,q=[],B,O=null,Z=!1,F=!1,te=!1,X=!1,ue=null,ce=[],z=c.geometry.attributes.position,Q=c.geometry.attributes.normal;function w(W){B=W.getObjectByName(ld)||null}function ae(W){ue=W}function se(W){if(ce.length=0,!!ue)for(let he of ue){if(!he.hp)continue;D.copy(he.root.position).sub(A);let de=D.dot(I),le=D.dot(S);de<.5||de>W-.48||Math.abs(le)>=1.26||ce.push(de,(le>0?-1:1)*(1.26-Math.abs(le)))}}function $(W,he){if(!ce.length)return 0;let de=(W.x-A.x)*I.x+(W.z-A.z)*I.z,le=Sn(de,0,.54)*Sn(he-de,0,.42),_e=0;for(let ve=0;ve<ce.length;ve+=2)_e+=ce[ve+1]*(1-Sn(Math.abs(de-ce[ve]),.1,.96));return le*_e}function oe(){n.visible=f.visible=!1,O=null,Z=F=te=X=!1,B&&(B.visible=!0)}function pe(W){let he=W.root.position;W.root.updateWorldMatrix(!0,!0);for(let de of[W.castHeight+.02,W.castHeight-.15,W.castHeight+.16])if(p.set(he.x,he.y+de,he.z),M.set(A.x,p.y,A.z),v.subVectors(p,M).normalize(),U.set(M,v),U.far=M.distanceTo(p)+.12,q.length=0,U.intersectObject(W.root,!0,q),q.length){O=q[0].object,T.copy(q[0].point),O.worldToLocal(T);break}O||T.set(0,W.castHeight,0),Z=!0}function ge(W,he,de){let le=de?(he-Hs)/.26:(he-hd)/.17;f.visible=le>=0&&le<1,f.visible&&(f.position.copy(W),f.rotation.set(0,0,0),de?f.quaternion.setFromUnitVectors(W0,_):f.rotation.x=-Math.PI/2,de?f.scale.set(.32+.49*le,.38+.64*le,1):f.scale.setScalar(.17+.59*le),f.material.uniforms.flash.value=(1-le*le)*(de?.87:.79),f.material.uniforms.phase.value=le,f.material.uniforms.bite.value=de?1:0)}function N(){B.updateWorldMatrix(!0,!1),ee.copy(B.matrixWorld),A.fromArray(Ya).applyMatrix4(ee),b.fromArray(Vl).applyMatrix4(ee);let W=Math.max(0,e(A.x,A.z)+.012-A.y,e(b.x,b.z)+.012-b.y);ee.elements[13]+=W,A.y+=W,b.y+=W,X=!0}function C(W,he){if(!B)return;if(W<hd){(F||X)&&oe();return}if(X||N(),B.updateWorldMatrix(!0,!1),W<fd){K.copy(A).lerp(b,.5),K.y=e(K.x,K.z)+.036,ge(K,W,!1);return}if(F=!0,W>=ja){oe();return}if(B.visible=!1,n.visible=!0,Z||(he.getPlantRig223?.()?(Z=!0,O=he.root):pe(he)),!te){let be=O||he.root;he.plantImpact223?.(x)||be.localToWorld(x.copy(T)),W>=Hs&&(te=!0)}I.set(x.x-A.x,0,x.z-A.z);let de=Math.max(.35,I.length());I.normalize(),S.crossVectors(G0,I),se(de);let le=q0(W),_e=Sn(W,1.412,Hs),ve=Sn(W,1.1,1.335)*(1-Sn(W,1.365,1.485)),Ie=Sn(W,1.595,ja),qe=Sn(W,fd,1.065),Ce=qe*(1-Sn(W,1.7,ja)),De=_e*(1-Ie),je=.23*Math.sin(le*Math.PI*1.65)*(1-_e)*(1-Ie),Je=.48+.42*Ce;L.copy(A).addScaledVector(I,de*le*(1-Ie)-.27*ve).addScaledVector(S,je);let ze=$(L,de)*Ce;L.addScaledVector(S,ze);let me=e(L.x,L.z),we=Sn(W,1.59,1.645)*(1-Sn(W,1.67,1.792)),Le=.027*Math.sin((W-1.04)*12.3)*Sn(W,1.035,1.14)*(1-_e);L.y=st.lerp(me+.16+.64*ve+.1*Sn(W,1.4,1.45)*(1-_e)+Le,x.y,De)+.095*we*(1-Ie);let fe=Sn(W,1.38,1.522)*(1-Ie);_.copy(I).addScaledVector(S,je*.52),_.y=st.lerp(.33*ve-.11*Ie,Math.max(-.21,Math.min(.48,(x.y-me-.2)*.45)),fe),_.normalize(),l.quaternion.setFromUnitVectors(W0,_),l.rotateZ((-.2*ve+.117*Math.sin(le*7.1)*(1-_e)+.22*we)*(1-Ie)),R.copy(L).sub(D.copy(aS).multiplyScalar(Je).applyQuaternion(l.quaternion)),R.lerpVectors(A,R,qe),l.position.copy(R),l.scale.setScalar(Je*Ce),l.visible=Ce>.015;let Ne=Sn(W,1.341,1.468)*(1-Sn(W,1.504,Hs));h.rotation.x=.66*Ne+.086*we;let Se=1.88+.2*Sn(W,1.065,1.345)-.28*ve+.19*_e*(1-Ie);for(let be=0;be<=s;be++){let Be=d[be],{u:Pe,tail:Xe,neck:rt,sway:bt,lag:ut}=m[be],Mt=Sn(W,fd+Pe*.064,1.065+Pe*.077)*(1-Sn(W,1.677+(1-Pe)*.067,ja)),It=Math.max(0,(le-q0(W-ut))*de)*.43*(1-Ie),jt=Sn(W,1.03,1.23)*(1-Sn(W,1.515,1.65)),sn=.047*jt*Math.sin(W*17.1-Pe*6.8)*bt,hn=(.27+.24*ve)*bt*Math.sin(Math.PI*3.1*Pe-(W-.9)*14.1)+sn,fn=(.18*ve*Math.sin(Pe*Math.PI*2.9)+.035*we*Math.sin(8*Pe-(W-Hs)*20))*bt;E.copy(R).addScaledVector(I,-Se*Xe-It).addScaledVector(S,hn+fn),(ze||ce.length)&&E.addScaledVector(S,($(E,de)*Ce-ze)*Sn(Pe,0,.21));let rn=(.083+.039*Math.sin(Math.PI*Pe)-.064*Pe**3)*(1+.19*ve*(1-Pe)+.035*we*Math.sin(Pe*6));g[be]=st.lerp(.029,rn,Mt);let Wt=e(E.x,E.z)+g[be]+.018,Cn=.043*jt*bt*Math.max(0,Math.sin(W*15.2-Pe*7.9));E.y=st.lerp(Wt+Cn,R.y,rt),Be.copy(y[be]).applyMatrix4(ee);let gn=Sn(W,1.681+(1-Pe)*.044,ja);gn>0&&Be.lerp(re.copy(y[be]).applyMatrix4(B.matrixWorld),gn),Be.lerp(E,Mt),be&&(Be.y=Math.max(Be.y,e(Be.x,Be.z)+g[be]+.004))}for(let be=0;be<=s;be++){V.subVectors(d[Math.max(0,be-1)],d[Math.min(s,be+1)]).normalize(),be===0&&V.lerp(_,Ce*.78).normalize(),G.crossVectors(G0,V),G.lengthSq()<.001&&G.copy(S),G.normalize(),Y.crossVectors(V,G).normalize();let Be=d[be],Pe=g[be];for(let Xe=0;Xe<=r;Xe++){let rt=be*(r+1)+Xe;j.copy(Y).multiplyScalar(o[Xe]).addScaledVector(G,a[Xe]),Q.setXYZ(rt,j.x,j.y,j.z),z.setXYZ(rt,Be.x+Pe*j.x,Be.y+Pe*j.y*.91,Be.z+Pe*j.z)}}z.needsUpdate=Q.needsUpdate=!0,c.material.uniforms.age.value=W,W>=Hs?ge(x,W,!0):W<hd+.17?(K.copy(A).lerp(b,.5),K.y=e(K.x,K.z)+.036,ge(K,W,!1)):f.visible=!1}return{attach:w,clear:oe,frame:C,setGroundParty215:ae,impactPoint:()=>te?x:null}}var Z0=Object.freeze([Object.freeze([-3.74,.06]),Object.freeze([-1.3,1.6])]);function J0(i,e={}){let t=Im(i,e),n=i.aspect<1;return i.translateX(n?.38:.12),i.updateMatrixWorld(),t}var K0=Object.freeze([...Z0,Object.freeze([-2.7,-1.32])]);var Q0=J0;var EA=Object.freeze(['<path d="M12 7Q6 20 17 34M19 6Q14 20 24 30M17 34Q20 39 27 34L24 30Q20 29 17 34ZM12 7l-2 4m9-5 1 4"/><ellipse cx="22" cy="32" rx="3.4" ry="2.4"/>','<path d="M5 32q5 8 13 4 9-5 1-10-5-3-9 1m10 0 12-12M23 31l13-13M8 39l6 1"/><ellipse cx="38" cy="12" rx="4.6" ry="3.5" transform="rotate(-30 38 12)"/>','<path d="m9 36 7-8 7 6-8 8-5-1zm9-12 7 6 15-19 1-8-8 3zM12 24l14 12M25 23l10-13"/>']),RA=Object.freeze(["#526d8b","#916242","#78627e"]);var dd=Object.freeze([...K0,Object.freeze([-1.25,-1.77])]);var $0=Q0;var DA=Object.freeze(['<path d="M10 39l8-10m-6-3 11 8m-5-7L31 9l7-5-2 9-14 17M8 18V5m1 2q7-4 13 1l-5 3 5 3q-6-2-13 0"/>','<path d="M5 41q6-4 12 0t12 0 13 0"/>'+[0,1,2,3].map(i=>[0,1,2].map(e=>'<ellipse cx="'+(13+11*e+i%2*1.5)+'" cy="'+(8+i*7)+'" rx="4.3" ry="2.7"/>').join("")).join(""),'<path d="M4 38V22h5v4h5v-4h6v6l-5 4-1 6zm24-16h6v4h5v-4h5v16H27l4-7-4-3zM17 19q4-5 9-1m-13-4q9-9 18-1M8 9q14-12 28-1"/>']),UA=Object.freeze(["#526f66","#746a45","#927947"]);var eg=Object.freeze([Object.freeze([-3.65,-.4]),dd[1],Object.freeze([-2.61,-1.78]),dd[3],Object.freeze([-3.7,1.14])]);var tg=$0;var kA=Object.freeze(['<path d="M15 42l9-32q1-5 5-4l2 3-3 4m-13 14-7-1m9-5-7-4m12 2-6-7M26 24q5 1 6 6m-5-12q9 2 11 10"/>','<path d="M3 40l9-12 5 5m14 0 5-7 9 14M24 5q5 4 12 5v8q0 11-12 17-12-6-12-17v-8q7-1 12-5zm-6 14 4 4 8-9"/>','<path d="M13 43l12-29m-5 14q11 0 15-8-9-1-15 8zm1-6q-9-2-10-9 7 0 10 9zm3-11q-6-5-2-8 3-1 5 4 3-5 6-3 2 3-2 6 6 1 4 4-3 3-7-1-3 5-6 2-2-2 2-4z"/>']),VA=Object.freeze(["#6d6653","#3f715c","#547553"]);var Ho=eg,pd=Object.freeze([[4.18,.11],[3.58,2.11],[2.98,4.11],[6.87,1.08],[6.27,3.09],[5.67,5.09]].map(Object.freeze));function ng(i,e={}){let t=tg(i,e);return i.translateZ(t.focus*.11),i.translateX(-.32),i.updateMatrixWorld(),{...t,focus:t.focus*1.11}}var md=i=>-5.9+.75*Math.sin(.59*i)+.23*Math.sin(i*1.34),xS=(i,e)=>1.62*Math.exp(-.046*i*i-.11*(e+11.55)**2);function gd(i,e){let t=Math.abs(e-md(i));return(Math.min(1.35,Math.max(0,Math.abs(i)-4.7)*.19)+Math.max(0,-e-13)*.095+xS(i,e))*st.smoothstep(t,1,2.55)-.51*(1-st.smoothstep(t,.93,1.68))}var ig=Math.cos(-2.24),sg=Math.sin(-2.24),rg=(i,e)=>gd(ig*i-sg*e,sg*i+ig*e);var og=Math.cos(-2.24),ag=Math.sin(-2.24);function Za(i,e){let t=og*i+ag*e,n=-ag*i+og*e,s=(t-.42)/(t>0?6.72:6.22),r=(n-.63-.115*t-.2*Math.sin(t*.82))/2.78,o=s*s+r*r,a=Math.max(0,Math.min(1,(o-.57)/.62));return 1-a*a*(3-2*a)}var cg=[[[-4.35,3.12,1.17],[4.8,3.72,1.51],[5.32,-3.36,1.43]],[[-5.62,-3.04,1.71],[5.48,2.66,1.18]]];var yd=i=>-5.9+.75*Math.sin(.59*i)+.23*Math.sin(i*1.34),dg=i=>1+4.15*Math.exp(-(((i+.3)/4.95)**2)),xd=-1.92,Go=i=>yd(i)-dg(i);function lg(i,e){let t=i+xd;return[t,e+Go(t)-yd(i)]}var yS=(i,e)=>e-dg(i),vS=(i,e)=>1.62*Math.exp(-.046*i*i-.11*(e+11.55)**2);function pg(i,e){let t=Math.abs(e-Go(i));return(Math.min(1.35,Math.max(0,Math.abs(i)-4.7)*.19)+Math.max(0,-e-13)*.095+vS(i-xd,e-Go(i)+yd(i-xd)))*st.smoothstep(t,1,2.55)-.51*(1-st.smoothstep(t,.93,1.68))}var ug=Math.cos(-2.24),hg=Math.sin(-2.24),Gi=(i,e)=>pg(ug*i-hg*e,hg*i+ug*e),MS=(i,e)=>[i,e],_S=(i,e)=>e,bS={battleB:!1,bank:md,sceneryHill:gd,hill:rg,clearing211:Za,fall217:MS,shore217:_S,mouth:[-.35,-6.83]},fg=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function SS(i,e){let t=Math.exp(-(((i+.8)/4.9)**4))*fg(Go(i)+1.82,Go(i)+3.62,e)*(1-fg(-3.1,-.65,e));return Math.max(Za(i,e),t*.77)}var wS={battleB:!0,bank:Go,sceneryHill:pg,hill:Gi,clearing211:SS,fall217:lg,shore217:yS,mouth:lg(.41*Math.sin(4.66),-6.83)};function mg(i=""){let e=new URLSearchParams(i);return e.get("team")==="5"&&e.get("enemies")==="6"?wS:bS}var is=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Gs=i=>(i=is(i),i*i*(3-2*i)),wt=(...i)=>new ne(...i),pr=()=>new xt,vd=wt(0,1,0),$A=wt(0,0,1),gg=wt(1,0,0),Ja=i=>i?.root?.isObject3D?i.root:i?.isObject3D?i:null,AS=i=>Number.isFinite(i.x+i.y+i.z),Wi=(i,...e)=>e.map(t=>i.getObjectByName(t)).find(Boolean),Gl=i=>Array.isArray(i)?i:[i];function TS(i){let e=Number(i?.contact);return Number.isFinite(e)&&e>0?is(e,.25,.88):.65}function ES(i,e){return{wind:Gs(i/(e*.43))*(1-Gs((i-e*.45)/(e*.29))),strike:Gs((i-e*.43)/(e*.57))*(1-Gs((i-e)/Math.max(.1,(1-e)*.88)))}}function xg(i){let e=0;for(;i=i.parent;)e++;return e}function yg(i,e,t){return{o:i,p:i.getWorldPosition(wt()).applyMatrix4(e),q:t.clone().multiply(i.getWorldQuaternion(pr())),localP:i.position.clone(),localQ:i.quaternion.clone(),wantP:wt(),wantQ:pr()}}function vg(i){let e=new Set,t=new Set,n=new Set,s=new Set;for(let r of i){r.geometry&&e.add(r.geometry);for(let o of Gl(r.material))if(o){t.add(o);for(let a of Object.values(o))a?.isTexture&&(n.add(a),a.image?.close&&s.add(a.image))}}e.forEach(r=>r.dispose()),t.forEach(r=>r.dispose()),n.forEach(r=>r.dispose()),s.forEach(r=>r.close())}function RS(i,e){let t=wt();return i.map(n=>{let s=n.geometry.attributes.position.count,r=new Float32Array(s*3);for(let o=0;o<s;o++)n.getVertexPosition(o,t),t.applyMatrix4(n.matrixWorld).applyMatrix4(e).toArray(r,o*3);return{mesh:n,out:r}})}function Gr(i,e,t=1.15,n=null){let s={mesh:null,i:0,d:1/0};for(let{mesh:r,out:o}of i)for(let a=0;a<o.length;a+=3){let c=a/3;if(n?.mesh===r&&n.i===c)continue;let l=(o[a]-e.x)**2+t*(o[a+1]-e.y)**2+(o[a+2]-e.z)**2;l<s.d&&(s.mesh=r,s.i=c,s.d=l)}if(!s.mesh)throw Error("v224 serpent has no sampleable skin");return s}function Hl(i,e){return i.mesh.getVertexPosition(i.i,e),e.applyMatrix4(i.mesh.matrixWorld)}function Md(i,{ground:e=()=>0}={}){let t=i?.scene;if(!t?.isObject3D)throw Error("v224 serpent GLB missing");let n=[],s=[],r=[],o=new Set;t.traverse(ke=>{if(ke.isMesh){n.push(ke),ke.isSkinnedMesh&&s.push(ke);for(let Ze of Gl(ke.material))Ze?.map&&o.add(Ze.map)}ke.isBone&&r.push(ke)});let a=r.filter(ke=>/^BossSpine\d+$/.test(ke.name)).sort((ke,Ze)=>+ke.name.match(/\d+$/)[0]-Ze.name.match(/\d+$/)[0]),c=Wi(t,"BossHead224"),l=Wi(t,"BossJaw224"),u=Wi(t,"BossTailSocket224"),h=Wi(t,"BossMuzzle224","BossHeadSocket224"),f=Wi(t,"BossLowStrike224","BossNeckSocket224"),d=Wi(t,"BossNeckSocket224"),g=[Wi(t,"BossEyeL224"),Wi(t,"BossEyeR224")],y=Wi(t,"BossPhaseCrack224");function m(ke){throw new Set(s.map(Ze=>Ze.skeleton)).forEach(Ze=>Ze.dispose()),vg(n),Error(ke)}(!s.length||!o.size||a.length<12||!c?.isBone||!l?.isBone||!h||!u||!f)&&m("v224 serpent GLB lacks a textured spine, head, jaw, neck or tail rig");let p=new mt,M=new mt;p.name="serpentBoss224",M.name="serpentBossBind224",p.add(M),M.add(t),t.updateMatrixWorld(!0);let v=new Lt().setFromObject(t,!0),x=v.getSize(wt()),T=v.getCenter(wt());(!AS(x)||Math.min(x.x,x.y,x.z)<.001)&&m("v224 serpent GLB has empty bound geometry");let A=3.56,b=A/x.y;M.position.set(-T.x,-v.min.y,-T.z),p.updateMatrixWorld(!0);let I=new ft().copy(t.matrixWorld).invert(),S=pr(),_=t.getWorldQuaternion(pr()).invert(),E=ke=>ke.getWorldPosition(wt()).applyMatrix4(I),R=a.map(ke=>yg(ke,I,_)),L=yg(c,I,_),D=l.quaternion.clone(),V=[...R,L].sort((ke,Ze)=>xg(ke.o)-xg(Ze.o)),G=E(h),Y=E(u),j=E(f),K=G.clone().sub(L.p).applyQuaternion(L.q.clone().invert()),re=Y.clone().sub(R[0].p).applyQuaternion(R[0].q.clone().invert()),ee=RS(s,I),U=Gr(ee,j),q=Gr(ee,G),B=Gr(ee,Y),O=Wi(t,"BossPillarLeft224"),Z=Wi(t,"BossPillarRight224"),F=is(j.y,v.min.y+.31/b,v.min.y+1.33/b),te=O?E(O):wt(j.x-.92/b,F-.75/b,j.z-1.38/b),X=Z?E(Z):wt(j.x+.55/b,F-.65/b,j.z-.83/b),ue=Gr(ee,te,2.3),ce=Gr(ee,X,2.3,ue),z=[q],Q=.2/b,w=new Map;for(let{mesh:ke,out:Ze}of ee)for(let $e=0;$e<Ze.length;$e+=3){let ht=Ze[$e],Et=Ze[$e+1],Ht=Ze[$e+2];if(Et<L.p.y-.89/b||Math.abs(ht-L.p.x)>.95/b||Ht<L.p.z-.91/b)continue;let _t=[ht,Et,Ht].map(Tn=>Math.floor(Tn/Q)).join("/");(!w.has(_t)||w.get(_t).y>Et)&&w.set(_t,{mesh:ke,i:$e/3,y:Et})}z.push(...w.values());let ae=Wi(t,"BossRigRoot224"),se=ae?E(ae):wt(0,v.min.y,0),$=Math.round(R.length*.38),oe=1/0;for(let ke=Math.floor(R.length*.25);ke<=Math.ceil(R.length*.58);ke++){let Ze=R[ke],$e=Ze.p.distanceToSquared(se)+Math.abs(ke-R.length*.37)/R.length*.18;$e<oe&&(oe=$e,$=ke)}let pe=R.findIndex(ke=>ke.o.parent===ae);pe>=4&&pe<R.length-5&&($=pe),$=is($,4,R.length-6);let ge=[0];for(let ke=1;ke<R.length;ke++)ge.push(ge[ke-1]+R[ke].p.distanceTo(R[ke-1].p));let N=ge[$]||1,C=ge.at(-1)-ge[$]||1,W=R.at(-1),he=R.map((ke,Ze)=>({head:Ze>$?Gs((ge[Ze]-ge[$])/C)**1.34:0,tail:Ze<$?Gs(1-ge[Ze]/N)**1.1:0}));for(let ke of n)ke.castShadow=!0,ke.receiveShadow=!0,ke.frustumCulled=!1;let de=[];for(let ke of g)if(ke){let Ze=new Fn(.063/b,12,8),$e=new Tt({color:15948616,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}),ht=new ct(Ze,$e);ht.name="serpentBoss224 iris flare",ht.scale.set(1,.74,.61),ke.add(ht),ht.visible=!1,de.push(ht)}let le=y?E(y):j.clone().lerp(d?E(d):L.p,.42),_e=j.clone().add(wt(.37/b,-.38/b,-.45/b)),ve=g[0]?E(g[0]):L.p.clone().add(wt(.27,.06,.39)),Ie=g[1]?E(g[1]):L.p.clone().add(wt(-.27,.06,.39)),qe=[{p:le,r:wt(.52,.79,.53),pick:wt(.71,.12,.55),strips:[{w:.053,path:[[-.31,-.29],[-.23,-.22],[-.19,-.08],[-.055,-.018],[-.082,.137],[.026,.211],[.047,.378]]},{w:.038,path:[[-.08,.13],[.061,.104],[.127,.195],[.233,.239],[.29,.358]]},{w:.032,path:[[-.185,-.08],[-.041,-.108],[.043,-.193],[.19,-.205]]}]},{p:_e,r:wt(.6,.51,.65),pick:wt(.7,.35,.57),strips:[{w:.049,path:[[-.26,-.11],[-.15,-.034],[-.117,.047],[-.019,.099],[.071,.077],[.152,.2],[.278,.22]]},{w:.033,path:[[-.11,.045],[-.035,-.053],[.075,-.07],[.14,-.147]]}]},...[ve,Ie].map((ke,Ze)=>({p:ke.clone().add(wt(0,-.14,.12)),r:wt(.32,.31,.37),pick:wt(Ze?-.76:.76,-.08,.54),strips:[{w:.037,path:[[-.14,.049],[-.073,.016],[-.009,-.037],[.06,-.026],[.121,-.084],[.197,-.08]]},{w:.024,path:[[-.013,-.036],[.033,-.113],[.089,-.151]]}]}))];function Ce(ke,Ze,$e){return $e.fromBufferAttribute(ke.mesh.geometry.attributes.normal,ke.i).applyNormalMatrix(Ze)}let De=[],je=wt(),Je=wt(),ze=wt(),me=wt(),we=new ft,Le=new Ct;for(let ke of qe){let Ze=Gr(ee,ke.p);Le.getNormalMatrix(we.multiplyMatrices(I,Ze.mesh.matrixWorld)),Ce(Ze,Le,Je),(Je.lengthSq()<.8||Je.dot(ke.pick)<.18)&&Je.copy(ke.pick).normalize(),ze.crossVectors(vd,Je).normalize(),ze.lengthSq()<.8&&ze.set(1,0,0),me.crossVectors(Je,ze).normalize();for(let $e of ke.strips){let ht=null;for(let[Et,Ht]of $e.path){je.copy(ke.p).addScaledVector(ze,Et/b).addScaledVector(me,Ht/b).addScaledVector(Je,.075/b);let _t=Gr(ee,je,1.06,ht);ht&&ht.mesh===_t.mesh&&ht.i===_t.i||(ht&&De.push({a:ht,b:_t,w:$e.w}),ht=_t)}}}let fe=new lt,Ne=new Float32Array(De.length*12),Se=new Float32Array(De.length*12),be=[],Be=new Ue(9586741),Pe=new Ue(15769960),Xe=new Ue(13070160);for(let ke=0;ke<De.length;ke++){let Ze=ke%7===2?Pe:Xe,$e=ke*4;for(let[ht,Et]of[Be,Ze,Be,Ze].entries())Et.toArray(Se,($e+ht)*3);be.push($e,$e+1,$e+2,$e+2,$e+1,$e+3)}fe.setAttribute("position",new gt(Ne,3).setUsage(Dt)),fe.setAttribute("color",new gt(Se,3)),fe.setIndex(be);let rt=new ct(fe,new Tt({vertexColors:!0,side:at,transparent:!0,opacity:.86,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}));rt.name="serpentBoss224 phase cracks",rt.frustumCulled=!1,rt.visible=!1,rt.castShadow=!1,rt.renderOrder=3,p.add(rt);let bt=[];for(let{mesh:ke,out:Ze}of ee){if(!Gl(ke.material).some(_t=>_t?.map))continue;let $e=ke.geometry.attributes.color,ht=new Float32Array(Ze.length),Et=new Float32Array(Ze.length);for(let _t=0;_t<Ze.length;_t+=3){let Tn=_t/3,en=$e?[$e.getX(Tn),$e.getY(Tn),$e.getZ(Tn)]:[1,1,1],In=0;for(let{p:On,r:an}of qe){let Ri=Math.hypot((Ze[_t]-On.x)*b/an.x,(Ze[_t+1]-On.y)*b/an.y,(Ze[_t+2]-On.z)*b/an.z);In=Math.max(In,Gs((1-Ri)/.62))}let qi=.76*In;ht.set(en,_t),Et[_t]=en[0]*(1-.18*qi),Et[_t+1]=en[1]*(1-.59*qi),Et[_t+2]=en[2]*(1-.25*qi)}let Ht=new gt(ht.slice(),3).setUsage(Dt);ke.geometry.setAttribute("color",Ht);for(let _t of Gl(ke.material))_t?.map&&(_t.vertexColors=!0,_t.needsUpdate=!0);bt.push({attr:Ht,a:ht,b:Et})}let ut=!1,Mt=!1,It=null,jt=0,sn=-Math.PI/2,hn=null,fn=0,rn=null,Wt=new WeakMap,Cn=wt(),gn=wt(),ci=wt(),Jt=wt(),Ti=wt(),xe=wt(),Fe=wt(),Ge=wt(),k=pr(),P=pr(),H=pr(),ie=pr(),J=wt(),Me=wt(),ye=wt(),Ae=wt(),Re=wt(),Ee=new ft,Oe=new ft,Te=[],Ve=new Ir(Te,!1,"centripetal"),We={low:U,head:q,tail:B,pillarLeft:ue,pillarRight:ce};function Ke(ke){if(Mt||ut===!!ke)return!1;ut=!!ke;for(let{attr:Ze,a:$e,b:ht}of bt)Ze.array.set(ut?ht:$e),Ze.needsUpdate=!0;for(let Ze of de)Ze.visible=ut;return rt.visible=ut,ut&&An(),!0}function ot(ke,Ze=[]){if(Mt)throw Error("v224 serpent pack closed");let $e=Ja(ke);if(!$e)throw Error("v224 boss unit has no root");(It!==$e||p.parent!==$e)&&($e.add(p),It=$e);let ht=Ze.map(Ja).filter(Boolean);Jt.set(0,0,0);for(let Et of ht)Jt.add(Et.getWorldPosition(xe));return ht.length&&(Jt.divideScalar(ht.length).sub($e.getWorldPosition(xe)),Jt.applyQuaternion($e.getWorldQuaternion(k).invert()),sn=Math.atan2(Jt.x,Jt.z)),p.scale.setScalar(b/(Number(ke?.bossScale224)||.82)),Ei(),p}function et(ke,Ze,$e,ht){let Et=Ja(ke);if(!Et)return ht.copy(Ze);let Ht=Wt.get(Et);Ht||(Ht=[],Et.traverse(en=>{en.isSkinnedMesh&&en.geometry?.attributes?.position?.count&&!/staff|sword|stone|effect|aura/i.test(en.name)&&Ht.push(en)}),Wt.set(Et,Ht)),Et.updateWorldMatrix(!0,!1),Et.updateMatrixWorld(!0),Et.getWorldPosition(Fe);let _t=$e==="tail"?.62:1.28;ht.copy(Fe).addScaledVector(vd,_t),Ge.copy(Ze).sub(ht),Ge.y=0,Ge.normalize(),ht.addScaledVector(Ge,$e==="tail"?.15:.3);let Tn=1/0;for(let en of Ht){let In=en.geometry.attributes.position.count,qi=Math.max(1,Math.ceil(In/352));for(let On=0;On<In;On+=qi){en.getVertexPosition(On,xe),xe.applyMatrix4(en.matrixWorld);let an=xe.y-Fe.y-_t;if(Math.abs(an)>($e==="tail"?.34:.56))continue;let Ri=xe.x-Fe.x,Nt=xe.z-Fe.z;if(Ri*Ri+Nt*Nt>.9**2)continue;let xn=(Ri-Ge.x*.4)**2+(Nt-Ge.z*.4)**2+an*an*1.3;xn<Tn&&(Tn=xn,ht.copy(xe))}}return ht}function Ye(ke){let Ze=ke.o,$e=Ze.parent;$e.updateWorldMatrix(!0,!1),Ee.copy($e.matrixWorld).invert(),Ze.position.copy(ke.wantP).applyMatrix4(t.matrixWorld).applyMatrix4(Ee),Ze.quaternion.copy($e.getWorldQuaternion(H).invert()).multiply(S).multiply(ke.wantQ),Ze.updateWorldMatrix(!1,!1)}let it=wt(),tt=wt(),vt=wt(),Ot=wt(),At=wt(),Kt=wt(),St=wt(),Yt=wt(),$t=wt();function qt(ke,Ze,$e){let ht=ke.mesh,Et=ke.i,Ht=ht.geometry;return $t.fromBufferAttribute(Ht.attributes.position,Et),$e.fromBufferAttribute(Ht.attributes.normal,Et),$t.addScaledVector($e,.015),ht.applyBoneTransform(Et,$t),$t.applyMatrix4(ht.matrixWorld),$e.copy($t).sub(Ze).normalize()}function An(){if(rt.visible){Oe.copy(p.matrixWorld).invert();for(let[ke,{a:Ze,b:$e,w:ht}]of De.entries()){Hl(Ze,it),Hl($e,tt),qt(Ze,it,At),qt($e,tt,Kt),St.copy(tt).sub(it).normalize(),vt.crossVectors(At,St).normalize(),Ot.crossVectors(Kt,St).normalize(),it.addScaledVector(At,.021),tt.addScaledVector(Kt,.021);for(let[Et,Ht,_t,Tn]of[[0,it,vt,-1],[1,it,vt,1],[2,tt,Ot,-1],[3,tt,Ot,1]])Yt.copy(Ht).addScaledVector(_t,Tn*ht*.5).applyMatrix4(Oe).toArray(Ne,ke*12+Et*3)}fe.attributes.position.needsUpdate=!0}}function on(ke=0,Ze=1/0,$e=0,ht=null,Et=!1,Ht=!0,_t=null,Tn=[]){if(Mt)return!1;ke=Number.isFinite(ke)?ke:0;let en=_t?.id??_t,In=Ht&&$e>0&&["bite","venom","tail"].includes(en),qi=TS(_t),On=Et&&In?qi:is($e),an=In?ES(On,qi):{wind:0,strike:0},Ri=Math.sin(ke*2.25),Nt=Ht&&Ze>=0&&Ze<.35?.065*Math.exp(-12*Ze)*Math.sin(Ze*23):0;p.rotation.y=sn,p.updateMatrixWorld(!0),t.getWorldQuaternion(S),I.copy(t.matrixWorld).invert(),jt=Ht?0:Math.max(jt,Gs((Number.isFinite(Ze)?Ze:0)/.53));let xn=en==="bite",yn=en==="venom",vn=en==="tail",Un=(xn||yn)&&In&&!!Ja(ht),Ci=0,Wr=0,Pi=0;if(gn.set(0,0,0),ci.set(0,0,0),Un?(t.localToWorld(Jt.copy(G)),(hn!==en||On<fn||rn!==ht||On>.52&&fn<=.52||Et)&&(et(ht,Jt,"bite",Cn),rn=ht),Re.copy(Cn).applyMatrix4(I),J.copy(Re).sub(G),Wr=is(Math.atan2(J.x,Math.max(.21,J.z)),-1.18,1.18),Pi=is(Math.atan2(-J.y,Math.hypot(J.x,J.z)),-.34,.57),gn.copy(J).multiplyScalar(an.strike*(yn?.34:1)),yn&&gn.length()>.95/b&&gn.setLength(.95/b),gn.y+=(.34*an.wind-.035*an.strike)/b,gn.z-=.39*an.wind/b,Ci=is(.72*an.wind+an.strike*(yn?.94:.72)-.39*Gs((On-qi)/.086),0,.97)):!In&&Ht&&(en==="bite"||en==="venom")&&(Ci=.08+.045*(Ri+.5)),vn&&In){if(Ci=.13*an.wind,hn!=="tail"||On<fn||!Te.length||Et){Te.length=0,t.localToWorld(Jt.copy(Y));for(let Rt of Tn.length?Tn:ht?[ht]:[]){if(!Ja(Rt))continue;let Ln=et(Rt,Jt,"tail",wt()),En=e(Ln.x,Ln.z);Number.isFinite(En)&&(Ln.y=Math.max(En+.4,Ln.y)),Ln.applyMatrix4(I),Te.some(Xn=>Xn.distanceToSquared(Ln)<.02**2)||Te.push(Ln)}Te.sort((Rt,Ln)=>Ln.distanceToSquared(R[$].p)-Rt.distanceToSquared(R[$].p)),Te.push(R[$].p)}}else Te.length&&(Te.length=0);for(let Rt=0;Rt<R.length;Rt++){let Ln=R[Rt],En=he[Rt],Xn=ge[Rt],_d=Xn/ge.at(-1),qs=Ln.wantP.copy(Ln.p);qs.x+=(.092*Math.sin(ke*1.56-_d*4)*En.head+.15*Math.sin(ke*1.84+_d*5)*En.tail+Nt*En.head)/b,qs.y+=(Math.max(0,Ri*.08+.03)*En.head+.025*(1+Ri)*En.tail)/b,qs.addScaledVector(gn,En.head),vn&&In&&Rt<$&&Te.length>1&&(Ve.getPoint(is(Xn/N*.98),Ti),qs.lerp(Ti,an.strike*is(En.tail*5.9)),qs.x+=.43*an.wind*En.tail/b,qs.y+=.15*an.wind*En.tail/b),jt>0&&(qs.y+=(v.min.y+.25/b-Ln.p.y)*jt*is(En.head*1.3+En.tail*.28),qs.x+=.61*jt*En.head/b)}let Ws=Rt=>{let Ln=Math.max(0,Rt-1),En=Math.min(Rt+1,R.length-1),Xn=R[Rt];Me.copy(R[En].p).sub(R[Ln].p).normalize(),ye.copy(R[En].wantP).sub(R[Ln].wantP).normalize(),Xn.wantQ.copy(k.setFromUnitVectors(Me,ye)).multiply(Xn.q)};for(let Rt=0;Rt<R.length;Rt++)Ws(Rt);if(k.setFromAxisAngle(vd,Wr*(an.strike+.28*an.wind)),P.setFromAxisAngle(gg,Pi*an.strike+jt*.44-.11*an.wind),L.wantQ.copy(k).multiply(P).multiply(L.q),L.wantP.copy(L.p).add(xe.copy(W.wantP).sub(W.p)),xn&&Un&&an.strike>.02){Jt.copy(K).applyQuaternion(L.wantQ).add(L.wantP),xe.copy(Re).sub(Jt).multiplyScalar(Et?1:an.strike**3);for(let Rt=$+1;Rt<R.length;Rt++)R[Rt].wantP.addScaledVector(xe,he[Rt].head**2);L.wantP.add(xe)}if(vn&&In&&Te.length>1&&an.strike>.05){Jt.copy(re).applyQuaternion(R[0].wantQ).add(R[0].wantP),ci.copy(Te[0]).sub(Jt).multiplyScalar(an.strike**2);for(let Rt=0;Rt<$;Rt++)R[Rt].wantP.addScaledVector(ci,he[Rt].tail**2)}for(let Rt=0;Rt<R.length;Rt++)Ws(Rt);for(let Rt of V)Ye(Rt);if(l.quaternion.copy(D).multiply(ie.setFromAxisAngle(gg,Ci)),p.updateMatrixWorld(!0),jt>.04){let Rt=0;for(let Ln of z){Hl(Ln,xe);let En=e(xe.x,xe.z);Number.isFinite(En)&&(Rt=Math.max(Rt,En+.027-xe.y))}if(Rt>.002){let Ln=t.getWorldScale(xe).y;if(Ln>.1){let En=Rt/Ln;L.wantP.y+=En;for(let Xn=$+1;Xn<R.length;Xn++)R[Xn].wantP.y+=En*Math.min(1,he[Xn].head*1.96);for(let Xn=$+1;Xn<R.length;Xn++)Ws(Xn);for(let Xn of V)Ye(Xn);p.updateMatrixWorld(!0)}}}return An(),hn=In?en:null,fn=On,!0}function xi(ke,Ze="low"){return Mt?ke.set(0,0,0):Ze==="muzzle"||Ze==="venom"||Ze==="jaw"?h.getWorldPosition(ke):Hl(We[Ze]??We.low,ke)}function Qn(ke){return rn&&["bite","venom"].includes(hn)?ke.copy(Cn):null}function Ei(){if(!Mt){for(let{o:ke,localP:Ze,localQ:$e}of V)ke.position.copy(Ze),ke.quaternion.copy($e);l.quaternion.copy(D),hn=null,rn=null,jt=0,fn=0,Te.length=0,p.rotation.y=sn,p.updateMatrixWorld(!0),An()}}function ms(){Mt||(Mt=!0,p.removeFromParent(),new Set(s.map(ke=>ke.skeleton)).forEach(ke=>ke.dispose()),vg([...n,...de,rt]),p.clear(),It=null)}return{group:p,mount:ot,setPhase:Ke,pose:on,impact:xi,victimSurface224:Qn,clear:Ei,dispose:ms,bounds:{height:A,width:x.x*b,depth:x.z*b},asset:"serpentBoss224.glb"}}var _g=["samsonRig202.glb","joshuaRig213.glb","mosesCast143.glb","davidRig212.glb","aaronRig214.glb"],CS=Object.freeze([[3.14,-1.08],[2.55,.94],[2.11,4.48],[6.48,-1.22],[5.2,5.62],[5.66,2.5]]),PS=[Ho[1],Ho[3],Ho[0],Ho[2],Ho[4]],Wl=(i=0,e=0,t=0)=>new ne(i,e,t),Ka=i=>Math.max(0,Math.min(1,i));function IS(i,e){let t=e.logical,n=e.skill;return t==="duo"?"duo":i===26?n===0?"jaw":t==="samsonGate"?"gate":t==="samsonJawSweep"?"sweep":"sign":i===4?n===0?"blade":t==="joshuaJordan"?"jordan":t==="joshuaJericho"?"jericho":"sign":i===13?n===0?"wind":t==="staffSnake"?"snake":t==="redSea"?"sea":"plague":i===5?n===0?"sling":t==="davidMarkedStone"||n===2?"ela":"mark":i===28?n===0?"staff":t==="aaronSupport"?"support":"budding":"sign"}function LS(i,e,t,n,s){let r=e.scene,o=new Lo(r),a=e.animations.map(m=>o.clipAction(m).play());if(a.length<3)throw Error("\uBAA8\uC138 \uC6D0\uBCF8 \uB3D9\uC791\uC774 \uC5C6\uC5B4\uC694.");let c=(m,p)=>{a.forEach((M,v)=>M.enabled=m===v),a[m].time=Math.min(Math.max(0,p),a[m].getClip().duration-.001),o.update(0)};c(2,0);let l=new Lt().setFromObject(r,!0);r.scale.multiplyScalar(2.44/(l.max.y-l.min.y)),r.position.y-=new Lt().setFromObject(r,!0).min.y;let u=r.scale.y,h=V0(t,Gi,{compact:s}),f=j0(t,Gi,{compact:s});h.attach(r),f.attach(r),f.setGroundParty215?.(n);let d=null;function g(){d=null,f.clear(),h.clear(),c(2,0),r.scale.y=u,r.rotation.y=1.58}return g(),{begin(m,p,M){return d={kind:m,target:p,others:M,contact:m==="snake"?Hs:m==="sea"?1.22:.93,dur:m==="snake"?X0:m==="sea"?2.6:1.48},d},frame(m,p=!1){if(!d)return;let{kind:M,target:v,others:x,contact:T,dur:A}=d,b=m-T;r.rotation.y=Pm(m,A);let I=M==="snake"?0:M==="sea"?1:2,S=I===1?1.08:2.32;c(I,I===0?m:b<0?I===1?Math.min(S,m/.59*S):S*m/T:S+(a[I].getClip().duration-S)*Ka(b/(A-T))),M==="snake"?f.frame(p?T:m,v):(M==="sea"||M==="wind")&&h.renderFrame(M==="sea"?1:0,p?T:m,T,x,v,i,700,36)},finish:g,idle(m){d||(r.rotation.y=1.58,r.scale.y=u*(1+.005*Math.sin(m*2.7)))},dispose(){y(),o.stopAllAction(),o.uncacheRoot(r)}};function y(){f.clear(),h.clear()}}var Mg=(i,e)=>{let[t,n]=e,s=new mt;return s.position.set(t,Gi(t,n),n),i.add(s),{root:s,hp:1,max:1,castHeight:1,hit:-1e6}};function bg(i,e,t,n=null,{compact:s=!0,roster:r=mr}={}){let o=PS.map(E=>Mg(i,E)),a=pd.map((E,R)=>{let L=Mg(i,E);return L.root.userData.armySlot215=R,L.root.scale.setScalar(.82),L}),c=n?Md(n,{ground:Gi}):null,l=new Map,u=null,h=null,f=!1,d=!1,g=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,y=w0(i,o,{reduced:g}),m=r.map((E,R)=>{let L=o[R];if(L.id=E,L.hp=E===null?0:1,L.root.visible=E!==null,E===null)return null;let D=e[mr.indexOf(E)];if(!D?.scene)throw Error("\uC120\uD0DD\uD55C \uB3D9\uB8CC\uC758 3D \uC6D0\uBCF8\uC774 \uC5C6\uC5B4\uC694.");if(E===26){L.root.add(D.scene);let V=Qm(i,L,D,Gi);return V.sound.setMuted(!0),V}if(E===4)return b0.create(i,L,D,Gi,{allies:o,foes:a});if(E===13)return L.root.add(D.scene),LS(L.root,D,i,o,s);if(E===5)return c0(i,L,D,Gi,{allies:o});if(E===28)return N0(i,L,D,Gi,{allies:o,presentation228:{compact:s,reduced:g,teamWard:!0}});throw Error("\uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uB3D9\uB8CC")}),p=Wl(),M=Wl(),v=0;function x(){y.clear(),h&&(m[h.slot].finish?.(),h=null);for(let E of a)E.hit=-1e6,E.counter=0}function T(E){if(d)return;x(),u=E;let R=E.stage===10&&E.wave===3,L=R?CS:pd;l=new Map;for(let D of E.allies){let V=o[D.slot];V.hp=D.hp,V.max=D.maxHp,V.id=D.id,V.name=D.name,V.root.visible=D.hp>0,m[D.slot]?.finish?.(),D.hp||m[D.slot]?.terminal?.(!1,.8)}for(let D of E.enemies){let V=a[D.slot],[G,Y]=L[D.slot];if(V.root.position.set(G,Gi(G,Y),Y),V.id=D.id,V.hp=D.hp,V.max=D.maxHp,V.name=D.name,V.row=D.row==="front"?0:1,V.boss224=D.kind==="boss",V.root.visible=D.hp>0,V.castHeight=D.kind==="boss"?1.24:D.row==="front"?.89:1.12,V.kind!==D.kind)if(V.skin?.dispose(),V.skin=null,V.kind==="boss"&&c&&(c.clear(),c.group.removeFromParent(),f=!1),D.kind==="boss"){if(!c)throw Error("\uBCF4\uC2A4 \uC2E4\uBAA8\uB378\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694.");c.mount(V,o),f=!0,V.skin=null,V.plantImpact223=(j,K)=>c.impact(j,K),V.getPlantRig223=()=>null}else V.skin=t.create(D.kind),V.root.add(V.skin.group),V.plantImpact223=j=>V.skin.impact(j),V.getPlantRig223=()=>V.skin;V.kind=D.kind,V.root.userData.plantRole223=D.kind,V.boss224&&c.setPhase(E.boss?.phase??1),l.set(D.id,V)}i.updateMatrixWorld(!0);for(let D of m)D?.idle?.(v);A(0)}function A(E,R=null,L=0,D=0){for(let V of a){if(!V.root.visible)continue;let G=!!h?.handled&&R?.hits?.some(re=>re.target===V.id&&re.drop),Y=G?Ka((D-h.contact)/.53):0,j=Ka(1-(v-V.hit)/.23),K=R?.counter?.source===V.id&&L>0?L:0;if(V.boss224){let re=o[R?.counter?.slot],ee=String(R?.counter?.kind??""),U=/독|venom|dart|poison/i.test(ee)?"venom":/tail|coil|휩|꼬리|sweep/i.test(ee)?"tail":ee==="fruit"?"fruit":"bite";c.pose(v,G?D-h.contact:v-V.hit,K,re?.root,!1,!G&&V.hp>0,K?{id:U,contact:.61,duration:1}:null,re?[re.root]:[])}else{let re=o[R?.counter?.slot]?.hp?o[R.counter.slot]:o.find(q=>q.hp>0)??o[0],ee=re.root.position.x-V.root.position.x,U=re.root.position.z-V.root.position.z;V.skin.pose(Math.atan2(ee,U),v*2.4+V.id,Math.sin(Math.PI*Math.min(1,K/.5))*.6,K?Math.sin(Math.PI*Ka((K-.25)/.72)):0,j,0,Y)}}}function b(E){x();let R=o[E.actor];if(!R)throw Error("\uC54C \uC218 \uC5C6\uB294 \uB3D9\uC791 \uC8FC\uCCB4");let L=l.get(E.target)??l.get(E.hits?.[0]?.target)??a.find(re=>re.hp),D=(E.hits||[]).map(re=>l.get(re.target)).filter(Boolean),V=D.length?D:L?[L]:[],G=(E.heals||[]).map(re=>o[re.slot]).filter(Boolean),Y=m[E.actor],j=IS(R.id,E),K=null;return["jaw","sweep","gate"].includes(j)?K=Y.begin(j==="gate"?2:0,L,a):j==="blade"||j==="jericho"?K=Y.begin(j==="blade"?0:1,L,V):["wind","snake","sea","plague"].includes(j)?K=Y.begin(j,L,V):["sling","mark","ela"].includes(j)?K=Y.begin(j==="ela"?1:0,L,a):j==="staff"&&Y.beginFallback?K=Y.beginFallback(L,a):j==="support"?K=Y.begin(1,R,o.filter(re=>re.hp>0)):j==="budding"&&(K=Y.begin(2,G[0]??R,G.length?G:o.filter(re=>re.hp))),h={slot:E.actor,event:E,v:j,action:K,contact:K?.contact??.65,dur:K?.dur??1.32,target:L,dest:V,friends:G,handled:!1},h}function I(E,R){if(d)return;v+=Math.min(.1,Math.max(0,E));let L=h,D=0;if(L){R==null&&(R=0);let V=Math.min(L.dur,R);if(L.action&&m[L.slot].frame(V,!1),!L.handled&&R>=L.contact){L.handled=!0,L.action&&m[L.slot].frame(L.contact,!0);for(let G of L.event.hits||[]){let Y=l.get(G.target);Y&&(Y.hit=v)}}R>=L.dur&&(D=Ka((R-L.dur)/.66),L.returned||(m[L.slot].finish?.(),L.returned=!0))}for(let V=0;V<m.length;V++)o[V].hp&&(!L&&u?.status==="win"&&m[V].terminal?m[V].terminal(!0,.85):(!L||V!==L.slot||L.returned||!L.action)&&m[V].idle?.(v+V*.14),L&&D>.55&&D<1&&L.event.counters?.some(G=>G.slot===V&&G.damage>0)&&m[V].react?.((D-.55)*.66));return A(E,L?.event,D,R??0),y.frame(L,R,l),v}function S(E,R,L=Wl()){let D=E==="ally"?o[R]:l.get(R);return D?E==="enemy"?D.plantImpact223(L):(D.root.getWorldPosition(L),L.add(Wl(0,1.4,0))):null}function _(){d||(x(),d=!0,m.forEach(E=>{E?.sound?.close(),E?.dispose?.()}),c?.dispose(),y.dispose(),t.dispose())}return{apply:T,start:b,sample:I,clear:x,anchor:S,dispose:_,allies:o,foes:a,who:m,byId:()=>l,get boss(){return c},setBoss(E){c||(c=Md(E,{ground:Gi}))},bossMounted:()=>f,active:()=>h}}var DS=`
 float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float grain(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }`;function Sg(i,e,t,n,s){let r=s?.fall217??((m,p)=>[m,p]),o=new He(...s?.mouth??[-.35,-6.83]),a={t:e,mouth:{value:o}};function c(m,p){let M=new Zt({uniforms:a,side:at,vertexShader:`
    uniform float t;
    varying vec2 v,p;
    void main(){
     v=uv;p=position.xz;
     vec3 point=position;
     point.y+=.012*sin(p.x*4.+p.y*7.-t*2.)+.006*sin(p.y*12.+t*3.);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
    }`,fragmentShader:`
    uniform float t;
    uniform vec2 mouth;
    varying vec2 v,p;
    ${DS}
    void main(){
     ${p}
     gl_FragColor=vec4(color,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});i.add(new ct(m,M))}let l=new Vn(38,4,154,22).rotateX(-Math.PI/2),u=l.attributes.position;for(let m=0;m<u.count;m++){let p=u.getX(m);u.setXYZ(m,p,-.17,u.getZ(m)+n(p))}c(l,`
   vec2 q=vec2(p.x-.54*t,v.y*4.);
   float n=grain(q*vec2(1.7,5.));
   float r=grain(q*vec2(4.,15.)+n+vec2(t*.62,0.));
   float edge=abs(v.y-.5)*4.+.13*(n-.5);
   float shallows=smoothstep(.36,1.43,edge);
   vec3 color=mix(vec3(.020,.134,.116),vec3(.18,.37,.215),shallows);
   float reflected=grain(vec2(p.x*1.15+r*.32,v.y*3.+n*.46));
   color=mix(color,vec3(.48,.67,.61),.36*smoothstep(.32,.94,reflected)*(.34+r));
   color*=.83+.28*n;
   float light=smoothstep(.73,.92,r)*smoothstep(.3,.8,n);
   float rim=smoothstep(1.15,1.45,edge)*smoothstep(.27,.8,r);
   vec2 delta=(p-mouth)*vec2(.72,1.);
   float d=length(delta)+.12*(r-.5);
   float ring=smoothstep(.67,.99,sin(d*14.-t*5.))*(1.-smoothstep(.35,1.85,d));
   float churn=1.-smoothstep(.21,.81,d+.31*(n-.5));
   float foam=max(rim,max(churn*(.52+.48*r),ring*.52));
   color=mix(color,vec3(.70,.83,.77),foam*.77)+light*vec3(.42,.40,.27);
   // A shallow silty shelf on the near bank lets the narrow, sparkling main
   // channel read farther away. Same moving water surface, bank and landing.
   float pocket=1.-smoothstep(3.25,7.35,abs(p.x+.75));
   float lip=.51+.047*sin(p.x*.75)+.105*(n-.5);
   float shelf=pocket*(1.-smoothstep(lip-.065,lip+.045,v.y))*smoothstep(.48,1.18,d);
   vec3 pebbles=mix(vec3(.115,.145,.079),vec3(.39,.31,.17),.28+.50*r)*(.88+.20*n);
   color=mix(color,pebbles+vec3(.048,.046,.024)*light,shelf*.95);
 `);let h=new Vn(1,1,32,88),f=h.attributes.position;for(let m=0;m<f.count;m++){let p=f.getX(m),M=h.attributes.uv.getY(m),[v,x]=r(.41*Math.sin(M*4.66)+p*(.83+.96*M+.115*Math.sin(17*M)),-10.48+3.65*M),T=(I,S)=>st.smoothstep(M+.045*p,I,S),A=1.55-.61*T(.17,.31)-.49*T(.49,.62)-.68*T(.82,1),b=Math.max(A,t(v,x)+.049)-.046*p*p;f.setXYZ(m,v,b,x)}c(h,`
   float f=v.y;
   float lane=v.x+.016*sin(f*12.+v.x*7.)+.01*sin(f*23.+t);
   float a=grain(vec2(lane*16.,f*6.-t*2.9));
   float b=grain(vec2(lane*38.+a,f*12.-t*5.));
   float streak=.63*a+.37*b;
   float rim=smoothstep(.29,.5,abs(v.x-.5));
   float drop=smoothstep(.06,.24,f)-smoothstep(.24,.38,f)
             +smoothstep(.42,.56,f)-smoothstep(.56,.69,f)+smoothstep(.79,.95,f);
   float froth=exp(-abs(f-.33)*33.)+exp(-abs(f-.64)*36.)+smoothstep(.86,.99,f);
   float foam=clamp(.6*rim+.7*froth+smoothstep(.46,.84,streak)*(.45+drop),0.,1.);
   vec3 color=mix(vec3(.019,.18,.17),vec3(.24,.52,.47),streak+.22*drop);
   color=mix(color,vec3(.78,.89,.85),foam*(.64+.36*b));
 `);let d=new lt,g=[];for(let m=0;m<104;m++)g.push(m*.618034%1,m*.754878%1,m*.414214%1);d.setAttribute("position",new Qe(g,3));let y=new cs(d,new Zt({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`
   uniform float t;uniform vec2 mouth;varying float alpha;
   void main(){
    float age=fract(t*(1.25+.85*position.y)+position.z);
    float x=position.x*2.-1.;
    vec2 at=mouth+vec2(x*(.67+.48*age),age*(.26+.86*position.y));
    float y=-.14+4.*age*(1.-age)*(.06+.38*position.z*position.z);
    vec4 mv=modelViewMatrix*vec4(at.x,y,at.y,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp((28.+48.*position.y)/(-mv.z),1.,6.);
    alpha=(1.-age)*.84;
   }`,fragmentShader:`
   varying float alpha;
   void main(){
    float fade=1.-smoothstep(.1,.5,length(gl_PointCoord-.5));
    gl_FragColor=vec4(.88,1.,1.,alpha*fade);
   }`}));y.frustumCulled=!1,i.add(y)}async function wg(i,e,t,n){let s=new ls,[r,o]=await Promise.all([t,n].map(l=>s.loadAsync(l)));for(let l of[r,o])l.colorSpace=ln,l.wrapS=Er;let a=new Zt({depthWrite:!1,depthTest:!1,uniforms:{mist:{value:i.fog.color},sky:{value:r},ridge:{value:o},artYaw:{value:-2.24},clock:e},vertexShader:`
   varying vec3 ray;
   void main(){
    ray=vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
    gl_Position=vec4(position.xy,1.,1.);
   }`,fragmentShader:`
   varying vec3 ray;
   uniform sampler2D sky,ridge;
   uniform float clock,artYaw;uniform vec3 mist;
   void main(){
    vec3 dir=normalize(ray);
    float raw=atan(dir.x,-dir.z)+artYaw;
    float yaw=atan(sin(raw),cos(raw)),alt=asin(dir.y)+max(0.,viewMatrix[1][2]-.09)*.80;
    vec2 cloudUV=vec2(.5+yaw*.74+.014*sin(clock*.11),.12+alt*3.55);
    vec2 hillUV=vec2(.5+yaw*.92,max(.24,.31+alt*3.45));
    vec3 clouds=texture2D(sky,cloudUV).rgb;
    vec3 ranges=texture2D(ridge,hillUV).rgb;
    float haze=smoothstep(.52,.68,hillUV.y);
    vec3 color=mix(ranges,clouds,haze);
    float foot=(1.5-cameraPosition.y)/max(30.,length(cameraPosition)+27.);
    color=mix(mist,color,smoothstep(foot-.012,foot+.083,asin(dir.y)));
    float sun=exp(-9.*length(vec2(yaw+.33,alt-.14)));
    color+=vec3(1.,.72,.32)*sun*.32;
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`}),c=new ct(new Vn(2,2),a);return c.renderOrder=-100,c.frustumCulled=!1,i.add(c),c}async function Ag(i,e,t,n,s,r=Za){let o=new ls,a=new cr,[c,l,u,...h]=await Promise.all([...["grass","soil","herbs"].map(E=>o.loadAsync(E+"186.webp")),...["A","B"].map(E=>a.loadAsync("rock"+E+"186.glb"))]),f=document.createElement("canvas"),d=f.width=u.image.width,g=f.height=u.image.height,y=f.getContext("2d");y.drawImage(u.image,0,0);let m=y.getImageData(0,0,d,g),p=m.data;for(let E=0;E<p.length;E+=4){let R=Math.min(p[E],p[E+1],p[E+2]),L=Math.min(1,(250-R)/100);if(p[E+3]=255*L,L>0)for(let D=E;D<E+3;D++)p[D]=255-(255-p[D])/L}y.putImageData(m,0,0),u.image=f,u.needsUpdate=!0;for(let E of[c,l,u])E.colorSpace=ln,E.anisotropy=4;e.material.onBeforeCompile=E=>{Object.assign(E.uniforms,{grass:{value:c},soil:{value:l}}),E.vertexShader=`varying vec3 groundXZ;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundXZ=vec3(position.xz,uv.x);`),E.fragmentShader=`varying vec3 groundXZ;uniform sampler2D grass,soil;
`+E.fragmentShader.replace("#include <color_fragment>",`
   vec2 p=groundXZ.xy;
   vec2 u=abs(mod(p*.21,2.)-1.)*.87+.11;
   vec2 v=abs(mod(mat2(.8,.6,-.6,.8)*p*.138,2.)-1.)*.87+.11;
   vec3 g=texture2D(grass,u).rgb;
   vec3 d=texture2D(soil,v).rgb;
   float edge=abs(p.y+.24*sin(p.x*1.6))+.15*sin(p.y*6.+p.x*3.)+1.35*(g.g-d.g);
   float trail=smoothstep(.95,2.4,edge);
   // Keep both painted textures; let worn grass link both groups rather
   // than cutting the field with an unrelated stripe of bare earth.
   float open=groundXZ.z;
   float grain=.09*sin(p.x*1.3+p.y)+.08*cos(p.y*3.-p.x);
   vec3 turf=mix(d,g,mix(trail,.49+.10*(g.g-d.g),open));
   float value=dot(turf,vec3(.26,.59,.15));
   turf=mix(turf,vec3(1.13,1.065,.81)*value,.13*open);
   diffuseColor.rgb*=turf*(.90+.055*open+grain*(1.-.64*open));
  `)},e.material.needsUpdate=!0;let M=186,v=()=>(M=M*16807%2147483647)/2147483647,x=new yt,T=[],A=[];for(let E=0;E<285;E++){let R=v()*24-12,L=v()*19-12,D=v()<.35?6+Math.floor(v()*4):Math.floor(v()*6);for(let V=0;V<6;V++){let G=R+v()*1.5-.75,Y=L+v()-.5,j=t(G,Y);if(j<-.08||Math.abs(Y)<1.72||Math.abs(G)<1.3&&Y<-4)continue;let K=Math.abs(Y-n(G))<1.7?11:V<3?D:Math.floor(v()*6),re=(K===11?.6:K>5?.38:.31)*(.64+v()*.9);x.position.set(G,j-.05,Y),x.scale.setScalar(re),x.rotation.y=v()*1.5-.75;let ee=r(G,Y)<.32;for(let U=0;U<2;U++)x.rotation.y+=Math.PI/2,x.updateMatrix(),ee&&(T.push(x.matrix.clone()),A.push(K%4,2-Math.floor(K/4)))}}let b=new Vn(1,1).translate(0,.37,0);b.setAttribute("cell",new Ni(new Float32Array(A),2));let I=new Tt({map:u,side:at,alphaTest:.24});I.onBeforeCompile=E=>{E.uniforms.wind=s,E.vertexShader=`attribute vec2 cell;uniform float wind;
`+E.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vMapUv=(cell+uv*.96+.02)/vec2(4.,3.);`).replace("#include <begin_vertex>",`#include <begin_vertex>
   transformed.x+=.105*uv.y*uv.y*sin(wind*1.85+instanceMatrix[3].x*1.3+instanceMatrix[3].z);`),E.fragmentShader=E.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   diffuseColor.rgb*=.76+.24*vMapUv.y;`)};let S=new Bt(b,I,T.length);T.forEach((E,R)=>S.setMatrixAt(R,E)),i.add(S);let _=cg.map(E=>E.slice());for(let E=0;E<58;E++){let R=v()*23-11.5,L=E%2&&Math.abs(R+.75)<5.1,D=n(R)+(L?-1:E%2?1:-1)*(1.27+v()*.55+(L?.4:0));Math.abs(R)>1.25&&_[E%3?0:1].push([R,D,(.35+v()**2*1.33)*(L?.78:1)])}h.forEach(({scene:E},R)=>{E.updateMatrixWorld(!0);let L=new Lt().setFromObject(E),D=L.getSize(new ne),V=L.getCenter(new ne),G=_[R].map(([Y,j,K])=>{let re=K/Math.max(D.x,D.z);return x.scale.setScalar(re),x.rotation.y=v()*5,x.position.set(Y,t(Y,j)-.09*K,j),x.updateMatrix(),x.matrix.clone().multiply(new ft().makeTranslation(-V.x,-L.min.y,-V.z))});E.traverse(Y=>{if(!Y.isMesh)return;let j=new Bt(Y.geometry,Y.material,G.length);G.forEach((K,re)=>j.setMatrixAt(re,K.clone().multiply(Y.matrixWorld))),j.castShadow=j.receiveShadow=!0,i.add(j)})})}async function Tg(i,e,t,n){let s=n?.fall217??((D,V)=>[D,V]),r=n?.shore217??((D,V)=>V),[o,a]=await Promise.all([new cr().loadAsync("tree185.glb"),new ls().loadAsync("leaf185.webp")]),c=o.scene,l=new Lt().setFromObject(c),u=4.43,h=u/(l.max.y-l.min.y);c.scale.setScalar(h);let[f,d]=s(0,-11.75);c.position.set(f,t(f,d)-l.min.y*h-.31,d),i.add(c),c.updateMatrixWorld(!0);let g=[];if(c.traverse(D=>{if(!D.isMesh)return;D.castShadow=!0;let V=D.geometry.attributes.position;for(let G=0;G<V.count;G++){let Y=new ne().fromBufferAttribute(V,G).applyMatrix4(D.matrixWorld),j=Math.hypot(Y.x,Y.z+11.75),K=(Y.y-1.6)/u;K>.49&&j+K*2.95>2.62&&g.push(Y)}}),!g.length)throw Error("Missing branches");let y=142,m=()=>(y=y*16807%2147483647)/2147483647,p=document.createElement("canvas");p.width=a.image.width,p.height=a.image.height;let M=p.getContext("2d");M.drawImage(a.image,0,0);let v=M.getImageData(0,0,p.width,p.height),x=v.data;for(let D=0;D<x.length;D+=4)Math.min(x[D],x[D+1],x[D+2])>160&&(x[D]=70,x[D+1]=125,x[D+2]=38,x[D+3]=0);M.putImageData(v,0,0),a.image=p,a.colorSpace=ln,a.needsUpdate=!0;let T=new Vn(1,1,3,3),A=540,b=[],I=[],S=new yt,_=new Zt({side:at,uniforms:{wind:e,leaves:{value:a}},vertexShader:`uniform float wind;attribute vec2 tile;attribute float shade;varying vec2 v;varying float tint;
 void main(){
 vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
 p.x+=.069*sin(wind*1.5+p.z*2.+p.x)*uv.y;p.y+=.036*sin(p.x*2.+wind*2.2)*uv.y;
 tint=shade+.18*uv.y;v=(tile+uv*.978+.011)/vec2(3.,2.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`uniform sampler2D leaves;varying vec2 v;varying float tint;
 void main(){
 vec4 sampleLeaf=texture2D(leaves,v);vec3 c=sampleLeaf.rgb;
 if(sampleLeaf.a<.42)discard;
 gl_FragColor=vec4(c*tint+vec3(.018,.016,.006),1.);
 #include <colorspace_fragment>
 }`}),E=new Bt(T,_,A),R=new Bt(new el([new He(0,-.12),new He(.067,-.1),new He(.086,-.04),new He(.073,.015),new He(.024,.094),new He(.01,.143),new He(0,.15)],10),new kt({color:16758825,emissive:10571269,roughness:.23}),38);for(let D=0;D<A;D++){let V=g[Math.floor(m()*g.length)],G=.94+m()*.9;S.position.copy(V),S.position.y+=.05+m()*.41,S.rotation.set(m()-.52,(m()-.5)*2.6,(m()-.5)*1.45),S.scale.set(G,G*.91,G),S.updateMatrix(),E.setMatrixAt(D,S.matrix);let Y=D%11<6?[0,3,4,5,1,1][D%11]:V.y<4.8?2:1;b.push(Y%3,1-Math.floor(Y/3)),I.push(.6+.21*(V.y-4)-.09*V.x+m()*.35),D<R.count&&(S.position.copy(V),S.position.y-=.26,S.rotation.set(0,0,m()*.3-.15),S.scale.setScalar(.9+.44*m()),S.updateMatrix(),R.setMatrixAt(D,S.matrix))}T.setAttribute("tile",new Ni(new Float32Array(b),2)),T.setAttribute("shade",new Ni(new Float32Array(I),1)),i.add(E,R);let L=new Bt(T,_,420);for(let D=0;D<L.count;D++){let V=D%6,G=[-6,6.8,-8.6,9.4,-4.9,5.8][V],Y=[-8.7,-8.3,-10,-12,-14,-14][V],j=[-6.95,7.55,-8.6,9.4,-4.9,5.8][V],K=r(j,[-10.5,-10.15,-10,-12,-14,-14][V]),re=D*2.4,ee=m()*[1.77,1.82,2.28,2.15,1.65,1.92][V],U=[2.9,2.15,3.76,4.18,2.1,3.25][V];if(S.position.set(j+Math.cos(re)*ee,U+t(j,K)-t(G,r(G,Y))+m()*1.31-ee*.51,K+Math.sin(re)*ee),S.rotation.set(m()-.5,m()*2-1,m()*1.5-.75),S.scale.setScalar(1.62+m()*.98),S.updateMatrix(),L.setMatrixAt(D,S.matrix),D<6){let q=c.clone();q.scale.multiplyScalar((U+.44)/u),q.rotation.y=V*2.4,q.position.set(j,t(j,K)-l.min.y*q.scale.y-.22,K),i.add(q)}}i.add(L)}async function Eg(i){let e=mg("team=5&enemies=6"),{sceneryHill:t,bank:n,fall217:s,clearing211:r}=e,o=Math.PI,a=241,c=()=>(a=a*16807%2147483647)/2147483647;i.background=new Ue(12640235),i.fog=new Wc(11978412,11,40);let l=new mt;i.add(l);let u=2.06,h=new Io(16771007,u);h.position.set(1.85,10,-7.15),h.castShadow=!0,Object.assign(h.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:35}),h.shadow.mapSize.set(1024,1024),h.shadow.bias=-5e-4,h.shadow.normalBias=.025,i.add(h,new al(16775142,9675914,1.34));let f=new Ro,d=new tl(1,1,7),g=new _i,y=(R,L,D,V,G=1,Y=G,j=G)=>(R.position.set(L,D,V),R.scale.set(G,Y,j),R),m=new Map,p=new yt;function M(R,L,D,V,G,Y,j,K,re=0,ee=0){m.has(R)||m.set(R,[]),y(p,D,V,G,Y,j,K),p.rotation.set(0,ee,re),p.updateMatrix(),m.get(R).push([p.matrix.clone(),new Ue(L)])}let v=new Vn(56,46,194,170).rotateX(-o/2).translate(0,0,-7),x=v.attributes.position,T=[];for(let R=0;R<x.count;R++){let L=x.getX(R),D=x.getZ(R),V=t(L,D),G=Math.abs(D+.42*Math.sin(L*1.35))+.42*Math.sin(2*L+D*3)+c()*.56,Y=r(L,D),j=st.lerp(st.smoothstep(G,1.4,2.97),.68,Y);v.attributes.uv.setX(R,Y),x.setY(R,V-.055+c()*.045);let K=new Ue(14131557).lerp(new Ue(9023294),j);K.multiplyScalar(.79+c()*.21+.13*Math.sin(L*1.45+D*2)+.09*Math.sin(D*5)),T.push(K.r,K.g,K.b)}v.setAttribute("color",new Qe(T,3)),v.computeVertexNormals();let A=new ct(v,new Dr({vertexColors:!0}));A.receiveShadow=!0,l.add(A);let b={value:0},I=Tg(l,b,t,e),S=wg(i,b,"sky187.webp","ridge187.webp"),_=Ag(l,A,t,n,b,r);Sg(l,b,t,n,e);for(let R=0;R<28;R++){let L=c()*40-20,D=c()*22-21;if(Math.abs(L)<10||D>-16||Math.abs(D-n(L))<2)continue;let V=t(L,D),G=.58+c()*.55;M(d,6635820,L,V+2*G,D,G*.53,G*6,G*.5,.08);for(let Y=0;Y<6;Y++){let j=Y*2.4;M(f,[2643780,4552241,6919731,9614401,11844920,6456362][Y],L+Math.sin(j)*G*1.4,V+G*(3.2+Y*.41),D+Math.cos(j)*G,G*2,G*1.28,G*1.7,c()*.42)}M(f,6385735,L,V,D+1,G,G*.65,G*.9)}for(let R=0;R<45;R++){let L=c(),[D,V]=s(.41*Math.sin(L*6)+(R%2?1:-1)*(.57+.61*L+c()*.23),-10.48+L*4.7),G=.1+c()*.29;M(f,R%4?8678480:7701049,D,t(D,V),V,G,G*.73,G*.86)}for(let[R,L]of m){let D=new Bt(R,new Dr,L.length);L.forEach(([V,G],Y)=>{D.setMatrixAt(Y,V),D.setColorAt(Y,G)}),D.castShadow=R!==d||L.length<1e3,D.receiveShadow=!0,l.add(D)}if(m.clear(),(await Promise.allSettled([I,S,_])).some(R=>R.status==="rejected"))throw Error("\uC5D0\uB374 \uBC30\uACBD\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694.");return l.rotation.y=-2.24,{breeze:b,sun:h,scenery:l,hill:e.hill}}var US=(i=0,e=0,t=0)=>new ne(i,e,t),Yl=(i,e,t)=>Math.max(e,Math.min(t,i));var ql=16,Xl=50;function NS(i,e,t){let n=[],s=[];for(let r of[...i].filter(o=>!o.hidden).sort((o,a)=>o.y-a.y||o.i-a.i)){let o=0,a=0,c=1/0;for(let l of[0,-1,1,-2,2,-3,3,-4,4])for(let u of[0,-.5,.5,-1,1,-1.5,1.5,-2,2]){let h=Yl(r.x+u*(Xl+2),Xl/2+2,e-Xl/2-2),f=Yl(r.y+l*(ql+2),ql/2+2,t-ql/2-2),d=n.reduce((y,m)=>y+Math.max(0,Xl+2-Math.abs(h-m.x))*Math.max(0,ql+2-Math.abs(f-m.y)),0),g=(h-r.x)**2*1.25+(f-r.y)**2+d*1e5;g<c&&(o=h,a=f,c=g)}s[r.i]={x:o,y:a},n.push(s[r.i])}return s}function Qa(...i){let e=new Set,t=new Set,n=new Set,s=new Set;for(let r of i)r?.traverse?.(o=>{o.geometry&&e.add(o.geometry),o.skeleton&&s.add(o.skeleton);for(let a of[].concat(o.material||[])){t.add(a);for(let c of Object.values(a))c?.isTexture&&n.add(c);for(let c of Object.values(a.uniforms||{}))c.value?.isTexture&&n.add(c.value)}});s.forEach(r=>r.dispose()),e.forEach(r=>r.dispose()),t.forEach(r=>r.dispose()),n.forEach(r=>{r.dispose(),r.image?.close?.()})}async function Rg(i,{stage:e,signal:t,roster:n=mr,sound:s=!0,onCue:r=()=>{},onSelect:o=()=>{},onFailure:a=()=>{}}){let c=i.querySelector("canvas"),l=i.querySelector(".svLabels229"),u=new qc,h=new Bn(36,1,.1,90),f,d,g,y=!1,m=null,p=null,M=0,v=1,x=1,T=0,A=1,b=!1,I,S=!0,_=[],E=[],R=[],L=new cr,D=null,V=[],G=xm(s),Y=ym(X),j=vm(NS);function K(){M=0,G.pause(b||document.hidden),Y.suspend(b||document.hidden)}function re(){if(y)return;y=!0,Y.dispose(),G.close(),M=0,I?.disconnect(),document.removeEventListener("visibilitychange",U),c.removeEventListener("webglcontextlost",ee),c.removeEventListener("pointerup",Z),t?.removeEventListener("abort",re),p&&(p.finish(),p=null),d?.dispose(),S||Qa(u,...V),V=[];let z=f&&!f.getContext?.()?.isContextLost?.();f?.dispose(),z&&f.forceContextLoss?.(),l.replaceChildren()}function ee(z){z.preventDefault(),y||(re(),a("3D \uADF8\uB798\uD53D \uC5F0\uACB0\uC774 \uC911\uB2E8\uB410\uC5B4\uC694. \uAE30\uC874 2D\uB85C \uB3CC\uC544\uAC00 \uC8FC\uC138\uC694."))}function U(){y||K()}function q(){v=Math.max(1,i.clientWidth),x=Math.max(1,i.clientHeight),h.aspect=v/x,h.updateProjectionMatrix(),f.setPixelRatio(Math.min(1.65,window.devicePixelRatio||1,Math.sqrt(14e5/(v*x)))),f.setSize(v,x,!1),b&&!document.hidden&&!y&&(O(),te(),f.render(u,h))}try{if(f=new Gc({canvas:c,antialias:!0,powerPreference:"high-performance"}),f.shadowMap.enabled=!0,f.shadowMap.type=Kh,c.addEventListener("webglcontextlost",ee),t?.addEventListener("abort",re,{once:!0}),t?.aborted)throw Error("closed");let z=await Promise.allSettled([Eg(u),Promise.allSettled(_g.map(($,oe)=>n.includes(mr[oe])?L.loadAsync($):null)),Em(L),Promise.resolve(null)]),Q=z[1].status==="fulfilled"?z[1].value:[],w=z[2].value?.pack;if(y||z.some($=>$.status!=="fulfilled")||Q.length!==5||Q.some($=>$.status!=="fulfilled")||!w)throw Q.forEach($=>Qa($.value?.scene)),Qa(z[3].value?.scene),w?.dispose(),Error(y?"closed":"\uC804\uC7A5 \uB610\uB294 \uCE90\uB9AD\uD130 \uC6D0\uBCF8\uC744 \uBAA8\uB450 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694.");V=Q.flatMap($=>$.value?.scene?[$.value.scene]:[]),g=z[0].value,d=bg(u,Q.map($=>$.value),w,z[3].value,{compact:i.clientWidth<680,roster:n}),S=!1;let ae=new ct(new Wn(.52,.57,32),new Tt({color:15381086,side:at,depthWrite:!1,transparent:!0,opacity:.88}));ae.rotation.x=-Math.PI/2,ae.visible=!1,u.add(D=ae);let se=$=>{let oe=document.createElement("span");return oe.className=$,oe.hidden=!0,l.appendChild(oe),oe};for(let $=0;$<11;$++){let oe=se("svChip229 "+($<5?"ally229":"foe229")),pe=document.createElement("b"),ge=document.createElement("i");oe.append(pe,ge),_.push({d:oe,name:pe,bar:ge})}for(let $=0;$<12;$++)E.push(se("svHit229"));q(),I=new ResizeObserver(q),I.observe(i),c.addEventListener("pointerup",Z),document.addEventListener("visibilitychange",U),U(),Y.start()}catch(z){throw S=!1,y?Qa(u,...V):re(),z}function B(z){let Q=z.clone().project(h);return{x:(Q.x*.5+.5)*v,y:(.5-Q.y*.5)*x}}function O(){if(!m)return;let z=[];[...m.allies,...m.enemies].forEach((ae,se)=>{let $=se<5?d.allies[ae.slot]:d.byId().get(ae.id),oe=$.root.getWorldPosition(US());oe.y+=se<5?ae.id===5?2.12:2.57:ae.kind==="boss"?3.64:$.skin?.template.H*.82+.12||1.7,z.push({...B(oe),i:se,hidden:ae.hp<=0})}),j(z,v,x).forEach((ae,se)=>{let $=_[se],oe=ae.x.toFixed(1),pe=ae.y.toFixed(1);$.x!==oe&&($.d.style.left=oe+"px",$.x=oe),$.y!==pe&&($.d.style.top=pe+"px",$.y=pe)})}function Z(z){if(!m||p)return;let Q=c.getBoundingClientRect(),w=new Do;w.setFromCamera(new He((z.clientX-Q.left)/v*2-1,1-(z.clientY-Q.top)/x*2),h);let ae=m.enemies.filter(se=>se.canAim).map(se=>d.byId().get(se.id));for(let se of w.intersectObjects(ae.map($=>$.root),!0)){if(!se.object.isMesh)continue;let $=se.object;for(;$;){let oe=ae.find(pe=>pe.root===$);if(oe){o(oe.id);return}$=$.parent}}}function F(z,Q,w,ae){let se=d.anchor(z,Q);if(!se)return;let $=R.findIndex(pe=>pe==null),oe=$<0?R.length<E.length?R.length:0:$;R[oe]={p:se,at:T},E[oe].hidden=!1,E[oe].textContent=w,E[oe].style.color=ae}function te(){for(let z=0;z<R.length;z++){let Q=R[z];if(!Q)continue;let w=T-Q.at;if(w>.78){E[z].hidden=!0,R[z]=null;continue}let ae=B(Q.p);E[z].style.left=Yl(ae.x,17,v-17)+"px",E[z].style.top=Yl(ae.y-21*w,9,x-9)+"px",E[z].style.opacity=Math.min(1,(.79-w)*4)}}function X(z){if(y||document.hidden||b)return;let Q=Math.min(.07,M?(z-M)/1e3:0)*A;M=z,T+=Q,g.breeze.value=T;let w=p;if(w){w.age+=Q;let se=w.m;if(d.sample(Q,w.age),G.sample(w.age,se),!w.touched&&w.age>=se.contact){w.touched=!0;for(let $ of w.event.hits||[])F("enemy",$.target,$.damage>0?"\u2212"+$.damage:"\uB9C9\uC74C",$.periodic?"#ddacff":$.critical?"#ffbc52":"#ffdfab");for(let $ of w.event.heals||[])F("ally",$.slot,"+"+$.amount,"#a0ffba");if(!w.event.hits?.length&&!w.event.heals?.length)for(let $ of w.before.allies.filter(oe=>oe.hp>0))w.state.field?.ward>w.before.field?.ward&&F("ally",$.slot,"\uBCF4\uD638","#aee8fa")}if(!w.counter&&w.age>=se.dur+.37){w.counter=!0;for(let $ of w.event.counters||[])F("ally",$.slot,$.kind==="poison"?"\uB3C5 \u2212"+$.damage:$.damage?"\u2212"+$.damage:"\uB9C9\uC74C",$.kind==="poison"?"#ddbaff":"#ffc6ad")}w.age>=w.end&&(p=null,w.finish())}else d.sample(Q);let ae=d.active();if(ng(h,{kind:ae?.v==="gate"?2:null,samson:ae?.v==="gate",t:w?.age??0,dur:ae?.dur??1,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches}),m){let se=d.byId().get(m.aim);D.visible=!!se&&se.hp>0&&m.status==="active",D.visible&&(D.position.copy(se.root.position),D.position.y+=.035,D.scale.setScalar(se.boss224?1.6:1))}O(),te(),f.render(u,h)}async function ue(z){if(z.stage===10&&z.wave===3&&!d.boss){let Q=await L.loadAsync("serpentBoss224.glb");if(y)throw Qa(Q.scene),Error("closed");d.setBoss(Q)}d.apply(z),m=z;for(let[Q,w]of[...z.allies,...z.enemies].entries()){let ae=_[Q];ae.d.hidden=w.hp<=0,ae.name.textContent=Q<5?w.name:(w.kind==="boss"?"\uBCF4\uC2A4":(w.row==="front"?"\uC804":"\uD6C4")+(w.slot%3+1))+" "+w.name,ae.bar.style.setProperty("--hp",(w.maxHp?100*w.hp/w.maxHp:0)+"%"),ae.d.classList.toggle("isAim229",Q>=5&&w.id===z.aim),ae.d.title=w.name+" \xB7 "+w.hp+" / "+w.maxHp}O()}function ce(z,Q,w){return new Promise((ae,se)=>{if(y){se(Error("closed"));return}try{let $=d.start(Q);G.begin($.v),r(Q.tag||"\uD589\uB3D9"),p={before:z,event:Q,state:w,m:$,age:0,end:$.dur+(Q.counters?.length||Q.counter?.source!=null?.78:.32),finish:ae}}catch($){se($)}})}return{apply:ue,play:ce,cancel:re,unlock:G.unlock,setMuted:G.mute,setSpeed(z){A=z===2?2:1,G.speed(A)},setPaused(z){b=!!z,K()},supportsStage(z){return z>=1&&z<=10}}}async function GT(i,{stage:e,unlocked:t,party:n,eden:s,sound:r=!0,signal:o,onClose:a}){let c=i.querySelector(".svGame229"),l=i.querySelector(".svIntro229"),u=i.querySelector("h2"),h={auto:!1,speed:1,paused:!1,sound:r},f=U=>U>=1&&U<=10&&(t.has(U)||M?.status==="win"&&M.next===U),d=!1,g=!1,y=null,m=null,p=0,M=null,v=!0;c.innerHTML='<div class="svInfo229"><b></b><span></span><em>\uB0B4 \uD3B8\uC131 \uC2DC\uD5D8 \xB7 \uC800\uC7A5/\uBCF4\uC0C1 \uC5C6\uC74C</em></div><div class="svField229"><canvas aria-label="\uC5D0\uB374 \uC2A4\uD1A0\uB9AC 3D \uC804\uC7A5"></canvas><div class="svLabels229" aria-hidden="true"></div></div><div class="svPanel229"><div class="svRoster229" aria-label="\uB0B4 \uC2DC\uD5D8 \uD3B8\uC131\uACFC \uCCB4\uB825"></div><div class="svCtrl229"><select aria-label="\uACF5\uACA9 \uB300\uC0C1"></select><button type="button" data-p="auto" aria-pressed="false">\uC790\uB3D9</button><button type="button" data-p="speed" aria-label="\uC7AC\uC0DD \uC18D\uB3C4 1\uBC30">1\xD7</button><button type="button" data-p="pause" aria-pressed="false">\uBA48\uCDA4</button><button type="button" data-p="sound" aria-label="\uD6A8\uACFC\uC74C">\uC18C\uB9AC</button></div><div class="svSkills229" aria-label="\uD589\uB3D9 \uC120\uD0DD"></div><div class="svMsg229" role="status">\uC120\uD0DD\uD55C \uD3B8\uC131\uACFC \uC5D0\uB374 \uC804\uC7A5 \uBD88\uB7EC\uC624\uB294 \uC911\u2026</div><div class="svResult229"></div></div>';let x=U=>c.querySelector(U),T=x(".svMsg229"),A=x(".svField229"),b=x("select"),I=x(".svSkills229"),S=x(".svResult229"),_=(U,q)=>{let B=document.createElement("button");return B.type="button",B.textContent=U,B.onclick=q,B},E=x("[data-p=auto]"),R=x("[data-p=speed]"),L=x("[data-p=pause]"),D=x("[data-p=sound]");D.setAttribute("aria-pressed",String(h.sound)),D.onclick=()=>{h.sound=!h.sound,D.setAttribute("aria-pressed",String(h.sound)),y?.setMuted(!h.sound)},l.hidden=!0,c.hidden=!1;function V(){clearTimeout(p),p=0}function G(){V(),!d&&h.auto&&!h.paused&&!v&&!document.hidden&&M?.status==="active"&&(p=setTimeout(()=>{p=0,!d&&!document.hidden&&!v&&!h.paused&&m.request("autoStep")},300/h.speed))}function Y(){if(!g){b.disabled=v||h.paused||M?.status!=="active";for(let U of I.children)U.disabled=v||h.paused||U.dataset.allowed!=="1";for(let U of S.children)U.tagName==="BUTTON"&&U.dataset.retry&&(U.disabled=v||h.paused);E.disabled=!M||M.status!=="active",G()}}function j(U,q=!0){d||(V(),h.auto=!1,E.setAttribute("aria-pressed","false"),q?(g=!0,v=!0,T.textContent="3D \uBBF8\uB9AC\uBCF4\uAE30\uB97C \uACC4\uC18D\uD560 \uC218 \uC5C6\uC5B4\uC694. \uAE30\uC874 2D \uC804\uD22C/\uAE30\uB85D\uC5D0\uB294 \uC601\uD5A5\uC774 \uC5C6\uC5B4\uC694.",I.replaceChildren(),D.disabled=b.disabled=E.disabled=L.disabled=R.disabled=!0,S.replaceChildren(_("2D \uC9C0\uB3C4 \uB3CC\uC544\uAC00\uAE30",a)),y?.cancel()):(T.textContent="\uC9C0\uAE08\uC740 \uC120\uD0DD\uD560 \uC218 \uC5C6\uB294 \uD589\uB3D9\uC774\uC5D0\uC694. \uB2E4\uB978 \uD589\uB3D9\uC744 \uACE8\uB77C \uC8FC\uC138\uC694.",Y()))}function K(U){if(d)return;if(M=U,u.textContent="\uC5D0\uB374 1-"+U.stage+" \xB7 3D \uBBF8\uB9AC\uBCF4\uAE30",x(".svInfo229 b").textContent="\uC6E8\uC774\uBE0C "+U.wave+"/3 \xB7 \uD134 "+U.turn,x(".svInfo229 span").textContent=U.boss?"\uC720\uD639\uC758 \uBC40 \xB7 "+U.boss.phase+"\uB2E8\uACC4 \xB7 \uC720\uD639 "+U.boss.gauge+"/"+U.boss.maxGauge:U.planned?.name?"\uC801 \uC608\uACE0: "+U.planned.name:"\uC5D0\uB374\uB3D9\uC0B0",x(".svRoster229").replaceChildren(...U.allies.map(B=>{let O=document.createElement("span");return O.className=B.hp<=0?"svDown229":B.canAct?"svActive229":"",O.textContent=B.empty?"\uBE48 \uC790\uB9AC":B.name+" "+(B.hp>0?B.hp:"\uC4F0\uB7EC\uC9D0")+(B.poison?" \u2620":"")+(B.tempted?" \u25C8":""),O.title=B.empty?"\uBE48 \uC790\uB9AC":B.name+" Lv."+B.lv+" \xB7 \uCCB4\uB825 "+B.hp+"/"+B.maxHp+" \xB7 \uAC8C\uC774\uC9C0 "+B.gauge+(B.poison?" \xB7 \uC911\uB3C5":""),O})),b.replaceChildren(...U.enemies.filter(B=>B.hp>0).map(B=>{let O=document.createElement("option");return O.value=B.id,O.selected=B.id===U.aim,O.disabled=!B.canAim,O.textContent=(B.kind==="boss"?"\uBCF4\uC2A4":B.row==="front"?"\uC804\uC5F4 "+(B.slot%3+1):"\uD6C4\uC5F4 "+(B.slot%3+1))+" \xB7 Lv."+B.lv+" "+B.name+" "+B.hp+"/"+B.maxHp+(B.marked?" \xB7 \uD45C\uC2DD":"")+(B.canAim?"":" \xB7 \uC7A0\uAE40"),O})),I.replaceChildren(),S.replaceChildren(),U.status==="active"){let O=function(Z,F,te,X){let ue=_(Z,te);ue.dataset.allowed=F?"1":"0",ue.title=X||Z,I.append(ue)},B=U.allies[U.actor];T.textContent=B.name+" \uCC28\uB840 \xB7 \uAC8C\uC774\uC9C0 "+B.gauge+(U.field?.ward?" \xB7 \uD30C\uD2F0 \uBCF4\uD638 "+U.field.ward:""),O("\uAE30\uBCF8 \uACF5\uACA9",B.canAct,()=>m.request("cast",{actor:U.actor,skill:0,target:U.aim})),B.skills.forEach((Z,F)=>O(Z.name,Z.canUse,()=>m.request("cast",{actor:U.actor,skill:F+1,target:U.aim,variant:Z.variant}),Z.canUse?Z.name:"\uD604\uC7AC \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC74C: "+Z.name));for(let Z of U.combos.filter(F=>F.actor===U.actor))O("\uC5F0\uACC4 \xB7 "+Z.name,!0,()=>m.request("cast",{actor:U.actor,skill:1,pair:Z.index,target:U.aim}))}else{if(h.auto=!1,E.setAttribute("aria-pressed","false"),T.textContent=U.status==="win"?"\uC2DC\uD5D8 \uC804\uD22C \uC2B9\uB9AC \xB7 \uC2E4\uC81C \uBCF4\uC0C1\uC774\uB098 \uC9C0\uB3C4 \uD574\uAE08\uC740 \uC5C6\uC5B4\uC694.":"\uC2DC\uD5D8 \uC804\uD22C \uD328\uBC30 \xB7 \uC2E4\uC81C \uAE30\uB85D\uC740 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC558\uC5B4\uC694.",U.status==="defeat"){let B=_("\uAC19\uC740 \uC2DC\uD5D8 \uB2E4\uC2DC",()=>m.request("retry"));B.dataset.retry="1",S.append(B)}if(U.status==="win"&&U.runStars!=null){let B=[1,2,4].filter(Z=>U.runStars&Z).length,O=document.createElement("span");O.textContent="\uC774\uBC88 \uC2DC\uD5D8 "+"\u2605".repeat(B)+"\u2606".repeat(3-B),O.setAttribute("aria-label","\uC2DC\uD5D8 \uD074\uB9AC\uC5B4 \uBCC4 "+B+"\uAC1C"),S.append(O)}if(U.status==="win"&&U.syntheticOutcome?.credited===!1){let B=U.syntheticOutcome,O=document.createElement("span");O.textContent="\uC2DC\uD5D8 \uACC4\uC0B0: \uACE8\uB4DC +"+B.gold+" \xB7 XP +"+B.xp+" \xB7 \uB9D0\uC500 +"+B.words+" (\uC2E4\uC81C \uC9C0\uAE09 \uC5C6\uC74C)",S.append(O)}if(U.status==="win"&&U.next&&f(U.next)){let B=_("\uB2E4\uC74C \uC2DC\uD5D8 1-"+U.next,()=>m.request("next"));B.dataset.retry="1",S.append(B)}if(U.status==="win"){let B=_("\uAC19\uC740 \uC2DC\uD5D8 \uD55C \uBC88 \uB354",()=>m.request("replay"));B.dataset.retry="1",S.append(B)}S.append(_("2D \uC9C0\uB3C4\uB85C",a))}Y()}function re(){document.hidden?V():G()}function ee(){d||(d=!0,V(),document.removeEventListener("visibilitychange",re),o.removeEventListener("abort",ee),m?.dispose(),y?.cancel())}o.addEventListener("abort",ee,{once:!0});try{if(y=await Rg(A,{stage:e,signal:o,roster:n.line,sound:r,onSelect:U=>{h.paused||m?.request("aim",{target:U})},onCue:U=>{T.textContent=U},onFailure:U=>{m?.dispose(),j(U)}}),d||o.aborted)throw y.cancel(),Error("closed");m=wd({connect:bd,render:y,onState:K,onBusy:U=>{v=U,Y()},onError:j,allowStage:f}),c.addEventListener("click",()=>{h.sound&&y.unlock()},{capture:!0,signal:o}),b.onchange=()=>m.request("aim",{target:Number(b.value)}),E.onclick=()=>{h.auto=!h.auto,E.setAttribute("aria-pressed",String(h.auto)),G()},R.onclick=()=>{h.speed=h.speed===1?2:1,R.textContent=h.speed+"\xD7",R.setAttribute("aria-label","\uC7AC\uC0DD \uC18D\uB3C4 "+h.speed+"\uBC30"),y.setSpeed(h.speed),G()},L.onclick=()=>{h.paused=!h.paused,L.textContent=h.paused?"\uACC4\uC18D":"\uBA48\uCDA4",L.setAttribute("aria-pressed",String(h.paused)),y.setPaused(h.paused),Y()},document.addEventListener("visibilitychange",re),m.request("init",{stage:e,roster:n.line,party:n,eden:s})}catch(U){throw ee(),U}return{dispose:ee}}export{GT as mountStory229};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
/*
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
