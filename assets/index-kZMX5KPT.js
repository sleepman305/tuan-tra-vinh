(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Iu="170",wm=0,Bf=1,Tm=2,Hp=1,Vp=2,xs=3,Rs=0,zn=1,vn=2,On=0,gr=1,mi=2,kf=3,Hf=4,Gp=5,Hi=100,Em=101,Am=102,Rm=103,Cm=104,Xo=200,Pm=201,Lm=202,Im=203,wh=204,Th=205,Eh=206,Dm=207,Ah=208,Nm=209,Um=210,Fm=211,Om=212,zm=213,Bm=214,Rh=0,Ch=1,Ph=2,ao=3,Lh=4,Ih=5,Dh=6,Nh=7,Wp=0,km=1,Hm=2,js=0,Xp=1,qp=2,Yp=3,Du=4,Vm=5,jp=6,$p=7,Vf="attached",Gm="detached",Kp=300,lo=301,co=302,Uh=303,Fh=304,Ql=306,kn=1e3,qs=1001,zl=1002,Bn=1003,Zp=1004,qo=1005,fi=1006,El=1007,Ms=1008,is=1009,Jp=1010,Qp=1011,ha=1012,Nu=1013,Mr=1014,Wi=1015,gi=1016,Uu=1017,Fu=1018,yr=1020,e0=35902,t0=1021,n0=1022,di=1023,i0=1024,s0=1025,eo=1026,Sr=1027,Ou=1028,zu=1029,r0=1030,Bu=1031,ku=1033,Al=33776,Rl=33777,Cl=33778,Pl=33779,Oh=35840,zh=35841,Bh=35842,kh=35843,Hh=36196,Vh=37492,Gh=37496,Wh=37808,Xh=37809,qh=37810,Yh=37811,jh=37812,$h=37813,Kh=37814,Zh=37815,Jh=37816,Qh=37817,eu=37818,tu=37819,nu=37820,iu=37821,Ll=36492,su=36494,ru=36495,o0=36283,ou=36284,au=36285,lu=36286,ua=2300,fa=2301,Sc=2302,Gf=2400,Wf=2401,Xf=2402,Wm=2500,Xm=0,a0=1,cu=2,qm=3200,Ym=3201,Hu=0,jm=1,Ws="",qt="srgb",ii="srgb-linear",ec="linear",Zt="srgb",Rr=7680,qf=519,$m=512,Km=513,Zm=514,l0=515,Jm=516,Qm=517,eg=518,tg=519,hu=35044,Un=35048,Yf="300 es",ys=2e3,Bl=2001;class _o{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jf=1234567;const ta=Math.PI/180,ho=180/Math.PI;function Ei(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[s&255]+Wn[s>>8&255]+Wn[s>>16&255]+Wn[s>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function wn(s,e,t){return Math.max(e,Math.min(t,s))}function Vu(s,e){return(s%e+e)%e}function ng(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ig(s,e,t){return s!==e?(t-s)/(e-s):0}function na(s,e,t){return(1-t)*s+t*e}function sg(s,e,t,n){return na(s,e,1-Math.exp(-t*n))}function rg(s,e=1){return e-Math.abs(Vu(s,e*2)-e)}function og(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ag(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function lg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function cg(s,e){return s+Math.random()*(e-s)}function hg(s){return s*(.5-Math.random())}function ug(s){s!==void 0&&(jf=s);let e=jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fg(s){return s*ta}function dg(s){return s*ho}function pg(s){return(s&s-1)===0&&s!==0}function mg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function gg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vg(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*f,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*f,a*c);break;case"ZXZ":s.set(l*f,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const xi={DEG2RAD:ta,RAD2DEG:ho,generateUUID:Ei,clamp:wn,euclideanModulo:Vu,mapLinear:ng,inverseLerp:ig,lerp:na,damp:sg,pingpong:rg,smoothstep:og,smootherstep:ag,randInt:lg,randFloat:cg,randFloatSpread:hg,seededRandom:ug,degToRad:fg,radToDeg:dg,isPowerOfTwo:pg,ceilPowerOfTwo:mg,floorPowerOfTwo:gg,setQuaternionFromProperEuler:vg,normalize:Jt,denormalize:Vi};class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Et{constructor(e,t,n,i,r,o,a,l,c){Et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],v=i[3],m=i[6],g=i[1],M=i[4],_=i[7],L=i[2],A=i[5],w=i[8];return r[0]=o*x+a*g+l*L,r[3]=o*v+a*M+l*A,r[6]=o*m+a*_+l*w,r[1]=c*x+h*g+f*L,r[4]=c*v+h*M+f*A,r[7]=c*m+h*_+f*w,r[2]=u*x+d*g+p*L,r[5]=u*v+d*M+p*A,r[8]=u*m+d*_+p*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=t*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=f*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bc.makeScale(e,t)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bc=new Et;function c0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function da(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xg(){const s=da("canvas");return s.style.display="block",s}const $f={};function Yo(s){s in $f||($f[s]=!0,console.warn(s))}function _g(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Mg(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yg(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ut={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Zt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Zt&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ws?ec:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function to(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Kf=[.64,.33,.3,.6,.15,.06],Zf=[.2126,.7152,.0722],Jf=[.3127,.329],Qf=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ut.define({[ii]:{primaries:Kf,whitePoint:Jf,transfer:ec,toXYZ:Qf,fromXYZ:ed,luminanceCoefficients:Zf,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:Kf,whitePoint:Jf,transfer:Zt,toXYZ:Qf,fromXYZ:ed,luminanceCoefficients:Zf,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}});let Cr;class Sg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cr===void 0&&(Cr=da("canvas")),Cr.width=e.width,Cr.height=e.height;const n=Cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=da("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bg=0;class h0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(wc(i[o].image)):r.push(wc(i[o]))}else r=wc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function wc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wg=0;class Rn extends _o{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,n=qs,i=qs,r=fi,o=Ms,a=di,l=is,c=Rn.DEFAULT_ANISOTROPY,h=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ei(),this.name="",this.source=new h0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Kp;Rn.DEFAULT_ANISOTROPY=1;class Vt{constructor(e=0,t=0,n=0,i=1){Vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],v=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(d+1)/2,L=(m+1)/2,A=(h+u)/4,w=(f+x)/4,T=(p+v)/4;return M>_&&M>L?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=w/n):_>L?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=T/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=w/r,i=T/r),this.set(n,i,r,t),this}let g=Math.sqrt((v-p)*(v-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(v-p)/g,this.y=(f-x)/g,this.z=(u-h)/g,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tg extends _o{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new h0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends Tg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class u0 extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Eg extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Li{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3];const u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(f!==x||l!==u||c!==d||h!==p){let v=1-a;const m=l*u+c*d+h*p+f*x,g=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const L=Math.sqrt(M),A=Math.atan2(L,m*g);v=Math.sin(v*A)/L,a=Math.sin(a*A)/L}const _=a*g;if(l=l*v+u*_,c=c*v+d*_,h=h*v+p*_,f=f*v+x*_,v===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-a*d,e[t+2]=c*p+h*d+a*u-l*f,e[t+3]=h*p-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tc=new R,td=new Li;class rs{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),Ia.subVectors(this.max,Ro),Pr.subVectors(e.a,Ro),Lr.subVectors(e.b,Ro),Ir.subVectors(e.c,Ro),Ds.subVectors(Lr,Pr),Ns.subVectors(Ir,Lr),ir.subVectors(Pr,Ir);let t=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-ir.z,ir.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,ir.z,0,-ir.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-ir.y,ir.x,0];return!Ec(t,Pr,Lr,Ir,Ia)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Pr,Lr,Ir,Ia))?!1:(Da.crossVectors(Ds,Ns),t=[Da.x,Da.y,Da.z],Ec(t,Pr,Lr,Ir,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const us=[new R,new R,new R,new R,new R,new R,new R,new R],Ni=new R,La=new rs,Pr=new R,Lr=new R,Ir=new R,Ds=new R,Ns=new R,ir=new R,Ro=new R,Ia=new R,Da=new R,sr=new R;function Ec(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){sr.fromArray(s,r);const a=i.x*Math.abs(sr.x)+i.y*Math.abs(sr.y)+i.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ag=new rs,Co=new R,Ac=new R;class os{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ag.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);const t=Co.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Co,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(Ac)),this.expandByPoint(Co.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fs=new R,Rc=new R,Na=new R,Us=new R,Cc=new R,Ua=new R,Pc=new R;class ba{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Rc.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(Rc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Na),a=Us.dot(this.direction),l=-Us.dot(Na),c=Us.lengthSq(),h=Math.abs(1-o*o);let f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){const x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Rc).addScaledVector(Na,u),d}intersectSphere(e,t){fs.subVectors(e.center,this.origin);const n=fs.dot(this.direction),i=fs.dot(fs)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,n,i,r){Cc.subVectors(t,e),Ua.subVectors(n,e),Pc.crossVectors(Cc,Ua);let o=this.direction.dot(Pc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,e);const l=a*this.direction.dot(Ua.crossVectors(Us,Ua));if(l<0)return null;const c=a*this.direction.dot(Cc.cross(Us));if(c<0||l+c>o)return null;const h=-a*Us.dot(Pc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,n,i,r,o,a,l,c,h,f,u,d,p,x,v){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,f,u,d,p,x,v)}set(e,t,n,i,r,o,a,l,c,h,f,u,d,p,x,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),o=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*h,d=o*f,p=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u-x*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,d=o*f,p=a*h,x=a*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){const u=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rg,e,Cg)}lookAt(e,t,n){const i=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Fs.crossVectors(n,ci),Fs.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Fs.crossVectors(n,ci)),Fs.normalize(),Fa.crossVectors(ci,Fs),i[0]=Fs.x,i[4]=Fa.x,i[8]=ci.x,i[1]=Fs.y,i[5]=Fa.y,i[9]=ci.y,i[2]=Fs.z,i[6]=Fa.z,i[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],v=n[10],m=n[14],g=n[3],M=n[7],_=n[11],L=n[15],A=i[0],w=i[4],T=i[8],b=i[12],y=i[1],P=i[5],I=i[9],z=i[13],H=i[2],O=i[6],U=i[10],G=i[14],k=i[3],ee=i[7],V=i[11],J=i[15];return r[0]=o*A+a*y+l*H+c*k,r[4]=o*w+a*P+l*O+c*ee,r[8]=o*T+a*I+l*U+c*V,r[12]=o*b+a*z+l*G+c*J,r[1]=h*A+f*y+u*H+d*k,r[5]=h*w+f*P+u*O+d*ee,r[9]=h*T+f*I+u*U+d*V,r[13]=h*b+f*z+u*G+d*J,r[2]=p*A+x*y+v*H+m*k,r[6]=p*w+x*P+v*O+m*ee,r[10]=p*T+x*I+v*U+m*V,r[14]=p*b+x*z+v*G+m*J,r[3]=g*A+M*y+_*H+L*k,r[7]=g*w+M*P+_*O+L*ee,r[11]=g*T+M*I+_*U+L*V,r[15]=g*b+M*z+_*G+L*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],v=e[11],m=e[15];return p*(+r*l*f-i*c*f-r*a*u+n*c*u+i*a*d-n*l*d)+x*(+t*l*d-t*c*u+r*o*u-i*o*d+i*c*h-r*l*h)+v*(+t*c*f-t*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-t*l*f+t*a*u+i*o*f-n*o*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],v=e[14],m=e[15],g=f*v*c-x*u*c+x*l*d-a*v*d-f*l*m+a*u*m,M=p*u*c-h*v*c-p*l*d+o*v*d+h*l*m-o*u*m,_=h*x*c-p*f*c+p*a*d-o*x*d-h*a*m+o*f*m,L=p*f*l-h*x*l-p*a*u+o*x*u+h*a*v-o*f*v,A=t*g+n*M+i*_+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=g*w,e[1]=(x*u*r-f*v*r-x*i*d+n*v*d+f*i*m-n*u*m)*w,e[2]=(a*v*r-x*l*r+x*i*c-n*v*c-a*i*m+n*l*m)*w,e[3]=(f*l*r-a*u*r-f*i*c+n*u*c+a*i*d-n*l*d)*w,e[4]=M*w,e[5]=(h*v*r-p*u*r+p*i*d-t*v*d-h*i*m+t*u*m)*w,e[6]=(p*l*r-o*v*r-p*i*c+t*v*c+o*i*m-t*l*m)*w,e[7]=(o*u*r-h*l*r+h*i*c-t*u*c-o*i*d+t*l*d)*w,e[8]=_*w,e[9]=(p*f*r-h*x*r-p*n*d+t*x*d+h*n*m-t*f*m)*w,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*m+t*a*m)*w,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*d-t*a*d)*w,e[12]=L*w,e[13]=(h*x*i-p*f*i+p*n*u-t*x*u-h*n*v+t*f*v)*w,e[14]=(p*a*i-o*x*i-p*n*l+t*x*l+o*n*v-t*a*v)*w,e[15]=(o*f*i-h*a*i+h*n*l-t*f*l-o*n*u+t*a*u)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,x=o*h,v=o*f,m=a*f,g=l*c,M=l*h,_=l*f,L=n.x,A=n.y,w=n.z;return i[0]=(1-(x+m))*L,i[1]=(d+_)*L,i[2]=(p-M)*L,i[3]=0,i[4]=(d-_)*A,i[5]=(1-(u+m))*A,i[6]=(v+g)*A,i[7]=0,i[8]=(p+M)*w,i[9]=(v-g)*w,i[10]=(1-(u+x))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Dr.set(i[0],i[1],i[2]).length();const o=Dr.set(i[4],i[5],i[6]).length(),a=Dr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ui.copy(this);const c=1/r,h=1/o,f=1/a;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,t.setFromRotationMatrix(Ui),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ys){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i);let d,p;if(a===ys)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Bl)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ys){const l=this.elements,c=1/(t-e),h=1/(n-i),f=1/(o-r),u=(t+e)*c,d=(n+i)*h;let p,x;if(a===ys)p=(o+r)*f,x=-2*f;else if(a===Bl)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Dr=new R,Ui=new gt,Rg=new R(0,0,0),Cg=new R(1,1,1),Fs=new R,Fa=new R,ci=new R,nd=new gt,id=new Li;class Ri{constructor(e=0,t=0,n=0,i=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Gu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pg=0;const sd=new R,Nr=new Li,ds=new gt,Oa=new R,Po=new R,Lg=new R,Ig=new Li,rd=new R(1,0,0),od=new R(0,1,0),ad=new R(0,0,1),ld={type:"added"},Dg={type:"removed"},Ur={type:"childadded",child:null},Lc={type:"childremoved",child:null};class on extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new R,t=new Ri,n=new Li,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gt},normalMatrix:{value:new Et}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(od,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(od,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Po,Oa,this.up):ds.lookAt(Oa,Po,this.up),this.quaternion.setFromRotationMatrix(ds),i&&(ds.extractRotation(i.matrixWorld),Nr.setFromRotationMatrix(ds),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dg),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,Lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}on.DEFAULT_UP=new R(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fi=new R,ps=new R,Ic=new R,ms=new R,Fr=new R,Or=new R,cd=new R,Dc=new R,Nc=new R,Uc=new R,Fc=new Vt,Oc=new Vt,zc=new Vt;class Ti{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fi.subVectors(e,t),i.cross(Fi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fi.subVectors(i,t),ps.subVectors(n,t),Ic.subVectors(e,t);const o=Fi.dot(Fi),a=Fi.dot(ps),l=Fi.dot(Ic),c=ps.dot(ps),h=ps.dot(Ic),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Fc.setScalar(0),Oc.setScalar(0),zc.setScalar(0),Fc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(zc,r.z),o}static isFrontFacing(e,t,n,i){return Fi.subVectors(n,t),ps.subVectors(e,t),Fi.cross(ps).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Fi.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ti.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Fr.subVectors(i,n),Or.subVectors(r,n),Dc.subVectors(e,n);const l=Fr.dot(Dc),c=Or.dot(Dc);if(l<=0&&c<=0)return t.copy(n);Nc.subVectors(e,i);const h=Fr.dot(Nc),f=Or.dot(Nc);if(h>=0&&f<=h)return t.copy(i);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Fr,o);Uc.subVectors(e,r);const d=Fr.dot(Uc),p=Or.dot(Uc);if(p>=0&&d<=p)return t.copy(r);const x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Or,a);const v=h*p-d*f;if(v<=0&&f-h>=0&&d-p>=0)return cd.subVectors(r,i),a=(f-h)/(f-h+(d-p)),t.copy(i).addScaledVector(cd,a);const m=1/(v+x+u);return o=x*m,a=u*m,t.copy(n).addScaledVector(Fr,o).addScaledVector(Or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},za={h:0,s:0,l:0};function Bc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ae{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ut.workingColorSpace){if(e=Vu(e,1),t=wn(t,0,1),n=wn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bc(o,r,e+1/3),this.g=Bc(o,r,e),this.b=Bc(o,r,e-1/3)}return Ut.toWorkingColorSpace(this,i),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const n=f0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Ut.fromWorkingColorSpace(Xn.copy(this),e),Math.round(wn(Xn.r*255,0,255))*65536+Math.round(wn(Xn.g*255,0,255))*256+Math.round(wn(Xn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(Xn.copy(this),t);const n=Xn.r,i=Xn.g,r=Xn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=qt){Ut.fromWorkingColorSpace(Xn.copy(this),e);const t=Xn.r,n=Xn.g,i=Xn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Os),this.setHSL(Os.h+e,Os.s+t,Os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Os),e.getHSL(za);const n=na(Os.h,za.h,t),i=na(Os.s,za.s,t),r=na(Os.l,za.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Ae;Ae.NAMES=f0;let Ng=0;class Ai extends _o{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Ei(),this.name="",this.blending=gr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Th,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==Rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wh&&(n.blendSrc=this.blendSrc),this.blendDst!==Th&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class An extends Ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mn=new R,Ba=new ve;class Ft{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hu&&(e.usage=this.usage),e}}class d0 extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class p0 extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class xt extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ug=0;const Mi=new gt,kc=new on,zr=new R,hi=new rs,Lo=new rs,In=new R;class Gt extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(c0(e)?p0:d0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(hi.min,Lo.min),hi.expandByPoint(In),In.addVectors(hi.max,Lo.max),hi.expandByPoint(In)):(hi.expandByPoint(Lo.min),hi.expandByPoint(Lo.max))}hi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)In.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(In));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)In.fromBufferAttribute(a,c),l&&(zr.fromBufferAttribute(e,c),In.add(zr)),i=Math.max(i,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new R,l[T]=new R;const c=new R,h=new R,f=new R,u=new ve,d=new ve,p=new ve,x=new R,v=new R;function m(T,b,y){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,y),h.sub(c),f.sub(c),d.sub(u),p.sub(u);const P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(P),v.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),a[T].add(x),a[b].add(x),a[y].add(x),l[T].add(v),l[b].add(v),l[y].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let T=0,b=g.length;T<b;++T){const y=g[T],P=y.start,I=y.count;for(let z=P,H=P+I;z<H;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const M=new R,_=new R,L=new R,A=new R;function w(T){L.fromBufferAttribute(i,T),A.copy(L);const b=a[T];M.copy(b),M.sub(L.multiplyScalar(L.dot(b))).normalize(),_.crossVectors(A,b);const P=_.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,P)}for(let T=0,b=g.length;T<b;++T){const y=g[T],P=y.start,I=y.count;for(let z=P,H=P+I;z<H;z+=3)w(e.getX(z+0)),w(e.getX(z+1)),w(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,f=new R;if(e)for(let u=0,d=e.count;u<d;u+=3){const p=e.getX(u+0),x=e.getX(u+1),v=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let d=0,p=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new Ft(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hd=new gt,rr=new ba,ka=new os,ud=new R,Ha=new R,Va=new R,Ga=new R,Hc=new R,Wa=new R,fd=new R,Xa=new R;class me extends on{constructor(e=new Gt,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Hc.fromBufferAttribute(f,e),o?Wa.addScaledVector(Hc,h):Wa.addScaledVector(Hc.sub(t),h))}t.add(Wa)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(ka.containsPoint(rr.origin)===!1&&(rr.intersectSphere(ka,ud)===null||rr.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(hd.copy(r).invert(),rr.copy(e.ray).applyMatrix4(hd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){const v=u[p],m=o[v.materialIndex],g=Math.max(v.start,d.start),M=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let _=g,L=M;_<L;_+=3){const A=a.getX(_),w=a.getX(_+1),T=a.getX(_+2);i=qa(this,m,e,n,c,h,f,A,w,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let v=p,m=x;v<m;v+=3){const g=a.getX(v),M=a.getX(v+1),_=a.getX(v+2);i=qa(this,o,e,n,c,h,f,g,M,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){const v=u[p],m=o[v.materialIndex],g=Math.max(v.start,d.start),M=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let _=g,L=M;_<L;_+=3){const A=_,w=_+1,T=_+2;i=qa(this,m,e,n,c,h,f,A,w,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let v=p,m=x;v<m;v+=3){const g=v,M=v+1,_=v+2;i=qa(this,o,e,n,c,h,f,g,M,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}}function Fg(s,e,t,n,i,r,o,a){let l;if(e.side===zn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Rs,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:s}}function qa(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ha),s.getVertexPosition(l,Va),s.getVertexPosition(c,Ga);const h=Fg(s,e,t,n,Ha,Va,Ga,fd);if(h){const f=new R;Ti.getBarycoord(fd,Ha,Va,Ga,f),i&&(h.uv=Ti.getInterpolatedAttribute(i,a,l,c,f,new ve)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,l,c,f,new ve)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,f,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new R,materialIndex:0};Ti.getNormal(Ha,Va,Ga,u.normal),h.face=u,h.barycoord=f}return h}class en extends Gt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2));function p(x,v,m,g,M,_,L,A,w,T,b){const y=_/w,P=L/T,I=_/2,z=L/2,H=A/2,O=w+1,U=T+1;let G=0,k=0;const ee=new R;for(let V=0;V<U;V++){const J=V*P-z;for(let fe=0;fe<O;fe++){const W=fe*y-I;ee[x]=W*g,ee[v]=J*M,ee[m]=H,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[v]=0,ee[m]=A>0?1:-1,h.push(ee.x,ee.y,ee.z),f.push(fe/w),f.push(1-V/T),G+=1}}for(let V=0;V<T;V++)for(let J=0;J<w;J++){const fe=u+J+O*V,W=u+J+O*(V+1),F=u+(J+1)+O*(V+1),Q=u+(J+1)+O*V;l.push(fe,W,Q),l.push(W,F,Q),k+=6}a.addGroup(d,k,b),d+=k,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function uo(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jn(s){const e={};for(let t=0;t<s.length;t++){const n=uo(s[t]);for(const i in n)e[i]=n[i]}return e}function Og(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function m0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const Gi={clone:uo,merge:Jn};var zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $t extends Ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=Og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class g0 extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=ys}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zs=new R,dd=new ve,pd=new ve;class ei extends g0{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,dd,pd),t.subVectors(pd,dd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ta*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Br=-90,kr=1;class v0 extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ei(Br,kr,e,t);i.layers=this.layers,this.add(i);const r=new ei(Br,kr,e,t);r.layers=this.layers,this.add(r);const o=new ei(Br,kr,e,t);o.layers=this.layers,this.add(o);const a=new ei(Br,kr,e,t);a.layers=this.layers,this.add(a);const l=new ei(Br,kr,e,t);l.layers=this.layers,this.add(l);const c=new ei(Br,kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===ys)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class x0 extends Rn{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:lo,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _0 extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new x0(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new en(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:On});r.uniforms.tEquirect.value=t;const o=new me(i,r),a=t.minFilter;return t.minFilter===Ms&&(t.minFilter=fi),new v0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Vc=new R,kg=new R,Hg=new Et;class Vs{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Vc.subVectors(n,t).cross(kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Vc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hg.getNormalMatrix(e),i=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const or=new os,Ya=new R;class Wu{constructor(e=new Vs,t=new Vs,n=new Vs,i=new Vs,r=new Vs,o=new Vs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ys){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],f=i[6],u=i[7],d=i[8],p=i[9],x=i[10],v=i[11],m=i[12],g=i[13],M=i[14],_=i[15];if(n[0].setComponents(l-r,u-c,v-d,_-m).normalize(),n[1].setComponents(l+r,u+c,v+d,_+m).normalize(),n[2].setComponents(l+o,u+h,v+p,_+g).normalize(),n[3].setComponents(l-o,u-h,v-p,_-g).normalize(),n[4].setComponents(l-a,u-f,v-x,_-M).normalize(),t===ys)n[5].setComponents(l+a,u+f,v+x,_+M).normalize();else if(t===Bl)n[5].setComponents(a,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ya.x=i.normal.x>0?e.max.x:e.min.x,Ya.y=i.normal.y>0?e.max.y:e.min.y,Ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function M0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Vg(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const x=f[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class Cs extends Gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=e/a,u=t/l,d=[],p=[],x=[],v=[];for(let m=0;m<h;m++){const g=m*u-o;for(let M=0;M<c;M++){const _=M*f-r;p.push(_,-g,0),x.push(0,0,1),v.push(M/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let g=0;g<a;g++){const M=g+c*m,_=g+c*(m+1),L=g+1+c*(m+1),A=g+1+c*m;d.push(M,_,A),d.push(_,L,A)}this.setIndex(d),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.widthSegments,e.heightSegments)}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nv=`#ifdef USE_IRIDESCENCE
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
#endif`,iv=`#ifdef USE_BUMPMAP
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fv=`#define PI 3.141592653589793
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
} // validated`,dv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pv=`vec3 transformedNormal = objectNormal;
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
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_v="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pv=`#ifdef USE_GRADIENTMAP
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
}`,Lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nv=`uniform bool receiveShadow;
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
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kv=`PhysicalMaterial material;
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
#endif`,Hv=`struct PhysicalMaterial {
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
}`,Vv=`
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jv=`#if defined( USE_POINTS_UV )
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
#endif`,Qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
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
#endif`,rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,Kx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define LAMBERT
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
}`,o1=`#define MATCAP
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
}`,a1=`#define MATCAP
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
}`,l1=`#define NORMAL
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
}`,c1=`#define NORMAL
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
}`,h1=`#define PHONG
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
}`,u1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,d1=`#define STANDARD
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
}`,p1=`#define TOON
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
}`,m1=`#define TOON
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
}`,g1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,_1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:Gg,alphahash_pars_fragment:Wg,alphamap_fragment:Xg,alphamap_pars_fragment:qg,alphatest_fragment:Yg,alphatest_pars_fragment:jg,aomap_fragment:$g,aomap_pars_fragment:Kg,batching_pars_vertex:Zg,batching_vertex:Jg,begin_vertex:Qg,beginnormal_vertex:ev,bsdfs:tv,iridescence_fragment:nv,bumpmap_pars_fragment:iv,clipping_planes_fragment:sv,clipping_planes_pars_fragment:rv,clipping_planes_pars_vertex:ov,clipping_planes_vertex:av,color_fragment:lv,color_pars_fragment:cv,color_pars_vertex:hv,color_vertex:uv,common:fv,cube_uv_reflection_fragment:dv,defaultnormal_vertex:pv,displacementmap_pars_vertex:mv,displacementmap_vertex:gv,emissivemap_fragment:vv,emissivemap_pars_fragment:xv,colorspace_fragment:_v,colorspace_pars_fragment:Mv,envmap_fragment:yv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:bv,envmap_pars_vertex:wv,envmap_physical_pars_fragment:Uv,envmap_vertex:Tv,fog_vertex:Ev,fog_pars_vertex:Av,fog_fragment:Rv,fog_pars_fragment:Cv,gradientmap_pars_fragment:Pv,lightmap_pars_fragment:Lv,lights_lambert_fragment:Iv,lights_lambert_pars_fragment:Dv,lights_pars_begin:Nv,lights_toon_fragment:Fv,lights_toon_pars_fragment:Ov,lights_phong_fragment:zv,lights_phong_pars_fragment:Bv,lights_physical_fragment:kv,lights_physical_pars_fragment:Hv,lights_fragment_begin:Vv,lights_fragment_maps:Gv,lights_fragment_end:Wv,logdepthbuf_fragment:Xv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Yv,logdepthbuf_vertex:jv,map_fragment:$v,map_pars_fragment:Kv,map_particle_fragment:Zv,map_particle_pars_fragment:Jv,metalnessmap_fragment:Qv,metalnessmap_pars_fragment:ex,morphinstance_vertex:tx,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:rx,normal_fragment_begin:ox,normal_fragment_maps:ax,normal_pars_fragment:lx,normal_pars_vertex:cx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:vx,premultiplied_alpha_fragment:xx,project_vertex:_x,dithering_fragment:Mx,dithering_pars_fragment:yx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Tx,shadowmap_vertex:Ex,shadowmask_pars_fragment:Ax,skinbase_vertex:Rx,skinning_pars_vertex:Cx,skinning_vertex:Px,skinnormal_vertex:Lx,specularmap_fragment:Ix,specularmap_pars_fragment:Dx,tonemapping_fragment:Nx,tonemapping_pars_fragment:Ux,transmission_fragment:Fx,transmission_pars_fragment:Ox,uv_pars_fragment:zx,uv_pars_vertex:Bx,uv_vertex:kx,worldpos_vertex:Hx,background_vert:Vx,background_frag:Gx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:qx,cube_frag:Yx,depth_vert:jx,depth_frag:$x,distanceRGBA_vert:Kx,distanceRGBA_frag:Zx,equirect_vert:Jx,equirect_frag:Qx,linedashed_vert:e1,linedashed_frag:t1,meshbasic_vert:n1,meshbasic_frag:i1,meshlambert_vert:s1,meshlambert_frag:r1,meshmatcap_vert:o1,meshmatcap_frag:a1,meshnormal_vert:l1,meshnormal_frag:c1,meshphong_vert:h1,meshphong_frag:u1,meshphysical_vert:f1,meshphysical_frag:d1,meshtoon_vert:p1,meshtoon_frag:m1,points_vert:g1,points_frag:v1,shadow_vert:x1,shadow_frag:_1,sprite_vert:M1,sprite_frag:y1},je={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Ji={basic:{uniforms:Jn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Jn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Ae(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Jn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Jn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Jn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new Ae(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Jn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Jn([je.points,je.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Jn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Jn([je.common,je.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Jn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Jn([je.sprite,je.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distanceRGBA:{uniforms:Jn([je.common,je.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distanceRGBA_vert,fragmentShader:At.distanceRGBA_frag},shadow:{uniforms:Jn([je.lights,je.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Ji.physical={uniforms:Jn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const ja={r:0,b:0,g:0},ar=new Ri,S1=new gt;function b1(s,e,t,n,i,r,o){const a=new Ae(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(g){let M=g.isScene===!0?g.background:null;return M&&M.isTexture&&(M=(g.backgroundBlurriness>0?t:e).get(M)),M}function x(g){let M=!1;const _=p(g);_===null?m(a,l):_&&_.isColor&&(m(_,1),M=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(g,M){const _=p(M);_&&(_.isCubeTexture||_.mapping===Ql)?(h===void 0&&(h=new me(new en(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:uo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ar.copy(M.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(ar)),h.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Zt,(f!==_||u!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new me(new Cs(2,2),new $t({name:"BackgroundMaterial",uniforms:uo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,M){g.getRGB(ja,m0(s)),n.buffers.color.setClear(ja.r,ja.g,ja.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(g,M=1){a.set(g),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,m(a,l)},render:x,addToRenderList:v}}function w1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(y,P,I,z,H){let O=!1;const U=f(z,I,P);r!==U&&(r=U,c(r.object)),O=d(y,z,I,H),O&&p(y,z,I,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(y,P,I,z),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function f(y,P,I){const z=I.wireframe===!0;let H=n[y.id];H===void 0&&(H={},n[y.id]=H);let O=H[P.id];O===void 0&&(O={},H[P.id]=O);let U=O[z];return U===void 0&&(U=u(l()),O[z]=U),U}function u(y){const P=[],I=[],z=[];for(let H=0;H<t;H++)P[H]=0,I[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:z,object:y,attributes:{},index:null}}function d(y,P,I,z){const H=r.attributes,O=P.attributes;let U=0;const G=I.getAttributes();for(const k in G)if(G[k].location>=0){const V=H[k];let J=O[k];if(J===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;U++}return r.attributesNum!==U||r.index!==z}function p(y,P,I,z){const H={},O=P.attributes;let U=0;const G=I.getAttributes();for(const k in G)if(G[k].location>=0){let V=O[k];V===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));const J={};J.attribute=V,V&&V.data&&(J.data=V.data),H[k]=J,U++}r.attributes=H,r.attributesNum=U,r.index=z}function x(){const y=r.newAttributes;for(let P=0,I=y.length;P<I;P++)y[P]=0}function v(y){m(y,0)}function m(y,P){const I=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;I[y]=1,z[y]===0&&(s.enableVertexAttribArray(y),z[y]=1),H[y]!==P&&(s.vertexAttribDivisor(y,P),H[y]=P)}function g(){const y=r.newAttributes,P=r.enabledAttributes;for(let I=0,z=P.length;I<z;I++)P[I]!==y[I]&&(s.disableVertexAttribArray(I),P[I]=0)}function M(y,P,I,z,H,O,U){U===!0?s.vertexAttribIPointer(y,P,I,H,O):s.vertexAttribPointer(y,P,I,z,H,O)}function _(y,P,I,z){x();const H=z.attributes,O=I.getAttributes(),U=P.defaultAttributeValues;for(const G in O){const k=O[G];if(k.location>=0){let ee=H[G];if(ee===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){const V=ee.normalized,J=ee.itemSize,fe=e.get(ee);if(fe===void 0)continue;const W=fe.buffer,F=fe.type,Q=fe.bytesPerElement,oe=F===s.INT||F===s.UNSIGNED_INT||ee.gpuType===Nu;if(ee.isInterleavedBufferAttribute){const X=ee.data,ie=X.stride,Te=ee.offset;if(X.isInstancedInterleavedBuffer){for(let ze=0;ze<k.locationSize;ze++)m(k.location+ze,X.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ze=0;ze<k.locationSize;ze++)v(k.location+ze);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ze=0;ze<k.locationSize;ze++)M(k.location+ze,J/k.locationSize,F,V,ie*Q,(Te+J/k.locationSize*ze)*Q,oe)}else{if(ee.isInstancedBufferAttribute){for(let X=0;X<k.locationSize;X++)m(k.location+X,ee.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let X=0;X<k.locationSize;X++)v(k.location+X);s.bindBuffer(s.ARRAY_BUFFER,W);for(let X=0;X<k.locationSize;X++)M(k.location+X,J/k.locationSize,F,V,J*Q,J/k.locationSize*X*Q,oe)}}else if(U!==void 0){const V=U[G];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(k.location,V);break;case 3:s.vertexAttrib3fv(k.location,V);break;case 4:s.vertexAttrib4fv(k.location,V);break;default:s.vertexAttrib1fv(k.location,V)}}}}g()}function L(){T();for(const y in n){const P=n[y];for(const I in P){const z=P[I];for(const H in z)h(z[H].object),delete z[H];delete P[I]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const I in P){const z=P[I];for(const H in z)h(z[H].object),delete z[H];delete P[I]}delete n[y.id]}function w(y){for(const P in n){const I=n[P];if(I[y.id]===void 0)continue;const z=I[y.id];for(const H in z)h(z[H].object),delete z[H];delete I[y.id]}}function T(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:v,disableUnusedAttributes:g}}function T1(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(s.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*u[x];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function E1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==di&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const T=w===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==is&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Wi&&!T)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=p>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:L,maxSamples:A}}function A1(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Vs,a=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,x=f.clipIntersection,v=f.clipShadows,m=s.get(f);if(!i||p===null||p.length===0||r&&!v)r?h(null):c();else{const g=r?0:n,M=g*4;let _=m.clippingState||null;l.value=_,_=h(p,u,M,d);for(let L=0;L!==M;++L)_[L]=t[L];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){const x=f!==null?f.length:0;let v=null;if(x!==0){if(v=l.value,p!==!0||v===null){const m=d+x*4,g=u.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(f[M]).applyMatrix4(g,a),o.normal.toArray(v,_),v[_+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function R1(s){let e=new WeakMap;function t(o,a){return a===Uh?o.mapping=lo:a===Fh&&(o.mapping=co),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Uh||a===Fh)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new _0(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class tc extends g0{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const $r=4,md=[.125,.215,.35,.446,.526,.582],pr=20,Gc=new tc,gd=new Ae;let Wc=null,Xc=0,qc=0,Yc=!1;const ur=(1+Math.sqrt(5))/2,Hr=1/ur,vd=[new R(-ur,Hr,0),new R(ur,Hr,0),new R(-Hr,0,ur),new R(Hr,0,ur),new R(0,ur,-Hr),new R(0,ur,Hr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class uu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wc,Xc,qc),this._renderer.xr.enabled=Yc,e.scissorTest=!1,$a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lo||e.mapping===co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:gi,format:di,colorSpace:ii,depthBuffer:!1},i=xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C1(r)),this._blurMaterial=P1(r,e,t)}return i}_compileMaterial(e){const t=new me(this._lodPlanes[0],e);this._renderer.compile(t,Gc)}_sceneToCubeUV(e,t,n,i){const a=new ei(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(gd),h.toneMapping=js,h.autoClear=!1;const d=new An({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),p=new me(new en,d);let x=!1;const v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,x=!0):(d.color.copy(gd),x=!0);for(let m=0;m<6;m++){const g=m%3;g===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):g===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const M=this._cubeSize;$a(i,g*M,m>2?M:0,M,M),h.setRenderTarget(i),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===lo||e.mapping===co;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;$a(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Gc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vd[(i-r-1)%vd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new me(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*pr-1),x=r/p,v=isFinite(r)?1+Math.floor(h*x):pr;v>pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${pr}`);const m=[];let g=0;for(let w=0;w<pr;++w){const T=w/x,b=Math.exp(-T*T/2);m.push(b),w===0?g+=b:w<v&&(g+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-n;const _=this._sizeLods[i],L=3*_*(i>M-$r?i-M+$r:0),A=4*(this._cubeSize-_);$a(t,L,A,3*_,2*_),l.setRenderTarget(t),l.render(f,Gc)}}function C1(s){const e=[],t=[],n=[];let i=s;const r=s-$r+1+md.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-$r?l=md[o-s+$r-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,x=3,v=2,m=1,g=new Float32Array(x*p*d),M=new Float32Array(v*p*d),_=new Float32Array(m*p*d);for(let A=0;A<d;A++){const w=A%3*2/3-1,T=A>2?0:-1,b=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];g.set(b,x*p*A),M.set(u,v*p*A);const y=[A,A,A,A,A,A];_.set(y,m*p*A)}const L=new Gt;L.setAttribute("position",new Ft(g,x)),L.setAttribute("uv",new Ft(M,v)),L.setAttribute("faceIndex",new Ft(_,m)),e.push(L),i>$r&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xd(s,e,t){const n=new ai(s,e,t);return n.texture.mapping=Ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $a(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function P1(s,e,t){const n=new Float32Array(pr),i=new R(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xu(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function _d(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xu(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Md(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Xu(){return`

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
	`}function L1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Uh||l===Fh,h=l===lo||l===co;if(c||h){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new uu(s)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new uu(s)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function I1(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Yo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function D1(s,e,t,n){const i={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const p in u.attributes)e.remove(u.attributes[p]);for(const p in u.morphAttributes){const x=u.morphAttributes[p];for(let v=0,m=x.length;v<m;v++)e.remove(x[v])}u.removeEventListener("dispose",o),delete i[u.id];const d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],s.ARRAY_BUFFER);const d=f.morphAttributes;for(const p in d){const x=d[p];for(let v=0,m=x.length;v<m;v++)e.update(x[v],s.ARRAY_BUFFER)}}function c(f){const u=[],d=f.index,p=f.attributes.position;let x=0;if(d!==null){const g=d.array;x=d.version;for(let M=0,_=g.length;M<_;M+=3){const L=g[M+0],A=g[M+1],w=g[M+2];u.push(L,A,A,w,w,L)}}else if(p!==void 0){const g=p.array;x=p.version;for(let M=0,_=g.length/3-1;M<_;M+=3){const L=M+0,A=M+1,w=M+2;u.push(L,A,A,w,w,L)}}else return;const v=new(c0(u)?p0:d0)(u,1);v.version=x;const m=r.get(f);m&&e.remove(m),r.set(f,v)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function N1(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,u*o,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];t.update(v,n,1)}function f(u,d,p,x){if(p===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],x[m]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g]*x[g];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function U1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function F1(s,e,t){const n=new WeakMap,i=new Vt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,L=1;_>e.maxTextureSize&&(L=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const A=new Float32Array(_*L*4*f),w=new u0(A,_,L,f);w.type=Wi,w.needsUpdate=!0;const T=M*4;for(let y=0;y<f;y++){const P=v[y],I=m[y],z=g[y],H=_*L*4*y;for(let O=0;O<P.count;O++){const U=O*T;d===!0&&(i.fromBufferAttribute(P,O),A[H+U+0]=i.x,A[H+U+1]=i.y,A[H+U+2]=i.z,A[H+U+3]=0),p===!0&&(i.fromBufferAttribute(I,O),A[H+U+4]=i.x,A[H+U+5]=i.y,A[H+U+6]=i.z,A[H+U+7]=0),x===!0&&(i.fromBufferAttribute(z,O),A[H+U+8]=i.x,A[H+U+9]=i.y,A[H+U+10]=i.z,A[H+U+11]=z.itemSize===4?i.w:1)}}u={count:f,texture:w,size:new ve(_,L)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function O1(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=e.get(l,h);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return f}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class qu extends Rn{constructor(e,t,n,i,r,o,a,l,c,h=eo){if(h!==eo&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===eo&&(n=Mr),n===void 0&&h===Sr&&(n=yr),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const y0=new Rn,yd=new qu(1,1),S0=new u0,b0=new Eg,w0=new x0,Sd=[],bd=[],wd=new Float32Array(16),Td=new Float32Array(9),Ed=new Float32Array(4);function Mo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Sd[i];if(r===void 0&&(r=new Float32Array(i),Sd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Cn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function nc(s,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function z1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function B1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2fv(this.addr,e),Pn(t,e)}}function k1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;s.uniform3fv(this.addr,e),Pn(t,e)}}function H1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4fv(this.addr,e),Pn(t,e)}}function V1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;Ed.set(n),s.uniformMatrix2fv(this.addr,!1,Ed),Pn(t,n)}}function G1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;Td.set(n),s.uniformMatrix3fv(this.addr,!1,Td),Pn(t,n)}}function W1(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;wd.set(n),s.uniformMatrix4fv(this.addr,!1,wd),Pn(t,n)}}function X1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function q1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2iv(this.addr,e),Pn(t,e)}}function Y1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3iv(this.addr,e),Pn(t,e)}}function j1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4iv(this.addr,e),Pn(t,e)}}function $1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function K1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2uiv(this.addr,e),Pn(t,e)}}function Z1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3uiv(this.addr,e),Pn(t,e)}}function J1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4uiv(this.addr,e),Pn(t,e)}}function Q1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(yd.compareFunction=l0,r=yd):r=y0,t.setTexture2D(e||r,i)}function e_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||b0,i)}function t_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||w0,i)}function n_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||S0,i)}function i_(s){switch(s){case 5126:return z1;case 35664:return B1;case 35665:return k1;case 35666:return H1;case 35674:return V1;case 35675:return G1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return j1;case 5125:return $1;case 36294:return K1;case 36295:return Z1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(s,e){s.uniform1fv(this.addr,e)}function r_(s,e){const t=Mo(e,this.size,2);s.uniform2fv(this.addr,t)}function o_(s,e){const t=Mo(e,this.size,3);s.uniform3fv(this.addr,t)}function a_(s,e){const t=Mo(e,this.size,4);s.uniform4fv(this.addr,t)}function l_(s,e){const t=Mo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function c_(s,e){const t=Mo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function h_(s,e){const t=Mo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function u_(s,e){s.uniform1iv(this.addr,e)}function f_(s,e){s.uniform2iv(this.addr,e)}function d_(s,e){s.uniform3iv(this.addr,e)}function p_(s,e){s.uniform4iv(this.addr,e)}function m_(s,e){s.uniform1uiv(this.addr,e)}function g_(s,e){s.uniform2uiv(this.addr,e)}function v_(s,e){s.uniform3uiv(this.addr,e)}function x_(s,e){s.uniform4uiv(this.addr,e)}function __(s,e,t){const n=this.cache,i=e.length,r=nc(t,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||y0,r[o])}function M_(s,e,t){const n=this.cache,i=e.length,r=nc(t,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||b0,r[o])}function y_(s,e,t){const n=this.cache,i=e.length,r=nc(t,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||w0,r[o])}function S_(s,e,t){const n=this.cache,i=e.length,r=nc(t,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||S0,r[o])}function b_(s){switch(s){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return v_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return S_}}class w_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i_(t.type)}}class T_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b_(t.type)}}class E_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const jc=/(\w+)(\])?(\[|\.)?/g;function Ad(s,e){s.seq.push(e),s.map[e.id]=e}function A_(s,e,t){const n=s.name,i=n.length;for(jc.lastIndex=0;;){const r=jc.exec(n),o=jc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ad(t,c===void 0?new w_(a,s,e):new T_(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new E_(a),Ad(t,f)),t=f}}}class Il{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);A_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Rd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const R_=37297;let C_=0;function P_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Cd=new Et;function L_(s){Ut._getMatrix(Cd,Ut.workingColorSpace,s);const e=`mat3( ${Cd.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(s)){case ec:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Pd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+P_(s.getShaderSource(e),o)}else return i}function I_(s,e){const t=L_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function D_(s,e){let t;switch(e){case Xp:t="Linear";break;case qp:t="Reinhard";break;case Yp:t="Cineon";break;case Du:t="ACESFilmic";break;case jp:t="AgX";break;case $p:t="Neutral";break;case Vm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ka=new R;function N_(){Ut.getLuminanceCoefficients(Ka);const s=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function F_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function jo(s){return s!==""}function Ld(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Id(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(s){return s.replace(z_,k_)}const B_=new Map;function k_(s,e){let t=At[e];if(t===void 0){const n=B_.get(e);if(n!==void 0)t=At[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fu(t)}const H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(s){return s.replace(H_,V_)}function V_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function G_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hp?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===xs&&(e="SHADOWMAP_TYPE_VSM"),e}function W_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case lo:case co:e="ENVMAP_TYPE_CUBE";break;case Ql:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case co:e="ENVMAP_MODE_REFRACTION";break}return e}function q_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wp:e="ENVMAP_BLENDING_MULTIPLY";break;case km:e="ENVMAP_BLENDING_MIX";break;case Hm:e="ENVMAP_BLENDING_ADD";break}return e}function Y_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j_(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=G_(t),c=W_(t),h=X_(t),f=q_(t),u=Y_(t),d=U_(t),p=F_(r),x=i.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(v=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[Nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==js?"#define TONE_MAPPING":"",t.toneMapping!==js?At.tonemapping_pars_fragment:"",t.toneMapping!==js?D_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),N_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=fu(o),o=Ld(o,t),o=Id(o,t),a=fu(a),a=Ld(a,t),a=Id(a,t),o=Dd(o),a=Dd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+v+o,_=g+m+a,L=Rd(i,i.VERTEX_SHADER,M),A=Rd(i,i.FRAGMENT_SHADER,_);i.attachShader(x,L),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(P){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(L).trim(),H=i.getShaderInfoLog(A).trim();let O=!0,U=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,L,A);else{const G=Pd(i,L,"vertex"),k=Pd(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+G+`
`+k)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(z===""||H==="")&&(U=!1);U&&(P.diagnostics={runnable:O,programLog:I,vertexShader:{log:z,prefix:v},fragmentShader:{log:H,prefix:m}})}i.deleteShader(L),i.deleteShader(A),T=new Il(i,x),b=O_(i,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,R_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=A,this}let $_=0;class K_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Z_(e),t.set(e,n)),n}}class Z_{constructor(e){this.id=$_++,this.code=e,this.usedTimes=0}}function J_(s,e,t,n,i,r,o){const a=new Gu,l=new K_,c=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,y,P,I,z){const H=I.fog,O=z.geometry,U=b.isMeshStandardMaterial?I.environment:null,G=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),k=G&&G.mapping===Ql?G.image.height:null,ee=p[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const V=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,J=V!==void 0?V.length:0;let fe=0;O.morphAttributes.position!==void 0&&(fe=1),O.morphAttributes.normal!==void 0&&(fe=2),O.morphAttributes.color!==void 0&&(fe=3);let W,F,Q,oe;if(ee){const ye=Ji[ee];W=ye.vertexShader,F=ye.fragmentShader}else W=b.vertexShader,F=b.fragmentShader,l.update(b),Q=l.getVertexShaderID(b),oe=l.getFragmentShaderID(b);const X=s.getRenderTarget(),ie=s.state.buffers.depth.getReversed(),Te=z.isInstancedMesh===!0,ze=z.isBatchedMesh===!0,lt=!!b.map,le=!!b.matcap,be=!!G,N=!!b.aoMap,Be=!!b.lightMap,_e=!!b.bumpMap,Se=!!b.normalMap,Pe=!!b.displacementMap,Je=!!b.emissiveMap,qe=!!b.metalnessMap,D=!!b.roughnessMap,E=b.anisotropy>0,te=b.clearcoat>0,de=b.dispersion>0,xe=b.iridescence>0,ue=b.sheen>0,Ve=b.transmission>0,Ne=E&&!!b.anisotropyMap,Ue=te&&!!b.clearcoatMap,_t=te&&!!b.clearcoatNormalMap,we=te&&!!b.clearcoatRoughnessMap,Ke=xe&&!!b.iridescenceMap,Ge=xe&&!!b.iridescenceThicknessMap,dt=ue&&!!b.sheenColorMap,Ie=ue&&!!b.sheenRoughnessMap,Mt=!!b.specularMap,mt=!!b.specularColorMap,Dt=!!b.specularIntensityMap,Y=Ve&&!!b.transmissionMap,Fe=Ve&&!!b.thicknessMap,ce=!!b.gradientMap,Me=!!b.alphaMap,Ye=b.alphaTest>0,We=!!b.alphaHash,$=!!b.extensions;let pe=js;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(pe=s.toneMapping);const Oe={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:F,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:oe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ze,batchingColor:ze&&z._colorsTexture!==null,instancing:Te,instancingColor:Te&&z.instanceColor!==null,instancingMorph:Te&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:X===null?s.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ii,alphaToCoverage:!!b.alphaToCoverage,map:lt,matcap:le,envMap:be,envMapMode:be&&G.mapping,envMapCubeUVHeight:k,aoMap:N,lightMap:Be,bumpMap:_e,normalMap:Se,displacementMap:u&&Pe,emissiveMap:Je,normalMapObjectSpace:Se&&b.normalMapType===jm,normalMapTangentSpace:Se&&b.normalMapType===Hu,metalnessMap:qe,roughnessMap:D,anisotropy:E,anisotropyMap:Ne,clearcoat:te,clearcoatMap:Ue,clearcoatNormalMap:_t,clearcoatRoughnessMap:we,dispersion:de,iridescence:xe,iridescenceMap:Ke,iridescenceThicknessMap:Ge,sheen:ue,sheenColorMap:dt,sheenRoughnessMap:Ie,specularMap:Mt,specularColorMap:mt,specularIntensityMap:Dt,transmission:Ve,transmissionMap:Y,thicknessMap:Fe,gradientMap:ce,opaque:b.transparent===!1&&b.blending===gr&&b.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ye,alphaHash:We,combine:b.combine,mapUv:lt&&x(b.map.channel),aoMapUv:N&&x(b.aoMap.channel),lightMapUv:Be&&x(b.lightMap.channel),bumpMapUv:_e&&x(b.bumpMap.channel),normalMapUv:Se&&x(b.normalMap.channel),displacementMapUv:Pe&&x(b.displacementMap.channel),emissiveMapUv:Je&&x(b.emissiveMap.channel),metalnessMapUv:qe&&x(b.metalnessMap.channel),roughnessMapUv:D&&x(b.roughnessMap.channel),anisotropyMapUv:Ne&&x(b.anisotropyMap.channel),clearcoatMapUv:Ue&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:_t&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(b.sheenRoughnessMap.channel),specularMapUv:Mt&&x(b.specularMap.channel),specularColorMapUv:mt&&x(b.specularColorMap.channel),specularIntensityMapUv:Dt&&x(b.specularIntensityMap.channel),transmissionMapUv:Y&&x(b.transmissionMap.channel),thicknessMapUv:Fe&&x(b.thicknessMap.channel),alphaMapUv:Me&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Se||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(lt||Me),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ie,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:fe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:lt&&b.map.isVideoTexture===!0&&Ut.getTransfer(b.map.colorSpace)===Zt,decodeVideoTextureEmissive:Je&&b.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(b.emissiveMap.colorSpace)===Zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vn,flipSided:b.side===zn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&b.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function m(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(g(y,b),M(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function g(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const y=p[b.type];let P;if(y){const I=Ji[y];P=Gi.clone(I.uniforms)}else P=b.uniforms;return P}function L(b,y){let P;for(let I=0,z=h.length;I<z;I++){const H=h[I];if(H.cacheKey===y){P=H,++P.usedTimes;break}}return P===void 0&&(P=new j_(s,y,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:_,acquireProgram:L,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:T}}function Q_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function eM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ud(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,u,d,p,x,v){let m=s[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:x,group:v},s[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=v),e++,m}function a(f,u,d,p,x,v){const m=o(f,u,d,p,x,v);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(f,u,d,p,x,v){const m=o(f,u,d,p,x,v);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(f,u){t.length>1&&t.sort(f||eM),n.length>1&&n.sort(u||Ud),i.length>1&&i.sort(u||Ud)}function h(){for(let f=e,u=s.length;f<u;f++){const d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function tM(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Fd,s.set(n,[o])):i>=r.length?(o=new Fd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function nM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ae};break;case"SpotLight":t={position:new R,direction:new R,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function iM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let sM=0;function rM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function oM(s){const e=new nM,t=iM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new gt,o=new gt;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,x=0,v=0,m=0,g=0,M=0,_=0,L=0,A=0,w=0;c.sort(rM);for(let b=0,y=c.length;b<y;b++){const P=c[b],I=P.color,z=P.intensity,H=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*z,f+=I.g*z,u+=I.b*z;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],z);w++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,k=t.get(P);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=P.shadow.matrix,g++}n.directional[d]=U,d++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(I).multiplyScalar(z),U.distance=H,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[x]=U;const G=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,G.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=G.matrix,P.castShadow){const k=t.get(P);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=O,_++}x++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(I).multiplyScalar(z),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=U,v++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const G=P.shadow,k=t.get(P);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=U,p++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(z),U.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[m]=U,m++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==v||T.hemiLength!==m||T.numDirectionalShadows!==g||T.numPointShadows!==M||T.numSpotShadows!==_||T.numSpotMaps!==L||T.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=v,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,T.directionalLength=d,T.pointLength=p,T.spotLength=x,T.rectAreaLength=v,T.hemiLength=m,T.numDirectionalShadows=g,T.numPointShadows=M,T.numSpotShadows=_,T.numSpotMaps=L,T.numLightProbes=w,n.version=sM++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0;const v=h.matrixWorldInverse;for(let m=0,g=c.length;m<g;m++){const M=c[m];if(M.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),f++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),d++}else if(M.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),o.identity(),r.copy(M.matrixWorld),r.premultiply(v),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),u++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:n}}function Od(s){const e=new oM(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function aM(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Od(s),e.set(i,[a])):r>=o.length?(a=new Od(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class lM extends Ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cM extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const hM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uM=`uniform sampler2D shadow_pass;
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
}`;function fM(s,e,t){let n=new Wu;const i=new ve,r=new ve,o=new Vt,a=new lM({depthPacking:Ym}),l=new cM,c={},h=t.maxTextureSize,f={[Rs]:zn,[zn]:Rs,[vn]:vn},u=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:hM,fragmentShader:uM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Gt;p.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new me(p,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hp;let m=this.type;this.render=function(A,w,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;const b=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),I=s.state;I.setBlending(On),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=m!==xs&&this.type===xs,H=m===xs&&this.type!==xs;for(let O=0,U=A.length;O<U;O++){const G=A[O],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const ee=k.getFrameExtents();if(i.multiply(ee),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,k.mapSize.y=r.y)),k.map===null||z===!0||H===!0){const J=this.type!==xs?{minFilter:Bn,magFilter:Bn}:{};k.map!==null&&k.map.dispose(),k.map=new ai(i.x,i.y,J),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const V=k.getViewportCount();for(let J=0;J<V;J++){const fe=k.getViewport(J);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),I.viewport(o),k.updateMatrices(G,J),n=k.getFrustum(),_(w,T,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===xs&&g(k,T),k.needsUpdate=!1}m=this.type,v.needsUpdate=!1,s.setRenderTarget(b,y,P)};function g(A,w){const T=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ai(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(w,null,T,u,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(w,null,T,d,x,null)}function M(A,w,T,b){let y=null;const P=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=T.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const I=y.uuid,z=w.uuid;let H=c[I];H===void 0&&(H={},c[I]=H);let O=H[z];O===void 0&&(O=y.clone(),H[z]=O,w.addEventListener("dispose",L)),y=O}if(y.visible=w.visible,y.wireframe=w.wireframe,b===xs?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:f[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=s.properties.get(y);I.light=T}return y}function _(A,w,T,b,y){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===xs)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const z=e.update(A),H=A.material;if(Array.isArray(H)){const O=z.groups;for(let U=0,G=O.length;U<G;U++){const k=O[U],ee=H[k.materialIndex];if(ee&&ee.visible){const V=M(A,ee,b,y);A.onBeforeShadow(s,A,w,T,z,V,k),s.renderBufferDirect(T,null,z,V,A,k),A.onAfterShadow(s,A,w,T,z,V,k)}}}else if(H.visible){const O=M(A,H,b,y);A.onBeforeShadow(s,A,w,T,z,O,null),s.renderBufferDirect(T,null,z,O,A,null),A.onAfterShadow(s,A,w,T,z,O,null)}}const I=A.children;for(let z=0,H=I.length;z<H;z++)_(I[z],w,T,b,y)}function L(A){A.target.removeEventListener("dispose",L);for(const T in c){const b=c[T],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const dM={[Rh]:Ch,[Ph]:Dh,[Lh]:Nh,[ao]:Ih,[Ch]:Rh,[Dh]:Ph,[Nh]:Lh,[Ih]:ao};function pM(s,e){function t(){let Y=!1;const Fe=new Vt;let ce=null;const Me=new Vt(0,0,0,0);return{setMask:function(Ye){ce!==Ye&&!Y&&(s.colorMask(Ye,Ye,Ye,Ye),ce=Ye)},setLocked:function(Ye){Y=Ye},setClear:function(Ye,We,$,pe,Oe){Oe===!0&&(Ye*=pe,We*=pe,$*=pe),Fe.set(Ye,We,$,pe),Me.equals(Fe)===!1&&(s.clearColor(Ye,We,$,pe),Me.copy(Fe))},reset:function(){Y=!1,ce=null,Me.set(-1,0,0,0)}}}function n(){let Y=!1,Fe=!1,ce=null,Me=null,Ye=null;return{setReversed:function(We){if(Fe!==We){const $=e.get("EXT_clip_control");Fe?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT);const pe=Ye;Ye=null,this.setClear(pe)}Fe=We},getReversed:function(){return Fe},setTest:function(We){We?X(s.DEPTH_TEST):ie(s.DEPTH_TEST)},setMask:function(We){ce!==We&&!Y&&(s.depthMask(We),ce=We)},setFunc:function(We){if(Fe&&(We=dM[We]),Me!==We){switch(We){case Rh:s.depthFunc(s.NEVER);break;case Ch:s.depthFunc(s.ALWAYS);break;case Ph:s.depthFunc(s.LESS);break;case ao:s.depthFunc(s.LEQUAL);break;case Lh:s.depthFunc(s.EQUAL);break;case Ih:s.depthFunc(s.GEQUAL);break;case Dh:s.depthFunc(s.GREATER);break;case Nh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=We}},setLocked:function(We){Y=We},setClear:function(We){Ye!==We&&(Fe&&(We=1-We),s.clearDepth(We),Ye=We)},reset:function(){Y=!1,ce=null,Me=null,Ye=null,Fe=!1}}}function i(){let Y=!1,Fe=null,ce=null,Me=null,Ye=null,We=null,$=null,pe=null,Oe=null;return{setTest:function(ye){Y||(ye?X(s.STENCIL_TEST):ie(s.STENCIL_TEST))},setMask:function(ye){Fe!==ye&&!Y&&(s.stencilMask(ye),Fe=ye)},setFunc:function(ye,Xe,nt){(ce!==ye||Me!==Xe||Ye!==nt)&&(s.stencilFunc(ye,Xe,nt),ce=ye,Me=Xe,Ye=nt)},setOp:function(ye,Xe,nt){(We!==ye||$!==Xe||pe!==nt)&&(s.stencilOp(ye,Xe,nt),We=ye,$=Xe,pe=nt)},setLocked:function(ye){Y=ye},setClear:function(ye){Oe!==ye&&(s.clearStencil(ye),Oe=ye)},reset:function(){Y=!1,Fe=null,ce=null,Me=null,Ye=null,We=null,$=null,pe=null,Oe=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],p=null,x=!1,v=null,m=null,g=null,M=null,_=null,L=null,A=null,w=new Ae(0,0,0),T=0,b=!1,y=null,P=null,I=null,z=null,H=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,G=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=G>=2);let ee=null,V={};const J=s.getParameter(s.SCISSOR_BOX),fe=s.getParameter(s.VIEWPORT),W=new Vt().fromArray(J),F=new Vt().fromArray(fe);function Q(Y,Fe,ce,Me){const Ye=new Uint8Array(4),We=s.createTexture();s.bindTexture(Y,We),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $=0;$<ce;$++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Fe,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,Ye):s.texImage2D(Fe+$,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ye);return We}const oe={};oe[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),oe[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),oe[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(s.DEPTH_TEST),o.setFunc(ao),_e(!1),Se(Bf),X(s.CULL_FACE),N(On);function X(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function ie(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function Te(Y,Fe){return f[Y]!==Fe?(s.bindFramebuffer(Y,Fe),f[Y]=Fe,Y===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Fe),Y===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Fe),!0):!1}function ze(Y,Fe){let ce=d,Me=!1;if(Y){ce=u.get(Fe),ce===void 0&&(ce=[],u.set(Fe,ce));const Ye=Y.textures;if(ce.length!==Ye.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let We=0,$=Ye.length;We<$;We++)ce[We]=s.COLOR_ATTACHMENT0+We;ce.length=Ye.length,Me=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,Me=!0);Me&&s.drawBuffers(ce)}function lt(Y){return p!==Y?(s.useProgram(Y),p=Y,!0):!1}const le={[Hi]:s.FUNC_ADD,[Em]:s.FUNC_SUBTRACT,[Am]:s.FUNC_REVERSE_SUBTRACT};le[Rm]=s.MIN,le[Cm]=s.MAX;const be={[Xo]:s.ZERO,[Pm]:s.ONE,[Lm]:s.SRC_COLOR,[wh]:s.SRC_ALPHA,[Um]:s.SRC_ALPHA_SATURATE,[Ah]:s.DST_COLOR,[Eh]:s.DST_ALPHA,[Im]:s.ONE_MINUS_SRC_COLOR,[Th]:s.ONE_MINUS_SRC_ALPHA,[Nm]:s.ONE_MINUS_DST_COLOR,[Dm]:s.ONE_MINUS_DST_ALPHA,[Fm]:s.CONSTANT_COLOR,[Om]:s.ONE_MINUS_CONSTANT_COLOR,[zm]:s.CONSTANT_ALPHA,[Bm]:s.ONE_MINUS_CONSTANT_ALPHA};function N(Y,Fe,ce,Me,Ye,We,$,pe,Oe,ye){if(Y===On){x===!0&&(ie(s.BLEND),x=!1);return}if(x===!1&&(X(s.BLEND),x=!0),Y!==Gp){if(Y!==v||ye!==b){if((m!==Hi||_!==Hi)&&(s.blendEquation(s.FUNC_ADD),m=Hi,_=Hi),ye)switch(Y){case gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFunc(s.ONE,s.ONE);break;case kf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case kf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Hf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}g=null,M=null,L=null,A=null,w.set(0,0,0),T=0,v=Y,b=ye}return}Ye=Ye||Fe,We=We||ce,$=$||Me,(Fe!==m||Ye!==_)&&(s.blendEquationSeparate(le[Fe],le[Ye]),m=Fe,_=Ye),(ce!==g||Me!==M||We!==L||$!==A)&&(s.blendFuncSeparate(be[ce],be[Me],be[We],be[$]),g=ce,M=Me,L=We,A=$),(pe.equals(w)===!1||Oe!==T)&&(s.blendColor(pe.r,pe.g,pe.b,Oe),w.copy(pe),T=Oe),v=Y,b=!1}function Be(Y,Fe){Y.side===vn?ie(s.CULL_FACE):X(s.CULL_FACE);let ce=Y.side===zn;Fe&&(ce=!ce),_e(ce),Y.blending===gr&&Y.transparent===!1?N(On):N(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const Me=Y.stencilWrite;a.setTest(Me),Me&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Je(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?X(s.SAMPLE_ALPHA_TO_COVERAGE):ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function _e(Y){y!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),y=Y)}function Se(Y){Y!==wm?(X(s.CULL_FACE),Y!==P&&(Y===Bf?s.cullFace(s.BACK):Y===Tm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ie(s.CULL_FACE),P=Y}function Pe(Y){Y!==I&&(U&&s.lineWidth(Y),I=Y)}function Je(Y,Fe,ce){Y?(X(s.POLYGON_OFFSET_FILL),(z!==Fe||H!==ce)&&(s.polygonOffset(Fe,ce),z=Fe,H=ce)):ie(s.POLYGON_OFFSET_FILL)}function qe(Y){Y?X(s.SCISSOR_TEST):ie(s.SCISSOR_TEST)}function D(Y){Y===void 0&&(Y=s.TEXTURE0+O-1),ee!==Y&&(s.activeTexture(Y),ee=Y)}function E(Y,Fe,ce){ce===void 0&&(ee===null?ce=s.TEXTURE0+O-1:ce=ee);let Me=V[ce];Me===void 0&&(Me={type:void 0,texture:void 0},V[ce]=Me),(Me.type!==Y||Me.texture!==Fe)&&(ee!==ce&&(s.activeTexture(ce),ee=ce),s.bindTexture(Y,Fe||oe[Y]),Me.type=Y,Me.texture=Fe)}function te(){const Y=V[ee];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function de(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ve(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ne(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ke(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ge(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function dt(Y){W.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),W.copy(Y))}function Ie(Y){F.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),F.copy(Y))}function Mt(Y,Fe){let ce=c.get(Fe);ce===void 0&&(ce=new WeakMap,c.set(Fe,ce));let Me=ce.get(Y);Me===void 0&&(Me=s.getUniformBlockIndex(Fe,Y.name),ce.set(Y,Me))}function mt(Y,Fe){const Me=c.get(Fe).get(Y);l.get(Fe)!==Me&&(s.uniformBlockBinding(Fe,Me,Y.__bindingPointIndex),l.set(Fe,Me))}function Dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ee=null,V={},f={},u=new WeakMap,d=[],p=null,x=!1,v=null,m=null,g=null,M=null,_=null,L=null,A=null,w=new Ae(0,0,0),T=0,b=!1,y=null,P=null,I=null,z=null,H=null,W.set(0,0,s.canvas.width,s.canvas.height),F.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:ie,bindFramebuffer:Te,drawBuffers:ze,useProgram:lt,setBlending:N,setMaterial:Be,setFlipSided:_e,setCullFace:Se,setLineWidth:Pe,setPolygonOffset:Je,setScissorTest:qe,activeTexture:D,bindTexture:E,unbindTexture:te,compressedTexImage2D:de,compressedTexImage3D:xe,texImage2D:Ke,texImage3D:Ge,updateUBOMapping:Mt,uniformBlockBinding:mt,texStorage2D:_t,texStorage3D:we,texSubImage2D:ue,texSubImage3D:Ve,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ue,scissor:dt,viewport:Ie,reset:Dt}}function zd(s,e,t,n){const i=mM(n);switch(t){case t0:return s*e;case i0:return s*e;case s0:return s*e*2;case Ou:return s*e/i.components*i.byteLength;case zu:return s*e/i.components*i.byteLength;case r0:return s*e*2/i.components*i.byteLength;case Bu:return s*e*2/i.components*i.byteLength;case n0:return s*e*3/i.components*i.byteLength;case di:return s*e*4/i.components*i.byteLength;case ku:return s*e*4/i.components*i.byteLength;case Al:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zh:case kh:return Math.max(s,16)*Math.max(e,8)/4;case Oh:case Bh:return Math.max(s,8)*Math.max(e,8)/2;case Hh:case Vh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case jh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case $h:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case eu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case tu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case nu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case iu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ll:case su:case ru:return Math.ceil(s/4)*Math.ceil(e/4)*16;case o0:case ou:return Math.ceil(s/4)*Math.ceil(e/4)*8;case au:case lu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mM(s){switch(s){case is:case Jp:return{byteLength:1,components:1};case ha:case Qp:case gi:return{byteLength:2,components:1};case Uu:case Fu:return{byteLength:2,components:4};case Mr:case Nu:case Wi:return{byteLength:4,components:1};case e0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function gM(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,E){return d?new OffscreenCanvas(D,E):da("canvas")}function x(D,E,te){let de=1;const xe=qe(D);if((xe.width>te||xe.height>te)&&(de=te/Math.max(xe.width,xe.height)),de<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ue=Math.floor(de*xe.width),Ve=Math.floor(de*xe.height);f===void 0&&(f=p(ue,Ve));const Ne=E?p(ue,Ve):f;return Ne.width=ue,Ne.height=Ve,Ne.getContext("2d").drawImage(D,0,0,ue,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+ue+"x"+Ve+")."),Ne}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function v(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function g(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(D,E,te,de,xe=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ue=E;if(E===s.RED&&(te===s.FLOAT&&(ue=s.R32F),te===s.HALF_FLOAT&&(ue=s.R16F),te===s.UNSIGNED_BYTE&&(ue=s.R8)),E===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.R8UI),te===s.UNSIGNED_SHORT&&(ue=s.R16UI),te===s.UNSIGNED_INT&&(ue=s.R32UI),te===s.BYTE&&(ue=s.R8I),te===s.SHORT&&(ue=s.R16I),te===s.INT&&(ue=s.R32I)),E===s.RG&&(te===s.FLOAT&&(ue=s.RG32F),te===s.HALF_FLOAT&&(ue=s.RG16F),te===s.UNSIGNED_BYTE&&(ue=s.RG8)),E===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.RG8UI),te===s.UNSIGNED_SHORT&&(ue=s.RG16UI),te===s.UNSIGNED_INT&&(ue=s.RG32UI),te===s.BYTE&&(ue=s.RG8I),te===s.SHORT&&(ue=s.RG16I),te===s.INT&&(ue=s.RG32I)),E===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.RGB8UI),te===s.UNSIGNED_SHORT&&(ue=s.RGB16UI),te===s.UNSIGNED_INT&&(ue=s.RGB32UI),te===s.BYTE&&(ue=s.RGB8I),te===s.SHORT&&(ue=s.RGB16I),te===s.INT&&(ue=s.RGB32I)),E===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(ue=s.RGBA16UI),te===s.UNSIGNED_INT&&(ue=s.RGBA32UI),te===s.BYTE&&(ue=s.RGBA8I),te===s.SHORT&&(ue=s.RGBA16I),te===s.INT&&(ue=s.RGBA32I)),E===s.RGB&&te===s.UNSIGNED_INT_5_9_9_9_REV&&(ue=s.RGB9_E5),E===s.RGBA){const Ve=xe?ec:Ut.getTransfer(de);te===s.FLOAT&&(ue=s.RGBA32F),te===s.HALF_FLOAT&&(ue=s.RGBA16F),te===s.UNSIGNED_BYTE&&(ue=Ve===Zt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(ue=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(ue=s.RGB5_A1)}return(ue===s.R16F||ue===s.R32F||ue===s.RG16F||ue===s.RG32F||ue===s.RGBA16F||ue===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(D,E){let te;return D?E===null||E===Mr||E===yr?te=s.DEPTH24_STENCIL8:E===Wi?te=s.DEPTH32F_STENCIL8:E===ha&&(te=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Mr||E===yr?te=s.DEPTH_COMPONENT24:E===Wi?te=s.DEPTH_COMPONENT32F:E===ha&&(te=s.DEPTH_COMPONENT16),te}function L(D,E){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Bn&&D.minFilter!==fi?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function A(D){const E=D.target;E.removeEventListener("dispose",A),T(E),E.isVideoTexture&&h.delete(E)}function w(D){const E=D.target;E.removeEventListener("dispose",w),y(E)}function T(D){const E=n.get(D);if(E.__webglInit===void 0)return;const te=D.source,de=u.get(te);if(de){const xe=de[E.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&b(D),Object.keys(de).length===0&&u.delete(te)}n.remove(D)}function b(D){const E=n.get(D);s.deleteTexture(E.__webglTexture);const te=D.source,de=u.get(te);delete de[E.__cacheKey],o.memory.textures--}function y(D){const E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(E.__webglFramebuffer[de]))for(let xe=0;xe<E.__webglFramebuffer[de].length;xe++)s.deleteFramebuffer(E.__webglFramebuffer[de][xe]);else s.deleteFramebuffer(E.__webglFramebuffer[de]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[de])}else{if(Array.isArray(E.__webglFramebuffer))for(let de=0;de<E.__webglFramebuffer.length;de++)s.deleteFramebuffer(E.__webglFramebuffer[de]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let de=0;de<E.__webglColorRenderbuffer.length;de++)E.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[de]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const te=D.textures;for(let de=0,xe=te.length;de<xe;de++){const ue=n.get(te[de]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(te[de])}n.remove(D)}let P=0;function I(){P=0}function z(){const D=P;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),P+=1,D}function H(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function O(D,E){const te=n.get(D);if(D.isVideoTexture&&Pe(D),D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){const de=D.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(te,D,E);return}}t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+E)}function U(D,E){const te=n.get(D);if(D.version>0&&te.__version!==D.version){F(te,D,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+E)}function G(D,E){const te=n.get(D);if(D.version>0&&te.__version!==D.version){F(te,D,E);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+E)}function k(D,E){const te=n.get(D);if(D.version>0&&te.__version!==D.version){Q(te,D,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+E)}const ee={[kn]:s.REPEAT,[qs]:s.CLAMP_TO_EDGE,[zl]:s.MIRRORED_REPEAT},V={[Bn]:s.NEAREST,[Zp]:s.NEAREST_MIPMAP_NEAREST,[qo]:s.NEAREST_MIPMAP_LINEAR,[fi]:s.LINEAR,[El]:s.LINEAR_MIPMAP_NEAREST,[Ms]:s.LINEAR_MIPMAP_LINEAR},J={[$m]:s.NEVER,[tg]:s.ALWAYS,[Km]:s.LESS,[l0]:s.LEQUAL,[Zm]:s.EQUAL,[eg]:s.GEQUAL,[Jm]:s.GREATER,[Qm]:s.NOTEQUAL};function fe(D,E){if(E.type===Wi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===fi||E.magFilter===El||E.magFilter===qo||E.magFilter===Ms||E.minFilter===fi||E.minFilter===El||E.minFilter===qo||E.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ee[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ee[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ee[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,V[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,V[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bn||E.minFilter!==qo&&E.minFilter!==Ms||E.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function W(D,E){let te=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",A));const de=E.source;let xe=u.get(de);xe===void 0&&(xe={},u.set(de,xe));const ue=H(E);if(ue!==D.__cacheKey){xe[ue]===void 0&&(xe[ue]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,te=!0),xe[ue].usedTimes++;const Ve=xe[D.__cacheKey];Ve!==void 0&&(xe[D.__cacheKey].usedTimes--,Ve.usedTimes===0&&b(E)),D.__cacheKey=ue,D.__webglTexture=xe[ue].texture}return te}function F(D,E,te){let de=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=s.TEXTURE_3D);const xe=W(D,E),ue=E.source;t.bindTexture(de,D.__webglTexture,s.TEXTURE0+te);const Ve=n.get(ue);if(ue.version!==Ve.__version||xe===!0){t.activeTexture(s.TEXTURE0+te);const Ne=Ut.getPrimaries(Ut.workingColorSpace),Ue=E.colorSpace===Ws?null:Ut.getPrimaries(E.colorSpace),_t=E.colorSpace===Ws||Ne===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let we=x(E.image,!1,i.maxTextureSize);we=Je(E,we);const Ke=r.convert(E.format,E.colorSpace),Ge=r.convert(E.type);let dt=M(E.internalFormat,Ke,Ge,E.colorSpace,E.isVideoTexture);fe(de,E);let Ie;const Mt=E.mipmaps,mt=E.isVideoTexture!==!0,Dt=Ve.__version===void 0||xe===!0,Y=ue.dataReady,Fe=L(E,we);if(E.isDepthTexture)dt=_(E.format===Sr,E.type),Dt&&(mt?t.texStorage2D(s.TEXTURE_2D,1,dt,we.width,we.height):t.texImage2D(s.TEXTURE_2D,0,dt,we.width,we.height,0,Ke,Ge,null));else if(E.isDataTexture)if(Mt.length>0){mt&&Dt&&t.texStorage2D(s.TEXTURE_2D,Fe,dt,Mt[0].width,Mt[0].height);for(let ce=0,Me=Mt.length;ce<Me;ce++)Ie=Mt[ce],mt?Y&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Ie.width,Ie.height,Ke,Ge,Ie.data):t.texImage2D(s.TEXTURE_2D,ce,dt,Ie.width,Ie.height,0,Ke,Ge,Ie.data);E.generateMipmaps=!1}else mt?(Dt&&t.texStorage2D(s.TEXTURE_2D,Fe,dt,we.width,we.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,Ke,Ge,we.data)):t.texImage2D(s.TEXTURE_2D,0,dt,we.width,we.height,0,Ke,Ge,we.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&Dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,dt,Mt[0].width,Mt[0].height,we.depth);for(let ce=0,Me=Mt.length;ce<Me;ce++)if(Ie=Mt[ce],E.format!==di)if(Ke!==null)if(mt){if(Y)if(E.layerUpdates.size>0){const Ye=zd(Ie.width,Ie.height,E.format,E.type);for(const We of E.layerUpdates){const $=Ie.data.subarray(We*Ye/Ie.data.BYTES_PER_ELEMENT,(We+1)*Ye/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,We,Ie.width,Ie.height,1,Ke,$)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Ie.width,Ie.height,we.depth,Ke,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,dt,Ie.width,Ie.height,we.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Ie.width,Ie.height,we.depth,Ke,Ge,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,dt,Ie.width,Ie.height,we.depth,0,Ke,Ge,Ie.data)}else{mt&&Dt&&t.texStorage2D(s.TEXTURE_2D,Fe,dt,Mt[0].width,Mt[0].height);for(let ce=0,Me=Mt.length;ce<Me;ce++)Ie=Mt[ce],E.format!==di?Ke!==null?mt?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,Ie.width,Ie.height,Ke,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,dt,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Y&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Ie.width,Ie.height,Ke,Ge,Ie.data):t.texImage2D(s.TEXTURE_2D,ce,dt,Ie.width,Ie.height,0,Ke,Ge,Ie.data)}else if(E.isDataArrayTexture)if(mt){if(Dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,dt,we.width,we.height,we.depth),Y)if(E.layerUpdates.size>0){const ce=zd(we.width,we.height,E.format,E.type);for(const Me of E.layerUpdates){const Ye=we.data.subarray(Me*ce/we.data.BYTES_PER_ELEMENT,(Me+1)*ce/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Me,we.width,we.height,1,Ke,Ge,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ke,Ge,we.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,dt,we.width,we.height,we.depth,0,Ke,Ge,we.data);else if(E.isData3DTexture)mt?(Dt&&t.texStorage3D(s.TEXTURE_3D,Fe,dt,we.width,we.height,we.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ke,Ge,we.data)):t.texImage3D(s.TEXTURE_3D,0,dt,we.width,we.height,we.depth,0,Ke,Ge,we.data);else if(E.isFramebufferTexture){if(Dt)if(mt)t.texStorage2D(s.TEXTURE_2D,Fe,dt,we.width,we.height);else{let ce=we.width,Me=we.height;for(let Ye=0;Ye<Fe;Ye++)t.texImage2D(s.TEXTURE_2D,Ye,dt,ce,Me,0,Ke,Ge,null),ce>>=1,Me>>=1}}else if(Mt.length>0){if(mt&&Dt){const ce=qe(Mt[0]);t.texStorage2D(s.TEXTURE_2D,Fe,dt,ce.width,ce.height)}for(let ce=0,Me=Mt.length;ce<Me;ce++)Ie=Mt[ce],mt?Y&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Ke,Ge,Ie):t.texImage2D(s.TEXTURE_2D,ce,dt,Ke,Ge,Ie);E.generateMipmaps=!1}else if(mt){if(Dt){const ce=qe(we);t.texStorage2D(s.TEXTURE_2D,Fe,dt,ce.width,ce.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ke,Ge,we)}else t.texImage2D(s.TEXTURE_2D,0,dt,Ke,Ge,we);v(E)&&m(de),Ve.__version=ue.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Q(D,E,te){if(E.image.length!==6)return;const de=W(D,E),xe=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+te);const ue=n.get(xe);if(xe.version!==ue.__version||de===!0){t.activeTexture(s.TEXTURE0+te);const Ve=Ut.getPrimaries(Ut.workingColorSpace),Ne=E.colorSpace===Ws?null:Ut.getPrimaries(E.colorSpace),Ue=E.colorSpace===Ws||Ve===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const _t=E.isCompressedTexture||E.image[0].isCompressedTexture,we=E.image[0]&&E.image[0].isDataTexture,Ke=[];for(let Me=0;Me<6;Me++)!_t&&!we?Ke[Me]=x(E.image[Me],!0,i.maxCubemapSize):Ke[Me]=we?E.image[Me].image:E.image[Me],Ke[Me]=Je(E,Ke[Me]);const Ge=Ke[0],dt=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),Mt=M(E.internalFormat,dt,Ie,E.colorSpace),mt=E.isVideoTexture!==!0,Dt=ue.__version===void 0||de===!0,Y=xe.dataReady;let Fe=L(E,Ge);fe(s.TEXTURE_CUBE_MAP,E);let ce;if(_t){mt&&Dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,Mt,Ge.width,Ge.height);for(let Me=0;Me<6;Me++){ce=Ke[Me].mipmaps;for(let Ye=0;Ye<ce.length;Ye++){const We=ce[Ye];E.format!==di?dt!==null?mt?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,0,0,We.width,We.height,dt,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,Mt,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,0,0,We.width,We.height,dt,Ie,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye,Mt,We.width,We.height,0,dt,Ie,We.data)}}}else{if(ce=E.mipmaps,mt&&Dt){ce.length>0&&Fe++;const Me=qe(Ke[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,Mt,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(we){mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ke[Me].width,Ke[Me].height,dt,Ie,Ke[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Mt,Ke[Me].width,Ke[Me].height,0,dt,Ie,Ke[Me].data);for(let Ye=0;Ye<ce.length;Ye++){const $=ce[Ye].image[Me].image;mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,0,0,$.width,$.height,dt,Ie,$.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,Mt,$.width,$.height,0,dt,Ie,$.data)}}else{mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,dt,Ie,Ke[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Mt,dt,Ie,Ke[Me]);for(let Ye=0;Ye<ce.length;Ye++){const We=ce[Ye];mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,0,0,dt,Ie,We.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ye+1,Mt,dt,Ie,We.image[Me])}}}v(E)&&m(s.TEXTURE_CUBE_MAP),ue.__version=xe.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function oe(D,E,te,de,xe,ue){const Ve=r.convert(te.format,te.colorSpace),Ne=r.convert(te.type),Ue=M(te.internalFormat,Ve,Ne,te.colorSpace),_t=n.get(E),we=n.get(te);if(we.__renderTarget=E,!_t.__hasExternalTextures){const Ke=Math.max(1,E.width>>ue),Ge=Math.max(1,E.height>>ue);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,ue,Ue,Ke,Ge,E.depth,0,Ve,Ne,null):t.texImage2D(xe,ue,Ue,Ke,Ge,0,Ve,Ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Se(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,xe,we.__webglTexture,0,_e(E)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,xe,we.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function X(D,E,te){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){const de=E.depthTexture,xe=de&&de.isDepthTexture?de.type:null,ue=_(E.stencilBuffer,xe),Ve=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=_e(E);Se(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,ue,E.width,E.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,ue,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ue,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ve,s.RENDERBUFFER,D)}else{const de=E.textures;for(let xe=0;xe<de.length;xe++){const ue=de[xe],Ve=r.convert(ue.format,ue.colorSpace),Ne=r.convert(ue.type),Ue=M(ue.internalFormat,Ve,Ne,ue.colorSpace),_t=_e(E);te&&Se(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,Ue,E.width,E.height):Se(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,Ue,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ie(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=n.get(E.depthTexture);de.__renderTarget=E,(!de.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const xe=de.__webglTexture,ue=_e(E);if(E.depthTexture.format===eo)Se(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(E.depthTexture.format===Sr)Se(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Te(D){const E=n.get(D),te=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const de=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){const xe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",xe)};de.addEventListener("dispose",xe),E.__depthDisposeCallback=xe}E.__boundDepthTexture=de}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");ie(E.__webglFramebuffer,D)}else if(te){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=s.createRenderbuffer(),X(E.__webglDepthbuffer[de],D,!1);else{const xe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),X(E.__webglDepthbuffer,D,!1);else{const de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(D,E,te){const de=n.get(D);E!==void 0&&oe(de.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&Te(D)}function lt(D){const E=D.texture,te=n.get(D),de=n.get(E);D.addEventListener("dispose",w);const xe=D.textures,ue=D.isWebGLCubeRenderTarget===!0,Ve=xe.length>1;if(Ve||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=E.version,o.memory.textures++),ue){te.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer[Ne]=[];for(let Ue=0;Ue<E.mipmaps.length;Ue++)te.__webglFramebuffer[Ne][Ue]=s.createFramebuffer()}else te.__webglFramebuffer[Ne]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ne=0;Ne<E.mipmaps.length;Ne++)te.__webglFramebuffer[Ne]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Ve)for(let Ne=0,Ue=xe.length;Ne<Ue;Ne++){const _t=n.get(xe[Ne]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Se(D)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ne=0;Ne<xe.length;Ne++){const Ue=xe[Ne];te.__webglColorRenderbuffer[Ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Ne]);const _t=r.convert(Ue.format,Ue.colorSpace),we=r.convert(Ue.type),Ke=M(Ue.internalFormat,_t,we,Ue.colorSpace,D.isXRRenderTarget===!0),Ge=_e(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Ke,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,te.__webglColorRenderbuffer[Ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),X(te.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),fe(s.TEXTURE_CUBE_MAP,E);for(let Ne=0;Ne<6;Ne++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)oe(te.__webglFramebuffer[Ne][Ue],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ue);else oe(te.__webglFramebuffer[Ne],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);v(E)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Ne=0,Ue=xe.length;Ne<Ue;Ne++){const _t=xe[Ne],we=n.get(_t);t.bindTexture(s.TEXTURE_2D,we.__webglTexture),fe(s.TEXTURE_2D,_t),oe(te.__webglFramebuffer,D,_t,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,0),v(_t)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let Ne=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ne=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ne,de.__webglTexture),fe(Ne,E),E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)oe(te.__webglFramebuffer[Ue],D,E,s.COLOR_ATTACHMENT0,Ne,Ue);else oe(te.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,Ne,0);v(E)&&m(Ne),t.unbindTexture()}D.depthBuffer&&Te(D)}function le(D){const E=D.textures;for(let te=0,de=E.length;te<de;te++){const xe=E[te];if(v(xe)){const ue=g(D),Ve=n.get(xe).__webglTexture;t.bindTexture(ue,Ve),m(ue),t.unbindTexture()}}}const be=[],N=[];function Be(D){if(D.samples>0){if(Se(D)===!1){const E=D.textures,te=D.width,de=D.height;let xe=s.COLOR_BUFFER_BIT;const ue=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=n.get(D),Ne=E.length>1;if(Ne)for(let Ue=0;Ue<E.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ue=0;Ue<E.length;Ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);const _t=n.get(E[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_t,0)}s.blitFramebuffer(0,0,te,de,0,0,te,de,xe,s.NEAREST),l===!0&&(be.length=0,N.length=0,be.push(s.COLOR_ATTACHMENT0+Ue),D.depthBuffer&&D.resolveDepthBuffer===!1&&(be.push(ue),N.push(ue),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ne)for(let Ue=0;Ue<E.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);const _t=n.get(E[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,_t,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function _e(D){return Math.min(i.maxSamples,D.samples)}function Se(D){const E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Pe(D){const E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Je(D,E){const te=D.colorSpace,de=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||te!==ii&&te!==Ws&&(Ut.getTransfer(te)===Zt?(de!==di||xe!==is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),E}function qe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=ze,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Se}function vM(s,e){function t(n,i=Ws){let r;const o=Ut.getTransfer(i);if(n===is)return s.UNSIGNED_BYTE;if(n===Uu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===e0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jp)return s.BYTE;if(n===Qp)return s.SHORT;if(n===ha)return s.UNSIGNED_SHORT;if(n===Nu)return s.INT;if(n===Mr)return s.UNSIGNED_INT;if(n===Wi)return s.FLOAT;if(n===gi)return s.HALF_FLOAT;if(n===t0)return s.ALPHA;if(n===n0)return s.RGB;if(n===di)return s.RGBA;if(n===i0)return s.LUMINANCE;if(n===s0)return s.LUMINANCE_ALPHA;if(n===eo)return s.DEPTH_COMPONENT;if(n===Sr)return s.DEPTH_STENCIL;if(n===Ou)return s.RED;if(n===zu)return s.RED_INTEGER;if(n===r0)return s.RG;if(n===Bu)return s.RG_INTEGER;if(n===ku)return s.RGBA_INTEGER;if(n===Al||n===Rl||n===Cl||n===Pl)if(o===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oh||n===zh||n===Bh||n===kh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hh||n===Vh||n===Gh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hh||n===Vh)return o===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wh||n===Xh||n===qh||n===Yh||n===jh||n===$h||n===Kh||n===Zh||n===Jh||n===Qh||n===eu||n===tu||n===nu||n===iu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$h)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===iu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===su||n===ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return o===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===o0||n===ou||n===au||n===lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===au)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class xM extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class bt extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _M={type:"move"};class $c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,n),m=this._getHandJoint(c,x);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_M)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`;class SM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Rn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $t({vertexShader:MM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new Cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bM extends _o{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null;const x=new SM,v=t.getContextAttributes();let m=null,g=null;const M=[],_=[],L=new ve;let A=null;const w=new ei;w.viewport=new Vt;const T=new ei;T.viewport=new Vt;const b=[w,T],y=new xM;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Q=M[F];return Q===void 0&&(Q=new $c,M[F]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(F){let Q=M[F];return Q===void 0&&(Q=new $c,M[F]=Q),Q.getGripSpace()},this.getHand=function(F){let Q=M[F];return Q===void 0&&(Q=new $c,M[F]=Q),Q.getHandSpace()};function z(F){const Q=_.indexOf(F.inputSource);if(Q===-1)return;const oe=M[Q];oe!==void 0&&(oe.update(F.inputSource,F.frame,c||o),oe.dispatchEvent({type:F.type,data:F.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",O);for(let F=0;F<M.length;F++){const Q=_[F];Q!==null&&(_[F]=null,M[F].disconnect(Q))}P=null,I=null,x.reset(),e.setRenderTarget(m),d=null,u=null,f=null,i=null,g=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(L),i.renderState.layers===void 0){const Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new ai(d.framebufferWidth,d.framebufferHeight,{format:di,type:is,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let Q=null,oe=null,X=null;v.depth&&(X=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?Sr:eo,oe=v.stencil?yr:Mr);const ie={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};f=new XRWebGLBinding(i,t),u=f.createProjectionLayer(ie),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new ai(u.textureWidth,u.textureHeight,{format:di,type:is,depthTexture:new qu(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(F){for(let Q=0;Q<F.removed.length;Q++){const oe=F.removed[Q],X=_.indexOf(oe);X>=0&&(_[X]=null,M[X].disconnect(oe))}for(let Q=0;Q<F.added.length;Q++){const oe=F.added[Q];let X=_.indexOf(oe);if(X===-1){for(let Te=0;Te<M.length;Te++)if(Te>=_.length){_.push(oe),X=Te;break}else if(_[Te]===null){_[Te]=oe,X=Te;break}if(X===-1)break}const ie=M[X];ie&&ie.connect(oe)}}const U=new R,G=new R;function k(F,Q,oe){U.setFromMatrixPosition(Q.matrixWorld),G.setFromMatrixPosition(oe.matrixWorld);const X=U.distanceTo(G),ie=Q.projectionMatrix.elements,Te=oe.projectionMatrix.elements,ze=ie[14]/(ie[10]-1),lt=ie[14]/(ie[10]+1),le=(ie[9]+1)/ie[5],be=(ie[9]-1)/ie[5],N=(ie[8]-1)/ie[0],Be=(Te[8]+1)/Te[0],_e=ze*N,Se=ze*Be,Pe=X/(-N+Be),Je=Pe*-N;if(Q.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Je),F.translateZ(Pe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ie[10]===-1)F.projectionMatrix.copy(Q.projectionMatrix),F.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const qe=ze+Pe,D=lt+Pe,E=_e-Je,te=Se+(X-Je),de=le*lt/D*qe,xe=be*lt/D*qe;F.projectionMatrix.makePerspective(E,te,de,xe,qe,D),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ee(F,Q){Q===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Q.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let Q=F.near,oe=F.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),y.near=T.near=w.near=Q,y.far=T.far=w.far=oe,(P!==y.near||I!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,I=y.far),w.layers.mask=F.layers.mask|2,T.layers.mask=F.layers.mask|4,y.layers.mask=w.layers.mask|T.layers.mask;const X=F.parent,ie=y.cameras;ee(y,X);for(let Te=0;Te<ie.length;Te++)ee(ie[Te],X);ie.length===2?k(y,w,T):y.projectionMatrix.copy(w.projectionMatrix),V(F,y,X)};function V(F,Q,oe){oe===null?F.matrix.copy(Q.matrixWorld):(F.matrix.copy(oe.matrixWorld),F.matrix.invert(),F.matrix.multiply(Q.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(Q.projectionMatrix),F.projectionMatrixInverse.copy(Q.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ho*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let J=null;function fe(F,Q){if(h=Q.getViewerPose(c||o),p=Q,h!==null){const oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let X=!1;oe.length!==y.cameras.length&&(y.cameras.length=0,X=!0);for(let Te=0;Te<oe.length;Te++){const ze=oe[Te];let lt=null;if(d!==null)lt=d.getViewport(ze);else{const be=f.getViewSubImage(u,ze);lt=be.viewport,Te===0&&(e.setRenderTargetTextures(g,be.colorTexture,u.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(g))}let le=b[Te];le===void 0&&(le=new ei,le.layers.enable(Te),le.viewport=new Vt,b[Te]=le),le.matrix.fromArray(ze.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ze.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(lt.x,lt.y,lt.width,lt.height),Te===0&&(y.matrix.copy(le.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),X===!0&&y.cameras.push(le)}const ie=i.enabledFeatures;if(ie&&ie.includes("depth-sensing")){const Te=f.getDepthInformation(oe[0]);Te&&Te.isValid&&Te.texture&&x.init(e,Te,i.renderState)}}for(let oe=0;oe<M.length;oe++){const X=_[oe],ie=M[oe];X!==null&&ie!==void 0&&ie.update(X,Q,c||o)}J&&J(F,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}const W=new M0;W.setAnimationLoop(fe),this.setAnimationLoop=function(F){J=F},this.dispose=function(){}}}const lr=new Ri,wM=new gt;function TM(s,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,m0(s)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function i(v,m,g,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),f(v,m)):m.isMeshPhongMaterial?(r(v,m),h(v,m)):m.isMeshStandardMaterial?(r(v,m),u(v,m),m.isMeshPhysicalMaterial&&d(v,m,_)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),x(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,g,M):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===zn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===zn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const g=e.get(m),M=g.envMap,_=g.envMapRotation;M&&(v.envMap.value=M,lr.copy(_),lr.x*=-1,lr.y*=-1,lr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),v.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(lr)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,g,M){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*g,v.scale.value=M*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function f(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function u(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,g){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function x(v,m){const g=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function EM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,M){const _=M.program;n.uniformBlockBinding(g,_)}function c(g,M){let _=i[g.id];_===void 0&&(p(g),_=h(g),i[g.id]=_,g.addEventListener("dispose",v));const L=M.program;n.updateUBOMapping(g,L);const A=e.render.frame;r[g.id]!==A&&(u(g),r[g.id]=A)}function h(g){const M=f();g.__bindingPointIndex=M;const _=s.createBuffer(),L=g.__size,A=g.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,L,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function f(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(g){const M=i[g.id],_=g.uniforms,L=g.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,w=_.length;A<w;A++){const T=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,y=T.length;b<y;b++){const P=T[b];if(d(P,A,b,L)===!0){const I=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let O=0;O<z.length;O++){const U=z[O],G=x(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,I+H,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,H),H+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(g,M,_,L){const A=g.value,w=M+"_"+_;if(L[w]===void 0)return typeof A=="number"||typeof A=="boolean"?L[w]=A:L[w]=A.clone(),!0;{const T=L[w];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return L[w]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function p(g){const M=g.uniforms;let _=0;const L=16;for(let w=0,T=M.length;w<T;w++){const b=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,P=b.length;y<P;y++){const I=b[y],z=Array.isArray(I.value)?I.value:[I.value];for(let H=0,O=z.length;H<O;H++){const U=z[H],G=x(U),k=_%L,ee=k%G.boundary,V=k+ee;_+=ee,V!==0&&L-V<G.storage&&(_+=L-V),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=G.storage}}}const A=_%L;return A>0&&(_+=L-A),g.__size=_,g.__cache={},this}function x(g){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=48,M.storage=48):g.isMatrix4?(M.boundary=64,M.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),M}function v(g){const M=g.target;M.removeEventListener("dispose",v);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const g in i)s.deleteBuffer(i[g]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class AM{constructor(e={}){const{canvas:t=xg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),x=new Int32Array(4);let v=null,m=null;const g=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=js,this.toneMappingExposure=1;const _=this;let L=!1,A=0,w=0,T=null,b=-1,y=null;const P=new Vt,I=new Vt;let z=null;const H=new Ae(0);let O=0,U=t.width,G=t.height,k=1,ee=null,V=null;const J=new Vt(0,0,U,G),fe=new Vt(0,0,U,G);let W=!1;const F=new Wu;let Q=!1,oe=!1;const X=new gt,ie=new gt,Te=new R,ze=new Vt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function be(){return T===null?k:1}let N=n;function Be(C,K){return t.getContext(C,K)}try{const C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Iu}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",We,!1),N===null){const K="webgl2";if(N=Be(K,C),N===null)throw Be(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let _e,Se,Pe,Je,qe,D,E,te,de,xe,ue,Ve,Ne,Ue,_t,we,Ke,Ge,dt,Ie,Mt,mt,Dt,Y;function Fe(){_e=new I1(N),_e.init(),mt=new vM(N,_e),Se=new E1(N,_e,e,mt),Pe=new pM(N,_e),Se.reverseDepthBuffer&&u&&Pe.buffers.depth.setReversed(!0),Je=new U1(N),qe=new Q_,D=new gM(N,_e,Pe,qe,Se,mt,Je),E=new R1(_),te=new L1(_),de=new Vg(N),Dt=new w1(N,de),xe=new D1(N,de,Je,Dt),ue=new O1(N,xe,de,Je),dt=new F1(N,Se,D),we=new A1(qe),Ve=new J_(_,E,te,_e,Se,Dt,we),Ne=new TM(_,qe),Ue=new tM,_t=new aM(_e),Ge=new b1(_,E,te,Pe,ue,d,l),Ke=new fM(_,ue,Se),Y=new EM(N,Je,Se,Pe),Ie=new T1(N,_e,Je),Mt=new N1(N,_e,Je),Je.programs=Ve.programs,_.capabilities=Se,_.extensions=_e,_.properties=qe,_.renderLists=Ue,_.shadowMap=Ke,_.state=Pe,_.info=Je}Fe();const ce=new bM(_,N);this.xr=ce,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=_e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=_e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(U,G,!1))},this.getSize=function(C){return C.set(U,G)},this.setSize=function(C,K,ae=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,G=K,t.width=Math.floor(C*k),t.height=Math.floor(K*k),ae===!0&&(t.style.width=C+"px",t.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(U*k,G*k).floor()},this.setDrawingBufferSize=function(C,K,ae){U=C,G=K,k=ae,t.width=Math.floor(C*ae),t.height=Math.floor(K*ae),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,K,ae,re){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,K,ae,re),Pe.viewport(P.copy(J).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(fe)},this.setScissor=function(C,K,ae,re){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,K,ae,re),Pe.scissor(I.copy(fe).multiplyScalar(k).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(C){Pe.setScissorTest(W=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){V=C},this.getClearColor=function(C){return C.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(C=!0,K=!0,ae=!0){let re=0;if(C){let Z=!1;if(T!==null){const Le=T.texture.format;Z=Le===ku||Le===Bu||Le===zu}if(Z){const Le=T.texture.type,ke=Le===is||Le===Mr||Le===ha||Le===yr||Le===Uu||Le===Fu,Qe=Ge.getClearColor(),tt=Ge.getClearAlpha(),St=Qe.r,wt=Qe.g,rt=Qe.b;ke?(p[0]=St,p[1]=wt,p[2]=rt,p[3]=tt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=St,x[1]=wt,x[2]=rt,x[3]=tt,N.clearBufferiv(N.COLOR,0,x))}else re|=N.COLOR_BUFFER_BIT}K&&(re|=N.DEPTH_BUFFER_BIT),ae&&(re|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Ue.dispose(),_t.dispose(),qe.dispose(),E.dispose(),te.dispose(),ue.dispose(),Dt.dispose(),Y.dispose(),Ve.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",et),ce.removeEventListener("sessionend",Ze),ut.stop()};function Me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const C=Je.autoReset,K=Ke.enabled,ae=Ke.autoUpdate,re=Ke.needsUpdate,Z=Ke.type;Fe(),Je.autoReset=C,Ke.enabled=K,Ke.autoUpdate=ae,Ke.needsUpdate=re,Ke.type=Z}function We(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $(C){const K=C.target;K.removeEventListener("dispose",$),pe(K)}function pe(C){Oe(C),qe.remove(C)}function Oe(C){const K=qe.get(C).programs;K!==void 0&&(K.forEach(function(ae){Ve.releaseProgram(ae)}),C.isShaderMaterial&&Ve.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,ae,re,Z,Le){K===null&&(K=lt);const ke=Z.isMesh&&Z.matrixWorld.determinant()<0,Qe=dn(C,K,ae,re,Z);Pe.setMaterial(re,ke);let tt=ae.index,St=1;if(re.wireframe===!0){if(tt=xe.getWireframeAttribute(ae),tt===void 0)return;St=2}const wt=ae.drawRange,rt=ae.attributes.position;let Bt=wt.start*St,sn=(wt.start+wt.count)*St;Le!==null&&(Bt=Math.max(Bt,Le.start*St),sn=Math.min(sn,(Le.start+Le.count)*St)),tt!==null?(Bt=Math.max(Bt,0),sn=Math.min(sn,tt.count)):rt!=null&&(Bt=Math.max(Bt,0),sn=Math.min(sn,rt.count));const Kt=sn-Bt;if(Kt<0||Kt===1/0)return;Dt.setup(Z,re,Qe,ae,tt);let Vn,Wt=Ie;if(tt!==null&&(Vn=de.get(tt),Wt=Mt,Wt.setIndex(Vn)),Z.isMesh)re.wireframe===!0?(Pe.setLineWidth(re.wireframeLinewidth*be()),Wt.setMode(N.LINES)):Wt.setMode(N.TRIANGLES);else if(Z.isLine){let at=re.linewidth;at===void 0&&(at=1),Pe.setLineWidth(at*be()),Z.isLineSegments?Wt.setMode(N.LINES):Z.isLineLoop?Wt.setMode(N.LINE_LOOP):Wt.setMode(N.LINE_STRIP)}else Z.isPoints?Wt.setMode(N.POINTS):Z.isSprite&&Wt.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Wt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Wt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const at=Z._multiDrawStarts,S=Z._multiDrawCounts,B=Z._multiDrawCount,j=tt?de.get(tt).bytesPerElement:1,q=qe.get(re).currentProgram.getUniforms();for(let ne=0;ne<B;ne++)q.setValue(N,"_gl_DrawID",ne),Wt.render(at[ne]/j,S[ne])}else if(Z.isInstancedMesh)Wt.renderInstances(Bt,Kt,Z.count);else if(ae.isInstancedBufferGeometry){const at=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,S=Math.min(ae.instanceCount,at);Wt.renderInstances(Bt,Kt,S)}else Wt.render(Bt,Kt)};function ye(C,K,ae){C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=zn,C.needsUpdate=!0,Ln(C,K,ae),C.side=Rs,C.needsUpdate=!0,Ln(C,K,ae),C.side=vn):Ln(C,K,ae)}this.compile=function(C,K,ae=null){ae===null&&(ae=C),m=_t.get(ae),m.init(K),M.push(m),ae.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),C!==ae&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();const re=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Le=Z.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){const Qe=Le[ke];ye(Qe,ae,Z),re.add(Qe)}else ye(Le,ae,Z),re.add(Le)}),M.pop(),m=null,re},this.compileAsync=function(C,K,ae=null){const re=this.compile(C,K,ae);return new Promise(Z=>{function Le(){if(re.forEach(function(ke){qe.get(ke).currentProgram.isReady()&&re.delete(ke)}),re.size===0){Z(C);return}setTimeout(Le,10)}_e.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Xe=null;function nt(C){Xe&&Xe(C)}function et(){ut.stop()}function Ze(){ut.start()}const ut=new M0;ut.setAnimationLoop(nt),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(C){Xe=C,ce.setAnimationLoop(C),C===null?ut.stop():ut.start()},ce.addEventListener("sessionstart",et),ce.addEventListener("sessionend",Ze),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(K),K=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,K,T),m=_t.get(C,M.length),m.init(K),M.push(m),ie.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F.setFromProjectionMatrix(ie),oe=this.localClippingEnabled,Q=we.init(this.clippingPlanes,oe),v=Ue.get(C,g.length),v.init(),g.push(v),ce.enabled===!0&&ce.isPresenting===!0){const Le=_.xr.getDepthSensingMesh();Le!==null&&st(Le,K,-1/0,_.sortObjects)}st(C,K,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(ee,V),le=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,le&&Ge.addToRenderList(v,C),this.info.render.frame++,Q===!0&&we.beginShadows();const ae=m.state.shadowsArray;Ke.render(ae,C,K),Q===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=v.opaque,Z=v.transmissive;if(m.setupLights(),K.isArrayCamera){const Le=K.cameras;if(Z.length>0)for(let ke=0,Qe=Le.length;ke<Qe;ke++){const tt=Le[ke];ct(re,Z,C,tt)}le&&Ge.render(C);for(let ke=0,Qe=Le.length;ke<Qe;ke++){const tt=Le[ke];Lt(v,C,tt,tt.viewport)}}else Z.length>0&&ct(re,Z,C,K),le&&Ge.render(C),Lt(v,C,K);T!==null&&(D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(_,C,K),Dt.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(m=M[M.length-1],Q===!0&&we.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function st(C,K,ae,re){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||F.intersectsSprite(C)){re&&ze.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ie);const ke=ue.update(C),Qe=C.material;Qe.visible&&v.push(C,ke,Qe,ae,ze.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||F.intersectsObject(C))){const ke=ue.update(C),Qe=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ze.copy(C.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ze.copy(ke.boundingSphere.center)),ze.applyMatrix4(C.matrixWorld).applyMatrix4(ie)),Array.isArray(Qe)){const tt=ke.groups;for(let St=0,wt=tt.length;St<wt;St++){const rt=tt[St],Bt=Qe[rt.materialIndex];Bt&&Bt.visible&&v.push(C,ke,Bt,ae,ze.z,rt)}}else Qe.visible&&v.push(C,ke,Qe,ae,ze.z,null)}}const Le=C.children;for(let ke=0,Qe=Le.length;ke<Qe;ke++)st(Le[ke],K,ae,re)}function Lt(C,K,ae,re){const Z=C.opaque,Le=C.transmissive,ke=C.transparent;m.setupLightsView(ae),Q===!0&&we.setGlobalState(_.clippingPlanes,ae),re&&Pe.viewport(P.copy(re)),Z.length>0&&zt(Z,K,ae),Le.length>0&&zt(Le,K,ae),ke.length>0&&zt(ke,K,ae),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function ct(C,K,ae,re){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new ai(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?gi:is,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const Le=m.state.transmissionRenderTarget[re.id],ke=re.viewport||P;Le.setSize(ke.z,ke.w);const Qe=_.getRenderTarget();_.setRenderTarget(Le),_.getClearColor(H),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),le&&Ge.render(ae);const tt=_.toneMapping;_.toneMapping=js;const St=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),Q===!0&&we.setGlobalState(_.clippingPlanes,re),zt(C,ae,re),D.updateMultisampleRenderTarget(Le),D.updateRenderTargetMipmap(Le),_e.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let rt=0,Bt=K.length;rt<Bt;rt++){const sn=K[rt],Kt=sn.object,Vn=sn.geometry,Wt=sn.material,at=sn.group;if(Wt.side===vn&&Kt.layers.test(re.layers)){const S=Wt.side;Wt.side=zn,Wt.needsUpdate=!0,fn(Kt,ae,re,Vn,Wt,at),Wt.side=S,Wt.needsUpdate=!0,wt=!0}}wt===!0&&(D.updateMultisampleRenderTarget(Le),D.updateRenderTargetMipmap(Le))}_.setRenderTarget(Qe),_.setClearColor(H,O),St!==void 0&&(re.viewport=St),_.toneMapping=tt}function zt(C,K,ae){const re=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,Le=C.length;Z<Le;Z++){const ke=C[Z],Qe=ke.object,tt=ke.geometry,St=re===null?ke.material:re,wt=ke.group;Qe.layers.test(ae.layers)&&fn(Qe,K,ae,tt,St,wt)}}function fn(C,K,ae,re,Z,Le){C.onBeforeRender(_,K,ae,re,Z,Le),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(_,K,ae,re,C,Le),Z.transparent===!0&&Z.side===vn&&Z.forceSinglePass===!1?(Z.side=zn,Z.needsUpdate=!0,_.renderBufferDirect(ae,K,re,Z,C,Le),Z.side=Rs,Z.needsUpdate=!0,_.renderBufferDirect(ae,K,re,Z,C,Le),Z.side=vn):_.renderBufferDirect(ae,K,re,Z,C,Le),C.onAfterRender(_,K,ae,re,Z,Le)}function Ln(C,K,ae){K.isScene!==!0&&(K=lt);const re=qe.get(C),Z=m.state.lights,Le=m.state.shadowsArray,ke=Z.state.version,Qe=Ve.getParameters(C,Z.state,Le,K,ae),tt=Ve.getProgramCacheKey(Qe);let St=re.programs;re.environment=C.isMeshStandardMaterial?K.environment:null,re.fog=K.fog,re.envMap=(C.isMeshStandardMaterial?te:E).get(C.envMap||re.environment),re.envMapRotation=re.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,St===void 0&&(C.addEventListener("dispose",$),St=new Map,re.programs=St);let wt=St.get(tt);if(wt!==void 0){if(re.currentProgram===wt&&re.lightsStateVersion===ke)return nn(C,Qe),wt}else Qe.uniforms=Ve.getUniforms(C),C.onBeforeCompile(Qe,_),wt=Ve.acquireProgram(Qe,tt),St.set(tt,wt),re.uniforms=Qe.uniforms;const rt=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(rt.clippingPlanes=we.uniform),nn(C,Qe),re.needsLights=Hn(C),re.lightsStateVersion=ke,re.needsLights&&(rt.ambientLightColor.value=Z.state.ambient,rt.lightProbe.value=Z.state.probe,rt.directionalLights.value=Z.state.directional,rt.directionalLightShadows.value=Z.state.directionalShadow,rt.spotLights.value=Z.state.spot,rt.spotLightShadows.value=Z.state.spotShadow,rt.rectAreaLights.value=Z.state.rectArea,rt.ltc_1.value=Z.state.rectAreaLTC1,rt.ltc_2.value=Z.state.rectAreaLTC2,rt.pointLights.value=Z.state.point,rt.pointLightShadows.value=Z.state.pointShadow,rt.hemisphereLights.value=Z.state.hemi,rt.directionalShadowMap.value=Z.state.directionalShadowMap,rt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,rt.spotShadowMap.value=Z.state.spotShadowMap,rt.spotLightMatrix.value=Z.state.spotLightMatrix,rt.spotLightMap.value=Z.state.spotLightMap,rt.pointShadowMap.value=Z.state.pointShadowMap,rt.pointShadowMatrix.value=Z.state.pointShadowMatrix),re.currentProgram=wt,re.uniformsList=null,wt}function Nt(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=Il.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function nn(C,K){const ae=qe.get(C);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.batchingColor=K.batchingColor,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.instancingMorph=K.instancingMorph,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function dn(C,K,ae,re,Z){K.isScene!==!0&&(K=lt),D.resetTextureUnits();const Le=K.fog,ke=re.isMeshStandardMaterial?K.environment:null,Qe=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ii,tt=(re.isMeshStandardMaterial?te:E).get(re.envMap||ke),St=re.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,wt=!!ae.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),rt=!!ae.morphAttributes.position,Bt=!!ae.morphAttributes.normal,sn=!!ae.morphAttributes.color;let Kt=js;re.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Kt=_.toneMapping);const Vn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Wt=Vn!==void 0?Vn.length:0,at=qe.get(re),S=m.state.lights;if(Q===!0&&(oe===!0||C!==y)){const pt=C===y&&re.id===b;we.setState(re,C,pt)}let B=!1;re.version===at.__version?(at.needsLights&&at.lightsStateVersion!==S.state.version||at.outputColorSpace!==Qe||Z.isBatchedMesh&&at.batching===!1||!Z.isBatchedMesh&&at.batching===!0||Z.isBatchedMesh&&at.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&at.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&at.instancing===!1||!Z.isInstancedMesh&&at.instancing===!0||Z.isSkinnedMesh&&at.skinning===!1||!Z.isSkinnedMesh&&at.skinning===!0||Z.isInstancedMesh&&at.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&at.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&at.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&at.instancingMorph===!1&&Z.morphTexture!==null||at.envMap!==tt||re.fog===!0&&at.fog!==Le||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==we.numPlanes||at.numIntersection!==we.numIntersection)||at.vertexAlphas!==St||at.vertexTangents!==wt||at.morphTargets!==rt||at.morphNormals!==Bt||at.morphColors!==sn||at.toneMapping!==Kt||at.morphTargetsCount!==Wt)&&(B=!0):(B=!0,at.__version=re.version);let j=at.currentProgram;B===!0&&(j=Ln(re,K,Z));let q=!1,ne=!1,se=!1;const ge=j.getUniforms(),De=at.uniforms;if(Pe.useProgram(j.program)&&(q=!0,ne=!0,se=!0),re.id!==b&&(b=re.id,ne=!0),q||y!==C){Pe.buffers.depth.getReversed()?(X.copy(C.projectionMatrix),Mg(X),yg(X),ge.setValue(N,"projectionMatrix",X)):ge.setValue(N,"projectionMatrix",C.projectionMatrix),ge.setValue(N,"viewMatrix",C.matrixWorldInverse);const Tt=ge.map.cameraPosition;Tt!==void 0&&Tt.setValue(N,Te.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&ge.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&ge.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,ne=!0,se=!0)}if(Z.isSkinnedMesh){ge.setOptional(N,Z,"bindMatrix"),ge.setOptional(N,Z,"bindMatrixInverse");const pt=Z.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),ge.setValue(N,"boneTexture",pt.boneTexture,D))}Z.isBatchedMesh&&(ge.setOptional(N,Z,"batchingTexture"),ge.setValue(N,"batchingTexture",Z._matricesTexture,D),ge.setOptional(N,Z,"batchingIdTexture"),ge.setValue(N,"batchingIdTexture",Z._indirectTexture,D),ge.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ge.setValue(N,"batchingColorTexture",Z._colorsTexture,D));const Re=ae.morphAttributes;if((Re.position!==void 0||Re.normal!==void 0||Re.color!==void 0)&&dt.update(Z,ae,j),(ne||at.receiveShadow!==Z.receiveShadow)&&(at.receiveShadow=Z.receiveShadow,ge.setValue(N,"receiveShadow",Z.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(De.envMap.value=tt,De.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&K.environment!==null&&(De.envMapIntensity.value=K.environmentIntensity),ne&&(ge.setValue(N,"toneMappingExposure",_.toneMappingExposure),at.needsLights&&Is(De,se),Le&&re.fog===!0&&Ne.refreshFogUniforms(De,Le),Ne.refreshMaterialUniforms(De,re,k,G,m.state.transmissionRenderTarget[C.id]),Il.upload(N,Nt(at),De,D)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Il.upload(N,Nt(at),De,D),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&ge.setValue(N,"center",Z.center),ge.setValue(N,"modelViewMatrix",Z.modelViewMatrix),ge.setValue(N,"normalMatrix",Z.normalMatrix),ge.setValue(N,"modelMatrix",Z.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const pt=re.uniformsGroups;for(let Tt=0,Rt=pt.length;Tt<Rt;Tt++){const Yt=pt[Tt];Y.update(Yt,j),Y.bind(Yt,j)}}return j}function Is(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function Hn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,K,ae){qe.get(C.texture).__webglTexture=K,qe.get(C.depthTexture).__webglTexture=ae;const re=qe.get(C);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ae===void 0,re.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,K){const ae=qe.get(C);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,ae=0){T=C,A=K,w=ae;let re=!0,Z=null,Le=!1,ke=!1;if(C){const tt=qe.get(C);if(tt.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(N.FRAMEBUFFER,null),re=!1;else if(tt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(tt.__hasExternalTextures)D.rebindTextures(C,qe.get(C.texture).__webglTexture,qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const rt=C.depthTexture;if(tt.__boundDepthTexture!==rt){if(rt!==null&&qe.has(rt)&&(C.width!==rt.image.width||C.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const St=C.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ke=!0);const wt=qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(wt[K])?Z=wt[K][ae]:Z=wt[K],Le=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?Z=qe.get(C).__webglMultisampledFramebuffer:Array.isArray(wt)?Z=wt[ae]:Z=wt,P.copy(C.viewport),I.copy(C.scissor),z=C.scissorTest}else P.copy(J).multiplyScalar(k).floor(),I.copy(fe).multiplyScalar(k).floor(),z=W;if(Pe.bindFramebuffer(N.FRAMEBUFFER,Z)&&re&&Pe.drawBuffers(C,Z),Pe.viewport(P),Pe.scissor(I),Pe.setScissorTest(z),Le){const tt=qe.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+K,tt.__webglTexture,ae)}else if(ke){const tt=qe.get(C.texture),St=K||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,tt.__webglTexture,ae||0,St)}b=-1},this.readRenderTargetPixels=function(C,K,ae,re,Z,Le,ke){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Qe=Qe[ke]),Qe){Pe.bindFramebuffer(N.FRAMEBUFFER,Qe);try{const tt=C.texture,St=tt.format,wt=tt.type;if(!Se.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-re&&ae>=0&&ae<=C.height-Z&&N.readPixels(K,ae,re,Z,mt.convert(St),mt.convert(wt),Le)}finally{const tt=T!==null?qe.get(T).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(C,K,ae,re,Z,Le,ke){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Qe=Qe[ke]),Qe){const tt=C.texture,St=tt.format,wt=tt.type;if(!Se.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=C.width-re&&ae>=0&&ae<=C.height-Z){Pe.bindFramebuffer(N.FRAMEBUFFER,Qe);const rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.bufferData(N.PIXEL_PACK_BUFFER,Le.byteLength,N.STREAM_READ),N.readPixels(K,ae,re,Z,mt.convert(St),mt.convert(wt),0);const Bt=T!==null?qe.get(T).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,Bt);const sn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _g(N,sn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Le),N.deleteBuffer(rt),N.deleteSync(sn),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,K=null,ae=0){C.isTexture!==!0&&(Yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1]);const re=Math.pow(2,-ae),Z=Math.floor(C.image.width*re),Le=Math.floor(C.image.height*re),ke=K!==null?K.x:0,Qe=K!==null?K.y:0;D.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,ae,0,0,ke,Qe,Z,Le),Pe.unbindTexture()},this.copyTextureToTexture=function(C,K,ae=null,re=null,Z=0){C.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,C=arguments[1],K=arguments[2],Z=arguments[3]||0,ae=null);let Le,ke,Qe,tt,St,wt,rt,Bt,sn;const Kt=C.isCompressedTexture?C.mipmaps[Z]:C.image;ae!==null?(Le=ae.max.x-ae.min.x,ke=ae.max.y-ae.min.y,Qe=ae.isBox3?ae.max.z-ae.min.z:1,tt=ae.min.x,St=ae.min.y,wt=ae.isBox3?ae.min.z:0):(Le=Kt.width,ke=Kt.height,Qe=Kt.depth||1,tt=0,St=0,wt=0),re!==null?(rt=re.x,Bt=re.y,sn=re.z):(rt=0,Bt=0,sn=0);const Vn=mt.convert(K.format),Wt=mt.convert(K.type);let at;K.isData3DTexture?(D.setTexture3D(K,0),at=N.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(D.setTexture2DArray(K,0),at=N.TEXTURE_2D_ARRAY):(D.setTexture2D(K,0),at=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,K.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,K.unpackAlignment);const S=N.getParameter(N.UNPACK_ROW_LENGTH),B=N.getParameter(N.UNPACK_IMAGE_HEIGHT),j=N.getParameter(N.UNPACK_SKIP_PIXELS),q=N.getParameter(N.UNPACK_SKIP_ROWS),ne=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Kt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,tt),N.pixelStorei(N.UNPACK_SKIP_ROWS,St),N.pixelStorei(N.UNPACK_SKIP_IMAGES,wt);const se=C.isDataArrayTexture||C.isData3DTexture,ge=K.isDataArrayTexture||K.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const De=qe.get(C),Re=qe.get(K),pt=qe.get(De.__renderTarget),Tt=qe.get(Re.__renderTarget);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,pt.__webglFramebuffer),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Rt=0;Rt<Qe;Rt++)se&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.get(C).__webglTexture,Z,wt+Rt),C.isDepthTexture?(ge&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.get(K).__webglTexture,Z,sn+Rt),N.blitFramebuffer(tt,St,Le,ke,rt,Bt,Le,ke,N.DEPTH_BUFFER_BIT,N.NEAREST)):ge?N.copyTexSubImage3D(at,Z,rt,Bt,sn+Rt,tt,St,Le,ke):N.copyTexSubImage2D(at,Z,rt,Bt,sn+Rt,tt,St,Le,ke);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ge?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(at,Z,rt,Bt,sn,Le,ke,Qe,Vn,Wt,Kt.data):K.isCompressedArrayTexture?N.compressedTexSubImage3D(at,Z,rt,Bt,sn,Le,ke,Qe,Vn,Kt.data):N.texSubImage3D(at,Z,rt,Bt,sn,Le,ke,Qe,Vn,Wt,Kt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Z,rt,Bt,Le,ke,Vn,Wt,Kt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Z,rt,Bt,Kt.width,Kt.height,Vn,Kt.data):N.texSubImage2D(N.TEXTURE_2D,Z,rt,Bt,Le,ke,Vn,Wt,Kt);N.pixelStorei(N.UNPACK_ROW_LENGTH,S),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,B),N.pixelStorei(N.UNPACK_SKIP_PIXELS,j),N.pixelStorei(N.UNPACK_SKIP_ROWS,q),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ne),Z===0&&K.generateMipmaps&&N.generateMipmap(at),Pe.unbindTexture()},this.copyTextureToTexture3D=function(C,K,ae=null,re=null,Z=0){return C.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,re=arguments[1]||null,C=arguments[2],K=arguments[3],Z=arguments[4]||0),Yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,K,ae,re,Z)},this.initRenderTarget=function(C){qe.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){A=0,w=0,T=null,Pe.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}}class Yu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new Yu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class T0 extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class E0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Zn=new R;class pa{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new pa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wa extends Ai{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Vr;const Io=new R,Gr=new R,Wr=new R,Xr=new ve,Do=new ve,A0=new gt,Za=new R,No=new R,Ja=new R,Bd=new ve,Kc=new ve,kd=new ve;class ic extends on{constructor(e=new wa){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new Gt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new E0(t,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new pa(n,3,0,!1)),Vr.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=Vr,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),A0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Wr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Qa(Za.set(-.5,-.5,0),Wr,o,Gr,i,r),Qa(No.set(.5,-.5,0),Wr,o,Gr,i,r),Qa(Ja.set(.5,.5,0),Wr,o,Gr,i,r),Bd.set(0,0),Kc.set(1,0),kd.set(1,1);let a=e.ray.intersectTriangle(Za,No,Ja,!1,Io);if(a===null&&(Qa(No.set(-.5,.5,0),Wr,o,Gr,i,r),Kc.set(0,1),a=e.ray.intersectTriangle(Za,Ja,No,!1,Io),a===null))return;const l=e.ray.origin.distanceTo(Io);l<e.near||l>e.far||t.push({distance:l,point:Io.clone(),uv:Ti.getInterpolation(Io,Za,No,Ja,Bd,Kc,kd,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Qa(s,e,t,n,i,r){Xr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Do.x=r*Xr.x-i*Xr.y,Do.y=i*Xr.x+r*Xr.y):Do.copy(Xr),s.copy(e),s.x+=Do.x,s.y+=Do.y,s.applyMatrix4(A0)}const el=new R,Hd=new R;class RM extends on{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){el.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(el);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){el.setFromMatrixPosition(e.matrixWorld),Hd.setFromMatrixPosition(this.matrixWorld);const n=el.distanceTo(Hd)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}}const Vd=new R,Gd=new Vt,Wd=new Vt,CM=new R,Xd=new gt,tl=new R,Zc=new os,qd=new gt,Jc=new ba;class PM extends me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vf,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rs),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new os),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingSphere.expandByPoint(tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(i),e.ray.intersectsSphere(Zc)!==!1&&(qd.copy(i).invert(),Jc.copy(e.ray).applyMatrix4(qd),!(this.boundingBox!==null&&Jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Gd.fromBufferAttribute(i.attributes.skinIndex,e),Wd.fromBufferAttribute(i.attributes.skinWeight,e),Vd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Wd.getComponent(r);if(o!==0){const a=Gd.getComponent(r);Xd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(CM.copy(Vd).applyMatrix4(Xd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class R0 extends on{constructor(){super(),this.isBone=!0,this.type="Bone"}}class sc extends Rn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Bn,h=Bn,f,u){super(null,o,a,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yd=new gt,LM=new gt;class ju{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:LM;Yd.multiplyMatrices(a,t[r]),Yd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ju(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new sc(t,e,e,di,Wi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new R0),this.bones.push(o),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class du extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qr=new gt,jd=new gt,nl=[],$d=new rs,IM=new gt,Uo=new me,Fo=new os;class yo extends me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new du(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,IM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),$d.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union($d)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),Fo.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qr),jd.multiplyMatrices(n,qr),Uo.matrixWorld=jd,Uo.raycast(e,nl);for(let o=0,a=nl.length;o<a;o++){const l=nl[o];l.instanceId=r,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new du(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sc(new Float32Array(i*this.count),i,this.count,Ou,Wi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class rc extends Ai{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const kl=new R,Hl=new R,Kd=new gt,Oo=new ba,il=new os,Qc=new R,Zd=new R;class $u extends on{constructor(e=new Gt,t=new rc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)kl.fromBufferAttribute(t,i-1),Hl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=kl.distanceTo(Hl);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;Kd.copy(i).invert(),Oo.copy(e.ray).applyMatrix4(Kd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,v=p-1;x<v;x+=c){const m=h.getX(x),g=h.getX(x+1),M=sl(this,e,Oo,l,m,g);M&&t.push(M)}if(this.isLineLoop){const x=h.getX(p-1),v=h.getX(d),m=sl(this,e,Oo,l,x,v);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,v=p-1;x<v;x+=c){const m=sl(this,e,Oo,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){const x=sl(this,e,Oo,l,p-1,d);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function sl(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(kl.fromBufferAttribute(o,i),Hl.fromBufferAttribute(o,r),t.distanceSqToSegment(kl,Hl,Qc,Zd)>n)return;Qc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Qc);if(!(l<e.near||l>e.far))return{distance:l,point:Zd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Jd=new R,Qd=new R;class Ku extends $u{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Jd.fromBufferAttribute(t,i),Qd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Jd.distanceTo(Qd);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class DM extends $u{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Zu extends Ai{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ep=new gt,pu=new ba,rl=new os,ol=new R;class So extends on{constructor(e=new Gt,t=new Zu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(i),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;ep.copy(i).invert(),pu.copy(e.ray).applyMatrix4(ep);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,x=d;p<x;p++){const v=c.getX(p);ol.fromBufferAttribute(f,v),tp(ol,v,l,i,e,t,this)}}else{const u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,x=d;p<x;p++)ol.fromBufferAttribute(f,p),tp(ol,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function tp(s,e,t,n,i,r,o){const a=pu.distanceSqToPoint(s);if(a<t){const l=new R;pu.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class xn extends Rn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class as{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,d=(o-h)/u;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ve:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,i=[],r=[],o=[],a=new R,l=new gt;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(wn(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(wn(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ju extends as{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class NM extends Ju{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,i(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const al=new R,eh=new Qu,th=new Qu,nh=new Qu;class Xi extends as{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(al.subVectors(i[0],i[1]).add(i[0]),c=al);const f=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(al.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=al),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),v<1e-4&&(v=x),eh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,v),th.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,v),nh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,v)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),th.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),nh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(eh.calc(l),th.calc(l),nh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function np(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function UM(s,e){const t=1-s;return t*t*e}function FM(s,e){return 2*(1-s)*s*e}function OM(s,e){return s*s*e}function ia(s,e,t,n){return UM(s,e)+FM(s,t)+OM(s,n)}function zM(s,e){const t=1-s;return t*t*t*e}function BM(s,e){const t=1-s;return 3*t*t*s*e}function kM(s,e){return 3*(1-s)*s*s*e}function HM(s,e){return s*s*s*e}function sa(s,e,t,n,i){return zM(s,e)+BM(s,t)+kM(s,n)+HM(s,i)}class C0 extends as{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(e,i.x,r.x,o.x,a.x),sa(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class VM extends as{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(e,i.x,r.x,o.x,a.x),sa(e,i.y,r.y,o.y,a.y),sa(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class P0 extends as{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class GM extends as{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class L0 extends as{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ia(e,i.x,r.x,o.x),ia(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class I0 extends as{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ia(e,i.x,r.x,o.x),ia(e,i.y,r.y,o.y),ia(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class D0 extends as{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(np(a,l.x,c.x,h.x,f.x),np(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ve().fromArray(i))}return this}}var Vl=Object.freeze({__proto__:null,ArcCurve:NM,CatmullRomCurve3:Xi,CubicBezierCurve:C0,CubicBezierCurve3:VM,EllipseCurve:Ju,LineCurve:P0,LineCurve3:GM,QuadraticBezierCurve:L0,QuadraticBezierCurve3:I0,SplineCurve:D0});class WM extends as{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Vl[i.type]().fromJSON(i))}return this}}class mu extends WM{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new P0(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new L0(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new C0(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new D0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Ju(e,t,n,i,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ef extends Gt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=wn(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,f=new R,u=new ve,d=new R,p=new R,x=new R;let v=0,m=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,d.x=m*1,d.y=-v,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:v=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,d.x=m*1,d.y=-v,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let g=0;g<=t;g++){const M=n+g*h*i,_=Math.sin(M),L=Math.cos(M);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*_,f.y=e[A].y,f.z=e[A].x*L,o.push(f.x,f.y,f.z),u.x=g/t,u.y=A/(e.length-1),a.push(u.x,u.y);const w=l[3*A+0]*_,T=l[3*A+1],b=l[3*A+0]*L;c.push(w,T,b)}}for(let g=0;g<t;g++)for(let M=0;M<e.length-1;M++){const _=M+g*e.length,L=_,A=_+e.length,w=_+e.length+1,T=_+1;r.push(L,A,T),r.push(w,T,A)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ef(e.points,e.segments,e.phiStart,e.phiLength)}}class ss extends ef{constructor(e=1,t=1,n=4,i=8){const r=new mu;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new ss(e.radius,e.length,e.capSegments,e.radialSegments)}}class tf extends Gt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new R,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const d=n+f/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class En extends Gt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const x=[],v=n/2;let m=0;g(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function g(){const _=new R,L=new R;let A=0;const w=(t-e)/n;for(let T=0;T<=r;T++){const b=[],y=T/r,P=y*(t-e)+e;for(let I=0;I<=i;I++){const z=I/i,H=z*l+a,O=Math.sin(H),U=Math.cos(H);L.x=P*O,L.y=-y*n+v,L.z=P*U,f.push(L.x,L.y,L.z),_.set(O,w,U).normalize(),u.push(_.x,_.y,_.z),d.push(z,1-y),b.push(p++)}x.push(b)}for(let T=0;T<i;T++)for(let b=0;b<r;b++){const y=x[b][T],P=x[b+1][T],I=x[b+1][T+1],z=x[b][T+1];(e>0||b!==0)&&(h.push(y,P,z),A+=3),(t>0||b!==r-1)&&(h.push(P,I,z),A+=3)}c.addGroup(m,A,0),m+=A}function M(_){const L=p,A=new ve,w=new R;let T=0;const b=_===!0?e:t,y=_===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,v*y,0),u.push(0,y,0),d.push(.5,.5),p++;const P=p;for(let I=0;I<=i;I++){const H=I/i*l+a,O=Math.cos(H),U=Math.sin(H);w.x=b*U,w.y=v*y,w.z=b*O,f.push(w.x,w.y,w.z),u.push(0,y,0),A.x=O*.5+.5,A.y=U*.5*y+.5,d.push(A.x,A.y),p++}for(let I=0;I<i;I++){const z=L+I,H=P+I;_===!0?h.push(H,H+1,z):h.push(H+1,H,z),T+=3}c.addGroup(m,T,_===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wr extends En{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new wr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nf extends Gt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const M=new R,_=new R,L=new R;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],_),d(t[A+2],L),l(M,_,L,g)}function l(g,M,_,L){const A=L+1,w=[];for(let T=0;T<=A;T++){w[T]=[];const b=g.clone().lerp(_,T/A),y=M.clone().lerp(_,T/A),P=A-T;for(let I=0;I<=P;I++)I===0&&T===A?w[T][I]=b:w[T][I]=b.clone().lerp(y,I/P)}for(let T=0;T<A;T++)for(let b=0;b<2*(A-T)-1;b++){const y=Math.floor(b/2);b%2===0?(u(w[T][y+1]),u(w[T+1][y]),u(w[T][y])):(u(w[T][y+1]),u(w[T+1][y+1]),u(w[T+1][y]))}}function c(g){const M=new R;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(g),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const g=new R;for(let M=0;M<r.length;M+=3){g.x=r[M+0],g.y=r[M+1],g.z=r[M+2];const _=v(g)/2/Math.PI+.5,L=m(g)/Math.PI+.5;o.push(_,1-L)}p(),f()}function f(){for(let g=0;g<o.length;g+=6){const M=o[g+0],_=o[g+2],L=o[g+4],A=Math.max(M,_,L),w=Math.min(M,_,L);A>.9&&w<.1&&(M<.2&&(o[g+0]+=1),_<.2&&(o[g+2]+=1),L<.2&&(o[g+4]+=1))}}function u(g){r.push(g.x,g.y,g.z)}function d(g,M){const _=g*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){const g=new R,M=new R,_=new R,L=new R,A=new ve,w=new ve,T=new ve;for(let b=0,y=0;b<r.length;b+=9,y+=6){g.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),A.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),T.set(o[y+4],o[y+5]),L.copy(g).add(M).add(_).divideScalar(3);const P=v(L);x(A,y+0,g,P),x(w,y+2,M,P),x(T,y+4,_,P)}}function x(g,M,_,L){L<0&&g.x===1&&(o[M]=g.x-1),_.x===0&&_.z===0&&(o[M]=L/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function m(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nf(e.vertices,e.indices,e.radius,e.details)}}class Ss extends mu{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new mu().fromJSON(i))}return this}}const XM={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=N0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=KM(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let p=t;p<i;p+=t)f=s[p],u=s[p+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ma(r,o,t,a,l,d,0),o}};function N0(s,e,t,n,i){let r,o;if(i===ay(s,e,t,n)>0)for(r=e;r<t;r+=n)o=ip(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=ip(r,s[r],s[r+1],o);return o&&oc(o,o.next)&&(va(o),o=o.next),o}function br(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(oc(t,t.next)||hn(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ma(s,e,t,n,i,r,o){if(!s)return;!o&&r&&ty(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?YM(s,n,i,r):qM(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),va(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=jM(br(s),e,t),ma(s,e,t,n,i,r,2)):o===2&&$M(s,e,t,n,i,r):ma(br(s),e,t,n,i,r,1);break}}}function qM(s){const e=s.prev,t=s,n=s.next;if(hn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Kr(i,a,r,l,o,c,p.x,p.y)&&hn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function YM(s,e,t,n){const i=s.prev,r=s,o=s.next;if(hn(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,p=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,v=h>f?h>u?h:u:f>u?f:u,m=gu(d,p,e,t,n),g=gu(x,v,e,t,n);let M=s.prevZ,_=s.nextZ;for(;M&&M.z>=m&&_&&_.z<=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=v&&M!==i&&M!==o&&Kr(a,h,l,f,c,u,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=v&&_!==i&&_!==o&&Kr(a,h,l,f,c,u,_.x,_.y)&&hn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=v&&M!==i&&M!==o&&Kr(a,h,l,f,c,u,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=v&&_!==i&&_!==o&&Kr(a,h,l,f,c,u,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jM(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!oc(i,r)&&U0(i,n,n.next,r)&&ga(i,r)&&ga(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),va(n),va(n.next),n=s=r),n=n.next}while(n!==s);return br(n)}function $M(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sy(o,a)){let l=F0(o,a);o=br(o,o.next),l=br(l,l.next),ma(o,e,t,n,i,r,0),ma(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function KM(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=N0(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(iy(c));for(i.sort(ZM),r=0;r<i.length;r++)t=JM(i[r],t);return t}function ZM(s,e){return s.x-e.x}function JM(s,e){const t=QM(s,e);if(!t)return e;const n=F0(t,s);return br(n,n.next),br(t,t.next)}function QM(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,f;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Kr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),ga(t,s)&&(f<h||f===h&&(t.x>i.x||t.x===i.x&&ey(i,t)))&&(i=t,h=f)),t=t.next;while(t!==a);return i}function ey(s,e){return hn(s.prev,s,e.prev)<0&&hn(e.next,s,s.next)<0}function ty(s,e,t,n){let i=s;do i.z===0&&(i.z=gu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ny(i)}function ny(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function gu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function iy(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Kr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function sy(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!ry(s,e)&&(ga(s,e)&&ga(e,s)&&oy(s,e)&&(hn(s.prev,s,e.prev)||hn(s,e.prev,e))||oc(s,e)&&hn(s.prev,s,s.next)>0&&hn(e.prev,e,e.next)>0)}function hn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function oc(s,e){return s.x===e.x&&s.y===e.y}function U0(s,e,t,n){const i=cl(hn(s,e,t)),r=cl(hn(s,e,n)),o=cl(hn(t,n,s)),a=cl(hn(t,n,e));return!!(i!==r&&o!==a||i===0&&ll(s,t,e)||r===0&&ll(s,n,e)||o===0&&ll(t,s,n)||a===0&&ll(t,e,n))}function ll(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function cl(s){return s>0?1:s<0?-1:0}function ry(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&U0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ga(s,e){return hn(s.prev,s,s.next)<0?hn(s,e,s.next)>=0&&hn(s,s.prev,e)>=0:hn(s,e,s.prev)<0||hn(s,s.next,e)<0}function oy(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function F0(s,e){const t=new vu(s.i,s.x,s.y),n=new vu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ip(s,e,t,n){const i=new vu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function va(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function vu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ay(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class $s{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return $s.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];sp(e),rp(n,e);let o=e.length;t.forEach(sp);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,rp(n,t[l]);const a=XM.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function sp(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function rp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class fo extends Gt{constructor(e=new Ss([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new xt(i,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:ly;let M,_=!1,L,A,w,T;m&&(M=m.getSpacedPoints(h),_=!0,u=!1,L=m.computeFrenetFrames(h,!1),A=new R,w=new R,T=new R),u||(v=0,d=0,p=0,x=0);const b=a.extractPoints(c);let y=b.shape;const P=b.holes;if(!$s.isClockWise(y)){y=y.reverse();for(let le=0,be=P.length;le<be;le++){const N=P[le];$s.isClockWise(N)&&(P[le]=N.reverse())}}const z=$s.triangulateShape(y,P),H=y;for(let le=0,be=P.length;le<be;le++){const N=P[le];y=y.concat(N)}function O(le,be,N){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(be,N)}const U=y.length,G=z.length;function k(le,be,N){let Be,_e,Se;const Pe=le.x-be.x,Je=le.y-be.y,qe=N.x-le.x,D=N.y-le.y,E=Pe*Pe+Je*Je,te=Pe*D-Je*qe;if(Math.abs(te)>Number.EPSILON){const de=Math.sqrt(E),xe=Math.sqrt(qe*qe+D*D),ue=be.x-Je/de,Ve=be.y+Pe/de,Ne=N.x-D/xe,Ue=N.y+qe/xe,_t=((Ne-ue)*D-(Ue-Ve)*qe)/(Pe*D-Je*qe);Be=ue+Pe*_t-le.x,_e=Ve+Je*_t-le.y;const we=Be*Be+_e*_e;if(we<=2)return new ve(Be,_e);Se=Math.sqrt(we/2)}else{let de=!1;Pe>Number.EPSILON?qe>Number.EPSILON&&(de=!0):Pe<-Number.EPSILON?qe<-Number.EPSILON&&(de=!0):Math.sign(Je)===Math.sign(D)&&(de=!0),de?(Be=-Je,_e=Pe,Se=Math.sqrt(E)):(Be=Pe,_e=Je,Se=Math.sqrt(E/2))}return new ve(Be/Se,_e/Se)}const ee=[];for(let le=0,be=H.length,N=be-1,Be=le+1;le<be;le++,N++,Be++)N===be&&(N=0),Be===be&&(Be=0),ee[le]=k(H[le],H[N],H[Be]);const V=[];let J,fe=ee.concat();for(let le=0,be=P.length;le<be;le++){const N=P[le];J=[];for(let Be=0,_e=N.length,Se=_e-1,Pe=Be+1;Be<_e;Be++,Se++,Pe++)Se===_e&&(Se=0),Pe===_e&&(Pe=0),J[Be]=k(N[Be],N[Se],N[Pe]);V.push(J),fe=fe.concat(J)}for(let le=0;le<v;le++){const be=le/v,N=d*Math.cos(be*Math.PI/2),Be=p*Math.sin(be*Math.PI/2)+x;for(let _e=0,Se=H.length;_e<Se;_e++){const Pe=O(H[_e],ee[_e],Be);X(Pe.x,Pe.y,-N)}for(let _e=0,Se=P.length;_e<Se;_e++){const Pe=P[_e];J=V[_e];for(let Je=0,qe=Pe.length;Je<qe;Je++){const D=O(Pe[Je],J[Je],Be);X(D.x,D.y,-N)}}}const W=p+x;for(let le=0;le<U;le++){const be=u?O(y[le],fe[le],W):y[le];_?(w.copy(L.normals[0]).multiplyScalar(be.x),A.copy(L.binormals[0]).multiplyScalar(be.y),T.copy(M[0]).add(w).add(A),X(T.x,T.y,T.z)):X(be.x,be.y,0)}for(let le=1;le<=h;le++)for(let be=0;be<U;be++){const N=u?O(y[be],fe[be],W):y[be];_?(w.copy(L.normals[le]).multiplyScalar(N.x),A.copy(L.binormals[le]).multiplyScalar(N.y),T.copy(M[le]).add(w).add(A),X(T.x,T.y,T.z)):X(N.x,N.y,f/h*le)}for(let le=v-1;le>=0;le--){const be=le/v,N=d*Math.cos(be*Math.PI/2),Be=p*Math.sin(be*Math.PI/2)+x;for(let _e=0,Se=H.length;_e<Se;_e++){const Pe=O(H[_e],ee[_e],Be);X(Pe.x,Pe.y,f+N)}for(let _e=0,Se=P.length;_e<Se;_e++){const Pe=P[_e];J=V[_e];for(let Je=0,qe=Pe.length;Je<qe;Je++){const D=O(Pe[Je],J[Je],Be);_?X(D.x,D.y+M[h-1].y,M[h-1].x+N):X(D.x,D.y,f+N)}}}F(),Q();function F(){const le=i.length/3;if(u){let be=0,N=U*be;for(let Be=0;Be<G;Be++){const _e=z[Be];ie(_e[2]+N,_e[1]+N,_e[0]+N)}be=h+v*2,N=U*be;for(let Be=0;Be<G;Be++){const _e=z[Be];ie(_e[0]+N,_e[1]+N,_e[2]+N)}}else{for(let be=0;be<G;be++){const N=z[be];ie(N[2],N[1],N[0])}for(let be=0;be<G;be++){const N=z[be];ie(N[0]+U*h,N[1]+U*h,N[2]+U*h)}}n.addGroup(le,i.length/3-le,0)}function Q(){const le=i.length/3;let be=0;oe(H,be),be+=H.length;for(let N=0,Be=P.length;N<Be;N++){const _e=P[N];oe(_e,be),be+=_e.length}n.addGroup(le,i.length/3-le,1)}function oe(le,be){let N=le.length;for(;--N>=0;){const Be=N;let _e=N-1;_e<0&&(_e=le.length-1);for(let Se=0,Pe=h+v*2;Se<Pe;Se++){const Je=U*Se,qe=U*(Se+1),D=be+Be+Je,E=be+_e+Je,te=be+_e+qe,de=be+Be+qe;Te(D,E,te,de)}}}function X(le,be,N){l.push(le),l.push(be),l.push(N)}function ie(le,be,N){ze(le),ze(be),ze(N);const Be=i.length/3,_e=g.generateTopUV(n,i,Be-3,Be-2,Be-1);lt(_e[0]),lt(_e[1]),lt(_e[2])}function Te(le,be,N,Be){ze(le),ze(be),ze(Be),ze(be),ze(N),ze(Be);const _e=i.length/3,Se=g.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);lt(Se[0]),lt(Se[1]),lt(Se[3]),lt(Se[1]),lt(Se[2]),lt(Se[3])}function ze(le){i.push(l[le*3+0]),i.push(l[le*3+1]),i.push(l[le*3+2])}function lt(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cy(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Vl[i.type]().fromJSON(i)),new fo(n,e.options)}}const ly={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-f),new ve(u,1-p),new ve(x,1-m)]:[new ve(a,1-l),new ve(h,1-f),new ve(d,1-p),new ve(v,1-m)]}};function cy(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class sf extends nf{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new sf(e.radius,e.detail)}}class rf extends Gt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let f=e;const u=(t-e)/i,d=new R,p=new ve;for(let x=0;x<=i;x++){for(let v=0;v<=n;v++){const m=r+v/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<i;x++){const v=x*(n+1);for(let m=0;m<n;m++){const g=m+v,M=g,_=g+n+1,L=g+n+2,A=g+1;a.push(M,_,A),a.push(_,L,A)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xa extends Gt{constructor(e=new Ss([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new xt(i,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(o,2));function c(h){const f=i.length/3,u=h.extractPoints(t);let d=u.shape;const p=u.holes;$s.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){const g=p[v];$s.isClockWise(g)===!0&&(p[v]=g.reverse())}const x=$s.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){const g=p[v];d=d.concat(g)}for(let v=0,m=d.length;v<m;v++){const g=d[v];i.push(g.x,g.y,0),r.push(0,0,1),o.push(g.x,g.y)}for(let v=0,m=x.length;v<m;v++){const g=x[v],M=g[0]+f,_=g[1]+f,L=g[2]+f;n.push(M,_,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return hy(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new xa(n,e.curveSegments)}}function hy(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Sn extends Gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new R,u=new R,d=[],p=[],x=[],v=[];for(let m=0;m<=n;m++){const g=[],M=m/n;let _=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let L=0;L<=t;L++){const A=L/t;f.x=-e*Math.cos(i+A*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(i+A*r)*Math.sin(o+M*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),v.push(A+_,1-M),g.push(c++)}h.push(g)}for(let m=0;m<n;m++)for(let g=0;g<t;g++){const M=h[m][g+1],_=h[m][g],L=h[m+1][g],A=h[m+1][g+1];(m!==0||o>0)&&d.push(M,_,A),(m!==n-1||l<Math.PI)&&d.push(_,L,A)}this.setIndex(d),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ts extends Gt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new R,f=new R,u=new R;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const x=p/i*r,v=d/n*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(x),f.y=(e+t*Math.cos(v))*Math.sin(x),f.z=t*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const x=(i+1)*d+p-1,v=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,g=(i+1)*d+p;o.push(x,v,g),o.push(v,m,g)}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ts(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ci extends Gt{constructor(e=new I0(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,l=new R,c=new ve;let h=new R;const f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function x(){for(let M=0;M<t;M++)v(M);v(r===!1?t:0),g(),m()}function v(M){h=e.getPointAt(M/t,h);const _=o.normals[M],L=o.binormals[M];for(let A=0;A<=i;A++){const w=A/i*Math.PI*2,T=Math.sin(w),b=-Math.cos(w);l.x=b*_.x+T*L.x,l.y=b*_.y+T*L.y,l.z=b*_.z+T*L.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let _=1;_<=i;_++){const L=(i+1)*(M-1)+(_-1),A=(i+1)*M+(_-1),w=(i+1)*M+_,T=(i+1)*(M-1)+_;p.push(L,A,T),p.push(A,w,T)}}function g(){for(let M=0;M<=t;M++)for(let _=0;_<=i;_++)c.x=M/t,c.y=_/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ci(new Vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class uy extends $t{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class He extends Ai{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cn extends He{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fy extends Ai{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}function hl(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function dy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function py(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function op(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function O0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Ta{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class my extends Ta{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gf,endingEnd:Gf}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wf:r=e,a=2*t-n;break;case Xf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wf:o=e,l=2*n-t;break;case Xf:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,v=x*p,m=-u*v+2*u*x-u*p,g=(1+u)*v+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-d)*v+(1.5+d)*x+.5*p,_=d*v-d*x;for(let L=0;L!==a;++L)r[L]=m*o[h+L]+g*o[c+L]+M*o[l+L]+_*o[f+L];return r}}class gy extends Ta{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}}class vy extends Ta{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ls{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hl(t,this.TimeBufferType),this.values=hl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hl(e.times,Array),values:hl(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new my(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ua:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&dy(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){const x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ls.prototype.TimeBufferType=Float32Array;ls.prototype.ValueBufferType=Float32Array;ls.prototype.DefaultInterpolation=fa;class bo extends ls{constructor(e,t,n){super(e,t,n)}}bo.prototype.ValueTypeName="bool";bo.prototype.ValueBufferType=Array;bo.prototype.DefaultInterpolation=ua;bo.prototype.InterpolantFactoryMethodLinear=void 0;bo.prototype.InterpolantFactoryMethodSmooth=void 0;class z0 extends ls{}z0.prototype.ValueTypeName="color";class po extends ls{}po.prototype.ValueTypeName="number";class xy extends Ta{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Li.slerpFlat(r,0,o,c-a,o,c,l);return r}}class mo extends ls{InterpolantFactoryMethodLinear(e){return new xy(this.times,this.values,this.getValueSize(),e)}}mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;class wo extends ls{constructor(e,t,n){super(e,t,n)}}wo.prototype.ValueTypeName="string";wo.prototype.ValueBufferType=Array;wo.prototype.DefaultInterpolation=ua;wo.prototype.InterpolantFactoryMethodLinear=void 0;wo.prototype.InterpolantFactoryMethodSmooth=void 0;class go extends ls{}go.prototype.ValueTypeName="vector";class _y{constructor(e="",t=-1,n=[],i=Wm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ei(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(yy(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ls.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=py(l);l=op(l,1,h),c=op(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new po(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const f=h[1];let u=i[f];u||(i[f]=u=[]),u.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,d,p,x){if(d.length!==0){const v=[],m=[];O0(d,v,m,p),v.length!==0&&x.push(new f(u,v,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let f=0;f<c.length;f++){const u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const d={};let p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let x=0;x<u[p].morphTargets.length;x++)d[u[p].morphTargets[x]]=-1;for(const x in d){const v=[],m=[];for(let g=0;g!==u[p].morphTargets.length;++g){const M=u[p];v.push(M.time),m.push(M.morphTarget===x?1:0)}i.push(new po(".morphTargetInfluence["+x+"]",v,m))}l=d.length*o}else{const d=".bones["+t[f].name+"]";n(go,d+".position",u,"pos",i),n(mo,d+".quaternion",u,"rot",i),n(go,d+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function My(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return po;case"vector":case"vector2":case"vector3":case"vector4":return go;case"color":return z0;case"quaternion":return mo;case"bool":case"boolean":return bo;case"string":return wo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function yy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=My(s.type);if(s.times===void 0){const t=[],n=[];O0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Ys={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Sy{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const by=new Sy;class To{constructor(e){this.manager=e!==void 0?e:by,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}To.DEFAULT_MATERIAL_NAME="__DEFAULT";const gs={};class wy extends Error{constructor(e,t){super(e),this.response=t}}class B0 extends To{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ys.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gs[e]!==void 0){gs[e].push({onLoad:t,onProgress:n,onError:i});return}gs[e]=[],gs[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=gs[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0;let x=0;const v=new ReadableStream({start(m){g();function g(){f.read().then(({done:M,value:_})=>{if(M)m.close();else{x+=_.byteLength;const L=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let A=0,w=h.length;A<w;A++){const T=h[A];T.onProgress&&T.onProgress(L)}m.enqueue(_),g()}},M=>{m.error(M)})}}});return new Response(v)}else throw new wy(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ys.add(e,c);const h=gs[e];delete gs[e];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=gs[e];if(h===void 0)throw this.manager.itemError(e),c;delete gs[e];for(let f=0,u=h.length;f<u;f++){const d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Ty extends To{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ys.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=da("img");function l(){h(),Ys.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(f){h(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Ey extends To{constructor(e){super(e)}load(e,t,n,i){const r=new Rn,o=new Ty(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ac extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ay extends ac{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ih=new gt,ap=new R,lp=new R;class of{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wu,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(ap),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ry extends of{constructor(){super(new ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ho*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class k0 extends ac{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ry}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const cp=new gt,zo=new R,sh=new R;class Cy extends of{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zo.setFromMatrixPosition(e.matrixWorld),n.position.copy(zo),sh.copy(n.position),sh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(sh),n.updateMatrixWorld(),i.makeTranslation(-zo.x,-zo.y,-zo.z),cp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cp)}}class Ea extends ac{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Py extends of{constructor(){super(new tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class H0 extends ac{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Py}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ra{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ly extends To{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ys.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ys.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ys.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ys.add(e,l),r.manager.itemStart(e)}}class V0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=hp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function hp(){return performance.now()}const af="\\[\\]\\.:\\/",Iy=new RegExp("["+af+"]","g"),lf="[^"+af+"]",Dy="[^"+af.replace("\\.","")+"]",Ny=/((?:WC+[\/:])*)/.source.replace("WC",lf),Uy=/(WCOD+)?/.source.replace("WCOD",Dy),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),Oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),zy=new RegExp("^"+Ny+Uy+Fy+Oy+"$"),By=["material","materials","bones","map"];class ky{constructor(e,t,n){const i=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Qt{constructor(e,t,n){this.path=t,this.parsedPath=n||Qt.parseTrackName(t),this.node=Qt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Qt.Composite(e,t,n):new Qt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Iy,"")}static parseTrackName(e){const t=zy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);By.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Qt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Qt.Composite=ky;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const up=new gt;class Hy{constructor(e,t,n=0,i=1/0){this.ray=new ba(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Gu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return up.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(up),this}intersectObject(e,t=!0,n=[]){return xu(e,this,n,t),n.sort(fp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)xu(e[i],this,n,t);return n.sort(fp),n}}function fp(s,e){return s.distance-e.distance}function xu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)xu(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Iu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Iu);class lc extends me{constructor(){const e=lc.SkyShader,t=new $t({name:e.name,uniforms:Gi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:zn,depthWrite:!1});super(new en(1,1,1),t),this.isSky=!0}}lc.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new R},up:{value:new R(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Tr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vy=new tc(-1,1,1,-1,0,1);class Gy extends Gt{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}}const Wy=new Gy;class cc{constructor(e){this._mesh=new me(Wy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class cf extends Tr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gi.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new cc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class dp extends Tr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Xy extends Tr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class qy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ve);this._width=n.width,this._height=n.height,t=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cf(oa),this.copyPass.material.blending=On,this.clock=new V0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}dp!==void 0&&(o instanceof dp?n=!0:o instanceof Xy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Yy extends Tr{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ae}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const jy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class vo extends Tr{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(r,o,{type:gi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new ai(r,o,{type:gi});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new ai(r,o,{type:gi});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=jy;this.highPassUniforms=Gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=oa;this.copyUniforms=Gi.clone(h.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:mi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ae,this.oldClearAlpha=1,this.basic=new An,this.fsQuad=new cc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=vo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}vo.BlurDirectionX=new ve(1,0);vo.BlurDirectionY=new ve(0,1);const $y={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ky extends Tr{constructor(){super();const e=$y;this.uniforms=Gi.clone(e.uniforms),this.material=new uy({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new cc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ut.getTransfer(this._outputColorSpace)===Zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Du?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$p&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ul={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ve},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new gt},cameraProjectionMatrixInverse:{value:new gt},cameraWorldMatrix:{value:new gt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new R(-1,-1,-1)},sceneBoxMax:{value:new R(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},fl={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},rh={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Zy(s=5){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=Jy(e),n=t.length,i=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],l=2*Math.PI*a/n,c=new R(Math.cos(l),Math.sin(l),0).normalize();i[o*4]=(c.x*.5+.5)*255,i[o*4+1]=(c.y*.5+.5)*255,i[o*4+2]=127,i[o*4+3]=255}const r=new sc(i,e,e);return r.wrapS=kn,r.wrapT=kn,r.needsUpdate=!0,r}function Jy(s){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,n=Array(t).fill(0);let i=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(i===-1&&r===e?(r=e-2,i=0):(r===e&&(r=0),i<0&&(i=e-1)),n[i*e+r]!==0){r-=2,i++;continue}else n[i*e+r]=o++;r++,i--}return n}const dl={defines:{SAMPLES:16,SAMPLE_VECTORS:G0(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ve},cameraProjectionMatrixInverse:{value:new gt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function G0(s,e,t){const n=Qy(s,e,t);let i="vec3[SAMPLES](";for(let r=0;r<s;r++){const o=n[r];i+=`vec3(${o.x}, ${o.y}, ${o.z})${r<s-1?",":")"}`}return i}function Qy(s,e,t){const n=[];for(let i=0;i<s;i++){const r=2*Math.PI*e*i/s,o=Math.pow(i/(s-1),t);n.push(new R(Math.cos(r),Math.sin(r),o))}return n}class e2{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}dot4(e,t,n,i,r){return e[0]*t+e[1]*n+e[2]*i+e[3]*r}noise(e,t){let n,i,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,d=c-f,p=e-u,x=t-d;let v,m;p>x?(v=1,m=0):(v=0,m=1);const g=p-v+h,M=x-m+h,_=p-1+2*h,L=x-1+2*h,A=l&255,w=c&255,T=this.perm[A+this.perm[w]]%12,b=this.perm[A+v+this.perm[w+m]]%12,y=this.perm[A+1+this.perm[w+1]]%12;let P=.5-p*p-x*x;P<0?n=0:(P*=P,n=P*P*this.dot(this.grad3[T],p,x));let I=.5-g*g-M*M;I<0?i=0:(I*=I,i=I*I*this.dot(this.grad3[b],g,M));let z=.5-_*_-L*L;return z<0?r=0:(z*=z,r=z*z*this.dot(this.grad3[y],_,L)),70*(n+i+r)}noise3d(e,t,n){let i,r,o,a;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),f=Math.floor(t+c),u=Math.floor(n+c),d=1/6,p=(h+f+u)*d,x=h-p,v=f-p,m=u-p,g=e-x,M=t-v,_=n-m;let L,A,w,T,b,y;g>=M?M>=_?(L=1,A=0,w=0,T=1,b=1,y=0):g>=_?(L=1,A=0,w=0,T=1,b=0,y=1):(L=0,A=0,w=1,T=1,b=0,y=1):M<_?(L=0,A=0,w=1,T=0,b=1,y=1):g<_?(L=0,A=1,w=0,T=0,b=1,y=1):(L=0,A=1,w=0,T=1,b=1,y=0);const P=g-L+d,I=M-A+d,z=_-w+d,H=g-T+2*d,O=M-b+2*d,U=_-y+2*d,G=g-1+3*d,k=M-1+3*d,ee=_-1+3*d,V=h&255,J=f&255,fe=u&255,W=this.perm[V+this.perm[J+this.perm[fe]]]%12,F=this.perm[V+L+this.perm[J+A+this.perm[fe+w]]]%12,Q=this.perm[V+T+this.perm[J+b+this.perm[fe+y]]]%12,oe=this.perm[V+1+this.perm[J+1+this.perm[fe+1]]]%12;let X=.6-g*g-M*M-_*_;X<0?i=0:(X*=X,i=X*X*this.dot3(this.grad3[W],g,M,_));let ie=.6-P*P-I*I-z*z;ie<0?r=0:(ie*=ie,r=ie*ie*this.dot3(this.grad3[F],P,I,z));let Te=.6-H*H-O*O-U*U;Te<0?o=0:(Te*=Te,o=Te*Te*this.dot3(this.grad3[Q],H,O,U));let ze=.6-G*G-k*k-ee*ee;return ze<0?a=0:(ze*=ze,a=ze*ze*this.dot3(this.grad3[oe],G,k,ee)),32*(i+r+o+a)}noise4d(e,t,n,i){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,f,u,d,p;const x=(e+t+n+i)*l,v=Math.floor(e+x),m=Math.floor(t+x),g=Math.floor(n+x),M=Math.floor(i+x),_=(v+m+g+M)*c,L=v-_,A=m-_,w=g-_,T=M-_,b=e-L,y=t-A,P=n-w,I=i-T,z=b>y?32:0,H=b>P?16:0,O=y>P?8:0,U=b>I?4:0,G=y>I?2:0,k=P>I?1:0,ee=z+H+O+U+G+k,V=o[ee][0]>=3?1:0,J=o[ee][1]>=3?1:0,fe=o[ee][2]>=3?1:0,W=o[ee][3]>=3?1:0,F=o[ee][0]>=2?1:0,Q=o[ee][1]>=2?1:0,oe=o[ee][2]>=2?1:0,X=o[ee][3]>=2?1:0,ie=o[ee][0]>=1?1:0,Te=o[ee][1]>=1?1:0,ze=o[ee][2]>=1?1:0,lt=o[ee][3]>=1?1:0,le=b-V+c,be=y-J+c,N=P-fe+c,Be=I-W+c,_e=b-F+2*c,Se=y-Q+2*c,Pe=P-oe+2*c,Je=I-X+2*c,qe=b-ie+3*c,D=y-Te+3*c,E=P-ze+3*c,te=I-lt+3*c,de=b-1+4*c,xe=y-1+4*c,ue=P-1+4*c,Ve=I-1+4*c,Ne=v&255,Ue=m&255,_t=g&255,we=M&255,Ke=a[Ne+a[Ue+a[_t+a[we]]]]%32,Ge=a[Ne+V+a[Ue+J+a[_t+fe+a[we+W]]]]%32,dt=a[Ne+F+a[Ue+Q+a[_t+oe+a[we+X]]]]%32,Ie=a[Ne+ie+a[Ue+Te+a[_t+ze+a[we+lt]]]]%32,Mt=a[Ne+1+a[Ue+1+a[_t+1+a[we+1]]]]%32;let mt=.6-b*b-y*y-P*P-I*I;mt<0?h=0:(mt*=mt,h=mt*mt*this.dot4(r[Ke],b,y,P,I));let Dt=.6-le*le-be*be-N*N-Be*Be;Dt<0?f=0:(Dt*=Dt,f=Dt*Dt*this.dot4(r[Ge],le,be,N,Be));let Y=.6-_e*_e-Se*Se-Pe*Pe-Je*Je;Y<0?u=0:(Y*=Y,u=Y*Y*this.dot4(r[dt],_e,Se,Pe,Je));let Fe=.6-qe*qe-D*D-E*E-te*te;Fe<0?d=0:(Fe*=Fe,d=Fe*Fe*this.dot4(r[Ie],qe,D,E,te));let ce=.6-de*de-xe*xe-ue*ue-Ve*Ve;return ce<0?p=0:(ce*=ce,p=ce*ce*this.dot4(r[Mt],de,xe,ue,Ve)),27*(h+f+u+d+p)}}class Zi extends Tr{constructor(e,t,n,i,r,o,a){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Zy(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new ai(this.width,this.height,{type:gi}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new $t({defines:Object.assign({},ul.defines),uniforms:Gi.clone(ul.uniforms),vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader,blending:On,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new fy,this.normalMaterial.blending=On,this.pdMaterial=new $t({defines:Object.assign({},dl.defines),uniforms:Gi.clone(dl.uniforms),vertexShader:dl.vertexShader,fragmentShader:dl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new $t({defines:Object.assign({},fl.defines),uniforms:Gi.clone(fl.uniforms),vertexShader:fl.vertexShader,fragmentShader:fl.fragmentShader,blending:On}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new $t({uniforms:Gi.clone(oa.uniforms),vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ah,blendDst:Xo,blendEquation:Hi,blendSrcAlpha:Eh,blendDstAlpha:Xo,blendEquationAlpha:Hi}),this.blendMaterial=new $t({uniforms:Gi.clone(rh.uniforms),vertexShader:rh.vertexShader,fragmentShader:rh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Gp,blendSrc:Ah,blendDst:Xo,blendEquation:Hi,blendSrcAlpha:Eh,blendDstAlpha:Xo,blendEquationAlpha:Hi}),this.fsQuad=new cc(null),this.originalClearColor=new Ae,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new qu,this.depthTexture.format=Sr,this.depthTexture.type=yr,this.normalRenderTarget=new ai(this.width,this.height,{minFilter:Bn,magFilter:Bn,type:gi,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=G0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Zi.OUTPUT.Off:break;case Zi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=On,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=On,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=On,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Zi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=On,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Zi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=On,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,i,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,i,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,r=t.clearAlpha||r,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const i=t.get(n);n.visible=i}),t.clear()}generateNoise(e=64){const t=new e2,n=e*e*4,i=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const l=o,c=a;i[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,i[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,i[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,i[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new sc(i,e,e,di,is);return r.wrapS=kn,r.wrapT=kn,r.needsUpdate=!0,r}}Zi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function t2(s,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let o=0;const a=Object.keys(s.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let g=0,M=a.length;g<M;g++){const _=a[g],L=s.attributes[_];l[_]=new L.constructor(new L.array.constructor(L.count*L.itemSize),L.itemSize,L.normalized);const A=s.morphAttributes[_];A&&(c[_]||(c[_]=[]),A.forEach((w,T)=>{const b=new w.array.constructor(w.count*w.itemSize);c[_][T]=new w.constructor(b,w.itemSize,w.normalized)}))}const d=e*.5,p=Math.log10(1/e),x=Math.pow(10,p),v=d*x;for(let g=0;g<r;g++){const M=n?n.getX(g):g;let _="";for(let L=0,A=a.length;L<A;L++){const w=a[L],T=s.getAttribute(w),b=T.itemSize;for(let y=0;y<b;y++)_+=`${~~(T[f[y]](M)*x+v)},`}if(_ in t)h.push(t[_]);else{for(let L=0,A=a.length;L<A;L++){const w=a[L],T=s.getAttribute(w),b=s.morphAttributes[w],y=T.itemSize,P=l[w],I=c[w];for(let z=0;z<y;z++){const H=f[z],O=u[z];if(P[O](o,T[H](M)),b)for(let U=0,G=b.length;U<G;U++)I[U][O](o,b[U][H](M))}}t[_]=o,h.push(o),o++}}const m=s.clone();for(const g in s.attributes){const M=l[g];if(m.setAttribute(g,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),g in c)for(let _=0;_<c[g].length;_++){const L=c[g][_];m.morphAttributes[g][_]=new L.constructor(L.array.slice(0,o*L.itemSize),L.itemSize,L.normalized)}}return m.setIndex(h),m}function pp(s,e){if(e===Xm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===cu||e===a0){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===cu)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function W0(s,e=Math.PI/3){const t=Math.cos(e),n=(1+1e-10)*100,i=[new R,new R,new R],r=new R,o=new R,a=new R,l=new R;function c(x){const v=~~(x.x*n),m=~~(x.y*n),g=~~(x.z*n);return`${v},${m},${g}`}const h=s.index?s.toNonIndexed():s,f=h.attributes.position,u={};for(let x=0,v=f.count/3;x<v;x++){const m=3*x,g=i[0].fromBufferAttribute(f,m+0),M=i[1].fromBufferAttribute(f,m+1),_=i[2].fromBufferAttribute(f,m+2);r.subVectors(_,M),o.subVectors(g,M);const L=new R().crossVectors(r,o).normalize();for(let A=0;A<3;A++){const w=i[A],T=c(w);T in u||(u[T]=[]),u[T].push(L)}}const d=new Float32Array(f.count*3),p=new Ft(d,3,!1);for(let x=0,v=f.count/3;x<v;x++){const m=3*x,g=i[0].fromBufferAttribute(f,m+0),M=i[1].fromBufferAttribute(f,m+1),_=i[2].fromBufferAttribute(f,m+2);r.subVectors(_,M),o.subVectors(g,M),a.crossVectors(r,o).normalize();for(let L=0;L<3;L++){const A=i[L],w=c(A),T=u[w];l.set(0,0,0);for(let b=0,y=T.length;b<y;b++){const P=T[b];a.dot(P)>t&&l.add(P)}l.normalize(),p.setXYZ(m+L,l.x,l.y,l.z)}}return h.setAttribute("normal",p),h}class n2 extends To{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new a2(t)}),this.register(function(t){return new l2(t)}),this.register(function(t){return new v2(t)}),this.register(function(t){return new x2(t)}),this.register(function(t){return new _2(t)}),this.register(function(t){return new h2(t)}),this.register(function(t){return new u2(t)}),this.register(function(t){return new f2(t)}),this.register(function(t){return new d2(t)}),this.register(function(t){return new o2(t)}),this.register(function(t){return new p2(t)}),this.register(function(t){return new c2(t)}),this.register(function(t){return new g2(t)}),this.register(function(t){return new m2(t)}),this.register(function(t){return new s2(t)}),this.register(function(t){return new M2(t)}),this.register(function(t){return new y2(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=ra.extractUrlBase(e);o=ra.resolveURL(c,this.path)}else o=ra.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new B0(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===X0){try{o[It.KHR_BINARY_GLTF]=new S2(e)}catch(f){i&&i(f);return}r=JSON.parse(o[It.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new U2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case It.KHR_MATERIALS_UNLIT:o[f]=new r2;break;case It.KHR_DRACO_MESH_COMPRESSION:o[f]=new b2(r,this.dracoLoader);break;case It.KHR_TEXTURE_TRANSFORM:o[f]=new w2;break;case It.KHR_MESH_QUANTIZATION:o[f]=new T2;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function i2(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const It={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class s2{constructor(e){this.parser=e,this.name=It.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ii);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new H0(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ea(h),c.distance=f;break;case"spot":c=new k0(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,_s(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class r2{constructor(){this.name=It.KHR_MATERIALS_UNLIT}getMaterialType(){return An}extendParams(e,t,n){const i=[];e.color=new Ae(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ii),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,qt))}return Promise.all(i)}}class o2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class a2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(r)}}class l2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class c2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class h2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ii)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,qt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class u2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class f2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(a[0],a[1],a[2],ii),Promise.all(r)}}class d2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class p2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(a[0],a[1],a[2],ii),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,qt)),Promise.all(r)}}class m2{constructor(e){this.parser=e,this.name=It.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class g2{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class v2{constructor(e){this.parser=e,this.name=It.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class x2{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class _2{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class M2{constructor(e){this.name=It.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,i.mode,i.filter),d})})}else return null}}class y2{constructor(e){this.name=It.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Si.TRIANGLES&&c.mode!==Si.TRIANGLE_STRIP&&c.mode!==Si.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(const p of f){const x=new gt,v=new R,m=new Li,g=new R(1,1,1),M=new yo(p.geometry,p.material,u);for(let _=0;_<u;_++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&g.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(v,m,g));for(const _ in l)if(_==="_COLOR_0"){const L=l[_];M.instanceColor=new du(L.array,L.itemSize,L.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);on.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const X0="glTF",Bo=12,mp={JSON:1313821514,BIN:5130562};class S2{constructor(e){this.name=It.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==X0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Bo,r=new DataView(e,Bo);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===mp.JSON){const c=new Uint8Array(e,Bo+o,a);this.content=n.decode(c)}else if(l===mp.BIN){const c=Bo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class b2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=It.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const f=_u[h]||h.toLowerCase();a[f]=o[h]}for(const h in e.attributes){const f=_u[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[e.attributes[h]],d=no[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const x=d.attributes[p],v=l[p];v!==void 0&&(x.normalized=v)}f(d)},a,c,ii,u)})})}}class w2{constructor(){this.name=It.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class T2{constructor(){this.name=It.KHR_MESH_QUANTIZATION}}class q0 extends Ta{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,f=(n-t)/h,u=f*f,d=u*f,p=e*c,x=p-c,v=-2*d+3*u,m=d-u,g=1-v,M=m-u+f;for(let _=0;_!==a;_++){const L=o[x+_+a],A=o[x+_+l]*h,w=o[p+_+a],T=o[p+_]*h;r[_]=g*L+M*A+v*w+m*T}return r}}const E2=new Li;class A2 extends q0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return E2.fromArray(r).normalize().toArray(r),r}}const Si={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},no={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gp={9728:Bn,9729:fi,9984:Zp,9985:El,9986:qo,9987:Ms},vp={33071:qs,33648:zl,10497:kn},oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},R2={CUBICSPLINE:void 0,LINEAR:fa,STEP:ua},ah={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function C2(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new He({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rs})),s.DefaultMaterial}function cr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _s(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function P2(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const f=e[c];if(n){const u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(u)}if(i){const u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(u)}if(r){const u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],f=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function L2(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function I2(s){let e;const t=s.extensions&&s.extensions[It.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lh(t.attributes):e=s.indices+":"+lh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+lh(s.targets[n]);return e}function lh(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Mu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function D2(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const N2=new gt;class U2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new i2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ey(this.options.manager):this.textureLoader=new Ly(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new B0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return cr(r,a,i),_s(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[It.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(ra.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=oh[i.type],a=no[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ft(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=oh[i.type],c=no[i.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let x,v;if(d&&d!==f){const m=Math.floor(u/d),g="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(g);M||(x=new c(a,m*d,i.count*d/h),M=new E0(x,d/h),t.cache.add(g,M)),v=new pa(M,l,u%d/h,p)}else a===null?x=new c(i.count*l):x=new c(a,u,i.count*l),v=new Ft(x,l,p);if(i.sparse!==void 0){const m=oh.SCALAR,g=no[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,L=new g(o[1],M,i.sparse.count*m),A=new c(o[2],_,i.sparse.count*l);a!==null&&(v=new Ft(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let w=0,T=L.length;w<T;w++){const b=L[w];if(v.setX(b,A[w*l]),l>=2&&v.setY(b,A[w*l+1]),l>=3&&v.setZ(b,A[w*l+2]),l>=4&&v.setW(b,A[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=p}return v})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(r.samplers||{})[o.sampler]||{};return h.magFilter=gp[u.magFilter]||fi,h.minFilter=gp[u.minFilter]||Ms,h.wrapS=vp[u.wrapS]||kn,h.wrapT=vp[u.wrapT]||kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bn&&h.minFilter!==fi,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const u=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(f){return new Promise(function(u,d){let p=u;t.isImageBitmapLoader===!0&&(p=function(x){const v=new Rn(x);v.needsUpdate=!0,u(v)}),t.load(ra.resolveURL(f,r.path),p,void 0,d)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),_s(f,o),f.userData.mimeType=o.mimeType||D2(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[It.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[It.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[It.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Zu,Ai.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new rc,Ai.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return He}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[It.KHR_MATERIALS_UNLIT]){const f=i[It.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],ii),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,qt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vn);const h=r.alphaMode||ah.OPAQUE;if(h===ah.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ah.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==An&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==An&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==An){const f=r.emissiveFactor;a.emissive=new Ae().setRGB(f[0],f[1],f[2],ii)}return r.emissiveTexture!==void 0&&o!==An&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,qt)),Promise.all(c).then(function(){const f=new o(a);return r.name&&(f.name=r.name),_s(f,r),t.associations.set(f,{materials:e}),r.extensions&&cr(i,f,r),f})}createUniqueName(e){const t=Qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[It.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return xp(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=I2(c),f=i[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[It.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=xp(new Gt,c,t),i[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?C2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){const x=h[d],v=o[d];let m;const g=c[d];if(v.mode===Si.TRIANGLES||v.mode===Si.TRIANGLE_STRIP||v.mode===Si.TRIANGLE_FAN||v.mode===void 0)m=r.isSkinnedMesh===!0?new PM(x,g):new me(x,g),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),v.mode===Si.TRIANGLE_STRIP?m.geometry=pp(m.geometry,a0):v.mode===Si.TRIANGLE_FAN&&(m.geometry=pp(m.geometry,cu));else if(v.mode===Si.LINES)m=new Ku(x,g);else if(v.mode===Si.LINE_STRIP)m=new $u(x,g);else if(v.mode===Si.LINE_LOOP)m=new DM(x,g);else if(v.mode===Si.POINTS)m=new So(x,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(m.geometry.morphAttributes).length>0&&L2(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),_s(m,r),v.extensions&&cr(i,m,v),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&cr(i,f[0],r),f[0];const u=new bt;r.extensions&&cr(i,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ei(xi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new tc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_s(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const f=o[c];if(f){a.push(f);const u=new gt;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ju(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){const d=i.channels[f],p=i.samplers[d.sampler],x=d.target,v=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,g=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",v)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",g)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){const u=f[0],d=f[1],p=f[2],x=f[3],v=f[4],m=[];for(let g=0,M=u.length;g<M;g++){const _=u[g],L=d[g],A=p[g],w=x[g],T=v[g];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const b=n._createAnimationTracks(_,L,A,w,T);if(b)for(let y=0;y<b.length;y++)m.push(b[y])}return new _y(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,N2)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new R0:c.length>1?h=new bt:c.length===1?h=c[0]:h=new on,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),_s(h,r),r.extensions&&cr(n,h,r),r.matrix!==void 0){const f=new gt;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new bt;n.name&&(r.name=i.createUniqueName(n.name)),_s(r,n),n.extensions&&cr(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)r.add(l[h]);const c=h=>{const f=new Map;for(const[u,d]of i.associations)(u instanceof Ai||u instanceof Rn)&&f.set(u,d);return h.traverse(u=>{const d=i.associations.get(u);d!=null&&f.set(u,d)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];Bs[r.path]===Bs.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(Bs[r.path]){case Bs.weights:c=po;break;case Bs.rotation:c=mo;break;case Bs.position:case Bs.scale:c=go;break;default:switch(n.itemSize){case 1:c=po;break;case 2:case 3:default:c=go;break}break}const h=i.interpolation!==void 0?R2[i.interpolation]:fa,f=this._getArrayFromAccessor(n);for(let u=0,d=l.length;u<d;u++){const p=new c(l[u]+"."+Bs[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Mu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof mo?A2:q0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function F2(s,e,t){const n=e.attributes,i=new rs;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const h=Mu(no[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new R,l=new R;for(let c=0,h=r.length;c<h;c++){const f=r[c];if(f.POSITION!==void 0){const u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){const x=Mu(no[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new os;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function xp(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=_u[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ut.workingColorSpace!==ii&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ut.workingColorSpace}" not supported.`),_s(s,e),F2(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?P2(s,e.targets,t):s})}function ko(s){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),i=Math.random;if(s==="smoke"){for(let a=0;a<46;a++){const l=i()*6.283,c=Math.pow(i(),.7)*34,h=64+Math.cos(l)*c,f=64+Math.sin(l)*c,u=14+i()*26,d=n.createRadialGradient(h,f,0,h,f,u),p=200+i()*55|0;d.addColorStop(0,`rgba(${p},${p},${p},${(.16+i()*.14).toFixed(2)})`),d.addColorStop(1,`rgba(${p},${p},${p},0)`),n.fillStyle=d,n.fillRect(0,0,128,128)}const o=n.createRadialGradient(64,64,20,64,64,63);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=o,n.fillRect(0,0,128,128)}else if(s==="fire"){const o=n.createRadialGradient(64,64,0,64,64,62);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.25,"rgba(255,240,200,.85)"),o.addColorStop(.6,"rgba(255,200,120,.3)"),o.addColorStop(1,"rgba(255,160,80,0)"),n.fillStyle=o,n.fillRect(0,0,128,128),n.globalCompositeOperation="destination-out";for(let a=0;a<30;a++){const l=i()*6.283,c=34+i()*26,h=6+i()*12;n.fillStyle=`rgba(0,0,0,${(.3+i()*.5).toFixed(2)})`,n.beginPath(),n.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,h,0,7),n.fill()}}else if(s==="spark"){const o=n.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.15,"rgba(255,255,255,.8)"),o.addColorStop(.4,"rgba(255,255,255,.15)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,0,128,128)}else if(s==="ring"){const o=n.createRadialGradient(64,64,30,64,64,63);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.75,"rgba(255,255,255,.9)"),o.addColorStop(.88,"rgba(255,255,255,.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,0,128,128)}else{const o=n.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,250,235,1)"),o.addColorStop(.2,"rgba(255,220,150,.75)"),o.addColorStop(.5,"rgba(255,140,60,.25)"),o.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=o,n.fillRect(0,0,128,128)}const r=new xn(t);return r.colorSpace=qt,r}class ch{constructor(e,t,n){this.n=e,this.head=0,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e).fill(1),this.max=new Float32Array(e).fill(1),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.rv=new Float32Array(e),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.col=new Float32Array(e*3),this.rot=new Float32Array(e);const i=new Gt;i.setAttribute("position",new Ft(this.pos,3).setUsage(Un)),i.setAttribute("aSize",new Ft(this.size,1).setUsage(Un)),i.setAttribute("aAlpha",new Ft(this.alpha,1).setUsage(Un)),i.setAttribute("aColor",new Ft(this.col,3).setUsage(Un)),i.setAttribute("aRot",new Ft(this.rot,1).setUsage(Un)),this.mat=new $t({uniforms:{uMap:{value:t},uScale:{value:600}},vertexShader:`attribute float aSize, aAlpha, aRot; attribute vec3 aColor; uniform float uScale;
        varying float vA, vR; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          // hạt sát máy quay bị phóng to thành tấm màn xám phủ nửa màn hình (chơi thử 03/12, cả khi cách 12–20 m)
          // → mờ dần trong 4–22 m, và hạt càng chiếm nhiều điểm ảnh càng trong (khói thật nhìn từ trong cột khói cũng loãng)
          float raw = aSize * uScale / max(-mv.z, 0.5);
          gl_PointSize = clamp(raw, 0., 420.); vA = aAlpha * smoothstep(4., 22., -mv.z) * (1. - .75 * smoothstep(200., 600., raw)); vC = aColor; vR = aRot; }`,fragmentShader:`uniform sampler2D uMap; varying float vA, vR; varying vec3 vC;
        void main(){ vec2 p = gl_PointCoord - .5; float c = cos(vR), s = sin(vR); p = mat2(c, -s, s, c) * p + .5;
          vec4 tx = texture2D(uMap, clamp(p, 0., 1.)); float a = tx.a * vA; if (a < .004) discard;
          gl_FragColor = vec4(vC * tx.rgb, a); }`,transparent:!0,depthWrite:!1,blending:n?mi:gr}),this.points=new So(i,this.mat),this.points.frustumCulled=!1,this.geo=i}spawn(e,t,n,i,r,o,a,l,c=0,h=0){const f=this.head,u=f*3;this.head=(this.head+1)%this.n,this.pos[u]=e[0],this.pos[u+1]=e[1],this.pos[u+2]=e[2],this.vel[u]=t[0],this.vel[u+1]=t[1],this.vel[u+2]=t[2],this.life[f]=0,this.max[f]=Math.max(.02,n),this.s0[f]=i,this.s1[f]=r,this.c0[u]=o[0],this.c0[u+1]=o[1],this.c0[u+2]=o[2],this.c1[u]=a[0],this.c1[u+1]=a[1],this.c1[u+2]=a[2],this.a0[f]=l,this.grav[f]=c,this.drag[f]=h,this.rot[f]=Math.random()*6.283,this.rv[f]=(Math.random()-.5)*1.6}update(e,t){this.mat.uniforms.uScale.value=t;for(let i=0;i<this.n;i++){if(this.life[i]>=this.max[i]){this.alpha[i]!==0&&(this.alpha[i]=0,this.size[i]=0);continue}this.life[i]+=e;const r=i*3,o=Math.min(1,this.life[i]/this.max[i]),a=Math.exp(-this.drag[i]*e);this.vel[r+1]-=this.grav[i]*e,this.vel[r]*=a,this.vel[r+1]*=a,this.vel[r+2]*=a,this.pos[r]+=this.vel[r]*e,this.pos[r+1]+=this.vel[r+1]*e,this.pos[r+2]+=this.vel[r+2]*e,this.size[i]=this.s0[i]+(this.s1[i]-this.s0[i])*Math.sqrt(o);for(let l=0;l<3;l++)this.col[r+l]=this.c0[r+l]+(this.c1[r+l]-this.c0[r+l])*o;this.alpha[i]=this.a0[i]*Math.min(1,this.life[i]*12)*Math.pow(1-o,1.4),this.rot[i]+=this.rv[i]*e}const n=this.geo.attributes;n.position.needsUpdate=n.aSize.needsUpdate=n.aAlpha.needsUpdate=n.aColor.needsUpdate=n.aRot.needsUpdate=!0}}function O2(s){const{scene:e,camera:t,isMobile:n}=s,i=n?.55:1,r=new ch(n?900:1800,ko("fire"),!0),o=new ch(n?500:1e3,ko("spark"),!0),a=new ch(n?700:1400,ko("smoke"),!1);r.points.renderOrder=3,o.points.renderOrder=4,a.points.renderOrder=2,e.add(a.points,r.points,o.points);const l=ko("flash"),c=ko("ring"),h=[];for(let W=0;W<14;W++){const F=new ic(new wa({map:l,color:16754784,blending:mi,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));F.visible=!1,e.add(F),h.push({s:F,t:1,d:1,r:1})}const f=[];for(let W=0;W<8;W++){const F=new me(new Cs(2,2),new An({map:c,transparent:!0,depthWrite:!1,opacity:0,blending:mi,fog:!1}));F.rotation.x=-Math.PI/2,F.visible=!1,e.add(F),f.push({m:F,t:1,d:1,r:1})}const u=n?70:140,d=new He({color:16777215,roughness:.75,metalness:.25}),p=new yo(new en(1,.22,.45),d,u);p.frustumCulled=!1,p.castShadow=!0;{const W=[5980722,3812386,9212567,7227950,4869973,11052186],F=new Ae;for(let Q=0;Q<u;Q++)p.setColorAt(Q,F.setHex(W[Q%W.length]).multiplyScalar(.8+Math.random()*.4))}const x=new Float32Array(u*3),v=new Float32Array(u*3),m=new Float32Array(u*3),g=new Float32Array(u*3),M=new Float32Array(u).fill(9),_=new Float32Array(u);let L=0;const A=new gt,w=new Li,T=new Ri,b=new R,y=new R;for(let W=0;W<u;W++)A.makeScale(0,0,0),p.setMatrixAt(W,A);e.add(p);const P=new Ea(16751168,0,120,1.6);e.add(P);const I=260,z=new Float32Array(I*6),H=new Float32Array(I*6),O=new Gt;O.setAttribute("position",new Ft(z,3).setUsage(Un)),O.setAttribute("color",new Ft(H,3).setUsage(Un));const U=new Ku(O,new rc({vertexColors:!0,transparent:!0,blending:mi,depthWrite:!1,fog:!1}));U.frustumCulled=!1,e.add(U);const G=document.createElement("div");G.id="dmgLayer",document.body.appendChild(G);const k=[];for(let W=0;W<26;W++){const F=document.createElement("div");F.className="dmg",F.style.display="none",G.appendChild(F),k.push({d:F,t:9,p:new R})}let ee=0;const V=(W,F)=>W+Math.random()*(F-W),J=(W,F)=>s.waveH(W,F),fe={objects:[r.points,o.points,a.points,U,p,...h.map(W=>W.s),...f.map(W=>W.m)],fire:r,spark:o,smoke:a,explode(W,F=1){const Q=Math.round((24+18*F)*i);for(let X=0;X<Q;X++){const ie=Math.random()*6.283,Te=Math.random(),ze=V(4,14)*Math.sqrt(F);r.spawn([W.x,W.y+.5,W.z],[Math.cos(ie)*ze*Te,V(3,12)*Math.sqrt(F),Math.sin(ie)*ze*Te],V(.45,1.1),V(2,4)*F,V(5,9)*F,[5,3.2,1.4],[1.2,.25,.05],.95,-2,1.8)}for(let X=0;X<Q*.7;X++){const ie=Math.random()*6.283,Te=V(1,5)*Math.sqrt(F);a.spawn([W.x+Math.cos(ie)*F,W.y+V(.5,3),W.z+Math.sin(ie)*F],[Math.cos(ie)*Te,V(2,6),Math.sin(ie)*Te],V(3,6)+F,V(3,6)*F,V(12,22)*F,[.12,.11,.1],[.32,.31,.3],.85,-.6,.6)}for(let X=0;X<Q;X++){const ie=Math.random()*6.283,Te=V(10,30);o.spawn([W.x,W.y+1,W.z],[Math.cos(ie)*Te,V(6,22),Math.sin(ie)*Te],V(.5,1.4),.35,.1,[6,4,1.6],[2,.4,.05],1,14,.4)}for(let X=0;X<40*F*i;X++){const ie=Math.random()*6.283,Te=Math.random()*3*F;s.emitW(W.x+Math.cos(ie)*Te,J(W.x,W.z),W.z+Math.sin(ie)*Te,Math.cos(ie)*V(1,5),V(5,13)*Math.sqrt(F),Math.sin(ie)*V(1,5),V(1.2,2.4),V(.8,1.6)*F)}for(let X=0;X<Math.min(3,1+Math.floor(F));X++){const ie=h.find(Te=>Te.t>=Te.d)||h[0];ie.t=-X*.07,ie.d=.55+.15*F,ie.r=(6+4*X)*F,ie.s.position.set(W.x+V(-1,1)*F,W.y+1.5*F+X,W.z+V(-1,1)*F),ie.s.visible=!0}const oe=f.find(X=>X.t>=X.d)||f[0];oe.t=0,oe.d=1.6+F*.3,oe.r=9*F,oe.m.position.set(W.x,J(W.x,W.z)+.15,W.z),oe.m.visible=!0;for(let X=0;X<Math.round(8*F*i);X++)fe.debris(W,F);P.position.set(W.x,W.y+4,W.z),P.intensity=600*F,P.distance=60+40*F},debris(W,F=1){const Q=L,oe=Q*3,X=Math.random()*6.283,ie=V(5,16)*Math.sqrt(F);L=(L+1)%u,x[oe]=W.x,x[oe+1]=W.y+1,x[oe+2]=W.z,v[oe]=Math.cos(X)*ie,v[oe+1]=V(6,18),v[oe+2]=Math.sin(X)*ie,m[oe]=Math.random()*6,m[oe+1]=Math.random()*6,m[oe+2]=Math.random()*6,g[oe]=V(-8,8),g[oe+1]=V(-8,8),g[oe+2]=V(-8,8),M[Q]=0,_[Q]=V(.16,.6)*Math.sqrt(F)},sparks(W,F=8){for(let Q=0;Q<F*i;Q++){const oe=Math.random()*6.283;o.spawn([W.x,W.y,W.z],[Math.cos(oe)*V(3,10),V(2,9),Math.sin(oe)*V(3,10)],V(.2,.5),.22,.05,[8,6,2.5],[3,.8,.1],1,12,.5)}r.spawn([W.x,W.y,W.z],[0,.5,0],.09,1.2,.4,[6,4,2],[2,.6,.1],.9)},splash(W,F=1){const Q=J(W.x,W.z);for(let oe=0;oe<9*F*i;oe++)s.emitW(W.x+V(-.4,.4),Q,W.z+V(-.4,.4),V(-.8,.8),V(3,7)*Math.sqrt(F),V(-.8,.8),V(.7,1.3),V(.25,.5)*F)},muzzle(W,F,Q=1){r.spawn([W.x+F.x*.4,W.y+F.y*.4,W.z+F.z*.4],[F.x*6,F.y*6,F.z*6],.06,1.1*Q,.6*Q,[9,6.5,3],[4,1.5,.3],1),Math.random()<.5&&a.spawn([W.x,W.y,W.z],[F.x*2,1,F.z*2],.9,.5*Q,2.2*Q,[.5,.5,.5],[.6,.6,.6],.25,-.3,1)},tracer(W,F,Q,oe){if(W>=I)return;const X=W*6;z[X]=F.x,z[X+1]=F.y,z[X+2]=F.z,z[X+3]=Q.x,z[X+4]=Q.y,z[X+5]=Q.z,H[X]=oe[0],H[X+1]=oe[1],H[X+2]=oe[2],H[X+3]=oe[0]*.15,H[X+4]=oe[1]*.15,H[X+5]=oe[2]*.15},NTR:I,tracerEnd(W){for(let F=W;F<I;F++){const Q=F*6;z[Q]===0&&z[Q+3]===0||z.fill(0,Q,Q+6)}O.attributes.position.needsUpdate=O.attributes.color.needsUpdate=!0},burn(W,F,Q,oe=0,X=0){let ie=34*F*Q*i*3;for(;ie>0;)(ie>=1||Math.random()<ie)&&(r.spawn([W.x+V(-.7,.7)*F,W.y+V(0,.4),W.z+V(-.7,.7)*F],[oe*.6+V(-.5,.5),V(2.5,5)*F,X*.6+V(-.5,.5)],V(.45,.9),V(.8,1.4)*F,V(.2,.5),[5,2.6,.8],[1.4,.2,.03],.9,-1,.5),Math.random()<.55&&a.spawn([W.x,W.y+1.2*F,W.z],[oe*.5+V(-.6,.6),V(2.5,4.5),X*.5+V(-.6,.6)],V(3,5.5),V(1.2,2)*F,V(4.5,8)*F,[.07,.065,.06],[.2,.2,.2],.5,-.3,.3)),ie-=1},blackSmoke(W,F,Q,oe=0,X=0){Math.random()<14*F*Q*i&&a.spawn([W.x+V(-.5,.5),W.y,W.z+V(-.5,.5)],[oe*.5+V(-.4,.4),V(2,3.6),X*.5+V(-.4,.4)],V(4,6.5),V(1.5,2.5),V(7,12)*F,[.06,.06,.06],[.22,.22,.22],.5,-.2,.25)},whiteScreen(W,F){if(Math.random()<30*F*i*2){const Q=Math.random()*6.283,oe=V(6,26);a.spawn([W.x+Math.cos(Q)*oe,J(W.x,W.z)+V(.5,3),W.z+Math.sin(Q)*oe],[V(-1,1),V(.3,1.2),V(-1,1)],V(6,9),V(8,12),V(18,28),[.92,.93,.95],[.85,.86,.88],.8,-.05,.2)}},rocketTrail(W,F,Q,oe=1){r.spawn([W.x,W.y,W.z],[-F.x*8+V(-1,1),-F.y*8+V(-1,1),-F.z*8+V(-1,1)],.12,.9*oe,.3,[8,5,2],[3,.6,.1],1);let X=60*Q;for(;X>0;)(X>=1||Math.random()<X)&&a.spawn([W.x,W.y,W.z],[V(-.4,.4),V(.2,.8),V(-.4,.4)],V(1.6,2.6),.5*oe,V(3,5)*oe,[.75,.74,.72],[.55,.55,.55],.55,-.15,.6),X-=1},glitter(W,F){for(let Q=0;Q<46*i;Q++){const oe=Math.random()*6.283,X=V(2,8);o.spawn([W.x,W.y,W.z],[Math.cos(oe)*X,V(3,11),Math.sin(oe)*X],V(.6,1.3),V(.25,.5),.05,[F[0]*6,F[1]*6,F[2]*6],[F[0]*2,F[1]*2,F[2]*2],1,6,1.2)}},number(W,F,Q=""){const oe=k[ee];ee=(ee+1)%k.length,oe.t=0,oe.p.copy(W),oe.d.textContent=F,oe.d.className="dmg "+Q,oe.d.style.display="",oe.ox=V(-14,14)},update(W,F){r.update(W,F),o.update(W,F),a.update(W,F);for(const X of h){if(X.t>=X.d){X.s.visible&&(X.s.visible=!1);continue}X.t+=W;const ie=Math.max(0,X.t/X.d),Te=Math.max(.01,X.r*(.35+.9*Math.sqrt(ie))),ze=xi.smoothstep(X.s.position.distanceTo(t.position),Te*.6,Te*1.6);X.s.material.opacity=X.t<0?0:.8*Math.pow(1-ie,1.6)*ze,X.s.scale.setScalar(Te),X.s.material.color.setRGB(3.5,2.4-ie*1.4,1.4-ie*1.2)}for(const X of f){if(X.t>=X.d){X.m.visible&&(X.m.visible=!1);continue}X.t+=W;const ie=X.t/X.d;X.m.scale.setScalar(X.r*(.2+ie*1.4)),X.m.material.opacity=.55*(1-ie)*(1-ie)}P.intensity*=Math.exp(-W*9);for(let X=0;X<u;X++){if(M[X]>6)continue;M[X]+=W;const ie=X*3,Te=J(x[ie],x[ie+2]);x[ie+1]>Te?v[ie+1]-=9.8*W:(v[ie+1]<-4&&Math.random()<.5&&fe.splash({x:x[ie],z:x[ie+2]},.6),v[ie]*=.9,v[ie+2]*=.9,v[ie+1]=-.4,g[ie]*=.9,g[ie+1]*=.9),x[ie]+=v[ie]*W,x[ie+1]+=v[ie+1]*W,x[ie+2]+=v[ie+2]*W,m[ie]+=g[ie]*W,m[ie+1]+=g[ie+1]*W,m[ie+2]+=g[ie+2]*W;const ze=_[X]*(M[X]>4.5?Math.max(0,1-(M[X]-4.5)/1.5):1);w.setFromEuler(T.set(m[ie],m[ie+1],m[ie+2])),y.set(x[ie],x[ie+1],x[ie+2]),b.setScalar(Math.max(1e-4,ze)),A.compose(y,w,b),p.setMatrixAt(X,A),M[X]<1.2&&x[ie+1]>Te+.5&&Math.random()<.4&&a.spawn([x[ie],x[ie+1],x[ie+2]],[0,.5,0],1.2,.6,2.2,[.1,.1,.1],[.3,.3,.3],.5)}p.instanceMatrix.needsUpdate=!0;const Q=innerWidth,oe=innerHeight;for(const X of k){if(X.t>1.1){X.d.style.display!=="none"&&(X.d.style.display="none");continue}if(X.t+=W,y.copy(X.p).project(t),y.z>1){X.d.style.display="none";continue}const ie=(y.x*.5+.5)*Q+X.ox,Te=(-y.y*.5+.5)*oe-X.t*46;X.d.style.transform=`translate(${ie|0}px,${Te|0}px) translate(-50%,-100%) scale(${(1+.4*Math.max(0,.15-X.t)/.15).toFixed(2)})`,X.d.style.opacity=Math.min(1,(1.1-X.t)*3).toFixed(2)}}};return fe}const z2=150,B2=3;let Dl=[];function hf(s,e,t=!1,n=""){Dl.push({el:s,d:e,khoa:t,mau:n})}function k2(){Dl.sort((e,t)=>t.khoa-e.khoa||e.d-t.d);let s=0;for(const e of Dl){const t=s<B2&&(e.khoa||e.d<z2);t&&s++,e.el._chu!==t&&(e.el._chu=t,e.el.classList.toggle("dot",!t)),e.mau&&e.el._mau!==e.mau&&(e.el._mau=e.mau,e.el.style.setProperty("--c",e.mau))}Dl=[]}const zi=[{id:"thuong",ten:"Thường",col:"#c9d3e0",k:1,w:60},{id:"hiem",ten:"Hiếm",col:"#4fb3ff",k:1.5,w:27},{id:"quy",ten:"Quý",col:"#b46cff",k:2.1,w:10},{id:"ht",ten:"Huyền thoại",col:"#ffb300",k:3,w:3}],_p={troi:[60,27,10,3],haitac:[34,38,21,7],trum:[0,0,62,38]},pl=s=>(Math.round(s*10)/10).toString().replace(".",","),bi={giap:{ten:"Tấm giáp thép",loai:"nang-cap",w:9,desc:s=>`Giáp +${pl(5*s)} %`,viet:"GIÁP"},"hoa-luc":{ten:"Đạn pháo cải tiến",loai:"nang-cap",w:9,desc:s=>`Hoả lực +${pl(10*s)} %`,viet:"HL"},"dong-co":{ten:"Động cơ tăng áp",loai:"nang-cap",w:8,desc:s=>`Tốc độ +${pl(6*s)} %`,viet:"ĐC"},"banh-lai":{ten:"Bánh lái thuỷ lực",loai:"nang-cap",w:7,desc:s=>`Lái +${pl(12*s)} %`,viet:"LÁI"},"than-tau":{ten:"Gia cố thân tàu",loai:"nang-cap",w:8,desc:s=>`Thân tàu tối đa +${Math.round(20*s)}`,viet:"TT"},radar:{ten:"Radar cải tiến",loai:"nang-cap",w:3,desc:()=>"Radar hiện mọi thùng hàng và hải tặc ở xa",viet:"RD"},"sung-tieu-lien":{ten:"Súng tiểu liên chiến sĩ",loai:"vu-khi",w:6,desc:()=>"Ba chiến sĩ ở mũi tàu bắn · tầm 150 m",viet:"TL"},"sung-may":{ten:"Súng máy 12,7 mm",loai:"vu-khi",w:6,desc:()=>"Tháp súng mũi tàu · tầm 270 m · kèm 200 viên",viet:"12,7"},"phao-nuoc":{ten:"Pháo nước",loai:"vu-khi",w:4,desc:()=>"Tầm 85 m · làm chậm địch, dập lửa, hạ máy tàu lậu",viet:"PN"},"ten-lua":{ten:"Tên lửa",loai:"vu-khi",w:6,desc:s=>`+${Math.round(3*s)} quả tên lửa tự dẫn · tầm 500 m`,viet:"TL"},"hop-dan":{ten:"Hộp đạn 12,7 mm",loai:"dan",w:8,desc:s=>`+${Math.round(150*s)} viên đạn súng máy`,viet:"ĐẠN"},"binh-chua-chay":{ten:"Bình chữa cháy",loai:"dung",w:7,desc:()=>"+1 bình · dập lửa ngay, 10 giây chống cháy (phím Z)",viet:"CC"},"bo-sua-chua":{ten:"Bộ sửa chữa",loai:"dung",w:8,desc:()=>"+1 bộ · hồi 40 thân tàu (phím X)",viet:"SC"},"man-khoi":{ten:"Lựu đạn khói",loai:"dung",w:5,desc:()=>"+1 quả · 8 giây màn khói, địch bắn trượt (phím V)",viet:"KHÓI"}},H2={"nang-cap":"Nâng cấp","vu-khi":"Vũ khí",dan:"Đạn dược",dung:"Đồ dùng"},uf={},jr=new Map,Y0=[];function ff(s){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,54,6,64,64,64);n.addColorStop(0,"#1d3a6b"),n.addColorStop(1,"#081428"),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle="rgba(242,183,5,.85)",t.lineWidth=4,t.beginPath(),t.arc(64,64,46,0,7),t.stroke();const i=bi[s]||{viet:s==="co-hai-tac"?"☠":"?"};return t.fillStyle="#ffd54a",t.font='900 30px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i.viet,64,66),e.toDataURL()}function j0(s){const e=uf[s]||={img:null,ok:!1,tries:0,ph:ff(s)},t=new Image;t.onload=()=>{e.img=t,e.ok=!0;for(const n of jr.get(s)||[])n.style.backgroundImage=`url("${t.src}")`;Y0.forEach(n=>n(s))},t.onerror=()=>{++e.tries<40&&setTimeout(()=>j0(s),12e3)},t.src=`./vat-pham/${s}.webp`+(e.tries?`?r=${Date.now()}`:"")}[...Object.keys(bi),"co-hai-tac"].forEach(j0);const V2=s=>{const e=uf[s];return e&&e.ok?e.img.src:e?e.ph:ff(s)};function $o(s,e){s._ico&&jr.get(s._ico)&&jr.get(s._ico).delete(s),s._ico=e,jr.has(e)||jr.set(e,new Set),jr.get(e).add(s),s.style.backgroundImage=`url("${V2(e)}")`}function Mp(s,e,t){t=t||document.createElement("canvas"),t.width=t.height=256;const n=t.getContext("2d");n.clearRect(0,0,256,256);const i=zi[e].col,r=uf[s],o=n.createRadialGradient(128,128,70,128,128,127);if(o.addColorStop(0,i+"cc"),o.addColorStop(1,i+"00"),n.fillStyle=o,n.fillRect(0,0,256,256),n.fillStyle="#071226",n.beginPath(),n.arc(128,128,98,0,7),n.fill(),n.save(),n.beginPath(),n.arc(128,128,90,0,7),n.clip(),r&&r.ok)n.drawImage(r.img,38,38,180,180);else{const c=new Image;c.src=r?r.ph:ff(s),c.complete?n.drawImage(c,38,38,180,180):(n.fillStyle="#ffd54a",n.font="900 44px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((bi[s]||{}).viet||"?",128,130))}const a=n.createLinearGradient(0,38,0,218);a.addColorStop(0,"rgba(255,255,255,.18)"),a.addColorStop(.45,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.restore();const l=n.createLinearGradient(0,30,0,226);l.addColorStop(0,"#ffffff"),l.addColorStop(.25,i),l.addColorStop(.8,i),l.addColorStop(1,"#202838"),n.strokeStyle=l,n.lineWidth=12,n.beginPath(),n.arc(128,128,98,0,7),n.stroke(),n.strokeStyle="rgba(0,0,0,.45)",n.lineWidth=2,n.beginPath(),n.arc(128,128,91,0,7),n.stroke();for(let c=0;c<=e;c++){const h=128+(c-e/2)*20,f=226;n.fillStyle=i,n.strokeStyle="#071226",n.lineWidth=3,n.beginPath();for(let u=0;u<10;u++){const d=u%2?4:9,p=-Math.PI/2+u*Math.PI/5;n.lineTo(h+Math.cos(p)*d,f+Math.sin(p)*d)}n.closePath(),n.stroke(),n.fill()}return t}function G2(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=["#8a5a30","#7a4e28","#956436","#6e4422"];for(let o=0;o<6;o++)t.fillStyle=n[o%4],t.fillRect(o*256/6,0,256/6,256);for(let o=0;o<500;o++){t.strokeStyle=`rgba(${Math.random()<.5?"40,20,8":"190,140,90"},${(.08+Math.random()*.14).toFixed(2)})`,t.lineWidth=1;const a=Math.random()*256;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+(Math.random()-.5)*8,256*.3,a+(Math.random()-.5)*8,256*.7,a+(Math.random()-.5)*6,256),t.stroke()}for(let o=0;o<=6;o++)t.fillStyle="rgba(20,10,4,.75)",t.fillRect(o*256/6-2,0,4,256);t.fillStyle="rgba(30,20,10,.85)";for(let o=0;o<6;o++)for(const a of[18,238])t.beginPath(),t.arc(o*256/6+256/12,a,3.5,0,7),t.fill();const i=t.createLinearGradient(0,256*.6,0,256);i.addColorStop(0,"rgba(20,30,20,0)"),i.addColorStop(1,"rgba(30,45,25,.55)"),t.fillStyle=i,t.fillRect(0,0,256,256),t.fillStyle="rgba(235,230,215,.85)",t.font='900 34px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.globalAlpha=.75,t.fillText("HÀNG CỨU HỘ",256/2,256/2-14),t.font='800 22px "Be Vietnam Pro", Arial',t.fillText("▲ ▲ ▲",256/2,256/2+22),t.restore();const r=new xn(e);return r.colorSpace=qt,r.anisotropy=8,r}function W2(s){const{scene:e,camera:t,ship:n,game:i}=s,r=G2(),o={wood:new He({map:r,bumpMap:r,bumpScale:1.2,roughness:.82}),iron:new He({color:2830133,roughness:.42,metalness:.8}),rust:new He({color:6963238,roughness:.7,metalness:.4}),float:new cn({color:16734740,roughness:.38,clearcoat:.7,clearcoatRoughness:.2}),tape:new He({color:15921902,roughness:.3,emissive:16777215,emissiveIntensity:.12}),rope:new He({color:13220234,roughness:.95})},a={crate:new en(1.6,1.1,1.1),band:new en(.1,1.16,1.16),edge:new en(1.66,.08,.08),float:new ss(.27,1.3,6,16),tape:new En(.28,.28,.09,16),rope:new Ts(.62,.025,6,20),beam:(()=>{const O=new En(1,1,80,20,1,!0);return O.translate(0,40,0),O})(),halo:new Cs(1,1),ring:new Ts(1.75,.05,8,56),lamp:new Sn(.12,10,8)},l=(O,U)=>new $t({uniforms:{uCol:{value:new Ae(O)},uA:{value:U},uT:{value:0}},vertexShader:`varying float vH; varying float vF; void main(){ vH = position.y / 80.; vec4 wp = modelMatrix * vec4(position, 1.);
      vec3 n = normalize(mat3(modelMatrix) * normal); vec3 v = normalize(cameraPosition - wp.xyz); vF = abs(dot(n, v));
      gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform vec3 uCol; uniform float uA, uT; varying float vH; varying float vF;
      void main(){
        // Cơ số của pow() phải > 0: trên Windows (ANGLE/D3D) pow(0, y) cho NaN → bộ lọc NaN tô đen → cột sáng thành lưới chấm
        float h = clamp(1. - vH, 1e-4, 1.), f = clamp(vF, 1e-4, 1.);
        float a = pow(h, 2.2) * pow(f, 1.6) * uA * (0.82 + 0.18 * sin(uT * 3.1 + vH * 9.));
        gl_FragColor = vec4(uCol * a * 2.4, a); }`,transparent:!0,depthWrite:!1,blending:mi,side:vn,fog:!1}),c=(()=>{const O=document.createElement("canvas");O.width=O.height=128;const U=O.getContext("2d"),G=U.createRadialGradient(64,64,0,64,64,64);return G.addColorStop(0,"rgba(255,255,255,.55)"),G.addColorStop(.35,"rgba(255,255,255,.15)"),G.addColorStop(.72,"rgba(255,255,255,.75)"),G.addColorStop(.8,"rgba(255,255,255,.2)"),G.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=G,U.fillRect(0,0,128,128),new xn(O)})(),h={},f=(O,U)=>{const G=O+"|"+U;if(h[G])return h[G].tex;const k=Mp(O,U),ee=new xn(k);return ee.colorSpace=qt,ee.anisotropy=4,h[G]={c:k,tex:ee,id:O,ri:U},ee};Y0.push(O=>{for(const U of Object.values(h))U.id===O&&(Mp(U.id,U.ri,U.c),U.tex.needsUpdate=!0)});const u=[];let d=0,p=!1;const x=(O,U)=>O+Math.random()*(U-O),v=O=>{const U=_p[O]||_p.troi;let G=Math.random()*U.reduce((k,ee)=>k+ee,0);for(let k=0;k<4;k++)if(G-=U[k],G<0)return k;return 0},m=()=>{const O=Object.keys(bi).filter(k=>s.itemOk(k));let U=0;for(const k of O)U+=bi[k].w;let G=Math.random()*U;for(const k of O)if(G-=bi[k].w,G<0)return k;return O[0]};function g(O,U,G,k,ee="troi"){d++,G||(G=!p&&d>=6&&s.itemOk("sung-may")?"sung-may":m()),G==="sung-may"&&(p=!0),k===void 0&&(k=v(ee));const V=new Ae(zi[k].col),J=new bt,fe=new bt,W=new bt;J.add(fe,W),J.position.set(O,0,U),e.add(J);const F=N=>(N.castShadow=!0,N.receiveShadow=!0,N),Q=F(new me(a.crate,o.wood));Q.position.y=.42,fe.add(Q);for(const N of[-.55,.55]){const Be=F(new me(a.band,o.iron));Be.position.set(N,.42,0),fe.add(Be)}for(const[N,Be]of[[.97,.55],[.97,-.55],[-.13,.55],[-.13,-.55]]){const _e=new me(a.edge,o.rust);_e.position.set(0,N,Be),fe.add(_e)}for(const N of[-1,1]){const Be=F(new me(a.float,o.float));Be.rotation.z=Math.PI/2,Be.position.set(0,.02,N*.82),fe.add(Be);for(const _e of[-.42,.42]){const Se=new me(a.tape,o.tape);Se.rotation.z=Math.PI/2,Se.position.set(_e,.02,N*.82),fe.add(Se)}for(const _e of[-.2,.2]){const Se=new me(a.rope,o.rope);Se.position.set(_e,.25,N*.5),Se.scale.set(1,1.1,.75),fe.add(Se)}}const oe=new me(a.lamp,new An({color:V.clone().multiplyScalar(4)}));oe.position.set(0,1.04,0),fe.add(oe),fe.scale.setScalar(1.45);const X=new me(a.beam,l(V,.55));X.scale.set(1.5,1,1.5);const ie=new me(a.beam,l(V.clone().lerp(new Ae(1,1,1),.45),.9));ie.scale.set(.38,1,.38);const Te=new me(a.halo,new An({map:c,color:V,transparent:!0,opacity:.8,depthWrite:!1,blending:mi,fog:!1}));Te.rotation.x=-Math.PI/2,Te.scale.setScalar(10);const ze=new ic(new wa({map:f(G,k),transparent:!0,depthWrite:!1,fog:!1}));ze.scale.setScalar(3.6),ze.position.y=5.2,ze.renderOrder=6;const lt=new me(a.ring,new An({color:V.clone().multiplyScalar(2.2),transparent:!0,opacity:.85,fog:!1}));lt.position.y=5.2;const le=lt.clone();le.scale.setScalar(.86),X.renderOrder=ie.renderOrder=2,W.add(X,ie,Te,ze,lt,le);const be={root:J,body:fe,fxg:W,b1:X,b2:ie,halo:Te,badge:ze,ring:lt,ring2:le,id:G,ri:k,col:V,spin:x(0,6),drift:x(-.3,.3),pull:0,picked:!1,t:0,src:ee};return u.push(be),be}function M(){for(let O=0;O<30;O++){const U=Math.random()<.65,G=n.head+(U?x(-1.6,1.6):x(0,6.283)),k=x(180,700),ee=n.pos.x+Math.cos(G)*k,V=n.pos.z-Math.sin(G)*k;if(!(s.avoid(ee,V)||u.some(J=>Math.hypot(J.root.position.x-ee,J.root.position.z-V)<120)))return g(ee,V)}return null}function _(){const O=Math.cos(n.head),U=-Math.sin(n.head),G=-U,k=O;[["sung-tieu-lien",135,14],["binh-chua-chay",190,-26],["giap",248,8]].forEach(([ee,V,J],fe)=>g(n.pos.x+O*V+G*J,n.pos.z+U*V+k*J,ee,fe===2?1:0))}const L=document.getElementById("marks"),A=[],w=new R,T=document.createElement("div");T.id="vpCard",T.innerHTML='<div class="vpi"></div><div class="vpt"><i></i><b></b><span></span></div>',document.body.appendChild(T);const b=[];let y=0,P=!1;function I(O,U,G){b.push({id:O,ri:U,txt:G})}function z(){const O=b.shift();if(!O)return;const U=zi[O.ri],G=bi[O.id];T.style.setProperty("--rc",U.col),$o(T.querySelector(".vpi"),O.id),T.querySelector("i").textContent=`${U.ten} · ${H2[G.loai]}`,T.querySelector("b").textContent=G.ten,T.querySelector("span").textContent=O.txt,T.classList.remove("in"),T.offsetWidth,T.classList.add("in"),P=!0,y=0}return{crates:u,drop:g,chapterOne:_,showCard:I,RAR:zi,ITEMS:bi,dropFrom(O,U,G){if(G==="trum")for(let k=0;k<3;k++){const ee=k*2.1;g(O+Math.cos(ee)*16,U+Math.sin(ee)*16,void 0,void 0,"trum")}else g(O,U,void 0,void 0,"haitac")},update(O,U){i.started&&u.filter(V=>V.src==="troi").length<6&&M();for(let V=u.length-1;V>=0;V--){const J=u[V],fe=J.root.position;J.t+=O;const W=n.pos.x-fe.x,F=n.pos.z-fe.z,Q=Math.hypot(W,F);if(Q>1400&&!J.picked){e.remove(J.root),u.splice(V,1);continue}const oe=Math.cos(n.head),X=-Math.sin(n.head),ie=Math.max(-9,Math.min(9,-(W*oe+F*X))),Te=n.pos.x+oe*ie,ze=n.pos.z+X*ie,lt=Math.hypot(Te-fe.x,ze-fe.z);if(!J.picked&&i.started&&s.canPick()&&lt<26){J.pull=Math.min(J.pull+O*30,34);const Se=J.pull*O/Math.max(lt,.01);if(fe.x+=(Te-fe.x)*Math.min(1,Se),fe.z+=(ze-fe.z)*Math.min(1,Se),lt<10){J.picked=!0,J.t=0;const Pe=s.onPickup(J.id,J.ri,zi[J.ri].k)||bi[J.id].desc(zi[J.ri].k);I(J.id,J.ri,Pe),s.sfx("nhat",J.ri),s.fx.glitter({x:fe.x,y:2.5,z:fe.z},[J.col.r,J.col.g,J.col.b])}}if(J.picked){const Se=Math.min(1,J.t/.45);J.root.scale.setScalar(Math.max(.01,1-Se)),fe.y+=O*9,Se>=1&&(e.remove(J.root),u.splice(V,1));continue}fe.x+=Math.cos(J.drift)*.25*O,fe.z+=Math.sin(J.drift)*.25*O;const le=s.waveH(fe.x,fe.z);fe.y=le-.25,J.body.rotation.set((s.waveH(fe.x,fe.z+1.2)-s.waveH(fe.x,fe.z-1.2))*.5,J.spin+U*.05,-(s.waveH(fe.x+1.2,fe.z)-s.waveH(fe.x-1.2,fe.z))*.5),J.badge.position.y=5.2+Math.sin(U*1.6+J.spin)*.35,J.ring.position.y=J.ring2.position.y=J.badge.position.y,J.ring.rotation.set(Math.PI/2+Math.sin(U*.9+J.spin)*.25,U*1.6,0),J.ring2.rotation.set(U*1.3,Math.PI/2,U*.7),J.halo.position.y=.33;const be=.5+.5*Math.sin(U*2.4+J.spin);J.halo.scale.setScalar(9+be*2.5),J.halo.material.opacity=.55+.35*be;const N=Math.min(1,Math.max(0,(Q-60)/600)),Be=Math.max(1.2+N*3,Q*.011),_e=Math.max(.32+N*.8,Q*.0035);J.b1.scale.set(Be,1,Be),J.b2.scale.set(_e,1,_e),J.b1.material.uniforms.uT.value=J.b2.material.uniforms.uT.value=U+J.spin,J.badge.scale.setScalar(3.6+N*4)}const G=innerWidth,k=innerHeight;let ee=0;for(const V of u){if(V.picked)continue;const J=V.root.position,fe=Math.hypot(J.x-n.pos.x,J.z-n.pos.z);if(fe>380||(w.set(J.x,J.y+8.4,J.z).project(t),w.z>1||Math.abs(w.x)>1||Math.abs(w.y)>1))continue;let W=A[ee];W||(W=document.createElement("div"),W.className="mk vpk",L.appendChild(W),A.push(W)),ee++;const F=`${bi[V.id].ten} · ${Math.round(fe)} m`;W._t!==F&&(W._t=F,W.textContent=F),W.style.borderLeftColor=zi[V.ri].col,W.style.color=V.ri?zi[V.ri].col:"",W.style.display="",W.style.transform=`translate(${(w.x*.5+.5)*G|0}px,${(-w.y*.5+.5)*k|0}px) translate(-50%,-100%)`,hf(W,fe,!1,zi[V.ri].col)}for(let V=ee;V<A.length;V++)A[V].style.display="none";P?(y+=O,y>2.9&&(T.classList.remove("in"),P=!1,y=0)):b.length&&(y+=O,y>.35&&z())},radar(O,U,G,k,ee){for(const V of u){if(V.picked)continue;const J=V.root.position,fe=Math.hypot(J.x-n.pos.x,J.z-n.pos.z);if(!ee&&fe>450)continue;let[W,F]=U(J.x,J.z);const Q=Math.hypot(W-G,F-G)>G-6;if(Q){if(!ee)continue;const oe=Math.atan2(F-G,W-G);W=G+Math.cos(oe)*(G-6),F=G+Math.sin(oe)*(G-6)}O.fillStyle=zi[V.ri].col,O.globalAlpha=Q?.6:.95,O.beginPath(),O.moveTo(W,F-4),O.lineTo(W+3.5,F),O.lineTo(W,F+4),O.lineTo(W-3.5,F),O.fill()}O.globalAlpha=1},map(O,U){for(const G of u){if(G.picked)continue;const[k,ee]=U(G.root.position.x,G.root.position.z);O.fillStyle=zi[G.ri].col,O.beginPath(),O.moveTo(k,ee-6),O.lineTo(k+5,ee),O.lineTo(k,ee+6),O.lineTo(k-5,ee),O.fill()}},objects:()=>u.map(O=>O.fxg)}}const Ho=new R;function yi(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ho.copy(e),Ho[n]=0,Ho.normalize();const c=.5*o/(o+a),h=1-Ho.angleTo(s)/l;return Math.sign(Ho[t])===1?h*c:a/(o+a)+c+c*(1-h)}class X2 extends en{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new R,l=new R,c=new R(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new R,x=.5/i;for(let v=0,m=0;v<h.length;v+=3,m+=2)switch(a.fromArray(h,v),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[v+0]=c.x*Math.sign(a.x)+l.x*r,h[v+1]=c.y*Math.sign(a.y)+l.y*r,h[v+2]=c.z*Math.sign(a.z)+l.z*r,f[v+0]=l.x,f[v+1]=l.y,f[v+2]=l.z,Math.floor(v/d)){case 0:p.set(1,0,0),u[m+0]=yi(p,l,"z","y",r,n),u[m+1]=1-yi(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),u[m+0]=1-yi(p,l,"z","y",r,n),u[m+1]=1-yi(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),u[m+0]=1-yi(p,l,"x","z",r,e),u[m+1]=yi(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),u[m+0]=1-yi(p,l,"x","z",r,e),u[m+1]=1-yi(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),u[m+0]=1-yi(p,l,"x","y",r,e),u[m+1]=1-yi(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),u[m+0]=yi(p,l,"x","y",r,e),u[m+1]=1-yi(p,l,"y","x",r,t);break}}}function $0(s,e,t,n,i="#f1ece0"){s.save(),s.translate(e,t),s.scale(n/100,n/100),s.fillStyle=i,s.strokeStyle=i,s.lineCap="round",s.lineWidth=14;for(const r of[.7,-.7]){s.save(),s.rotate(r),s.beginPath(),s.moveTo(-62,0),s.lineTo(62,0),s.stroke();for(const o of[-62,62])s.beginPath(),s.arc(o,-7,9,0,7),s.arc(o,7,9,0,7),s.fill();s.restore()}s.beginPath(),s.ellipse(0,-14,36,34,0,0,7),s.fill(),s.fillRect(-20,6,40,26),s.fillStyle="#121316",s.beginPath(),s.ellipse(-14,-14,10,11,0,0,7),s.ellipse(14,-14,10,11,0,0,7),s.fill(),s.beginPath(),s.moveTo(0,-2),s.lineTo(-5,8),s.lineTo(5,8),s.fill();for(let r=-2;r<=2;r++)s.fillRect(r*7-1.5,20,3,12);s.restore()}const hh={};function q2(s){if(hh[s])return hh[s];const e=1024,t=256,n=document.createElement("canvas");n.width=e,n.height=t;const i=n.getContext("2d"),r=t*.62;i.fillStyle="#262a30",i.fillRect(0,0,e,t);for(let a=0;a<e;a+=58)i.fillStyle="rgba(255,255,255,.035)",i.fillRect(a,0,2,r);for(let a=40;a<r;a+=52)i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,a,e,2);for(let a=0;a<70;a++){const l=Math.random()*e,c=20+Math.random()*80,h=i.createLinearGradient(0,22,0,22+c);h.addColorStop(0,`rgba(140,60,30,${(.25+Math.random()*.3).toFixed(2)})`),h.addColorStop(1,"rgba(140,60,30,0)"),i.fillStyle=h,i.fillRect(l,22,1+Math.random()*3,c)}i.fillStyle="#9d0f16",i.fillRect(0,0,e,16),i.fillStyle="#c4141d",i.fillRect(0,30,e,12),i.fillStyle="#5a0a0e",i.fillRect(0,r-6,e,6),i.fillStyle="#0b0c0e",i.fillRect(0,r,e,t),i.fillStyle="#e8e2d2",i.beginPath();for(let a=0;a<6;a++){const l=e*.8+a*30;i.moveTo(l,48),i.lineTo(l+15,48),i.lineTo(l+7.5,74-a*2.5)}if(i.fill(),$0(i,e*.89,112,90),s==="me"){i.fillStyle="#d61a22",i.font='900 54px "Be Vietnam Pro", Arial, sans-serif',i.textBaseline="middle",i.fillText("HẮC LONG",e*.34,96),i.strokeStyle="#d61a22",i.lineWidth=6,i.beginPath();for(let a=e*.12;a<e*.7;a+=4)i.lineTo(a,140+Math.sin(a*.03)*10);i.stroke()}for(let a=0;a<400;a++)i.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${(.015+Math.random()*.03).toFixed(3)})`,i.fillRect(Math.random()*e,Math.random()*t,3+Math.random()*25,2+Math.random()*8);const o=new xn(n);return o.colorSpace=qt,o.anisotropy=8,hh[s]=o}let uh=null;function Y2(){if(uh)return uh;const s=document.createElement("canvas");s.width=256,s.height=170;const e=s.getContext("2d");e.fillStyle="#0c0c0e",e.fillRect(0,0,256,170);for(let n=0;n<200;n++)e.fillStyle=`rgba(255,255,255,${(Math.random()*.03).toFixed(3)})`,e.fillRect(Math.random()*256,Math.random()*170,2+Math.random()*12,1+Math.random()*3);$0(e,128,88,88),e.fillStyle="#b3121b",e.fillRect(0,0,256,8),e.fillRect(0,162,256,8);const t=new xn(s);return t.colorSpace=qt,uh=t}const ft={dark:new He({color:3488321,roughness:.5,metalness:.3}),deck:new He({color:2894375,roughness:.9}),red:new He({color:11735579,roughness:.45,metalness:.2}),gun:new He({color:987154,roughness:.35,metalness:.85}),rust:new He({color:5911072,roughness:.8,metalness:.3}),win:new He({color:789776,emissive:16726554,emissiveIntensity:.35,roughness:.08,metalness:.6}),raft:new He({color:15328472,roughness:.55}),tarp:new He({color:3817258,roughness:.95}),lamp:new An({color:new Ae(16722458).multiplyScalar(5)}),tube:new He({color:2303274,roughness:.7,metalness:.05}),steel:new He({color:10133670,roughness:.3,metalness:.9}),cloth:new He({color:2369067,roughness:.95}),skin:new He({color:10119754,roughness:.8}),band:new He({color:10687002,roughness:.8})};function vs(s,e,t,n,i){const r=new bt;r.position.set(e,t,n),r.rotation.y=i;const o=new me(new ss(.2,.62,4,10),ft.cloth);o.position.y=.95,o.castShadow=!0,r.add(o);for(const h of[-1,1]){const f=new me(new ss(.085,.5,3,8),ft.cloth);f.position.set(0,.3,h*.11),r.add(f)}const a=new me(new Sn(.15,14,10),ft.skin);a.position.y=1.55,r.add(a);const l=new me(new Sn(.158,14,8,0,Math.PI*2,0,Math.PI*.5),ft.band);l.position.y=1.57,r.add(l);const c=new me(new en(.75,.08,.06),ft.gun);return c.position.set(.3,1.08,.16),c.rotation.z=.35,r.add(c),s.add(r),r}function j2(s,e){const t=new bt;t.rotation.order="YXZ";const n=I=>s.shadowy(I),i=(I,z,H,O,U=t)=>(I.position.set(z,H,O),U.add(I),I),r=(I,z,H,O)=>new me(new en(I,z,H),O),o=(I,z,H,O,U=12)=>new me(new En(I,z,H,U),O),a=(I,z,H,O,U=.14)=>new me(new X2(I,z,H,3,Math.min(U,I/2-.01,z/2-.01,H/2-.01)),O),l=(I,z,H,O,U=t)=>{const G=new R().subVectors(z,I),k=o(H,H,G.length(),O,8);return k.position.copy(I).addScaledVector(G,.5),k.quaternion.setFromUnitVectors(new R(0,1,0),G.normalize()),U.add(k),k},c=e==="xuong"?12:e==="vutrang"?20:36,h=e==="xuong"?3.4:e==="vutrang"?5.2:8.6,f=n(s.vesselHull(c,h,new He({map:q2(e),roughness:.5,metalness:.35}),e==="xuong"?.5:.8));e==="xuong"&&(f.scale.y=.7),e==="me"&&(f.scale.y=1.35),t.add(f);const u=e==="xuong"?.92:e==="vutrang"?1.4:1.95;i(r(c*.9,.06,h*.84,ft.deck),0,u,0);const d=[],p=[],x=(I,z,H=1)=>{const O=new bt;i(O,I,z,0),n(i(o(.35*H,.45*H,.5*H,ft.dark),0,.25*H,0,O));const U=n(i(r(.12*H,.75*H,1.2*H,ft.red),.45*H,.75*H,0,O));U.rotation.z=-.15;for(const G of[-.14,.14]){const k=i(o(.05*H,.06*H,1.8*H,ft.gun,8),1.1*H,.72*H,G*H,O);k.rotation.z=Math.PI/2}return n(i(r(.6*H,.35*H,.5*H,ft.gun),.1*H,.7*H,0,O)),d.push({yaw:O,muzzle:new R(2*H,.72*H,0)}),O},v=(I,z,H,O)=>{const U=new bt;i(U,I,z,H),U.rotation.z=.35,n(i(r(1.4,.7,.9,ft.dark),0,0,0,U));for(let G=0;G<O;G++)i(o(.11,.11,.05,ft.red,10),.71,(G%2-.5)*.3,(Math.floor(G/2)-(Math.ceil(O/2)-1)/2)*.28,U).rotation.z=Math.PI/2;p.push(new R(I+.8,z+.4,H))};let m=0,g=4,M=null;if(e==="xuong"){const I=-c*.12;n(i(a(1.5,.95,1.5,ft.dark,.18),I,u+.48,0));const z=i(a(.06,.62,1.4,ft.win,.02),I+.86,u+1.15,0);z.rotation.z=-.55,i(a(.9,.5,1.3,ft.red,.1),I-1,u+.25,0);const H=u+2.35;for(const[O,U]of[[I+.7,.75],[I+.7,-.75],[I-1.3,.75],[I-1.3,-.75]])n(l(new R(O,u+.05,U),new R(O-.1,H,U*.92),.045,ft.steel));n(i(a(2.4,.1,1.85,ft.red,.05),I-.35,H+.04,0));for(const O of[-.45,.45])i(new me(new Sn(.09,8,6),ft.lamp),I+.85,H-.05,O).userData.lamp=!0;for(const O of[-1,1]){const U=[];for(let k=0;k<=10;k++){const ee=k/10,V=-c/2+.3+ee*(c*.86);U.push(new R(V,u-.05+ee*ee*.35,O*(h/2-.05)*(1-Math.pow(ee,3)*.75)))}const G=new Ci(new Xi(U),40,.3,10,!1);n(i(new me(G,ft.tube),0,0,0)),i(new me(new Ci(new Xi(U.map(k=>k.clone().add(new R(0,.02,O*.29)))),40,.035,6,!1),ft.red),0,0,0)}for(const O of[-.7,0,.7])n(i(a(.62,.9,.46,ft.gun,.2),-c/2-.25,u+.3,O)),i(a(.5,.12,.48,ft.red,.05),-c/2-.25,u+.55,O),i(r(.16,1,.1,ft.gun),-c/2-.2,u-.6,O);x(c*.26,u,.85),i(a(1.4,.55,1.2,ft.tarp,.12),I-2.6,u+.28,0),vs(t,I-.6,u,.35,0),vs(t,c*.16,u,-.7,.4),m=I-1.35,g=2.6}else if(e==="vutrang"){const I=-c*.12;n(i(a(5.2,1.9,h*.78,ft.dark,.2),I,u+.95,0)),n(i(a(3.2,1.3,h*.62,ft.dark,.2),I+.4,u+2.55,0)),i(r(.05,.5,h*.55,ft.win),I+2.02,u+2.65,0);for(const z of[-1,1])i(r(2.4,.4,.05,ft.win),I+.4,u+2.65,z*(h*.31+.03));i(a(5.4,.18,h*.8,ft.red,.08),I,u+1.95,0),i(a(3.5,.12,h*.66,ft.red,.05),I+.4,u+3.25,0);for(const z of[-1,1])for(let H=0;H<5;H++){const O=I+2.8+H*1.55,U=z*h*(.4-H*.018);l(new R(O,u,U),new R(O,u+.9,U),.03,ft.steel)}for(const z of[-1,1])l(new R(I+2.8,u+.9,z*h*.4),new R(I+2.8+6.2,u+.9,z*h*.328),.035,ft.steel);vs(t,I+3.4,u,1.3,-.3),vs(t,I-2.9,u,-1.2,Math.PI),vs(t,I+.4,u+1.9,1.85,.6),x(c*.3,u,1.05),v(I-1.6,u+2.1,0,6),n(i(o(.38,.45,1.6,ft.gun,12),I-2,u+3.6,0)),m=I+.4,g=6.5}else{const I=-c*.16;n(i(a(11,2.6,h*.8,ft.dark,.25),I,u+1.3,0)),n(i(a(7,2.2,h*.66,ft.dark,.25),I+.8,u+3.7,0)),n(i(a(4.2,1.7,h*.52,ft.dark,.22),I+1.4,u+5.65,0));for(const[U,G,k]of[[11.2,u+2.65,.8],[7.2,u+4.85,.66],[4.4,u+6.55,.52]])i(a(U,.2,h*k+.05,ft.red,.08),I+(U>10?0:U>6?.8:1.4),G,0);for(const U of[-1,1])for(let G=0;G<7;G++){const k=I+5.8+G*1.7;l(new R(k,u,U*h*.42),new R(k,u+1,U*h*.42*(1-G*.05)),.035,ft.steel)}for(const U of[-1,1])l(new R(I+5.8,u+1,U*h*.42),new R(I+5.8+10.2,u+1,U*h*.42*.7),.04,ft.steel);for(const[U,G,k,ee]of[[11,u+2.75,.8,0],[7,u+4.95,.66,.8]])for(const V of[-1,1]){const J=V*(h*k/2-.12),fe=I+ee-U/2+.2,W=I+ee+U/2-.2;l(new R(fe,G+.75,J),new R(W,G+.75,J),.03,ft.steel);for(let F=fe;F<=W+.01;F+=(W-fe)/6)l(new R(F,G,J),new R(F,G+.75,J),.025,ft.steel)}for(const U of[-1,1])for(const G of[I-2.2,I-.6]){const k=n(i(new me(new ss(.32,.9,4,12),ft.raft),G,u+3.15,U*(h*.4-.35)));k.rotation.z=Math.PI/2}for(const U of[-1,1]){const G=i(o(.22,.16,.36,ft.gun,12),I+3.4,u+6.75,U*.9);G.rotation.z=Math.PI/2,i(new me(new tf(.18,12),ft.lamp),I+3.59,u+6.75,U*.9).rotation.y=Math.PI/2}const z=I+.1,H=u+6.5;for(const[U,G]of[[[z-.6,H,-.9],[z,H+3.2,0]],[[z-.6,H,.9],[z,H+3.2,0]],[[z+.7,H,0],[z,H+3.2,0]]])n(l(new R(...U),new R(...G),.06,ft.steel));const O=i(new bt,z,H+3.35,0);M=O,n(i(a(.25,.2,3.2,ft.dark,.06),0,0,0,O)),i(o(.18,.22,.3,ft.gun,10),z,H+3.15,0),vs(t,I+7,u,2.2,.3),vs(t,I+9.5,u,-2,-.2),vs(t,I-6.5,u,1.8,Math.PI),vs(t,I+.8,u+2.6,-3.1,.8),i(r(.06,.6,h*.45,ft.win),I+3.52,u+5.8,0);for(const U of[-1,1]){for(let G=0;G<4;G++)i(r(1,.45,.05,ft.win),I-4+G*2.6,u+1.6,U*(h*.4+.03));i(r(5,.45,.05,ft.win),I+.8,u+3.9,U*(h*.33+.03))}x(c*.3,u,1.4),x(I-3.2,u+2.6,1.2),v(I+4.2,u+2.95,-1.4,6),v(I+4.2,u+2.95,1.4,6),v(I-5,u+2.95,0,8);for(const U of[-1.4,1.4])n(i(o(.6,.7,2.6,ft.gun,14),I-1.5,u+6,U));for(let U=0;U<3;U++)i(r(2.4,1,1.6,ft.tarp),c*.06+U*2.6,u+.5,(U%2-.5)*2.2);m=I+1.4,g=11}const _=e==="xuong"?u+2.4:e==="vutrang"?u+3.3:u+6.6;n(i(o(.05,.08,g,ft.gun,8),m,_+g/2,0));const L=e==="me"?4.2:e==="vutrang"?2.6:1.8,A=L*.66,w=new Cs(L,A,16,8);w.translate(-L/2,-A/2,0);const T=i(new me(w,new He({map:Y2(),side:vn,roughness:.8})),m-.05,_+g,0),b={geo:w,base:w.attributes.position.array.slice(),mesh:T,radar:M};for(const[I,z]of[[m,_+g+.15],[c*.42,u+.4]]){const H=i(new me(new Sn(.12,8,6),ft.lamp),I,z,0);H.userData.lamp=!0}return{g:t,L:c,B:h,guns:d,pods:p,flag:b,hp:e==="xuong"?90:e==="vutrang"?220:1400,vmax:e==="xuong"?14:e==="vutrang"?9.5:7}}function $2(s,e,t){const n=s.geo.attributes.position,i=s.base;for(let r=0;r<n.count;r++){const o=i[r*3],a=i[r*3+1],l=-o;n.setZ(r,Math.sin(l*3.4-e*8*t+a*1.3)*.14*l)}n.needsUpdate=!0,s.geo.computeVertexNormals(),s.radar&&(s.radar.rotation.y=e*2.4)}const Ct=(s,e)=>s+Math.random()*(e-s),ui=(s,e,t)=>Math.max(e,Math.min(t,s)),Yr=s=>Math.atan2(Math.sin(s),Math.cos(s)),Hs=s=>(Math.round(s*10)/10).toString().replace(".",","),hr=s=>`${Hs(s*100)} %`,ml=["","I","II","III"],Vo={xuong:{ten:"Xuồng Hắc Long",R:85,turn:1.15,gun:{range:170,dmg:2.5,rate:6,acc:.34,on:1.6,off:1.4},drop:.45,score:120,k:2},vutrang:{ten:"Tàu vũ trang Hắc Long",R:200,turn:.6,gun:{range:220,dmg:2.5,rate:6,acc:.42,on:2,off:1.2},rocket:{every:4.5,range:340,n:1},drop:.8,score:250,k:2.6},me:{ten:"Tàu mẹ Hắc Long",R:270,turn:.28,gun:{range:260,dmg:2.5,rate:5,acc:.36,on:2,off:1.4},rocket:{every:7,range:400,n:3},launch:28,drop:1,score:1500,k:4.2}},pn={smg:{range:150,rate:6,dmg:1.6,speed:420,acc:.7},mg:{range:270,rate:9,dmg:4.5,speed:600,acc:.8},water:{range:85},missile:{range:500,dmg:120,splash:14}},K2={1:["CHƯƠNG 1","Tay trắng ra khơi","Trên tàu chỉ có loa và còi. Vớt thùng hàng trôi phía trước để trang bị cho tàu."],2:["CHƯƠNG 2","Tàu lậu có vũ trang","Tàu buôn lậu bỏ chạy sẽ bắn trả bằng súng trường. Giữ F (nút BẮN) để bắn hỏng máy chúng."],3:["CHƯƠNG 3","Hải tặc Hắc Long","Băng cướp biển kéo tới. Đánh chìm xuồng cướp, vớt chiến lợi phẩm."],4:["TRẬN CUỐI","Tàu mẹ Hắc Long","Tàu mẹ cùng hai xuồng hộ tống lao tới. Đánh chìm tàu mẹ, trả lại bình yên cho vịnh!"],5:["TUẦN TRA VÔ TẬN","Tàn quân Hắc Long","Các đợt hải tặc mạnh dần. Giữ vững vùng biển!"]};function Z2(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,200,120,.8)"),t.addColorStop(1,"rgba(255,120,40,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new xn(s)}function J2(s){const{scene:e,camera:t,boat:n,ship:i,game:r,vessels:o,towers:a,cam:l,keys:c,isMobile:h}=s,f=(S,B)=>s.waveH(S,B),u=S=>document.getElementById(S),d=()=>new R,p=d(),x=d(),v=d(),m=O2({scene:e,camera:t,waveH:f,emitW:s.emitW,isMobile:h}),g={hp:100,hpMax:100,armor:0,fire:1,spd:1,lai:1,radar:!1,wp:{smg:0,mg:0,water:0,missile:!1},ammo:0,missiles:0,items:{ext:0,rep:0,smoke:0},burning:0,fireproof:0,smokeT:0,inv:0,dead:!1,deadT:0,firing:!1,btnFire:!1,ups:[],kills:0,picked:0,dealt:0,taken:0,flash:0,hpShow:100,deaths:0},M=s.QS.get("tudong")==="1";let _=0,L=0,A=0,w=!1,T=null,b=0,y=!1;const P={gun:new He({color:2764597,roughness:.4,metalness:.8}),gunL:new He({color:599e4,roughness:.5,metalness:.6}),olive:new He({color:4937014,roughness:.8}),red:new He({color:12986408,roughness:.45,metalness:.2}),white:new He({color:15265007,roughness:.4,metalness:.25}),hole:new He({color:723982,roughness:.9})},I=S=>s.shadowy(S),z=(S,B,j,q,ne)=>(S.position.set(B,j,q),ne.add(S),S),H=(S,B,j,q)=>new me(new en(S,B,j),q),O=(S,B,j,q,ne=12)=>new me(new En(S,B,j,ne),q),U=S=>(S.rotation.z=-Math.PI/2,S),G=new bt;G.position.set(8.55,s.deckY(8.55)-.02,0),n.add(G),G.visible=!1,I(z(O(.2,.3,.6,P.gun),0,.3,0,G));const k=new bt;k.position.y=.62,G.add(k),I(z(H(.55,.22,.34,P.gun),.05,.15,0,k)),I(z(U(O(.035,.045,1.5,P.gun,10)),.98,.17,0,k)),z(U(O(.06,.06,.2,P.gun,10)),1.66,.17,0,k),I(z(H(.05,.62,.95,P.gunL),.38,.22,0,k)).rotation.z=.12,I(z(H(.3,.2,.18,P.olive),-.04,.06,.27,k)),z(H(.24,.05,.05,P.gun),-.34,.17,0,k);const ee=new R(1.78,.17,0),V=new bt;V.position.set(4.15,s.deckY(4.15),0),n.add(V),V.visible=!1,I(z(O(.11,.17,.95,P.red),0,.47,0,V));const J=new bt;J.position.y=1,V.add(J),I(z(new me(new Sn(.16,14,10),P.red),0,0,0,J));const fe=new bt;fe.rotation.z=.22,J.add(fe),I(z(U(O(.05,.1,.9,P.gunL,12)),.45,0,0,fe));const W=new R(.92,0,0),F=new bt;F.position.set(-3.05,4.82,-1),n.add(F),F.visible=!1,I(z(H(1.3,.16,.9,P.gun),0,.08,0,F)),I(z(O(.12,.16,.3,P.gun),0,.3,0,F));const Q=new bt;Q.position.y=.55,Q.rotation.z=.32,F.add(Q);const oe=[];for(const S of[-.15,.15])for(const B of[-.18,.18])I(z(U(O(.13,.13,1.35,P.white,14)),0,S,B,Q)),z(U(O(.1,.1,.02,P.hole,12)),.68,S,B,Q),oe.push(new R(.75,S,B));I(z(H(1.2,.08,.7,P.olive),0,-.3,0,Q));const X=s.sailors.map(S=>{const B=new bt;return B.position.set(.22,1.33,-.06),B.visible=!1,S.add(B),z(H(.26,.09,.05,P.olive),.02,-.02,0,B),z(U(O(.018,.018,.5,P.gun,8)),.38,.01,0,B),z(H(.06,.16,.04,P.gun),.22,-.1,0,B),S.userData.ry0=S.rotation.y,B}),ie=()=>{G.visible=g.wp.mg>0,V.visible=g.wp.water>0,F.visible=g.wp.missile,X.forEach(S=>S.visible=g.wp.smg>0)};let Te=null;const ze={},lt={smg:.05,mg:.07,foe:.06,thep:.07,nuoc:.2,no:.05,nhat:.1};function le(S,B,j,q,ne,se,ge,De,Re,pt=.002){const Tt=S.ctx,Rt=Tt.createBufferSource();Rt.buffer=S.buf,Rt.loop=!0,Rt.playbackRate.value=.8+Math.random()*.4;const Yt=Tt.createBiquadFilter();Yt.type=j,Yt.frequency.setValueAtTime(q,Re),ne!==q&&Yt.frequency.exponentialRampToValueAtTime(ne,Re+De),Yt.Q.value=se;const un=Tt.createGain();un.gain.setValueAtTime(1e-4,Re),un.gain.linearRampToValueAtTime(ge,Re+pt),un.gain.exponentialRampToValueAtTime(1e-4,Re+De),Rt.connect(Yt).connect(un).connect(B),Rt.start(Re,Math.random()*1.5),Rt.stop(Re+De+.05)}function be(S,B,j,q,ne,se,ge,De){const Re=S.ctx,pt=Re.createOscillator();pt.type=j,pt.frequency.setValueAtTime(q,De),ne!==q&&pt.frequency.exponentialRampToValueAtTime(ne,De+ge);const Tt=Re.createGain();Tt.gain.setValueAtTime(1e-4,De),Tt.gain.linearRampToValueAtTime(se,De+.004),Tt.gain.exponentialRampToValueAtTime(1e-4,De+ge),pt.connect(Tt).connect(B),pt.start(De),pt.stop(De+ge+.05)}function N(S,B=1){const j=s.getAudio();if(!j||!s.soundOn()||B<=.01)return;const q=j.ctx,ne=q.currentTime;if(lt[S]&&(ze[S]||0)>ne-lt[S])return;if(ze[S]=ne,!Te||Te.c!==q){const ge=q.createDynamicsCompressor();ge.threshold.value=-16,ge.ratio.value=6,ge.connect(q.destination);const De=q.createGain();De.gain.value=.9,De.connect(ge),Te={c:q,g:De}}const se=Te.g;if(S==="smg")le(j,se,"bandpass",2200,1400,.9,.22,.06,ne),le(j,se,"lowpass",700,300,.7,.16,.05,ne);else if(S==="mg")le(j,se,"lowpass",1300,380,.8,.42,.13,ne),be(j,se,"sine",120,45,.35,.11,ne),le(j,se,"bandpass",3200,3200,1,.1,.03,ne);else if(S==="foe")le(j,se,"bandpass",1500,900,.9,.2*B,.07,ne);else if(S==="mis")le(j,se,"bandpass",420,2600,1.2,.34,.95,ne,.03),be(j,se,"sawtooth",190,80,.05,.7,ne);else if(S==="no")le(j,se,"lowpass",700,110,.7,.95*B,1.7,ne),be(j,se,"sine",75,26,.8*B,.9,ne),le(j,se,"bandpass",2600,1200,.8,.3*B,.16,ne);else if(S==="thep")be(j,se,"triangle",1250,1180,.12*B,.3,ne),be(j,se,"triangle",1810,1700,.08*B,.24,ne),le(j,se,"highpass",4e3,4e3,.7,.16*B,.04,ne);else if(S==="nhat"){const ge=[0,4,7,12,16,19];for(let De=0;De<3+B;De++)be(j,se,"sine",880*Math.pow(2,ge[De]/12),880*Math.pow(2,ge[De]/12),.12,.55,ne+De*.07),be(j,se,"triangle",1760*Math.pow(2,ge[De]/12),1760*Math.pow(2,ge[De]/12),.03,.3,ne+De*.07)}else if(S==="xit")le(j,se,"highpass",2600,1800,.6,.32,1.3,ne,.05);else if(S==="nuoc")le(j,se,"bandpass",900,700,.8,.09,.3,ne,.03);else if(S==="canh")for(let ge=0;ge<3;ge++)be(j,se,"square",660,660,.05,.16,ne+ge*.38),be(j,se,"square",880,880,.05,.16,ne+ge*.38+.18)}const Be=S=>ui(1.15-S/450,0,1);function _e(S,B,j){g.picked++;const q=(se,ge)=>g.ups.push({id:S,ten:se,undo:ge});let ne="";if(S==="giap"){const se=g.armor;g.armor=Math.min(.6,se+.05*j);const ge=g.armor-se;q("Giáp",()=>g.armor=Math.max(0,g.armor-ge)),ne=`Giáp +${hr(ge)} → ${hr(g.armor)}`}else if(S==="hoa-luc"){const se=.1*j;g.fire+=se,q("Hoả lực",()=>g.fire-=se),ne=`Hoả lực +${hr(se)} → ×${Hs(g.fire)}`}else if(S==="dong-co"){const se=g.spd;g.spd=Math.min(1.6,se+.06*j);const ge=g.spd-se;q("Tốc độ",()=>g.spd-=ge),ne=`Tốc độ +${hr(ge)} → ×${Hs(g.spd)}`}else if(S==="banh-lai"){const se=.12*j;g.lai+=se,q("Lái",()=>g.lai-=se),ne=`Lái +${hr(se)} → ×${Hs(g.lai)}`}else if(S==="than-tau"){const se=Math.round(20*j);g.hpMax+=se,g.hp=Math.min(g.hpMax,g.hp+se),q("Thân tàu",()=>{g.hpMax-=se,g.hp=Math.min(g.hp,g.hpMax)}),ne=`Thân tàu tối đa +${se} (hồi ${se})`,m.number(qe(),"+"+se,"heal")}else if(S==="radar")g.radar=!0,q("Radar cải tiến",()=>g.radar=!1),ne="Radar hiện mọi thùng hàng và hải tặc ở xa";else if(S==="sung-tieu-lien")g.wp.smg=Math.min(3,g.wp.smg+1),q("Tiểu liên",()=>g.wp.smg=Math.max(0,g.wp.smg-1)),ne=`Ba chiến sĩ ở mũi tàu · cấp ${ml[g.wp.smg]} · tầm 150 m`;else if(S==="sung-may")g.wp.mg=Math.min(3,g.wp.mg+1),g.ammo+=200,q("Súng máy",()=>g.wp.mg=Math.max(0,g.wp.mg-1)),ne=`Súng máy cấp ${ml[g.wp.mg]} · +200 viên (${g.ammo})`;else if(S==="phao-nuoc")g.wp.water=Math.min(3,g.wp.water+1),q("Pháo nước",()=>g.wp.water=Math.max(0,g.wp.water-1)),ne=`Pháo nước cấp ${ml[g.wp.water]} · tầm ${pn.water.range} m`;else if(S==="ten-lua"){const se=Math.round(3*j);g.wp.missile=!0,g.missiles+=se,q("Bệ phóng tên lửa",()=>g.wp.missile=!1),ne=`+${se} quả tên lửa (${g.missiles}) · phím R`}else if(S==="hop-dan"){const se=Math.round(150*j);g.ammo+=se,ne=`+${se} viên 12,7 mm (${g.ammo})`}else S==="binh-chua-chay"?(g.items.ext++,ne=`Bình chữa cháy: ${g.items.ext} · phím Z`):S==="bo-sua-chua"?(g.items.rep++,ne=`Bộ sửa chữa: ${g.items.rep} · phím X`):S==="man-khoi"&&(g.items.smoke++,ne=`Lựu đạn khói: ${g.items.smoke} · phím V`);return ie(),Ue=!0,ne}function Se(S){return S==="giap"?g.armor<.6:S==="dong-co"?g.spd<1.6:S==="radar"?!g.radar:S==="sung-tieu-lien"?g.wp.smg<3:S==="sung-may"?g.wp.mg<3:S==="phao-nuoc"?g.wp.water<3:S==="hop-dan"?g.wp.mg>0:!0}const Pe=(S,B,j)=>a.some(q=>Math.hypot(S-q.grp.position.x-q.ox,B-q.grp.position.z-q.oz)<q.R+j),Je=W2({scene:e,camera:t,ship:i,game:r,towers:a,waveH:f,fx:m,isMobile:h,onPickup:_e,itemOk:Se,sfx:N,avoid:(S,B)=>Pe(S,B,30),canPick:()=>!g.dead}),qe=()=>v.set(i.pos.x,n.position.y+6,i.pos.z).clone(),D=document.createElement("div");D.id="cd",D.innerHTML=`
  <div id="cdHud" class="panel" title="Chạm để xem chi tiết">
    <div class="cdtop"><div class="cdbar"><s id="cdHpS"></s><u id="cdHpU"></u></div><i id="cdBurn" title="Đang cháy">🔥</i></div>
    <div id="cdRow"></div>
    <div id="cdMore">
    <div class="cdh1"><em>Thân tàu</em><b id="cdHpT">100/100</b></div>
    <div class="cdst">
      <span title="Giáp"><i class="ico" data-i="giap"></i><b id="cdA">0 %</b></span>
      <span title="Hoả lực"><i class="ico" data-i="hoa-luc"></i><b id="cdF">×1</b></span>
      <span title="Tốc độ"><i class="ico" data-i="dong-co"></i><b id="cdS">×1</b></span>
      <span title="Lái"><i class="ico" data-i="banh-lai"></i><b id="cdL">×1</b></span>
    </div>
    <div id="cdWps"></div>
    </div>
  </div>
  <div id="cdFire" class="off"><span>BẮN</span><em>F</em></div>
  <div id="cdMis" class="off"><i class="ico" data-i="ten-lua"></i><b>0</b><em>R</em></div>
  <div id="cdItems">
    <button data-k="ext" title="Bình chữa cháy (Z)"><i class="ico" data-i="binh-chua-chay"></i><b>0</b><em>Z</em></button>
    <button data-k="rep" title="Bộ sửa chữa (X)"><i class="ico" data-i="bo-sua-chua"></i><b>0</b><em>X</em></button>
    <button data-k="smoke" title="Lựu đạn khói (V)"><i class="ico" data-i="man-khoi"></i><b>0</b><em>V</em></button>
  </div>
  <div id="cdBanner"><i class="ico" data-i="co-hai-tac"></i><em></em><b></b><span></span></div>
  <div id="cdVig"><i class="r"></i><i class="o"></i><i class="w"></i></div>
  <div id="cdBoss" hidden><div class="bt"><i class="ico" data-i="co-hai-tac"></i><b>TÀU MẸ HẮC LONG</b><span></span></div><div class="cdbar"><s></s><u></u></div></div>
  <div id="cdAim"><i></i><i></i><i></i><i></i><b></b></div>
  <div id="cdDead" class="modal" hidden><div class="card">
    <div class="kicker">Báo cáo tổn thất · Vịnh Hạ Long</div>
    <h2>Tàu HQ 14&#8209;01&#8209;09 <span style="white-space:nowrap">bị đánh chìm</span> <small>by SirV</small></h2>
    <div id="cdDeadBody"></div>
    <button id="cdRevive">Hồi sinh tại chỗ (mất 1 nâng cấp ngẫu nhiên)</button>
    <button id="cdAgain" class="ghost">Chơi lại</button>
  </div></div>`,document.body.appendChild(D),D.querySelectorAll(".ico[data-i]").forEach(S=>$o(S,S.dataset.i));const E=u("cdHud"),te=u("cdFire"),de=u("cdMis"),xe=u("cdBanner"),ue=u("cdAim"),Ve=u("cdBoss"),Ne={r:D.querySelector("#cdVig .r"),o:D.querySelector("#cdVig .o"),w:D.querySelector("#cdVig .w")};let Ue=!0,_t="";E.addEventListener("click",()=>E.classList.toggle("open")),te.addEventListener("pointerdown",S=>{te.setPointerCapture(S.pointerId),g.btnFire=!0});for(const S of["pointerup","pointercancel"])te.addEventListener(S,()=>g.btnFire=!1);de.addEventListener("pointerdown",()=>Ln()),D.querySelectorAll("#cdItems button").forEach(S=>S.addEventListener("pointerdown",B=>{B.preventDefault(),et(S.dataset.k)})),addEventListener("keydown",S=>{S.repeat||(S.code==="KeyR"&&Ln(),S.code==="KeyZ"&&et("ext"),S.code==="KeyX"&&et("rep"),S.code==="KeyV"&&et("smoke"))}),u("cdRevive").onclick=nt,u("cdAgain").onclick=()=>location.reload();let we=0;function Ke(S,B,j,q){xe.querySelector("em").textContent=S,xe.querySelector("b").textContent=B,xe.querySelector("span").textContent=j,xe.classList.toggle("pir",!!q),xe.classList.remove("in"),xe.offsetWidth,xe.classList.add("in"),we=4.6}function Ge(S){_=S;const B=K2[S];Ke(B[0],B[1],B[2],S>=3),S>=3&&N("canh"),S===2&&s.toast("Tình báo: tàu buôn lậu có vũ khí. Chúng sẽ bắn trả khi bị áp sát!","bad"),S===3&&(L=0,re(0),A=70),S===4&&Z(),S===5&&(A=25)}function dt(S){E.classList.toggle("on",r.started),te.classList.toggle("on",r.started),de.classList.toggle("on",r.started&&g.wp.missile),u("cdItems").classList.toggle("on",r.started),g.hpShow+=(g.hp-g.hpShow)*(1-Math.exp(-S*2.5));const B=ui(g.hp/g.hpMax,0,1);u("cdHpU").style.width=(B*100).toFixed(1)+"%",u("cdHpS").style.width=(ui(g.hpShow/g.hpMax,0,1)*100).toFixed(1)+"%",u("cdHpU").style.background=B>.5?"":B>.25?"linear-gradient(90deg,#ff9a3c,#ffc24a)":"linear-gradient(90deg,#ff3b30,#ff7a5a)";const j=[Math.ceil(g.hp),g.hpMax,g.burning>0,g.armor,g.fire,g.spd,g.lai,g.wp.smg,g.wp.mg,g.wp.water,g.wp.missile,g.ammo,g.missiles,g.items.ext,g.items.rep,g.items.smoke].join("|");if(j===_t&&!Ue)return;_t=j,Ue=!1,u("cdHpT").textContent=`${Math.max(0,Math.ceil(g.hp))}/${g.hpMax}`,u("cdBurn").style.display=g.burning>0?"block":"none",u("cdA").textContent=hr(g.armor),u("cdF").textContent="×"+Hs(g.fire),u("cdS").textContent="×"+Hs(g.spd),u("cdL").textContent="×"+Hs(g.lai);const q=[];g.wp.smg&&q.push(["sung-tieu-lien","Tiểu liên",g.wp.smg,"∞"]),g.wp.mg&&q.push(["sung-may","Súng máy 12,7",g.wp.mg,`${g.ammo} viên`]),g.wp.water&&q.push(["phao-nuoc","Pháo nước",g.wp.water,"∞"]),(g.wp.missile||g.missiles)&&q.push(["ten-lua","Tên lửa",0,`${g.missiles} quả`]);const ne=u("cdWps");ne.innerHTML=q.length?q.map(Re=>`<div class="wp"><i class="ico" data-i="${Re[0]}"></i><b>${Re[1]}</b>${Re[2]?`<em>${ml[Re[2]]}</em>`:""}<span${Re[0]==="sung-may"&&g.ammo===0?' class="out"':""}>${Re[3]}</span></div>`).join(""):'<p class="none">Chưa có vũ khí — vớt thùng hàng có cột sáng</p>',ne.querySelectorAll(".ico[data-i]").forEach(Re=>$o(Re,Re.dataset.i));const se=Re=>Re[0]==="sung-may"?String(g.ammo):Re[0]==="ten-lua"?String(g.missiles):"∞",ge=q.map(Re=>`<span title="${Re[1]}"><i class="ico" data-i="${Re[0]}"></i><b${Re[0]==="sung-may"&&g.ammo===0?' class="out"':""}>${se(Re)}</b></span>`);g.armor>0&&ge.push(`<span title="Giáp"><i class="ico" data-i="giap"></i><b>${hr(g.armor)}</b></span>`);const De=u("cdRow");De.innerHTML=ge.length?ge.join(""):'<span class="none">Chưa có vũ khí</span>',De.querySelectorAll(".ico[data-i]").forEach(Re=>$o(Re,Re.dataset.i)),de.querySelector("b").textContent=g.missiles;for(const Re of D.querySelectorAll("#cdItems button")){const pt=g.items[Re.dataset.k];Re.querySelector("b").textContent=pt,Re.classList.toggle("none",!pt)}}const Ie=[];function Mt(S){let B=null,j=S;for(const q of Ie)!q.dead&&q.d<j&&(j=q.d,B=q);for(const q of o)q.lau&&q.state==="chay"&&q.d<j&&(j=q.d,B=q);return B}const mt=(S,B)=>B.set(Math.cos(S.head)*S.v,0,-Math.sin(S.head)*S.v),Dt=()=>Math.max(g.wp.smg?pn.smg.range:0,g.wp.mg?pn.mg.range:0,g.wp.water?pn.water.range:0,g.wp.missile&&g.missiles?pn.missile.range:0),Y=[];function Fe(S,B,j,q,ne,se,ge=0){const De=!!B,Re=De?p.set(B.pos.x,B.g.position.y+1.4,B.pos.z):p.set(i.pos.x,n.position.y+2,i.pos.z),pt=S.distanceTo(Re)/q,Tt=Math.random()<j;let Rt;if(Tt)De?Rt=Re.clone().add(mt(B,x).multiplyScalar(pt)).add(x.set(Ct(-1.5,1.5),Ct(-.6,1.2),Ct(-1.5,1.5))):Rt=n.localToWorld(x.set(Ct(-9,8),Ct(1.6,4.2),Ct(-1.6,1.6))).clone().addScaledVector(s.shipVel,pt);else{const Yi=Math.random()*6.283,ji=Ct(3,11);Rt=Re.clone().add(De?mt(B,x).multiplyScalar(pt):x.copy(s.shipVel).multiplyScalar(pt)),Rt.x+=Math.cos(Yi)*ji,Rt.z+=Math.sin(Yi)*ji,Rt.y=f(Rt.x,Rt.z)}const Yt=Rt.clone().sub(S),un=Yt.length();Yt.divideScalar(Math.max(un,.001));const si=De&&Math.random()<.1;return Y.push({p:S.clone(),d:Yt,sp:q,left:un,hit:Tt,tgt:B,mine:De,dmg:si?ne*1.8:ne,crit:si,col:se,fireCh:ge}),Yt}function ce(S){let B=0;for(let j=Y.length-1;j>=0;j--){const q=Y[j],ne=q.sp*S;if(ne>=q.left){q.p.addScaledVector(q.d,q.left),q.hit?q.mine?q.tgt.dead?m.splash(q.p,.5):(Me(q.tgt,q.dmg,q.p,q.crit),m.sparks(q.p,5)):$(q.dmg,q.p,q.fireCh):m.splash(q.p,.55),Y.splice(j,1);continue}q.p.addScaledVector(q.d,ne),q.left-=ne,B<m.NTR&&m.tracer(B++,q.p,p.copy(q.p).addScaledVector(q.d,-Math.min(7,q.sp*.016)),q.col)}m.tracerEnd(B)}function Me(S,B,j,q){g.dealt+=B,m.number(j,Math.round(B).toString(),q?"crit":""),S.isFoe?We(S,B):Ye(S,B),N("thep",.35*Be(S.d))}function Ye(S,B){S.hp===void 0&&(S.hp=S.hpMax=160),S.state==="chay"&&(S.hp=Math.max(S.hpMax*.25,S.hp-B),S.hp<=S.hpMax*.25+.01&&(S.state="dung",S.prog=0,r.score+=50,s.toast(`Tàu ${S.name} trúng đạn, hỏng máy, buộc phải dừng! Áp sát để kiểm tra.`,"good")))}function We(S,B){S.dead||(S.hp-=B,S.hitT=.12,S.hp<=0&&Oe(S))}function $(S,B,j=0){if(g.dead||g.inv>0||r.over&&!w)return;const q=S*(1-g.armor);g.hp-=q,g.taken+=q,g.flash=Math.min(1,g.flash+.3+q/25),l.shake=Math.max(l.shake,Math.min(.85,.12+q/28)),B&&(m.sparks(B,7),m.number(B,"-"+Hs(q),"me")),N("thep"),j&&g.fireproof<=0&&Math.random()<j&&pe(),g.hp<=0&&ye()}function pe(){g.burning<=0&&s.toast("Tàu bốc cháy! Bấm Z dùng bình chữa cháy (hoặc pháo nước).","bad"),g.burning=30}function Oe(S){S.dead=!0,S.sinkT=0,S.hp=0,g.kills++;const B=Vo[S.type];r.score+=B.score;const j=x.set(S.pos.x,S.g.position.y+1,S.pos.z);m.explode(j,B.k),setTimeout(()=>!S.gone&&m.explode(v.set(S.pos.x+Ct(-3,3),S.g.position.y+2,S.pos.z+Ct(-3,3)),B.k*.6),280),N("no",Be(S.d)*(S.type==="me"?1:.8)),l.shake=Math.max(l.shake,ui(B.k/(1+S.d/60),.1,.9)),S.type==="me"?Je.dropFrom(S.pos.x,S.pos.z,"trum"):Math.random()<B.drop&&Je.dropFrom(S.pos.x,S.pos.z,"haitac"),S.type==="vutrang"&&s.toast("Đã đánh chìm tàu vũ trang Hắc Long!","good"),S===T&&(Ve.hidden=!0,T=null,Ie.forEach(q=>{q.dead||(q.flee=!0)}),setTimeout(()=>s.win("Tàu mẹ Hắc Long đã bị đánh chìm! Tàn quân tháo chạy, mây tan, trời quang dần trên vịnh…"),2600),_=4.5)}function ye(){g.dead=!0,g.deadT=0,g.hp=0,g.burning=0,g.deaths++,g.btnFire=!1;const S=x.set(i.pos.x,n.position.y+2,i.pos.z);m.explode(S,3.2),setTimeout(()=>m.explode(v.set(i.pos.x+Ct(-5,5),n.position.y+3,i.pos.z+Ct(-3,3)),2),450),N("no",1),l.shake=1,s.toast("Tàu HQ 14-01-09 trúng đòn chí mạng, nổ tung và đang chìm!","bad")}function Xe(){const S=performance.now()/1e3-r.t0;u("cdDeadBody").innerHTML=`<div class="stats">
      <div class="stat"><i>Thời gian trụ lại</i><b>${String(Math.floor(S/60)).padStart(2,"0")}:${String(Math.floor(S%60)).padStart(2,"0")}</b></div>
      <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${g.kills}</b></div>
      <div class="stat"><i>Tàu lậu bắt giữ</i><b>${r.caught}/3</b></div>
      <div class="stat"><i>Vật phẩm đã vớt</i><b>${g.picked}</b></div>
      <div class="stat total"><i>Sát thương gây ra</i><b>${Math.round(g.dealt)}</b></div></div>
      <p>${g.ups.length?"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử, nhưng mất ngẫu nhiên một nâng cấp.":"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử."}</p>`,u("cdDead").hidden=!1}function nt(){let S="";if(g.ups.length){const B=Math.floor(Math.random()*g.ups.length),j=g.ups.splice(B,1)[0];j.undo(),S=j.ten}g.dead=!1,g.deadShown=!1,g.deadT=0,g.hp=Math.round(g.hpMax*.6),g.hpShow=g.hp,g.inv=5,g.burning=0,g.fireproof=3,n.visible=!0,ie(),Ue=!0,i.throttle=Math.max(i.throttle,.5),u("cdDead").hidden=!0,s.toast(S?`Tàu HQ 14-01-09 trở lại chiến đấu. Mất nâng cấp: ${S}.`:"Tàu HQ 14-01-09 trở lại chiến đấu.","info")}function et(S){if(!(!r.started||g.dead||!g.items[S])){if(S==="ext"){g.items.ext--,g.burning=0,g.fireproof=10,N("xit");for(let B=0;B<40;B++){const j=Ct(-8,7),q=Ct(-1.8,1.8);n.localToWorld(p.set(j,3.4,q)),s.emitW(p.x,p.y,p.z,Ct(-2,2),Ct(1,4),Ct(-2,2),Ct(.6,1.2),Ct(.4,.8))}s.toast("Đã dập lửa! Chống cháy 10 giây.","good")}if(S==="rep"){if(g.hp>=g.hpMax)return;g.items.rep--;const B=Math.min(40,g.hpMax-g.hp);g.hp+=B,m.number(qe(),"+"+Math.round(B),"heal"),N("nhat",0)}S==="smoke"&&(g.items.smoke--,g.smokeT=8,N("xit"),s.toast("Thả màn khói! Địch khó ngắm trong 8 giây.","info")),Ue=!0}}const Ze=Z2(),ut={body:new En(.09,.09,1.1,10),nose:new wr(.09,.3,10),fin:new en(.22,.02,.36)},st={mine:new He({color:15265007,roughness:.35,metalness:.4}),foe:new He({color:3807770,roughness:.5,metalness:.4}),tip:new He({color:12986408,roughness:.4})};function Lt(S){const B=new bt,j=new me(ut.body,S?st.mine:st.foe);j.rotation.z=-Math.PI/2,B.add(j);const q=new me(ut.nose,st.tip);q.rotation.z=-Math.PI/2,q.position.x=.7,B.add(q);for(let se=0;se<4;se++){const ge=new me(ut.fin,S?st.mine:st.foe);ge.position.x=-.45,ge.rotation.x=se*Math.PI/4*2,B.add(ge)}const ne=new ic(new wa({map:Ze,color:new Ae(4,2.4,1),blending:mi,depthWrite:!1,transparent:!0,fog:!1}));return ne.position.x=-.75,ne.scale.setScalar(S?1.6:1.3),B.add(ne),e.add(B),B}const ct=[],zt=[];function fn(){const S=pn.missile.range;if(T&&!T.dead&&T.d<S)return T;const B=ge=>ct.reduce((De,Re)=>De+(Re.tgt===ge?pn.missile.dmg*g.fire:0),0);let j=null,q=S,ne=null,se=S;for(const ge of Ie)ge.dead||ge.d>=S||(ge.d<se&&(se=ge.d,ne=ge),ge.d<q&&B(ge)<ge.hp&&(q=ge.d,j=ge));return j||ne||Mt(S)}function Ln(){if(!r.started||g.dead||b>0)return;if(!g.wp.missile){r.started&&s.toast('Chưa có bệ phóng tên lửa — vớt thùng "Tên lửa".',"info");return}if(g.missiles<=0){s.toast("Hết tên lửa.","info");return}const S=fn();if(!S){s.toast("Không có mục tiêu trong tầm 500 m.","info");return}g.missiles--,b=.5,Ue=!0,Q.updateMatrixWorld(!0);const B=oe[g.missiles%4],j=Q.localToWorld(B.clone()),q=Q.localToWorld(B.clone().add(x.set(1,0,0))).sub(j).normalize(),ne=Lt(!0);ne.position.copy(j),ct.push({m:ne,p:j,v:q.clone().multiplyScalar(26),t:0,tgt:S}),m.muzzle(j,q,1.6),N("mis")}function Nt(S,B,j,q,ne){m.explode(S,B);const se=Math.hypot(S.x-i.pos.x,S.z-i.pos.z);if(N("no",Be(se)*.85),l.shake=Math.max(l.shake,ui(B*.9/(1+se/50),0,.8)),j){ne&&Me(ne,q,v.set(S.x,S.y+2,S.z),Math.random()<.15);for(const ge of Ie){if(ge.dead||ge===ne)continue;const De=Math.hypot(ge.pos.x-S.x,ge.pos.z-S.z);De<pn.missile.splash&&Me(ge,q*.5*(1-De/pn.missile.splash),v.set(ge.pos.x,ge.g.position.y+2,ge.pos.z),!1)}ne&&ne.isFoe&&!ne.dead&&(ne.burn=6)}}function nn(S){for(let B=ct.length-1;B>=0;B--){const j=ct[B];j.t+=S;const q=j.tgt,ne=q&&!(q.isFoe?q.dead:q.state!=="chay"),se=Math.min(135,26+j.t*140);if(ne&&j.t>.25){const De=p.set(q.pos.x,q.g.position.y+1.2,q.pos.z).sub(j.p).normalize(),Re=x.copy(j.v).normalize();Re.lerp(De,1-Math.exp(-S*5)).normalize(),j.v.copy(Re).multiplyScalar(se)}else j.v.setLength(se);j.p.addScaledVector(j.v,S),j.m.position.copy(j.p),j.m.quaternion.setFromUnitVectors(p.set(1,0,0),x.copy(j.v).normalize()),m.rocketTrail(j.p,x,S,1.1);const ge=ne&&Math.hypot(q.pos.x-j.p.x,q.pos.z-j.p.z)<(q.isFoe?q.m.L*.45+2:6)&&j.p.y<q.g.position.y+7;(ge||j.t>7||j.p.y<f(j.p.x,j.p.z)-.3)&&(Nt(j.p,1.2,!0,pn.missile.dmg*g.fire,ge?q:null),e.remove(j.m),ct.splice(B,1))}for(let B=zt.length-1;B>=0;B--){const j=zt[B];j.u+=j.sp*S/j.L;const q=Math.min(1,j.u);if(p.lerpVectors(j.a,j.b,q),p.y+=Math.sin(q*Math.PI)*j.L*.07,x.copy(p).sub(j.m.position).normalize(),j.m.position.copy(p),x.lengthSq()>.5&&j.m.quaternion.setFromUnitVectors(v.set(1,0,0),x),m.rocketTrail(p,x,S,.8),j.u>=1){const ne=s.fwd,se=p.x-i.pos.x,ge=p.z-i.pos.z,De=ui(se*ne.x+ge*ne.z,-10,10),Re=Math.hypot(se-ne.x*De,ge-ne.z*De);Nt(p,Re<4.5?1.1:.8,!1),Re<4.5&&$(16,v.set(p.x,n.position.y+3,p.z),.35),e.remove(j.m),zt.splice(B,1)}}}function dn(S,B){const j=Math.hypot(i.pos.x-B.x,i.pos.z-B.z),q=72,ne=j/q,se=new R(i.pos.x+s.shipVel.x*ne+Ct(-3,3),0,i.pos.z+s.shipVel.z*ne+Ct(-3,3));se.y=f(se.x,se.z)+1.2;const ge=Lt(!1);ge.position.copy(B),zt.push({m:ge,a:B.clone(),b:se,L:Math.max(10,B.distanceTo(se)),u:0,sp:q}),m.muzzle(B,p.copy(se).sub(B).normalize(),1.4),N("mis")}const Is={vesselHull:s.vesselHull,shadowy:s.shadowy};let Hn=0;function C(S,B,j){const q=j2(Is,S);e.add(q.g);const ne=document.createElement("div");ne.className="mk foe"+(S==="me"?" boss":""),ne.innerHTML='<i class="ico"></i><span></span><div class="hpb"><u></u></div>',$o(ne.querySelector(".ico"),"co-hai-tac"),u("marks").appendChild(ne);const se={isFoe:!0,id:++Hn,type:S,m:q,g:q.g,pos:new R(B,0,j),head:Math.atan2(-(i.pos.z-j),i.pos.x-B),v:q.vmax*.6,hp:q.hp,hpMax:q.hp,vmax:q.vmax,d:1e9,dead:!1,sinkT:0,gone:!1,el:ne,txt:"",orbit:Math.random()<.5?-1:1,gunT:q.guns.map(()=>Ct(0,.5)),burst:Ct(0,1),burstOn:!1,rocketT:Ct(1.5,3),salvo:0,salvoT:0,launchT:Vo[S].launch||0,slow:0,burn:0,bumpT:0,flee:!1,hitT:0,wobble:Ct(0,100)};return Ie.push(se),se}function K(S,B){for(let j=0;j<40;j++){const q=i.head+Ct(-B,B),ne=S+Ct(-60,60),se=i.pos.x+Math.cos(q)*ne,ge=i.pos.z-Math.sin(q)*ne;if(!Pe(se,ge,60))return[se,ge]}return[i.pos.x+Math.cos(i.head)*S,i.pos.z-Math.sin(i.head)*S]}const ae=(S,B)=>{const j=Yr(Math.atan2(-(B-i.pos.z),S-i.pos.x)-i.head);return Math.abs(j)<.6?"phía trước mũi tàu":Math.abs(j)>2.5?"phía sau lái":j>0?"mạn trái":"mạn phải"};function re(S,B=650){const j=Ie.filter(Re=>!Re.dead).length,q=Math.max(0,6-j);let ne=S===0?2:Math.min(4,2+Math.floor(S/2)),se=S===0?0:Math.min(3,Math.floor((S+1)/2));for(;ne+se>q&&ne>1;)ne--;for(;ne+se>q&&se>0;)se--;if(ne+se===0||q===0)return;const[ge,De]=K(B,1.5);for(let Re=0;Re<ne+se;Re++)C(Re<se?"vutrang":"xuong",ge+Ct(-45,45),De+Ct(-45,45));s.toast(`Hải tặc Hắc Long: ${ne} xuồng cao tốc${se?` + ${se} tàu vũ trang`:""} đang lao tới từ ${ae(ge,De)}!`,"bad"),S>0&&N("canh")}function Z(S=620){const[B,j]=K(S,1.2);T=C("me",B,j),C("xuong",B+30,j+25),C("xuong",B-30,j-25),Ve.hidden=!1,s.toast(`Tàu mẹ Hắc Long xuất hiện ${ae(B,j)}! Đánh chìm nó!`,"bad")}function Le(S,B,j){const q=Vo[S.type],ne=S.pos.x,se=S.pos.z,ge=i.pos.x-ne,De=i.pos.z-se,Re=Math.hypot(ge,De)||1;if(S.d=Re,S.dead)S.sinkT+=B,S.sinkT<6&&m.burn(p.set(S.pos.x,S.g.position.y+1.5,S.pos.z),S.type==="me"?2:1.2,B),S.v*=Math.exp(-B*.8);else{const bn=ge/Re,Gn=De/Re;let jn,Ii;if(S.flee||r.over&&!w)jn=-bn,Ii=-Gn,Re>950&&(S.gone=!0);else{const $n=q.R+Math.sin(j*.13+S.wobble)*q.R*.2,hs=ui((Re-$n)/60,-1.6,1.6);jn=-Gn*S.orbit+bn*hs,Ii=bn*S.orbit+Gn*hs}for(const $n of Ie){if($n===S||$n.dead)continue;const hs=ne-$n.pos.x,Ar=se-$n.pos.z,Kn=Math.hypot(hs,Ar);Kn<45&&Kn>.1&&(jn+=hs/Kn*(45-Kn)/25,Ii+=Ar/Kn*(45-Kn)/25)}for(const $n of a){const hs=ne-$n.grp.position.x-$n.ox,Ar=se-$n.grp.position.z-$n.oz,Kn=Math.hypot(hs,Ar)||1,yc=$n.R+70-Kn;yc>0&&(jn+=hs/Kn*yc/28,Ii+=Ar/Kn*yc/28),Kn<$n.R+6&&(S.pos.x+=hs/Kn*($n.R+6-Kn),S.pos.z+=Ar/Kn*($n.R+6-Kn))}const Di=Math.atan2(-Ii,jn),Pa=Yr(Di-S.head);S.head+=ui(Pa,-q.turn*B,q.turn*B);const Mc=S.vmax*(S.slow>0?.45:1)*(Math.abs(Pa)>1.2?.75:1);S.v+=(Mc-S.v)*(1-Math.exp(-B*.8))}const pt=Math.cos(S.head),Tt=-Math.sin(S.head);S.pos.x+=pt*S.v*B,S.pos.z+=Tt*S.v*B;const Rt=S.m.L*.45+9;if(!S.dead&&!g.dead&&Re<Rt){const bn=-ge/Re,Gn=-De/Re,jn=Rt-Re;if(S.pos.x+=bn*jn*.6,S.pos.z+=Gn*jn*.6,i.pos.x-=bn*jn*.4,i.pos.z-=Gn*jn*.4,S.bumpT<=0){S.bumpT=1.2;const Ii=Math.abs(i.v)+S.v*.6,Di=5+Ii*1.1;$(Di,p.set(i.pos.x-bn*6,n.position.y+2,i.pos.z-Gn*6)),Me(S,Di*2,x.set(S.pos.x,S.g.position.y+2,S.pos.z),!1)}}S.bumpT-=B,S.slow-=B,S.hitT-=B;const Yt=S.pos.x,un=S.pos.z,si=S.m.L*.35,Yi=S.m.B*.45,ji=f(Yt+pt*si,un+Tt*si),Er=f(Yt-pt*si,un-Tt*si),Of=f(Yt-Tt*Yi,un+pt*Yi),zf=f(Yt+Tt*Yi,un-pt*Yi),Sm=S.dead?Math.pow(S.sinkT,1.4)*.55:0;if(S.g.position.set(Yt,(ji+Er+Of+zf)/4-(S.type==="me"?.35:.15)-Sm,un),S.g.rotation.set(-Math.atan2(Of-zf,Yi*2)*.7+(S.dead?Math.min(.5,S.sinkT*.07):0),S.head,Math.atan2(ji-Er,si*2)*.8+(S.v>8?.05:0)-(S.dead?Math.min(.35,S.sinkT*.05):0)),S.g.updateMatrixWorld(!0),S.dead){S.sinkT>9&&(S.gone=!0);return}if(Re<800&&S.v>2){const bn=50*Math.min(1,S.v/10)*B;for(let Gn=bn;Gn>0;Gn-=1)if(Gn>=1||Math.random()<Gn){const jn=Yt-pt*S.m.L*.48,Ii=un-Tt*S.m.L*.48;if(s.emitW(jn+Ct(-1,1),S.g.position.y+.1,Ii+Ct(-1,1),-pt*1.5,.4+Math.random()*1.4,-Tt*1.5,2+Math.random()*2,.5+Math.random()*.6*(S.m.B/4)),S.v>7){const Di=Math.random()<.5?-1:1,Pa=Yt+pt*S.m.L*.38,Mc=un+Tt*S.m.L*.38;s.emitW(Pa-Tt*Di*S.m.B*.5,S.g.position.y+.2,Mc+pt*Di*S.m.B*.5,-Tt*Di*2.6,1+Math.random()*2,pt*Di*2.6,.7,.4)}}}if(Re<420&&$2(S.m.flag,j,1+S.v/10),S.hp/S.hpMax<.4&&m.blackSmoke(p.set(Yt,S.g.position.y+2.5,un),S.type==="me"?1.6:1,B,pt*S.v,Tt*S.v),S.burn>0&&(S.burn-=B,m.burn(p.set(Yt+Ct(-1,1),S.g.position.y+1.6,un+Ct(-1,1)),S.type==="me"?1.6:1,B,pt*S.v,Tt*S.v),We(S,4*B),S.dead))return;const bm=Math.atan2(-De,ge);for(const bn of S.m.guns)bn.yaw.rotation.y+=Yr(bm-S.head-bn.yaw.rotation.y)*(1-Math.exp(-B*4));if(!(g.dead||S.flee||r.over&&!w||!r.started)){if(S.burst-=B,S.burst<=0&&(S.burstOn=!S.burstOn,S.burst=S.burstOn?q.gun.on:q.gun.off),S.burstOn&&Re<q.gun.range&&S.m.guns.forEach((bn,Gn)=>{for(S.gunT[Gn]-=B;S.gunT[Gn]<=0;){S.gunT[Gn]+=1/q.gun.rate;const jn=bn.yaw.localToWorld(bn.muzzle.clone()),Ii=q.gun.acc*(g.smokeT>0?.25:1)*(1-.35*Re/q.gun.range)*(1-Math.min(.35,Math.abs(i.v)/40)),Di=Fe(jn,null,Ii,380,q.gun.dmg,[3.2,.7,.4],.03);m.muzzle(jn,Di,S.type==="xuong"?.8:1),N("foe",Be(Re))}}),q.rocket&&(S.rocketT-=B,S.rocketT<=0&&Re<q.rocket.range&&Re>40&&(S.rocketT=q.rocket.every,S.salvo=q.rocket.n,S.salvoT=0),S.salvo>0&&(S.salvoT-=B,S.salvoT<=0))){S.salvo--,S.salvoT=.28;const bn=S.m.pods[S.salvo%S.m.pods.length];dn(S,S.g.localToWorld(bn.clone()))}q.launch&&(S.launchT-=B,S.launchT<=0&&(S.launchT=q.launch,Ie.filter(bn=>!bn.dead).length<6&&(C("xuong",Yt-pt*22,un-Tt*22),s.toast("Tàu mẹ Hắc Long thả thêm một xuồng cướp!","bad"))))}}let ke=0,Qe=0,tt=0,St=0;const wt=(S,B,j)=>(n.worldToLocal(v.copy(S)),Math.atan2(-(v.z-j),v.x-B));function rt(S){const B=g.firing&&!g.dead&&r.started,j=g.wp.smg?Mt(pn.smg.range):null;if(s.sailors.forEach(ne=>{const se=j?wt(p.set(j.pos.x,j.g.position.y+1,j.pos.z),ne.position.x,ne.position.z):ne.userData.ry0;ne.rotation.y+=Yr(se-ne.rotation.y)*(1-Math.exp(-S*8))}),B&&j)for(ke-=S;ke<=0;){ke+=1/(pn.smg.rate*(1+.25*(g.wp.smg-1)));const ne=s.sailors[St++%s.sailors.length];ne.updateMatrixWorld(!0);const se=ne.localToWorld(x.set(.85,1.34,-.06)).clone(),ge=Fe(se,j,pn.smg.acc,pn.smg.speed,pn.smg.dmg*g.fire*(1+.5*(g.wp.smg-1)),[3.2,2.6,1.2]);m.muzzle(se,ge,.45),N("smg")}else ke=Math.max(ke,0);const q=g.wp.mg?Mt(pn.mg.range):null;if(g.wp.mg){const ne=q?wt(p.set(q.pos.x,q.g.position.y+1,q.pos.z),G.position.x,0):0;if(k.rotation.y+=Yr(ne-k.rotation.y)*(1-Math.exp(-S*6)),B&&q&&g.ammo>0)for(Qe-=S;Qe<=0&&g.ammo>0;){Qe+=1/pn.mg.rate,g.ammo--,k.updateMatrixWorld(!0);const se=k.localToWorld(ee.clone()),ge=Fe(se,q,pn.mg.acc,pn.mg.speed,pn.mg.dmg*g.fire*(1+.35*(g.wp.mg-1)),[4,2.6,.9]);m.muzzle(se,ge,1.1),N("mg"),l.shake=Math.max(l.shake,.06),g.ammo===0&&s.toast('Súng máy hết đạn! Vớt thùng "Hộp đạn".',"bad")}else Qe=Math.max(Qe,0)}if(g.wp.water){const ne=pn.water.range,se=Mt(ne),ge=!se&&g.burning>0,De=se?wt(p.set(se.pos.x,0,se.pos.z),V.position.x,0):ge?Math.PI:0;if(J.rotation.y+=Yr(De-J.rotation.y)*(1-Math.exp(-S*5)),B&&(se||ge)){fe.updateMatrixWorld(!0);const Re=fe.localToWorld(W.clone()),pt=se?p.set(se.pos.x,se.g.position.y+1.5,se.pos.z):n.localToWorld(p.set(-3,3.5,0)),Tt=pt.x-Re.x,Rt=pt.z-Re.z,Yt=Math.hypot(Tt,Rt)||1,un=34,si=Yt/un,Yi=(pt.y-Re.y+4.9*si*si)/si;let ji=120*S*(h?.6:1);for(;ji>0;ji-=1)(ji>=1||Math.random()<ji)&&s.emitW(Re.x,Re.y,Re.z,Tt/Yt*un*Ct(.95,1.05)+s.shipVel.x,Yi*Ct(.95,1.05),Rt/Yt*un*Ct(.95,1.05)+s.shipVel.z,si+Ct(.2,.6),Ct(.3,.6));if(tt-=S,tt<=0&&(tt=.25,N("nuoc")),se&&si<4){const Er=(se.isFoe?4:10)*g.fire*(1+.4*(g.wp.water-1));se.isFoe?(se.slow=1.2,se.burn=0,We(se,Er*S),g.dealt+=Er*S):Ye(se,Er*S)}g.burning>0&&(g.burning=Math.max(0,g.burning-S*(ge?6:2)))}}b-=S}function Bt(S){for(const B of o)if(B.hp!==void 0&&B.hp<B.hpMax*.5&&B.d<900&&m.blackSmoke(p.set(B.pos.x,B.g.position.y+2.2,B.pos.z),.7,S,Math.cos(B.head)*B.v,-Math.sin(B.head)*B.v),!(_<2||!B.lau||B.state!=="chay"||B.d>150||g.dead||!r.started||r.over)&&(B.gunT=(B.gunT??Ct(0,1))-S,B.gunT<=0)){B.gunT=Ct(.35,.8);const j=x.set(B.pos.x-Math.cos(B.head)*2,B.g.position.y+2.2,B.pos.z+Math.sin(B.head)*2).clone(),q=Fe(j,null,.3*(g.smokeT>0?.25:1),360,1.5,[3,1.6,.6]);m.muzzle(j,q,.4),N("foe",Be(B.d)*.7)}}function sn(S,B){const j=innerWidth,q=innerHeight,ne=Dt(),se=ne&&!g.dead&&r.started?Mt(ne):null;for(const De of Ie){const Re=De.el;if(De.dead||De.d>1200){Re.style.display="none";continue}if(p.set(De.pos.x,De.g.position.y+(De.type==="me"?15:De.type==="vutrang"?10:6.5),De.pos.z).project(t),p.z>1||Math.abs(p.x)>1.05||Math.abs(p.y)>1.05){Re.style.display="none";continue}const pt=`${Vo[De.type].ten} · ${Math.round(De.d)} m`;pt!==De.txt&&(De.txt=pt,Re.querySelector("span").textContent=pt),Re.querySelector("u").style.width=(ui(De.hp/De.hpMax,0,1)*100).toFixed(1)+"%",Re.style.display="",Re.classList.toggle("hit",De.hitT>0);const Tt=(Re.offsetWidth||20)/2+4,Rt=ui((p.x*.5+.5)*j,Tt,j-Tt);Re.style.transform=`translate(${Rt|0}px,${(-p.y*.5+.5)*q|0}px) translate(-50%,-100%)`,hf(Re,De.d,De===se,"#ff3b30")}if(se)if(p.set(se.pos.x,se.g.position.y+2,se.pos.z).project(t),p.z<1){const De=ui(2600/Math.max(se.d,20),34,110)*(se.isFoe&&se.type==="me"?1.6:1);ue.style.display="",ue.style.width=ue.style.height=De+"px",ue.style.transform=`translate(${(p.x*.5+.5)*j|0}px,${(-p.y*.5+.5)*q|0}px) translate(-50%,-50%) rotate(${(Math.sin(B*2)*6).toFixed(1)}deg)`,ue.classList.toggle("fire",g.firing),ue.querySelector("b").textContent=`${Math.round(se.d)} m`}else ue.style.display="none";else ue.style.display="none";te.classList.toggle("ready",!!se),te.classList.toggle("down",g.firing),T&&(Ve.querySelector("u").style.width=(ui(T.hp/T.hpMax,0,1)*100).toFixed(1)+"%",Ve.querySelector("span").textContent=`${Math.max(0,Math.ceil(T.hp))}/${T.hpMax} · ${Math.round(T.d)} m`),g.flash*=Math.exp(-S*3.2);const ge=g.dead?0:ui(1-g.hp/(g.hpMax*.3),0,1)*(.55+.45*Math.sin(B*6));Ne.r.style.opacity=Math.min(1,g.flash+ge*.7).toFixed(3),Ne.o.style.opacity=g.burning>0?(.55+.35*Math.sin(B*9)).toFixed(3):0,Ne.w.style.opacity=g.inv>0?(.35+.25*Math.sin(B*12)).toFixed(3):0,u("cdItems").querySelector('[data-k="ext"]').classList.toggle("blink",g.burning>0&&g.items.ext>0),we>0&&(we-=S,we<=0&&xe.classList.remove("in"))}const Kt=[new R(-1.5,3.45,.8),new R(5.2,s.deckY(5.2)+.1,-.4),new R(-7,s.deckY(-7)+.1,.5)];function Vn(S,B,j){if(g.firing=!!((c.KeyF||g.btnFire||M)&&r.started),r.started&&!r.over){const q=B-r.t0;_===1&&(r.caught>=1||q>180)&&Ge(2),_===2&&(r.caught>=2||q>330)&&Ge(3),_===3&&r.caught>=3&&Ge(4),(_===3||_===5)&&(A-=S,A<=0&&(A=_===5?60:70,re(++L)))}if(g.dead){if(g.deadT+=S,i.throttle=0,i.v*=Math.exp(-S*1.2),n.position.y-=Math.min(6.5,Math.pow(g.deadT,1.5)*.45),n.rotation.x+=Math.min(.32,g.deadT*.06),n.rotation.z-=Math.min(.2,g.deadT*.03),g.deadT<9)for(let q=0;q<3;q++)m.burn(n.localToWorld(p.copy(Kt[q])),1.5,S);n.updateMatrixWorld(),g.deadT>3.2&&!g.deadShown&&(g.deadShown=!0,Xe())}else{if(g.burning>0){g.burning-=S,g.hp-=2.5*S,g.burning<=0&&s.toast("Thuỷ thủ đã dập được đám cháy.","info");for(let q=0;q<2;q++)m.burn(n.localToWorld(p.copy(Kt[q])),1.1,S,s.shipVel.x,s.shipVel.z);g.hp<=0&&ye()}else g.hp<g.hpMax*.4&&m.blackSmoke(n.localToWorld(p.copy(Kt[0])),1.1,S,s.shipVel.x,s.shipVel.z);g.fireproof-=S,g.smokeT-=S,g.smokeT>0&&m.whiteScreen(i.pos,S),g.inv>0&&(g.inv-=S,n.visible=g.inv<=0||Math.sin(j*30)>-.3)}for(let q=Ie.length-1;q>=0;q--){const ne=Ie[q];Le(ne,S,j),ne.gone&&(e.remove(ne.g),ne.el.remove(),ne.g.traverse(se=>{se.isMesh&&se.geometry&&se.geometry.dispose()}),Ie.splice(q,1),ne===T&&(T=null,Ve.hidden=!0))}Bt(S),rt(S),ce(S),nn(S),Je.update(S,j),m.update(S,s.renderer.domElement.height/(2*Math.tan(xi.degToRad(t.fov/2)))),!r.over&&Ie.some(q=>!q.dead&&q.d<600)&&(r.mood="duoi"),s.gaChoi&&!y&&r.started&&Math.hypot(i.pos.x-s.gaChoi.position.x,i.pos.z-s.gaChoi.position.z)<250&&(y=!0,s.toast("Hòn Gà Chọi — biểu tượng của vịnh Hạ Long, Di sản thiên nhiên thế giới.","info")),dt(S),sn(S,j)}function Wt(){Ge(1),Je.chapterOne();const S=s.QS;S.get("thu")==="1"&&(Object.assign(g.wp,{smg:2,mg:2,water:1,missile:!0}),g.ammo=800,g.missiles=12,g.items={ext:3,rep:3,smoke:3},g.radar=!0,g.armor=.3,g.hpMax=g.hp=g.hpShow=150,ie(),Ue=!0),S.get("haitac")==="1"&&(_=3,L=1,A=70,re(1,320)),S.get("trum")==="1"&&(_=4,Z(420))}function at(){_<4.5||(w=!0,r.over=!1,Ge(5))}return{me:g,foes:Ie,fx:m,vp:Je,update:Vn,start:Wt,endless:at,radar(S,B,j,q){Je.radar(S,B,j,q,g.radar);for(const ne of Ie){if(ne.dead)continue;let[se,ge]=B(ne.pos.x,ne.pos.z);const De=Math.hypot(se-j,ge-j)>j-6;if(De){if(!g.radar&&ne.type!=="me")continue;const Yt=Math.atan2(ge-j,se-j);se=j+Math.cos(Yt)*(j-6),ge=j+Math.sin(Yt)*(j-6)}const[Re,pt]=B(ne.pos.x+Math.cos(ne.head)*10,ne.pos.z-Math.sin(ne.head)*10),Tt=Math.atan2(pt-ge,Re-se),Rt=ne.type==="me"?7:5;S.save(),S.translate(se,ge),S.rotate(Tt),S.fillStyle="#ff3b30",S.shadowColor="#ff3b30",S.shadowBlur=8,S.globalAlpha=De?.7:1,S.beginPath(),S.moveTo(Rt,0),S.lineTo(-Rt*.7,Rt*.65),S.lineTo(-Rt*.7,-Rt*.65),S.closePath(),S.fill(),S.restore()}},map(S,B){Je.map(S,B),S.font="700 12px -apple-system,Segoe UI,Roboto,Arial",S.textAlign="center";for(const j of Ie){if(j.dead)continue;const[q,ne]=B(j.pos.x,j.pos.z);S.fillStyle="#ff3b30",S.beginPath(),S.moveTo(q,ne-7),S.lineTo(q+6,ne+5),S.lineTo(q-6,ne+5),S.fill(),S.fillText(Vo[j.type].ten,q,ne-11)}},obj(){if(!r.started)return"";const S=Ie.filter(B=>!B.dead).length;return T?` · <b>Tàu mẹ ${Math.round(100*T.hp/T.hpMax)} %</b>`:S?` · Hải tặc <b>${S}</b>`:""},endStats:()=>`<div class="stat"><i>Hải tặc bị đánh chìm</i><b>${g.kills}</b></div><div class="stat"><i>Vật phẩm đã vớt</i><b>${g.picked}</b></div>`,aoHide:()=>[...m.objects,...Je.objects(),...ct.map(S=>S.m),...zt.map(S=>S.m)],snap:()=>({chap:_,hp:Math.round(g.hp),hpMax:g.hpMax,armor:g.armor,fire:g.fire,spd:g.spd,lai:g.lai,burning:g.burning>0,dead:g.dead,wp:{...g.wp},ammo:g.ammo,missiles:g.missiles,items:{...g.items},kills:g.kills,picked:g.picked,foes:Ie.filter(S=>!S.dead).map(S=>[S.type,Math.round(S.d),Math.round(S.hp)]),crates:Je.crates.filter(S=>!S.picked).map(S=>[S.id,Math.round(Math.hypot(S.root.position.x-i.pos.x,S.root.position.z-i.pos.z))])})}}const Q2={caheo:["🐬","Bạn đồng hành của vịnh","Đàn cá heo chạy theo mũi tàu"],buom:["⛵","Cánh buồm nâu","Gặp thuyền buồm truyền thống trên vịnh"],dulich:["📣","Thân thiện với du khách","Kéo còi chào tàu du lịch"],phaohoa:["🎆","Bình yên cho vịnh","Đánh chìm tàu mẹ Hắc Long"],gachoi:["🐓","Qua Hòn Gà Chọi","Đi ngang biểu tượng của vịnh Hạ Long"],diet10:["⚓","Lá chắn vùng biển","Đánh chìm 10 tàu hải tặc"]},yp="tuantravinh.thanhtich";function eS(s){const{scene:e,boat:t,ship:n,game:i,CD:r}=s,o=($,pe)=>s.waveH($,pe),a=Math.random,l=s.QS.get("batngo");let c=0;const h=()=>{const $=s.getAudio();return $&&s.soundOn()?$:null};function f($,pe,Oe,ye="sine",Xe=.06,nt=0,et=0){const Ze=h();if(!Ze)return;const ut=Ze.ctx,st=ut.currentTime+nt,Lt=ut.createOscillator(),ct=ut.createGain();if(Lt.type=ye,Lt.frequency.setValueAtTime($,st),pe!==$&&Lt.frequency.exponentialRampToValueAtTime(pe,st+Oe),et){const zt=ut.createOscillator(),fn=ut.createGain();zt.frequency.value=5.5,fn.gain.value=et,zt.connect(fn).connect(Lt.frequency),zt.start(st),zt.stop(st+Oe+.05)}ct.gain.setValueAtTime(1e-4,st),ct.gain.exponentialRampToValueAtTime(Xe,st+Math.min(.06,Oe*.3)),ct.gain.exponentialRampToValueAtTime(1e-4,st+Oe),Lt.connect(ct).connect(ut.destination),Lt.start(st),Lt.stop(st+Oe+.05)}function u($,pe,Oe,ye,Xe=0,nt=.8,et=.005){const Ze=h();if(!Ze)return;const ut=Ze.ctx,st=ut.currentTime+Xe,Lt=ut.createBufferSource();Lt.buffer=Ze.buf,Lt.loop=!0;const ct=ut.createBiquadFilter();ct.type=pe,ct.frequency.value=Oe,ct.Q.value=nt;const zt=ut.createGain();zt.gain.setValueAtTime(1e-4,st),zt.gain.exponentialRampToValueAtTime(ye,st+et),zt.gain.exponentialRampToValueAtTime(1e-4,st+$),Lt.connect(ct).connect(zt).connect(ut.destination),Lt.start(st,a()*1.5),Lt.stop(st+$+.05)}const d=($,pe,Oe=400)=>Math.max(.12,Math.min(1,1-Math.hypot($-n.pos.x,pe-n.pos.z)/Oe)),p=($,pe,Oe)=>(pe.position.y=Oe,$.add(pe),pe),x=($,pe,Oe)=>s.towers.every(ye=>Math.hypot($-ye.grp.position.x-ye.ox,pe-ye.grp.position.z-ye.oz)>ye.R+Oe);let v={};try{v=JSON.parse(localStorage.getItem(yp)||"{}")}catch{v={}}const m=document.createElement("div");m.id="bnBadge",m.innerHTML="<i></i><div><em>Thành tích mới</em><b></b><span></span></div>",document.body.appendChild(m);const g=[];let M=0,_=!1;function L($){if(!(v[$]&&l!==$)){v[$]=Date.now();try{localStorage.setItem(yp,JSON.stringify(v))}catch{}g.push($)}}function A($){const[pe,Oe,ye]=Q2[$];m.querySelector("i").textContent=pe,m.querySelector("b").textContent=Oe,m.querySelector("span").textContent=ye,m.classList.remove("in"),m.offsetWidth,m.classList.add("in"),_=!0,M=0,[784,988,1175,1568].forEach((Xe,nt)=>f(Xe,Xe,.5,"triangle",.05,nt*.09))}const w=5e3,T=new Float32Array(w*3),b=new Float32Array(w*3),y=new Float32Array(w),P=new Float32Array(w),I=new Float32Array(w*3),z=new Float32Array(w),H=new Float32Array(w),O=new Float32Array(w),U=new Float32Array(w);let G=0;const k=new Gt;k.setAttribute("position",new Ft(T,3).setUsage(Un)),k.setAttribute("aCol",new Ft(b,3).setUsage(Un)),k.setAttribute("aA",new Ft(y,1).setUsage(Un)),k.setAttribute("aS",new Ft(P,1).setUsage(Un));const ee=new $t({uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec3 aCol; attribute float aA, aS; uniform float uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aS * uScale / max(-mv.z, 1.), 0., 48.); vC = aCol; vA = aA; }`,fragmentShader:`varying vec3 vC; varying float vA;
      void main(){ vec2 q = gl_PointCoord - .5; float d2 = dot(q, q) * 4.; float a = exp(-d2 * 3.) * vA; if (a < .01) discard;
        gl_FragColor = vec4(vC * (1. + 2.5 * exp(-d2 * 14.)), a); }`}),V=new So(k,ee);V.frustumCulled=!1,V.renderOrder=4,e.add(V);function J($,pe,Oe,ye,Xe,nt,et,Ze,ut,st=.985,Lt=6){const ct=G;G=(G+1)%w,T[ct*3]=$,T[ct*3+1]=pe,T[ct*3+2]=Oe,I[ct*3]=ye,I[ct*3+1]=Xe,I[ct*3+2]=nt,z[ct]=0,H[ct]=et,P[ct]=Ze,b[ct*3]=ut.r,b[ct*3+1]=ut.g,b[ct*3+2]=ut.b,O[ct]=st,U[ct]=Lt}function fe($){for(let pe=0;pe<w;pe++){if(z[pe]>=H[pe]){y[pe]=0;continue}z[pe]+=$;const Oe=z[pe]/H[pe],ye=Math.pow(O[pe],$*60);I[pe*3]*=ye,I[pe*3+1]=I[pe*3+1]*ye-U[pe]*$,I[pe*3+2]*=ye,T[pe*3]+=I[pe*3]*$,T[pe*3+1]+=I[pe*3+1]*$,T[pe*3+2]+=I[pe*3+2]*$,y[pe]=(1-Oe)*(Oe>.6?.65+.35*Math.sin(z[pe]*38+pe):1)}k.attributes.position.needsUpdate=k.attributes.aA.needsUpdate=k.attributes.aS.needsUpdate=k.attributes.aCol.needsUpdate=!0,ee.uniforms.uScale.value=s.renderer.domElement.height/(2*Math.tan(xi.degToRad(s.camera.fov/2)))}function W(){const $=new Sn(1,28,16),pe=$.attributes.position,Oe=[],ye=new Ae(5664906),Xe=new Ae(13489886),nt=new Ae;for(let et=0;et<pe.count;et++){let Ze=pe.getX(et),ut=pe.getY(et),st=pe.getZ(et);const Lt=Ze<0?1-.8*Math.pow(-Ze,1.25):1-.3*Ze*Ze;let ct=1.2;Ze>.8&&(ct=1.2+(Ze-.8)*.9,ut*=.6,st*=.6),ut*=.36*Lt,st*=.32*Lt,Ze*=ct,pe.setXYZ(et,Ze,ut+(Ze>.85?-.05:0),st),nt.copy(Xe).lerp(ye,xi.smoothstep(ut,-.12,.06)),Oe.push(nt.r,nt.g,nt.b)}return $.setAttribute("color",new xt(Oe,3)),$.computeVertexNormals(),$}const F=new He({vertexColors:!0,roughness:.22,metalness:.05,emissive:1713712,emissiveIntensity:.4}),Q=new He({color:6980246,roughness:.3,side:vn}),oe=W(),X=new Ss;X.moveTo(-.28,0),X.quadraticCurveTo(-.2,.32,-.42,.46),X.quadraticCurveTo(.02,.2,.2,0),X.lineTo(-.28,0);const ie=new fo(X,{depth:.05,bevelEnabled:!1});ie.translate(0,0,-.025);const Te=new Ss;Te.moveTo(0,0),Te.quadraticCurveTo(-.25,.42,-.42,.5),Te.quadraticCurveTo(-.22,.1,-.3,0),Te.quadraticCurveTo(-.22,-.1,-.42,-.5),Te.quadraticCurveTo(-.25,-.42,0,0);const ze=new xa(Te);ze.rotateX(Math.PI/2);const lt=[];for(let $=0;$<6;$++){const pe=new bt,Oe=new me(oe,F);pe.add(Oe);const ye=new me(ie,Q);ye.position.set(-.05,.28,0),pe.add(ye);const Xe=new me(ze,Q);Xe.position.set(-1.12,0,0),pe.add(Xe);for(const et of[-1,1]){const Ze=new me(ie,Q);Ze.scale.setScalar(.55),Ze.position.set(.35,-.16,.2*et),Ze.rotation.set(et*1.2,0,-.5),pe.add(Ze)}pe.traverse(et=>{et.isMesh&&(et.castShadow=!0)});const nt=.95+a()*.3;pe.scale.setScalar(nt*2.3),pe.visible=!1,e.add(pe),lt.push({g:pe,fl:Xe,side:$%2?1:-1,ahead:4+$*4.2+a()*2,lat:9+a()*6,per:2.3,ph:$%3*.22+a()*.1,H:4+a()*1.5,wasUp:!1})}const le={on:!1,t:0,life:26,next:75+a()*40};function be(){le.on=!0,le.t=0;for(const $ of lt)$.g.visible=!0;s.toast("Cá heo! Cả đàn đang nhảy theo mũi tàu.","good"),L("caheo"),f(2600,4200,.2,"sine",.025),f(3e3,4800,.18,"sine",.02,.3)}function N($){if(!le.on){le.next-=$,le.next<0&&i.started&&!i.over&&n.v>6&&!r.foes.some(Ze=>!Ze.dead&&Ze.d<450)&&x(n.pos.x+s.fwd.x*40,n.pos.z+s.fwd.z*40,40)&&(be(),le.next=220+a()*120);return}le.t+=$;const pe=s.fwd.x,Oe=s.fwd.z,ye=Oe,Xe=-pe,nt=Math.min(1,le.t/3),et=Math.max(0,(le.t-(le.life-4))/4);for(const Ze of lt){const ut=(c+Ze.ph)%Ze.per/Ze.per,st=ut<.55&&et<.5,Lt=ut/.55,ct=Ze.side*(Ze.lat+(1-nt)*30+et*40),zt=Ze.ahead+Math.sin(c*.7+Ze.ph)*1.5,fn=n.pos.x+pe*zt+ye*ct,Ln=n.pos.z+Oe*zt+Xe*ct,Nt=o(fn,Ln),nn=st?Nt+Ze.H*Math.sin(Math.PI*Lt)-.2:Nt-.9-et*3;if(Ze.g.position.set(fn,nn,Ln),Ze.g.rotation.set(0,n.head+Ze.side*.55+Math.sin(c*1.3+Ze.ph)*.06,st?Math.cos(Math.PI*Lt)*.7:0,"YXZ"),Ze.fl.rotation.z=Math.sin(c*9+Ze.ph)*.25,st!==Ze.wasUp){Ze.wasUp=st;for(let dn=0;dn<22;dn++)s.emitW(fn+(a()-.5)*1.6,Nt,Ln+(a()-.5)*1.6,(a()-.5)*3+pe*n.v,3+a()*4,(a()-.5)*3+Oe*n.v,1+a()*.6,.8+a()*.7);a()<.6&&u(.35,"bandpass",1300+a()*500,.1*d(fn,Ln,150),0,.7),st&&a()<.25&&f(2400+a()*600,4200,.16,"sine",.02)}}if(le.t>le.life){le.on=!1;for(const Ze of lt)Ze.g.visible=!1}}function Be(){const $=new bt,pe=new He({color:4860953,roughness:.85}),Oe=new He({color:2299405,roughness:.9}),ye=new Ss;ye.moveTo(-11,2.9),ye.quadraticCurveTo(-10,.2,-7,-1.1),ye.lineTo(8,-1.1),ye.quadraticCurveTo(10.6,-.4,11.4,2.2),ye.lineTo(10,1.2),ye.quadraticCurveTo(0,.8,-9.6,1.7),ye.lineTo(-11,2.9);const Xe=new fo(ye,{depth:5.4,bevelEnabled:!0,bevelSize:.2,bevelThickness:.2,bevelSegments:2,steps:1,curveSegments:10});Xe.translate(0,0,-2.7);const nt=Xe.attributes.position;for(let Nt=0;Nt<nt.count;Nt++){const nn=nt.getX(Nt);nt.setZ(Nt,nt.getZ(Nt)*(1-.62*Math.pow(Math.min(1,Math.abs(nn)/11.4),2.2)))}Xe.computeVertexNormals();const et=new me(Xe,pe);$.add(et);const Ze=new me(new en(5,1.7,3.4),Oe);Ze.position.set(-6.2,2.2,0),$.add(Ze);const ut=new me(new En(1.9,1.9,5.4,12,1,!1,0,Math.PI),new He({color:8084018,roughness:.95}));ut.rotation.z=Math.PI/2,ut.scale.set(.45,1,1),ut.position.set(-6.2,3.05,0),$.add(ut);const st=new He({color:10175522,roughness:.92,side:vn,emissive:5904904,emissiveIntensity:.35}),Lt=new He({color:2824976,roughness:.9}),ct=[];for(const[Nt,nn,dn]of[[2,15,8.4],[7.4,11.5,6.2],[-4.2,9.5,5.2]]){const Is=new me(new En(.11,.16,nn+2,8),Lt);Is.position.set(Nt,1+(nn+2)/2,0),$.add(Is);const Hn=new Ss;Hn.moveTo(0,0),Hn.lineTo(dn*.95,0),Hn.quadraticCurveTo(dn*1.12,nn*.45,dn*.88,nn*.85),Hn.lineTo(dn*.42,nn),Hn.lineTo(0,nn*.92),Hn.lineTo(0,0);const C=new xa(Hn,12);C.translate(-dn*.72,0,0);const K=new bt;K.position.set(Nt,2.2,0),$.add(K);const ae=new me(C,st);K.add(ae);for(let re=0;re<=6;re++){const Z=nn*re/6.6,Le=dn*(re<4?1:1-(re-3)*.17),ke=new me(new en(Le,.09,.09),Lt);ke.position.set(-dn*.72+Le/2,Z,.06),K.add(ke)}K.rotation.y=.32,ct.push(K)}const zt=new bt;zt.position.set(-9.4,2.4,.6),$.add(zt),p(zt,new me(new ss(.22,.6,4,8),new He({color:3885658,roughness:.9})),.5);const fn=new me(new wr(.5,.32,16),new He({color:14205066,roughness:.8}));fn.position.y=1.18,zt.add(fn);const Ln=new me(new Sn(.28,12,8),new He({color:16726554,emissive:16723984,emissiveIntensity:2.2}));return Ln.position.set(-10.6,3.7,0),$.add(Ln),$.traverse(Nt=>{Nt.isMesh&&(Nt.castShadow=!0,Nt.receiveShadow=!0)}),$.visible=!1,e.add($),{g:$,sails:ct}}const _e=Be(),Se={on:!1,x:0,z:0,h:0,v:2.6,met:!1,next:50+a()*30};function Pe($=300,pe=!1){for(let Oe=0;Oe<8;Oe++){const ye=a()<.5?1:-1,Xe=n.head+ye*(.14+a()*.18),nt=n.pos.x+Math.cos(Xe)*$,et=n.pos.z-Math.sin(Xe)*$,Ze=n.head-ye*Math.PI/2;if([0,60,120,180].every(st=>x(nt+Math.cos(Ze)*st,et-Math.sin(Ze)*st,25))||pe)return Object.assign(Se,{on:!0,x:nt,z:et,h:Ze,met:!1}),_e.g.visible=!0,!0}return!1}function Je($){if(!Se.on){Se.next-=$;const ye=s.buoi(),Xe=ye==="chieu"||ye==="hoanghon"||ye==="binhminh";Se.next<0&&i.started&&((Xe||a()<.3)&&Pe()?Se.next=320+a()*120:Se.next=40);return}Se.x+=Math.cos(Se.h)*Se.v*$,Se.z-=Math.sin(Se.h)*Se.v*$;const pe=o(Se.x,Se.z);_e.g.position.set(Se.x,pe-.15,Se.z),_e.g.rotation.set(Math.sin(c*.8)*.035,Se.h,Math.sin(c*.6+1)*.025,"YXZ"),_e.sails.forEach((ye,Xe)=>{ye.rotation.y=.32+Math.sin(c*.5+Xe)*.04});const Oe=Math.hypot(Se.x-n.pos.x,Se.z-n.pos.z);if(!Se.met&&Oe<140){Se.met=!0,s.toast("Thuyền buồm nâu trôi ngang — dáng xưa của vịnh Hạ Long.","info"),L("buom");const ye=[[587,.5],[659,.35],[784,.7],[880,.4],[784,.4],[659,.6],[587,.9],[523,.5],[587,1.2]];let Xe=.1;for(const[nt,et]of ye)f(nt,nt,et*1.1,"sine",.055,Xe,7),u(et,"highpass",5e3,.006,Xe,.5,.05),Xe+=et}Oe>1100&&(Se.on=!1,_e.g.visible=!1)}function qe(){const $=new bt,pe=new He({color:15920870,roughness:.5}),Oe=new He({color:2047339,roughness:.5}),ye=new He({color:1384492,roughness:.15,metalness:.6}),Xe=new He({color:9329457,roughness:.75}),nt=new me(new en(24,2.2,6.4),pe);nt.position.y=.4,$.add(nt);const et=new me(new En(3.2,3.2,2.2,3,1),pe);et.rotation.y=Math.PI/6,et.scale.set(1.3,1,1),et.position.set(12,.4,0),$.add(et);const Ze=new me(new en(24.2,.35,6.5),Oe);Ze.position.y=.1,$.add(Ze);const ut=new me(new en(18,2.4,5.6),pe);ut.position.set(-1.5,2.7,0),$.add(ut);const st=new me(new en(18.1,1,5.7),ye);st.position.set(-1.5,2.9,0),$.add(st);const Lt=new me(new en(18.6,.2,6),Xe);Lt.position.set(-1.5,4,0),$.add(Lt);const ct=new me(new en(12,.18,6.1),new He({color:12010284,roughness:.7}));ct.position.set(-4,6.6,0),$.add(ct);for(const Nt of[-9.6,-4,1.6])for(const nn of[-2.8,2.8]){const dn=new me(new En(.07,.07,2.5,6),Xe);dn.position.set(Nt,5.3,nn),$.add(dn)}for(const Nt of[-3,3]){const nn=new me(new en(18.6,.06,.06),pe);nn.position.set(-1.5,4.9,Nt),$.add(nn)}const zt=[16734810,16763210,5227511,8315018,16777215,16747224,16752704],fn=new He({color:14726284,roughness:.8}),Ln=[];for(let Nt=0;Nt<12;Nt++){const nn=new bt,dn=Nt%2?1:-1;nn.position.set(-9.5+(Nt>>1)*3.1+a()*.6,4.1,dn*(2.3+a()*.3)),$.add(nn);const Is=new He({color:zt[Nt%zt.length],roughness:.8});p(nn,new me(new ss(.22,.55,4,8),Is),.55),p(nn,new me(new Sn(.17,10,8),fn),1.2);const Hn=new bt;Hn.position.set(0,.95,dn*.24),nn.add(Hn),p(Hn,new me(new en(.09,.62,.09),fn),.3),Ln.push({p:nn,arm:Hn,ph:a()*6,side:dn})}return $.traverse(Nt=>{Nt.isMesh&&(Nt.castShadow=!0,Nt.receiveShadow=!0)}),$.visible=!1,e.add($),{g:$,people:Ln}}const D=qe(),E={on:!1,x:0,z:0,h:0,v:4,honked:!1,cheer:0,next:120+a()*60,seen:!1};function te($=320,pe=!1){for(let Oe=0;Oe<8;Oe++){const Xe=Math.sin(n.head),nt=Math.cos(n.head),et=1*(30+a()*14),Ze=n.pos.x+s.fwd.x*$-Xe*et,ut=n.pos.z+s.fwd.z*$-nt*et,st=n.head+Math.PI;if([0,100,200,300].every(ct=>x(Ze+Math.cos(st)*ct,ut-Math.sin(st)*ct,30))||pe)return Object.assign(E,{on:!0,x:Ze,z:ut,h:st,honked:!1,cheer:0,seen:!1}),D.g.visible=!0,!0}return!1}function de(){for(let $=0;$<5;$++)u(1.6+a(),"bandpass",700+a()*900,.07,$*.22,1.2,.25);for(let $=0;$<7;$++){const pe=420+a()*300;f(pe,pe*1.8,.45,"triangle",.025,.1+a()*1.4,12)}for(let $=0;$<34;$++)u(.05,"highpass",1800+a()*1500,.08,.15+a()*2.2,.6,.002)}function xe($){if(!E.on){E.next-=$,E.next<0&&i.started&&!i.over&&!r.foes.some(Xe=>!Xe.dead&&Xe.d<500)&&(te()?E.next=300+a()*120:E.next=30);return}E.x+=Math.cos(E.h)*E.v*$,E.z-=Math.sin(E.h)*E.v*$;const pe=o(E.x,E.z),Oe=Math.hypot(E.x-n.pos.x,E.z-n.pos.z);D.g.position.set(E.x,pe-.3,E.z),D.g.rotation.set(Math.sin(c*.7)*.02,E.h,Math.sin(c*.5)*.015,"YXZ"),E.cheer=Math.max(0,E.cheer-$);const ye=E.cheer>0;for(const Xe of D.people)Xe.arm.rotation.x=Xe.side*(Oe<220||ye?.35+Math.sin(c*(ye?14:6)+Xe.ph)*.45:2.9),Xe.p.position.y=4.1+(ye?Math.abs(Math.sin(c*9+Xe.ph))*.35:0);if(ye&&a()<$*30){const Xe=[16730698,16766282,5227511,8315018,16747224].map(nt=>new Ae(nt));for(let nt=0;nt<6;nt++)J(E.x+(a()-.5)*14,pe+5.5,E.z+(a()-.5)*5,(a()-.5)*4,5+a()*4,(a()-.5)*4,2.6,.32,Xe[nt%5],.95,3.5)}Oe>1200&&(E.on=!1,D.g.visible=!1)}function ue(){!E.on||E.honked||Math.hypot(E.x-n.pos.x,E.z-n.pos.z)>170||(E.honked=!0,E.cheer=5,setTimeout(de,500),i.score+=100,r.me.items.rep+=1,s.toast("Du khách hò reo chào tàu Hải quan! +100 điểm, +1 bộ sửa chữa","good"),L("dulich"))}const Ve=new bt;Ve.position.set(-9.3,1.45,0),Ve.visible=!1,t.add(Ve);const Ne=new me(new En(.06,.08,8,8),new He({color:14278114,metalness:.7,roughness:.3}));Ne.position.y=4,Ve.add(Ne);const Ue=new Cs(3.6,2.4,24,10);Ue.translate(-1.8,-1.2,0);const _t=Ue.attributes.position.array.slice(),we=(()=>{const $=document.createElement("canvas");$.width=360,$.height=240;const pe=$.getContext("2d");pe.fillStyle="#da251d",pe.fillRect(0,0,360,240),pe.fillStyle="#ffde00",pe.beginPath();for(let ye=0;ye<10;ye++){const Xe=-Math.PI/2+ye*Math.PI/5,nt=ye%2?31:80;pe.lineTo(180+Math.cos(Xe)*nt,126+Math.sin(Xe)*nt)}pe.fill();const Oe=new xn($);return Oe.colorSpace=qt,Oe})(),Ke=new me(Ue,new He({map:we,side:vn,roughness:.65,emissive:16777215,emissiveMap:we,emissiveIntensity:.25}));Ke.castShadow=!0,Ve.add(Ke);const Ge={on:!1,t:0,next:0,rockets:[],flagT:0,n:0};let dt=null,Ie={phaohoa:!1};const Mt=[16726832,16766282,16777215,16738874,16770688].map($=>new Ae($).multiplyScalar(1.6));function mt(){Ge.on=!0,Ge.t=0,Ge.next=0,Ge.n=0,Ve.visible=!0,Ge.flagT=0,s.toast("Pháo hoa rực sáng trên vịnh — cờ đỏ sao vàng tung bay!","good"),L("phaohoa")}const Dt=new R;function Y(){const $=s.camera,pe=$.getWorldDirection(Dt),Oe=Math.atan2(-pe.z,pe.x)+(a()-.5)*.38,ye=120+a()*100,Xe=$.position.x+Math.cos(Oe)*ye,nt=$.position.z-Math.sin(Oe)*ye;Ge.rockets.push({x:Xe,y:2,z:nt,vy:30+a()*9,t:0,burst:1.15+a()*.4,col:Mt[a()*Mt.length|0],col2:Mt[a()*Mt.length|0]}),f(500,1500,1.1,"sine",.018*d(Xe,nt,300))}function Fe($){const pe=s.isMobile?140:220,Oe=20+a()*8,ye=a()<.3;for(let et=0;et<pe;et++){let Ze,ut,st;if(ye){const ct=et/pe*Math.PI*2;Ze=Math.cos(ct),ut=Math.sin(ct)*.3,st=Math.sin(ct)}else{const ct=a()*2-1,zt=a()*Math.PI*2,fn=Math.sqrt(1-ct*ct);Ze=fn*Math.cos(zt),ut=ct,st=fn*Math.sin(zt)}const Lt=Oe*(.85+a()*.3);J($.x,$.y,$.z,Ze*Lt,ut*Lt,st*Lt,1.8+a()*.9,1.5,et%3?$.col:$.col2,.955,7)}const Xe=Math.hypot($.x-n.pos.x,$.z-n.pos.z)/340,nt=d($.x,$.z,500);u(1.4,"lowpass",260,.32*nt,Xe,.7,.01);for(let et=0;et<14;et++)u(.03,"highpass",4500,.05*nt,Xe+.4+a()*1.2,.5,.002)}function ce($){if(dt)dt.dead&&!Ie.phaohoa&&(Ie.phaohoa=!0,setTimeout(mt,1800));else{const Oe=r.foes.find(ye=>ye.type==="me"&&!ye.dead);Oe&&(dt=Oe)}if(Ve.visible){Ge.flagT+=$;const Oe=Math.min(1,Ge.flagT/3.2),ye=Oe*Oe*(3-2*Oe);Ke.position.y=2.6+ye*5.3;const Xe=Ue.attributes.position,nt=.6+Math.min(1,Math.abs(n.v)/12);for(let et=0;et<Xe.count;et++){const Ze=_t[et*3],ut=_t[et*3+1],st=-Ze;Xe.setZ(et,Math.sin(st*1.9-c*7.5*nt)*.2*st*.5+Math.sin(st*3.1-c*11+ut)*.05*st),Xe.setY(et,ut-st*st*.012)}Xe.needsUpdate=!0,Ue.computeVertexNormals()}if(!Ge.on)return;Ge.t+=$,Ge.next-=$;const pe=l==="phaohoa"?60:20;Ge.next<0&&Ge.t<pe&&(Y(),a()<.4&&Y(),Ge.next=.45+a()*.6);for(let Oe=Ge.rockets.length-1;Oe>=0;Oe--){const ye=Ge.rockets[Oe];ye.t+=$,ye.vy-=9*$,ye.y+=ye.vy*$,J(ye.x+(a()-.5)*.3,ye.y,ye.z+(a()-.5)*.3,0,-2,0,.5,.7,Mt[1],.95,2),ye.t>ye.burst&&(Fe(ye),Ge.rockets.splice(Oe,1))}Ge.t>pe+3&&!Ge.rockets.length&&(Ge.on=!1)}function Me(){i.started&&(s.gaChoi&&!v.gachoi&&Math.hypot(n.pos.x-s.gaChoi.position.x,n.pos.z-s.gaChoi.position.z)<250&&L("gachoi"),!v.diet10&&r.me.kills>=10&&L("diet10"))}function Ye($){$==="caheo"?be():$==="buom"?(Pe(110,!0),Se.v=3.2):$==="dulich"?te(150,!0):$==="phaohoa"&&mt()}let We=!l;return{onHorn:ue,trigger:Ye,snap:()=>({test:l,caheo:le.on,buom:Se.on,dulich:E.on,phaohoa:Ge.on,co:Ve.visible,huyhieu:_?m.querySelector("b").textContent:"",chao:E.honked,tauDL:E.on?[Math.round(E.x-n.pos.x),Math.round(E.z-n.pos.z),D.g.visible]:null,ca:lt[0].g.visible?lt.map($=>[Math.round($.g.position.x-n.pos.x),Math.round($.g.position.y*10)/10,Math.round($.g.position.z-n.pos.z)]).slice(0,2):[]}),update($,pe){c=pe,!We&&i.started&&c>1.5&&(We=!0,Ye(l)),N($),Je($),xe($),ce($),Me(),fe($),!_&&g.length&&A(g.shift()),_&&(M+=$,M>(l?12:3.4)&&(m.classList.remove("in"),_=!1))}}}const gl=[[0,.8],[.035,.58],[.09,.66],[.2,.93],[.33,1],[.46,.9],[.58,.7],[.68,.57],[.76,.6],[.84,.63],[.91,.53],[.96,.36],[.99,.14],[1,0]],tS=s=>{for(let e=1;e<gl.length;e++)if(s<=gl[e][0]){const[t,n]=gl[e-1],[i,r]=gl[e],o=(s-t)/(i-t),a=o*o*(3-2*o);return n+(r-n)*a}return 0};function nS(s){const{ROCK_MAT:e,TREE_GEO:t,TREE_MAT:n,fbm3:i,hash3:r,smooth:o,isMobile:a}=s,l=new bt;function c(u,d,p,x){const v=a?56:104,m=a?50:96,g=new En(1,1,1,v,m,!1);g.translate(0,.5,0);const M=g.attributes.position,_=new Float32Array(M.count);for(let G=0;G<M.count;G++){const k=M.getX(G),ee=Math.min(1,Math.max(0,M.getY(G))),V=M.getZ(G),J=Math.atan2(V,k),fe=Math.cos(J),W=Math.sin(J),F=Math.hypot(k,V),Q=i(fe*1.7+p,ee*3,W*1.7)-.47,oe=1-Math.abs(2*i(fe*8+p,ee*1.6,W*8)-1),X=i(fe*6+p,ee*14,W*6)-.47;let ie=tS(ee);ie+=.46*Math.exp(-Math.pow((ee-.83)/.032,2))*Math.pow(Math.max(0,fe),10),ie+=.1*Math.exp(-Math.pow((ee-.3)/.12,2))*Math.max(0,fe),ie+=.2*Math.exp(-Math.pow((ee-.6)/.08,2))*Math.pow(Math.max(0,-fe),3),ie+=.06*o(.9,.97,ee)*(1-o(.97,1,ee))*Math.abs(Math.sin(fe*9))*(1-Math.abs(W));const Te=1-.16*Math.exp(-Math.pow((ee-.03)/.025,2)),ze=Math.max(0,ie*Te*(1+Q*.32+(oe-.7)*.2+X*.09))*F,lt=x*Math.pow(o(.3,1,ee),1.25);M.setXYZ(G,(fe*ze+lt)*d,ee*u*(1+.04*Q),W*ze*.74*d),_[G]=ee}g.computeVertexNormals();const L=g.attributes.normal,A=[],w=[],T=new Ae(14866104),b=new Ae(10392186),y=new Ae(4012593),P=new Ae(4871732),I=new Ae(6064694),z=new Ae(2837023);for(let G=0;G<M.count;G++){const k=M.getX(G),ee=_[G],V=M.getZ(G),J=T.clone().lerp(b,i(k*.4,ee*9+p,V*.4)*.95);ee<.07&&J.lerp(ee<.025?P:y,1-ee/.07);const fe=xi.clamp((L.getY(G)-.3)*2.4+(i(k*.35+p,ee*5,V*.35)-.5)*3,0,1)*o(.5,.7,ee);J.lerp(I.clone().lerp(z,i(k*.5,ee*7,V*.5+p)),fe*.9),A.push(J.r,J.g,J.b),fe>.45&&r(k*3.1+p,ee*41,V*2.7)<.08&&w.push(G)}g.setAttribute("color",new xt(A,3));const H=new me(g,e);H.castShadow=H.receiveShadow=!0;const O=new bt;O.add(H);const U=Math.min(w.length,a?26:48);if(U){const G=new yo(t,n,U),k=new gt,ee=new Li,V=new R(0,1,0),J=new R,fe=new R,W=new Ae;for(let F=0;F<U;F++){const Q=w[Math.floor(r(F*1.3,p,7.7)*w.length)];J.set(L.getX(Q),L.getY(Q),L.getZ(Q)),ee.setFromUnitVectors(V,J.lerp(V,.6).normalize());const oe=.7+Math.pow(r(F,p,2.2),2)*1.3;fe.set(oe*(1+.5*r(F,1,p)),oe*.9,oe*(1+.5*r(F,2,p))),k.compose(new R(M.getX(Q),M.getY(Q)+oe*.3,M.getZ(Q)),ee,fe),G.setMatrixAt(F,k),G.setColorAt(F,W.setHex(4024874).lerp(new Ae(1915415),r(F,p,5.5)).lerp(new Ae(8034882),r(p,F,1.1)*.4))}G.castShadow=!0,O.add(G)}return O}const h=c(42,8,3.7,.36);h.position.set(0,-1.5,-10.5),h.rotation.y=-Math.PI/2,l.add(h);const f=c(33,6.5,8.3,.36);return f.position.set(0,-1.5,9),f.rotation.y=Math.PI/2,l.add(f),l.userData.model="ga-choi",{grp:l,cols:[{ox:0,oz:-10.5,R:7.4},{ox:0,oz:9,R:6}]}}await Promise.race([Promise.all(['900 40px "Be Vietnam Pro"','800 40px "Be Vietnam Pro"'].map(s=>document.fonts.load(s))),new Promise(s=>setTimeout(s,2500))]).catch(()=>{});const qn=matchMedia("(pointer: coarse)").matches,yt=s=>document.getElementById(s),_n=new AM({antialias:!1,powerPreference:"high-performance"});_n.setPixelRatio(Math.min(devicePixelRatio,qn?1.5:1.75));_n.setSize(innerWidth,innerHeight);_n.toneMapping=Du;_n.toneMappingExposure=.6;_n.shadowMap.enabled=!0;_n.shadowMap.type=Vp;document.body.prepend(_n.domElement);const an=new T0;an.fog=new Yu(12766678,5e-4);const K0=()=>innerWidth<innerHeight?62:42,kt=new ei(K0(),innerWidth/innerHeight,.3,2e4);kt.position.set(-20,9,25);const df=s=>{let e=s;return()=>(e=e*16807%2147483647)/2147483647};let Ht=df(12345);const ht=df(4242),Yn=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},ts=new lc;ts.scale.setScalar(1e4);an.add(ts);const mr=ts.material.uniforms;mr.mieDirectionalG.value=.8;mr.skyGain={value:.3};ts.material.fragmentShader=`uniform float skyGain;
`+ts.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * skyGain, 1.0 );");const qi=new H0(16777215,3);qi.castShadow=!0;qi.shadow.mapSize.set(2048,2048);Object.assign(qi.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:200});qi.shadow.bias=-3e-4;qi.shadow.normalBias=.025;an.add(qi,qi.target);const pf=new Ay(12572415,1915460,.4);an.add(pf);const iS=[[18,52,.11],[38,33,.1],[-12,22,.09],[62,14.5,.08],[4,9.8,.08],[-42,6.6,.07],[82,4.4,.06],[26,3,.05]],Z0=iS.map(([s,e,t])=>{const n=xi.degToRad(s);return new Vt(Math.cos(n),Math.sin(n),2*Math.PI/e,t)});function ri(s,e,t,n){let i=0;for(const r of Z0){const o=r.z,a=r.w*n/o;i+=a*Math.sin(o*(r.x*s+r.y*e)-Math.sqrt(9.8*o)*t)}return i}function sS(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),i=[];for(let p=0;p<70;p++){let x=Math.round((Ht()*2-1)*26),v=Math.round((Ht()*2-1)*26);!x&&!v&&(x=1),i.push([x,v,1/Math.pow(Math.hypot(x,v),1.3),Ht()*6.283])}const r=new Float32Array(256*256);for(let p=0;p<256;p++)for(let x=0;x<256;x++){let v=0;for(const m of i)v+=m[2]*Math.sin(6.2832*(m[0]*x+m[1]*p)/256+m[3]);r[p*256+x]=v}const o=2.2;for(let p=0;p<256;p++)for(let x=0;x<256;x++){const v=r[p*256+(x+1)%256]-r[p*256+(x-1+256)%256],m=r[(p+1)%256*256+x]-r[(p-1+256)%256*256+x];let g=-v*o,M=-m*o,_=1;const L=Math.hypot(g,M,_),A=(p*256+x)*4;n.data[A]=(g/L*.5+.5)*255,n.data[A+1]=(M/L*.5+.5)*255,n.data[A+2]=(_/L*.5+.5)*255,n.data[A+3]=255}t.putImageData(n,0,0);const a=new xn(e);a.wrapS=a.wrapT=kn;let l=1e9,c=-1e9;for(const p of r)l=Math.min(l,p),c=Math.max(c,p);const h=document.createElement("canvas");h.width=h.height=256;const f=h.getContext("2d"),u=f.createImageData(256,256);for(let p=0;p<256*256;p++){const x=(r[p]-l)/(c-l)*255;u.data.set([x,x,x,255],p*4)}f.putImageData(u,0,0);const d=new xn(h);return d.wrapS=d.wrapT=kn,{normal:a,height:d}}const Sp=sS();function rS(){const s=qn?192:256,e=[];for(let r=.35;r<40;r+=qn?.45:.35)e.push(r);for(let r=40;r<1e4;r*=1.05)e.push(r);const t=[0,0,0],n=[];for(const r of e)for(let o=0;o<s;o++){const a=o/s*Math.PI*2;t.push(Math.cos(a)*r,0,Math.sin(a)*r)}for(let r=0;r<s;r++)n.push(0,1+(r+1)%s,1+r);for(let r=0;r<e.length-1;r++)for(let o=0;o<s;o++){const a=1+r*s+o,l=1+r*s+(o+1)%s,c=a+s,h=l+s;n.push(a,l,c,l,h,c)}const i=new Gt;return i.setAttribute("position",new xt(t,3)),i.setIndex(n),i}const Nl=48,Ks=new $t({uniforms:{uTime:{value:0},uAmp:{value:.45},uW:{value:Z0},uEnv:{value:null},uNorm:{value:Sp.normal},uFoamTex:{value:Sp.height},uSunDir:{value:new R(0,1,0)},uSunCol:{value:new Ae},uDeep:{value:new Ae},uFogC:{value:new Ae},uFogD:{value:0},uSSS:{value:new Ae},uFoamCol:{value:new Ae},uCrest:{value:.2},uBoat:{value:new ve},uFwd:{value:new ve(1,0)},uSpeed:{value:0},uTrail:{value:Array.from({length:Nl},()=>new Vt)},uTrailN:{value:0},uSpotPos:{value:new R},uSpotDir:{value:new R(1,0,0)},uSpotI:{value:0}},vertexShader:`
    uniform vec4 uW[8]; uniform float uTime, uAmp;
    varying vec3 vP, vN; varying float vCrest;
    void main(){
      vec4 wp = modelMatrix * vec4(position, 1.);
      vec2 xz = wp.xz; float dist = length(xz - cameraPosition.xz);
      vec3 P = vec3(xz.x, 0., xz.y); vec3 N = vec3(0., 1., 0.); float cr = 0.;
      for (int i = 0; i < 8; i++) {
        vec4 w = uW[i]; float k = w.z; float lam = 6.2832 / k;
        float s = w.w * uAmp * (1. - smoothstep(lam * 25., lam * 90., dist));
        float a = s / k; float th = k * dot(w.xy, xz) - sqrt(9.8 * k) * uTime;
        float C = cos(th), S = sin(th);
        P.x += w.x * a * C; P.z += w.y * a * C; P.y += a * S;
        N.x -= w.x * s * C; N.z -= w.y * s * C; N.y -= s * S; cr += s * S;
      }
      vP = P; vN = normalize(N); vCrest = cr;
      gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
    }`,fragmentShader:`
    uniform samplerCube uEnv; uniform sampler2D uNorm, uFoamTex;
    uniform vec3 uSunDir, uSunCol, uDeep, uSSS, uFoamCol, uSpotPos, uSpotDir;
    uniform vec3 uFogC; uniform float uFogD;
    uniform float uTime, uSpotI, uCrest, uSpeed; uniform vec2 uBoat, uFwd;
    uniform vec4 uTrail[${Nl}]; uniform int uTrailN;
    varying vec3 vP, vN; varying float vCrest;
    float sq(float x){ return x * x; }
    float halfW(float x){ if (x <= 2.5) return 2.9; float s = (x - 2.5) / 8.5; return 2.9 * pow(max(0., 1. - s * s), .75); }
    // Bọt do tàu tạo ra. Vệt sau lái bám theo đường chạy đã lưu (uốn cong khi tàu cua):
    // dải trắng chân vịt + hai cánh sóng chữ V nở theo góc Kelvin ~19,5 độ (tan = 0,36).
    float wakeMask(vec2 p){
      float sp = clamp(uSpeed / 10., 0., 1.4), m = 0.;
      if (sp < 0.02) return 0.;
      vec2 d = p - uBoat;
      if (dot(d, d) < 160000.) {
        float best = 1e9, bb = 0.;
        for (int i = 0; i < ${Nl-1}; i++) {
          if (i >= uTrailN - 1) break;
          vec2 a = uTrail[i].xy, b = uTrail[i + 1].xy, ab = b - a;
          float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0., 1.);
          float dd = length(p - a - ab * t);
          if (dd < best) { best = dd; bb = mix(uTrail[i].z, uTrail[i + 1].z, t); }
        }
        float w = 2.3 + bb * 0.08;
        m = max(m, smoothstep(w, w * 0.15, best) * exp(-bb / 90.) * smoothstep(0., 3., bb + 2.));
        float zk = 2.8 + bb * 0.36;
        m = max(m, exp(-sq((best - zk) / (0.7 + bb * 0.035))) * exp(-bb / 120.) * 0.8 * smoothstep(0., 8., bb));
      }
      float lx = dot(d, uFwd), az = abs(dot(d, vec2(-uFwd.y, uFwd.x)));
      if (lx > -11.5 && lx < 10.8) { float hw = halfW(lx);
        float sd = exp(-sq((az - hw - 0.45) / (0.5 + (10.8 - lx) * 0.04)));
        m = max(m, sd * (0.45 + 0.55 * smoothstep(2., 8.5, lx)));
      }
      float bk = 10.6 - lx;
      if (bk > 0. && bk < 140.) { float zb = 0.3 + bk * 0.36; m = max(m, exp(-sq((az - zb) / (0.45 + bk * 0.03))) * exp(-bk / 70.) * 0.7 * smoothstep(0., 2., bk)); }
      return m * sp;
    }
    void main(){
      vec3 V = cameraPosition - vP; float dist = length(V); V /= dist;
      float fd = 1. - smoothstep(40., 1200., dist);
      vec2 uv = vP.xz;
      vec3 n1 = texture2D(uNorm, uv * 0.031 + vec2(uTime * 0.010, uTime * 0.006)).rgb * 2. - 1.;
      vec3 n2 = texture2D(uNorm, uv * 0.093 + vec2(-uTime * 0.017, uTime * 0.012)).rgb * 2. - 1.;
      vec3 n3 = texture2D(uNorm, uv * 0.27 + vec2(uTime * 0.03, -uTime * 0.02)).rgb * 2. - 1.;
      vec2 dn = n1.xy * 0.5 + n2.xy * 0.35 + n3.xy * 0.25 * (1. - smoothstep(10., 120., dist));
      vec3 N = normalize(vN + vec3(dn.x, 0., dn.y) * 0.5 * fd);
      N = normalize(mix(N, vec3(0., 1., 0.), smoothstep(600., 5000., dist) * 0.75));
      float NdV = clamp(dot(N, V), 0., 1.);
      float F = 0.02 + 0.98 * pow(1. - NdV, 5.);
      vec3 R = reflect(-V, N); R.y = abs(R.y);
      vec3 refl = textureCube(uEnv, R).rgb;
      vec3 L = normalize(uSunDir);
      float wrap = clamp(dot(N, L) * 0.5 + 0.5, 0., 1.);
      vec3 body = uDeep * (0.55 + 0.45 * wrap);
      float toward = pow(clamp(dot(-V, normalize(vec3(L.x, 0.001, L.z))) * 0.5 + 0.5, 0., 1.), 3.);
      vec3 sss = uSSS * toward * clamp(vCrest * 4. + 0.25, 0., 1.6) * fd;
      vec3 water = mix(body + sss, refl, F);
      float rl = max(dot(R, L), 0.);
      water += uSunCol * (pow(rl, 1400.) * 30. + pow(rl, 160.) * 0.5) * smoothstep(-0.03, 0.06, L.y);
      float fn = texture2D(uFoamTex, uv * 0.06 + vec2(uTime * 0.004)).r * 0.6 + texture2D(uFoamTex, uv * 0.21 - vec2(uTime * 0.012, 0.)).r * 0.4;
      float wm = wakeMask(vP.xz);
      float lace = texture2D(uFoamTex, uv * 0.9 + vec2(uTime * 0.03, -uTime * 0.02)).r;   // vân ren bọt tần số cao
      float foamW = clamp((wm * 1.25 + fn * 0.75 - 0.95) * 3., 0., 1.) * mix(1., smoothstep(0.25, 0.65, lace + wm * 0.35), fd);
      float foamC = clamp((vCrest - uCrest + fn * 0.12) * 8., 0., 1.) * fd * smoothstep(0.35, 0.75, lace);  // bọt đỉnh sóng thành vệt ren, không loang mảng
      float foam = max(foamW, foamC * 0.8);
      vec3 col = mix(water, max(uFoamCol * (0.7 + 0.3 * wrap), refl * 0.8), foam);
      vec3 tl = vP - uSpotPos; float dl = length(tl);
      float spl = smoothstep(0.972, 0.992, dot(tl / dl, uSpotDir)) * uSpotI / (1. + dl * dl * 0.0015);
      col += vec3(1., .92, .78) * spl * (0.06 + foam * 0.8 + F * 0.3);
      float fq = uFogD * dist; col = mix(col, uFogC, 1. - exp(-fq * fq));
      gl_FragColor = vec4(col, 1.);
    }`}),hc=new me(rS(),Ks);hc.frustumCulled=!1;an.add(hc);const uc=new $t({uniforms:{uTime:{value:0},uCover:{value:.52},uSun:{value:new R(0,1,0)},uLit:{value:new Ae},uShade:{value:new Ae}},side:zn,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
    uniform float uTime, uCover; uniform vec3 uSun, uLit, uShade; varying vec3 vD;
    float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
    float fbm(vec2 p){ float s = 0., a = .5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6); for (int i = 0; i < 6; i++) { s += a * noise(p); p = m * p; a *= .5; } return s; }
    void main(){
      vec3 d = normalize(vD);
      if (d.y < 0.004) discard;
      vec2 p = d.xz / (d.y + 0.07) * 1.1 + vec2(uTime * 0.004, uTime * 0.0025);
      float warp = fbm(p * 0.6 + 3.1);
      float n = fbm(p + warp * 0.7);
      float dens = smoothstep(uCover, uCover + 0.26, n);
      if (dens < 0.003) discard;
      float n2 = fbm(p + warp * 0.7 + normalize(uSun.xz + 1e-4) * 0.07);
      float shade = clamp(0.6 + (n - n2) * 4.5, 0., 1.);
      float mu = max(dot(d, normalize(uSun)), 0.);
      vec3 col = mix(uShade, uLit, shade) + uLit * pow(mu, 10.) * (1. - dens) * 1.8;
      gl_FragColor = vec4(col, dens * smoothstep(0.004, 0.14, d.y) * 0.97);
    }`}),Zs=new me(new Sn(4e3,48,24),uc);Zs.frustumCulled=!1;Zs.renderOrder=-2;an.add(Zs);const oS=new uu(_n),bp=new T0,yu=new _0(256,{type:gi}),aS=new v0(1,3e4,yu);let fh=null;function J0(){ts.position.set(0,0,0),Zs.position.set(0,0,0),bp.add(ts,Zs),aS.update(_n,bp),an.add(ts,Zs);const s=oS.fromCubemap(yu.texture);fh&&fh.dispose(),fh=s,an.environment=s.texture,Ks.uniforms.uEnv.value=yu.texture}const oi=-11,fc=11,Qi=fc-oi,Gl=-1.3,Q0=2.8,vi=s=>{if(s<=2.5)return 2.9-(s<-9?(-9-s)/2*.12:0);const e=(s-2.5)/(fc-2.5);return 2.9*Math.pow(Math.max(0,1-e*e),.75)},gn=s=>1.45+1.25*Math.pow((s-oi)/Qi,3.2),lS=s=>s>4?-1.15+1.45*Math.pow((s-4)/7,2):-1.15+(s<-8?.35*((-8-s)/3):0),vl=.55,Wl=(s,e,t)=>{const n=Math.max(vi(s),.03),i=gn(s),r=lS(s),o=Yn(-1,10.5,s),a=Math.min(.1+1.15*o*o,i-.3),l=n*(.9-.1*o);if(e<=vl){const h=e/vl;return[i+(a-i)*h,t*(l+(n*1.02-l)*Math.pow(1-h,1.2+1.6*o))]}const c=(e-vl)/(1-vl);return[a+(r-a)*(.82*c+.18*c*c),t*l*(1-Math.pow(c,1.12))]};function cS(s){const n=document.createElement("canvas");n.width=3072,n.height=576;const i=n.getContext("2d"),r=M=>(s>0?(M-oi)/Qi:1-(M-oi)/Qi)*3072,o=M=>(1-(M-Gl)/(Q0-Gl))*576,a=3072/Qi,l=ht,c=i.createLinearGradient(0,0,0,576);c.addColorStop(0,"#f7f8f9"),c.addColorStop(.7,"#e9edf0"),c.addColorStop(1,"#d9dfe4"),i.fillStyle=c,i.fillRect(0,0,3072,576),i.fillStyle="#8e2420",i.fillRect(0,o(-.02),3072,576),i.fillStyle="#0f2552",i.fillRect(0,o(.32),3072,o(-.02)-o(.32)),i.fillStyle="#e9edf0",i.fillRect(0,o(.36),3072,o(.32)-o(.36)),i.strokeStyle="#0f2552",i.lineWidth=10,i.beginPath();for(let M=oi;M<=fc;M+=.1){const _=r(M),L=o(gn(M)-.06);M===oi?i.moveTo(_,L):i.lineTo(_,L)}i.stroke();const h=(M,_,L)=>{const w=gn(M)-.14;i.fillStyle=L,i.beginPath(),i.moveTo(r(M),o(.36)),i.lineTo(r(M+_),o(.36)),i.lineTo(r(M+_-1.15),o(w)),i.lineTo(r(M-1.15),o(w)),i.closePath(),i.fill()};h(4.05,1.25,"#0f2552"),h(5.45,.16,"#f2b705"),h(5.75,.5,"#1c5fae");const f=r(3.6),u=o(.95),d=.34*a;i.fillStyle="#e0b43a",i.beginPath(),i.arc(f,u,d,0,7),i.fill(),i.fillStyle="#b71c1c",i.beginPath(),i.arc(f,u,d*.8,0,7),i.fill(),i.fillStyle="#ffd54a",i.beginPath();for(let M=0;M<10;M++){const _=-Math.PI/2+M*Math.PI/5,L=M%2?d*.25:d*.6;i.lineTo(f+Math.cos(_)*L,u+Math.sin(_)*L)}i.closePath(),i.fill(),i.fillStyle="rgba(20,28,40,0.85)";for(let M=-9.6;M<3;M+=2.2){const _=gn(M)-.3;i.beginPath(),i.roundRect(r(M)-.2*a,o(_+.07),.4*a,.14*a,6),i.fill()}{const M=r(9.25),_=o(gn(9.25)-.45);i.beginPath(),i.ellipse(M,_,.2*a,.15*a,0,0,7),i.fill(),i.strokeStyle="#8a96a3",i.lineWidth=7,i.stroke()}const p=i.createLinearGradient(0,o(.9),0,o(.36));p.addColorStop(0,"rgba(90,80,60,0)"),p.addColorStop(1,"rgba(90,82,60,0.22)"),i.fillStyle=p,i.fillRect(0,o(.9),3072,o(.36)-o(.9));for(let M=0;M<70;M++){const _=oi+.5+l()*(Qi-1.5),L=o(gn(_)-.12),A=(.25+l()*.9)*a,w=1+l()*2.5,T=i.createLinearGradient(0,L,0,L+A);T.addColorStop(0,`rgba(${120+l()*40|0},${70+l()*20|0},40,${(.08+l()*.14).toFixed(2)})`),T.addColorStop(1,"rgba(120,70,40,0)"),i.fillStyle=T,i.fillRect(r(_),L,w,A)}for(let M=0;M<1800;M++)i.fillStyle=`rgba(${l()<.5?"255,255,255":"40,50,60"},${(.01+l()*.02).toFixed(3)})`,i.fillRect(l()*3072,l()*576,4+l()*30,2+l()*12);const x=r(8.2),v=o(gn(8.2)-.55);i.fillStyle="#0f2552",i.font=`900 ${.3*a}px "Be Vietnam Pro", Arial, Helvetica, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText("HQ 14-01-09",x,v+2);const m=(M,_,L,A,w)=>{i.font=`bold ${A}px "Arial Black", Arial, Helvetica, sans-serif`;const T=[...M].map(y=>i.measureText(y).width+w);let b=_-T.reduce((y,P)=>y+P,0)/2;i.textAlign="left",[...M].forEach((y,P)=>{i.fillText(y,b,L),b+=T[P]})};i.fillStyle="#0f2552",m("HẢI QUAN VIỆT NAM",r(-4.6),o(1.12),.46*a,.16*a),i.fillStyle="#1c5fae",m("VIETNAM CUSTOMS",r(-4.6),o(.64),.27*a,.11*a);const g=new xn(n);return g.colorSpace=qt,g.anisotropy=_n.capabilities.getMaxAnisotropy(),g}const hS=(()=>{const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d"),i=n.createImageData(256,128),r=new Float32Array(256*128),o=[];for(let l=0;l<18;l++)o.push([Math.round((Ht()*2-1)*3)||1,Math.round((Ht()*2-1)*2),Ht()*6.28,.3+Ht()*.7]);for(let l=0;l<128;l++)for(let c=0;c<256;c++){let h=0;for(const f of o)h+=f[3]*Math.sin(6.2832*(f[0]*c/256+f[1]*l/128)+f[2]);(c<2||c>253)&&(h-=3.5),l<2&&(h-=3.5),r[l*256+c]=h}for(let l=0;l<128;l++)for(let c=0;c<256;c++){const h=r[l*256+(c+1)%256]-r[l*256+(c-1+256)%256],f=r[(l+1)%128*256+c]-r[(l-1+128)%128*256+c],u=-h*.5,d=-f*.5,p=Math.hypot(u,d,1),x=(l*256+c)*4;i.data.set([(u/p*.5+.5)*255,(d/p*.5+.5)*255,(1/p*.5+.5)*255,255],x)}n.putImageData(i,0,0);const a=new xn(t);return a.wrapS=a.wrapT=kn,a.repeat.set(6,2.2),a})(),bs=(()=>{const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d");e.fillStyle="#9a9a9a",e.fillRect(0,0,256,256);for(let n=0;n<900;n++){const i=90+Ht()*140|0;e.fillStyle=`rgba(${i},${i},${i},0.25)`,e.beginPath(),e.arc(Ht()*256,Ht()*256,2+Ht()*14,0,7),e.fill()}const t=new xn(s);return t.wrapS=t.wrapT=kn,t.repeat.set(.35,.35),t})(),Ce={frame:new He({color:2372170,roughness:.4,metalness:.3}),blue:new cn({color:15856629,roughness:.42,roughnessMap:bs,metalness:.05,clearcoat:.6,clearcoatRoughness:.16}),white:new cn({color:15659507,roughness:.5,roughnessMap:bs,clearcoat:.5,clearcoatRoughness:.2}),navy:new cn({color:858684,roughness:.35,metalness:.15,clearcoat:.7,clearcoatRoughness:.12}),deck:new He({color:7307128,roughness:.9,roughnessMap:bs}),steel:new He({color:13226972,roughness:.25,metalness:1}),railBlue:new He({color:14278886,roughness:.28,metalness:.75}),black:new He({color:1316893,roughness:.7}),roof:new cn({color:992594,roughness:.45,clearcoat:.5,clearcoatRoughness:.2}),rubber:new He({color:1053205,roughness:.9}),glass:new cn({color:659995,roughness:.03,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16761466,emissiveIntensity:0}),win:new cn({color:726046,roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16764810,emissiveIntensity:0}),orange:new cn({color:16734751,roughness:.35,clearcoat:.6})},tn=new bt;tn.rotation.order="YXZ";an.add(tn);const ln=s=>(s.castShadow=s.receiveShadow=!0,s),$e=(s,e=0,t=0,n=0,i=tn)=>(s.position.set(e,t,n),i.add(s),ln(s)),vt=(s,e,t,n)=>new me(new en(s,e,t),n),jt=(s,e,t,n,i=12)=>new me(new En(s,e,t,i),n);function em(s){const n=[],i=[],r=[];for(let c=0;c<=140;c++){const h=oi+Qi*c/140;for(let f=0;f<=20;f++){const[u,d]=Wl(h,f/20,s);n.push(h,u,d),i.push(s>0?(h-oi)/Qi:1-(h-oi)/Qi,(u-Gl)/(Q0-Gl))}}for(let c=0;c<140;c++)for(let h=0;h<20;h++){const f=c*21+h,u=f+20+1,d=f+1,p=u+1;s>0?r.push(f,d,u,d,p,u):r.push(f,u,d,d,u,p)}const o=new Gt;o.setAttribute("position",new xt(n,3)),o.setAttribute("uv",new xt(i,2)),o.setIndex(r);const a=W0(o,.45),l=new cn({map:cS(s),normalMap:hS,normalScale:new ve(.35,.35),roughness:.42,roughnessMap:bs,metalness:.1,clearcoat:.6,clearcoatRoughness:.15});return $e(new me(a,l))}em(1);em(-1);const tm=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#e6e6e6",t.fillRect(0,0,512,512);for(let i=0;i<26e3;i++){const r=180+ht()*75|0;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(ht()*512,ht()*512,1.5,1.5)}t.fillStyle="rgba(40,40,40,0.35)",t.fillRect(0,0,512,3),t.fillRect(0,0,3,512);for(let i=0;i<40;i++)t.fillStyle=`rgba(70,60,50,${(.04+ht()*.06).toFixed(2)})`,t.beginPath(),t.arc(ht()*512,ht()*512,10+ht()*50,0,7),t.fill();const n=new xn(e);return n.colorSpace=qt,n.wrapS=n.wrapT=kn,n.anisotropy=8,n})();Ce.deck.map=tm;Ce.deck.bumpMap=tm;Ce.deck.bumpScale=1.5;{const s=[],e=[],t=[];for(let o=0;o<=140;o++){const a=oi+Qi*o/140,l=vi(a)*1.03,c=gn(a)-.03;s.push(a,c,-l,a,c,l),e.push(a/2.2,-l/2.2,a/2.2,l/2.2)}for(let o=0;o<140;o++){const a=o*2;t.push(a,a+1,a+2,a+1,a+3,a+2)}const i=new Gt;i.setAttribute("position",new xt(s,3)),i.setAttribute("uv",new xt(e,2)),i.setIndex(t),i.computeVertexNormals(),$e(new me(i,Ce.deck));const r=new He({color:15249946,roughness:.6});for(const o of[1,-1]){const a=[];for(let c=-10.5;c<=2.6;c+=.5)a.push(new R(c,gn(c)-.012,o*vi(c)*.84));const l=$e(new me(new Ci(new Xi(a),60,.05,3),r));l.scale.y=1,l.castShadow=!1}}{const s=oi,e=[];for(let n=0;n<=16;n++){const[i,r]=Wl(s,n/16,1);e.push(new ve(r*1.01,i))}for(let n=16;n>=0;n--){const[i,r]=Wl(s,n/16,-1);e.push(new ve(r*1.01,i))}const t=new me(new xa(new Ss(e)),Ce.white.clone());t.material.side=vn,t.rotation.y=Math.PI/2,$e(t,s,0,0)}for(const s of[1,-1]){const e=[];for(let t=-10.95;t<=10.4;t+=.3){const[n,i]=Wl(t,.05,s);e.push(new R(t,n,i+s*.03))}$e(new me(new Ci(new Xi(e),220,.06,8),Ce.navy))}const Js=2.4,wp=s=>.95*Yn(Js,Js+1.6,s),xl=(s,e)=>{const t=vi(s)*1.02;return t+e*.16*Yn(Js,9,s)*Math.min(1,t/.6)};{const s=Ce.white.clone();s.side=vn;for(const e of[1,-1]){const t=[],n=[],r=[];for(let c=0;c<=70;c++){const h=Js+(fc-.02-Js)*c/70,f=wp(h),u=gn(h)-.03;t.push(h,u,e*vi(h)*1.02,h,u+f,e*xl(h,f)),r.push(new R(h,u+f,e*xl(h,f)))}for(let c=0;c<70;c++){const h=c*2;n.push(h,h+1,h+2,h+1,h+3,h+2)}const o=new Gt;o.setAttribute("position",new xt(t,3)),o.setIndex(n),o.computeVertexNormals(),$e(new me(o,s)),$e(new me(new Ci(new Xi(r),120,.055,8),Ce.navy));for(let c=Js+1.2;c<10;c+=.9){const h=wp(c),f=$e(vt(.06,h,.1,Ce.white),c,gn(c)+h/2,e*(xl(c,h/2)-.07));f.rotation.x=-e*.16}const a=8.6,l=$e(new me(new Ts(.16,.045,8,20),Ce.steel),a,gn(a)+.55,e*(xl(a,.55)+.01));l.scale.set(1.5,1,1),l.rotation.x=-e*.16}}{for(const i of[1,-1]){const r=[];for(let o=-10.75;o<=Js+1.6;o+=.4)r.push(new R(o,gn(o)+.95,i*vi(o)*1));$e(new me(new Ci(new Xi(r),140,.035,8),Ce.railBlue));for(const o of[.36,.68])$e(new me(new Ci(new Xi(r.map(a=>a.clone().setY(a.y-.95*o))),140,.018,6),Ce.railBlue))}for(const i of[1,-1]){const r=i*vi(-10.75)*1,o=i*.7,a=gn(-10.75);for(const l of[1,.64,.32]){const c=$e(jt(l===1?.035:.018,l===1?.035:.018,Math.abs(r-o),Ce.railBlue,8),-10.75,a+.95*l,(r+o)/2);c.rotation.x=Math.PI/2}$e(jt(.03,.03,.95,Ce.railBlue,6),-10.75,a+.95/2,o)}const e=new yo(new En(.028,.034,.95,8),Ce.railBlue,40);let t=0;const n=new gt;for(const i of[1,-1])for(let r=-10.75;r<=Js+1.5;r+=.8)n.makeTranslation(r,gn(r)+.95/2,i*vi(r)*1),e.setMatrixAt(t++,n);e.count=t,$e(e)}function dc(s,e,t,n=.07,i=0,r=0){const o=new Ss(s.map(l=>new ve(l[0],l[1]))),a=new fo(o,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:4,curveSegments:4});if(a.translate(0,0,-(e-2*n)/2),r){const l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,l.getZ(c)*(1-r*(l.getY(c)-i)));a.computeVertexNormals()}return $e(new me(a,t))}const Qn={y0:1.35,half:2.2,tum:.04},_a={y0:3.3,half:1.9,tum:.05},es=(s,e)=>s.half*(1-s.tum*(e-s.y0));dc([[-6.6,1.35],[2.8,1.35],[2.1,3.3],[-6.6,3.3]],4.4,Ce.blue,.07,Qn.y0,Qn.tum);dc([[-3.6,3.3],[2,3.3],[1.2,4.7],[-3.6,4.7]],3.8,Ce.blue,.07,_a.y0,_a.tum);dc([[-3.7,4.7],[1.3,4.7],[1.25,4.82],[-3.7,4.82]],2*es(_a,4.7)+.1,Ce.navy,.03);$e(vt(.75,.05,2*es(_a,4.7)+.2,Ce.navy),1.5,4.76,0).rotation.z=-.14;dc([[-6.65,3.3],[2.12,3.3],[2.08,3.38],[-6.65,3.38]],2*es(Qn,3.3)+.08,Ce.navy,.025);for(const s of[1,-1]){const e=-s*Math.atan(Qn.tum*Qn.half);$e(vt(9.25,.16,.02,Ce.navy),-1.95,1.66,s*(es(Qn,1.66)+.075)).rotation.x=e,$e(vt(9.25,.04,.02,new He({color:15906565,roughness:.4})),-1.95,1.52,s*(es(Qn,1.52)+.075)).rotation.x=e}const uS=(()=>{const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#9fb4c4"),t.addColorStop(.35,"#3d5466"),t.addColorStop(1,"#0c151d"),e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle="rgba(255,255,255,0.22)",e.beginPath(),e.moveTo(30,0),e.lineTo(62,0),e.lineTo(28,128),e.lineTo(-4,128),e.fill(),e.fillStyle="rgba(255,255,255,0.1)",e.beginPath(),e.moveTo(76,0),e.lineTo(86,0),e.lineTo(52,128),e.lineTo(42,128),e.fill();const n=new xn(s);return n.colorSpace=qt,n})();for(const s of[Ce.glass,Ce.win])s.map=uS,s.color.set(12109004);Ce.buoy=(()=>{const s=document.createElement("canvas");s.width=256,s.height=8;const e=s.getContext("2d");for(let n=0;n<8;n++)e.fillStyle=n%2?"#f4f4f0":"#ff5a1f",e.fillRect(n*32,0,32,8);const t=new xn(s);return t.colorSpace=qt,new cn({map:t,roughness:.4,clearcoat:.5})})();function dh(s,e,t,n,i,r,o){const a=$e(vt(s,e,.04,o),t,n,i*(es(r,n)+.03));return a.rotation.x=-i*Math.atan(r.tum*r.half),a}{const s=Math.atan2(.8,1.4),e=new ve(1.4,.8).normalize(),t=.55,n=2-.8*t+e.x*.09,i=3.3+1.4*t+e.y*.09;for(let c=0;c<5;c++){const h=-1.36+c*.68;$e(vt(.04,.66,.6,Ce.glass),n,i,h).rotation.z=s,$e(vt(.015,.5,.025,Ce.black),n+e.x*.03,i+e.y*.03,h-.12).rotation.set(.5,0,s)}const r=Math.atan2(.7,1.95),o=new ve(1.95,.7).normalize(),a=2.8-.7*.62+o.x*.09,l=1.35+1.95*.62+o.y*.09;for(let c=0;c<4;c++)$e(vt(.04,.42,.5,Ce.win),a,l,-1.2+c*.8).rotation.z=r}for(const s of[1,-1]){for(let o=0;o<5;o++)dh(.7,.5,-5.6+o*1.15,2.6,s,Qn,Ce.win);dh(.75,1.45,1.25,2.1,s,Qn,Ce.white),$e(vt(.05,.16,.05,Ce.steel),.95,2.15,s*(es(Qn,2.15)+.06));for(let o=0;o<4;o++)dh(.72,.55,-2.9+o*.95,4.08,s,_a,Ce.glass);const e=-s*Math.atan(Qn.tum*Qn.half),t=$e(jt(.13,.13,.03,Ce.win,20),1.25,2.45,s*(es(Qn,2.45)+.06));t.rotation.x=Math.PI/2+e;const n=$e(new me(new Ts(.135,.025,8,24),Ce.steel),1.25,2.45,s*(es(Qn,2.45)+.07));n.rotation.x=e;const i=$e(new me(new Ts(.3,.075,10,28),Ce.buoy),-.35,2.55,s*(es(Qn,2.55)+.08));i.rotation.x=e;const r=$e(new me(new ss(.32,.9,6,18),Ce.white),-7.6,1.95,s*2.2);r.rotation.z=Math.PI/2;for(const o of[-.38,0,.38])$e(jt(.335,.335,.05,Ce.navy,18),-7.6+o,1.95,s*2.2).rotation.z=Math.PI/2;for(const o of[-.35,.35])$e(vt(.08,.3,.6,Ce.frame),-7.6+o,1.6,s*2.2);for(const o of[-9.9,-4.6])$e(new me(new Ts(.3,.075,10,28),Ce.buoy),o,gn(o)+.55,s*(vi(o)+.09))}for(const s of[...tn.children]){if(s.material!==Ce.glass&&s.material!==Ce.win||s.geometry.type!=="BoxGeometry")continue;const e=s.geometry.parameters,t=[e.width,e.height,e.depth],n=t.indexOf(Math.min(...t)),i=new me(new en(...t.map((r,o)=>o===n?r*.5:r+.09)),Ce.frame);i.position.copy(s.position),i.rotation.copy(s.rotation),tn.add(ln(i))}for(const s of[.95,1.45])$e(jt(.025,.025,2,Ce.steel,8),-6.75,2.35,s);for(let s=1.6;s<3.3;s+=.28)$e(jt(.018,.018,.5,Ce.steel,6),-6.75,s,1.2).rotation.x=Math.PI/2;$e(vt(3.4,.06,3.5,Ce.roof),-.8,6.15,0);for(const[s,e]of[[-2.4,1.6],[-2.4,-1.6],[.8,1.6],[.8,-1.6]])$e(jt(.04,.04,1.33,Ce.steel,8),s,5.48,e);{const s=[[-3.4,1.65],[1.1,1.65],[1.1,-1.65],[-3.4,-1.65],[-3.4,1.65]].map(([e,t])=>new R(e,5.6,t));$e(new me(new Ci(new Xi(s,!1,"catmullrom",.01),80,.03,6),Ce.railBlue))}function Qs(s,e,t,n,i=tn){const r=new R().subVectors(e,s),o=jt(t,t,r.length(),n,10);return o.quaternion.setFromUnitVectors(new R(0,1,0),r.normalize()),$e(o,(s.x+e.x)/2,(s.y+e.y)/2,(s.z+e.z)/2,i)}const Nn=(s,e,t)=>new R(s,e,t),Es=s=>-.75-.25*(s-4.82)/4.55;Qs(Nn(-.75,4.82,0),Nn(-1,9.37,0),.085,Ce.white);$e(jt(.12,.14,.12,Ce.white,14),-.75,4.88,0);for(const s of[1,-1])Qs(Nn(-2.35,6.18,s*1.05),Nn(Es(8)-.04,8,s*.08),.055,Ce.white),Qs(Nn(-2,6.9,s*.83),Nn(Es(6.9)-.05,6.9,0),.028,Ce.white),$e(vt(.22,.05,.22,Ce.white),-2.35,6.2,s*1.05);$e(vt(1.15,.05,1.05,Ce.frame),.42,7.02,0);Qs(Nn(Es(6.55),6.55,0),Nn(.85,7,0),.035,Ce.white);for(const s of[1,-1])Qs(Nn(Es(7),7,s*.05),Nn(.4,7,s*.5),.03,Ce.white);{const s=[[-.12,.5],[.97,.5],[.97,-.5],[-.12,-.5]].map(([e,t])=>Nn(e,7.42,t));$e(new me(new Ci(new Xi([...s,s[0]],!1,"catmullrom",.01),60,.02,6),Ce.railBlue));for(const e of s)$e(jt(.018,.018,.4,Ce.railBlue,6),e.x,7.22,e.z)}$e(vt(.42,.3,.36,Ce.white),.45,7.2,0);$e(jt(.09,.12,.16,Ce.frame,12),.45,7.42,0);const Eo=new bt;Eo.position.set(.45,7.56,0);tn.add(Eo);$e(vt(.14,.22,2.3,Ce.white),0,.02,0,Eo);$e(vt(.03,.18,2.24,Ce.navy),.08,.02,0,Eo);$e(vt(.2,.06,.3,Ce.white),-.02,-.12,0,Eo);$e(vt(.12,.1,2.7,Ce.white),Es(8.3)-.02,8.3,0);for(const s of[1,-1])$e(vt(.14,.2,.14,Ce.black),Es(8.3)-.02,8.18,s*1.25),$e(jt(.012,.025,1.8,Ce.white,6),Es(8.3)-.02,9.25,s*1.3),$e(new me(new Sn(.13,16,10,0,Math.PI*2,0,Math.PI/2),Ce.white),Es(8.3)-.02,8.36,s*.65),$e(jt(.17,.2,.36,Ce.steel,16),.9,5.05,s*1.25).rotation.z=Math.PI/2,$e(jt(.21,.21,.04,Ce.glass,16),1.09,5.05,s*1.25).rotation.z=Math.PI/2,$e(jt(.015,.03,4,Ce.white,6),-3.3,6.8,s*1.55).rotation.z=.12;$e(new me(new Sn(.48,24,16),Ce.white),-3,5.35,1.05);$e(jt(.22,.26,.5,Ce.white,14),-3,5,1.05);$e(new me(new wr(.1,.4,14,1,!0),Ce.steel),Es(8.7)+.2,8.7,0).rotation.z=-Math.PI/2;$e(jt(.04,.04,1.1,Ce.white,8),-1.4,7.35,0).rotation.z=Math.PI/2;$e(vt(.9,.45,.7,Ce.white),-5.4,3.6,.9);$e(vt(.86,.04,.66,Ce.frame),-5.4,3.83,.9);for(const[s,e]of[[-5.6,-1],[-4.6,-1.2]])$e(jt(.12,.12,.5,Ce.white,12),s,3.62,e),$e(new me(new Ts(.12,.04,8,14,Math.PI),Ce.white),s+.12,3.87,e).rotation.y=0;$e(vt(3.6,.06,5.2,Ce.roof),-8.7,3.55,0);for(const[s,e]of[[-10.3,2.4],[-10.3,-2.4],[-7.1,2.4],[-7.1,-2.4]])$e(jt(.04,.04,2.1,Ce.steel,8),s,2.5,e);{const s=new bt;s.position.set(-9,1.95,0),tn.add(s);const e=new cn({color:16734751,roughness:.55,clearcoat:.3}),t=[];for(let n=0;n<=40;n++){const i=n/40*Math.PI*2,r=Math.cos(i);t.push(Nn(r>0?1.35*Math.pow(r,.6):1.25*r,0,.62*Math.sin(i)))}$e(new me(new Ci(new Xi(t,!0),80,.22,14,!0),e),0,0,0,s),$e(vt(2.3,.08,.95,Ce.white),-.05,-.16,0,s),$e(vt(.4,.35,.35,Ce.white),.1,.05,0,s),$e(vt(.04,.2,.3,Ce.glass),.32,.27,0,s).rotation.z=-.4,$e(vt(.3,.42,.2,Ce.black),-1.32,.12,0,s);for(const n of[-.45,.45])$e(vt(.25,.28,.1,Ce.frame),0,-.35,n,s);Qs(Nn(-6.9,gn(-6.9),-1.9),Nn(-6.9,3.2,-1.9),.07,Ce.white),Qs(Nn(-6.9,3.2,-1.9),Nn(-8.9,3.3,-.2),.055,Ce.white),Qs(Nn(-8.9,3.3,-.2),Nn(-8.9,2.25,-.05),.008,Ce.black)}for(const s of[1,-1])for(const e of[-9.8,8.4])$e(jt(.1,.12,.35,Ce.black),e,gn(e)+.17,s*vi(e)*.7);$e(vt(.6,.35,.8,Ce.black),9.3,gn(9.3)+.17,0);const ks={vest:new He({color:16742938,roughness:.6}),camo:new He({color:4870710,roughness:.9}),skin:new He({color:13145204,roughness:.7}),cap:new He({color:4015152,roughness:.9})};function ph(s,e,t,n){const i=new bt,r=(c,h,f,u,d,p,x=0)=>{const v=new me(new ss(c,h,4,10),f);return v.position.set(u,d,p),v.rotation.z=x,i.add(ln(v)),v};r(.085,.62,ks.camo,0,.42,.11),r(.085,.62,ks.camo,0,.42,-.11),r(.2,.42,ks.vest,0,1.12,0);for(const c of[1,-1])n?r(.062,.42,ks.camo,.2,1.42,c*.2,-1.25):r(.062,.5,ks.camo,0,1.05,c*.27,.06*c);const o=new me(new Sn(.115,16,12),ks.skin);o.position.set(0,1.56,0),i.add(ln(o));const a=new me(new En(.125,.13,.09,16),ks.cap);a.position.set(0,1.67,0),i.add(ln(a));const l=new me(new en(.15,.015,.2),ks.cap);if(l.position.set(.13,1.63,0),i.add(l),n){const c=new me(new en(.12,.08,.18),Ce.black);c.position.set(.17,1.55,0),i.add(c)}return i.position.set(s,gn(s)-.02,e),i.rotation.y=t,tn.add(i),i}const fS=[ph(7.4,.75,.25,!0),ph(6.6,-.4,-.12,!0),ph(5.6,1,.5,!1)],Ma=new Cs(1.5,1,20,10);Ma.translate(-.75,-.5,0);const Tp=Ma.attributes.position.array.slice();{const s=document.createElement("canvas");s.width=300,s.height=200;const e=s.getContext("2d");e.fillStyle="#da251d",e.fillRect(0,0,300,200),e.fillStyle="#ffde00",e.beginPath();for(let n=0;n<10;n++){const i=-Math.PI/2+n*Math.PI/5,r=n%2?26:66;e.lineTo(150+Math.cos(i)*r,104+Math.sin(i)*r)}e.fill();const t=new xn(s);t.colorSpace=qt,$e(new me(Ma,new He({map:t,side:vn,roughness:.7})),-1.95,7.4,0)}const dS=tn.children.slice(),nm=[],pc=(s,e,t,n)=>{const i=new me(new Sn(.09,12,8),new An({color:s}));i.position.set(e,t,n),tn.add(i),nm.push({m:i,base:new Ae(s)})};pc(2293589,1.15,4.5,2);pc(16720418,1.15,4.5,-2);pc(16777215,-.9,9.45,0);pc(16777215,oi-.02,2,0);const mf=new Ea(3407718,0,6);mf.position.set(1.4,4.5,2.2);tn.add(mf);const gf=new Ea(16724787,0,6);gf.position.set(1.4,4.5,-2.2);tn.add(gf);const tr=new k0(16773590,0,90,.22,.6,1.2);tr.position.set(1.1,5.05,1.25);tr.target.position.set(40,-2,3);tn.add(tr,tr.target);const im=new wr(5.5,48,32,1,!0);im.translate(0,-24,0);const pS=new $t({uniforms:{uOp:{value:0}},transparent:!0,depthWrite:!1,blending:mi,side:vn,vertexShader:"varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*normal); vF=pow(abs(dot(n,normalize(-mv.xyz))),2.5); gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec2 vUv; varying float vF; uniform float uOp; void main(){ float a=pow(vUv.y,2.6)*vF*uOp; gl_FragColor=vec4(vec3(1.,.93,.8)*a,a); }"}),vf=new me(im,pS);vf.position.copy(tr.position);vf.quaternion.setFromUnitVectors(new R(0,-1,0),new R(39,-7,2).normalize());const cs=2600,wi=new Float32Array(cs*3),Su=new Float32Array(cs),sm=new Float32Array(cs),ki=new Float32Array(cs*3),Zr=new Float32Array(cs),Xl=new Float32Array(cs),xf=new Float32Array(cs);let io=0;const vr=new Gt;vr.setAttribute("position",new Ft(wi,3).setUsage(Un));vr.setAttribute("aAlpha",new Ft(Su,1).setUsage(Un));vr.setAttribute("aSize",new Ft(sm,1).setUsage(Un));const ql=new $t({uniforms:{uScale:{value:500},uCol:{value:new Ae(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; uniform float uScale;
    varying float vSeed;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(3.,14.,-mv.z); gl_PointSize=min(aSize*uScale/-mv.z, 220.);
      vSeed=fract(sin(dot(position.xz,vec2(12.9898,78.233)))*43758.5453);
      // kéo hạt về phía máy quay đúng bằng bán kính hạt: mặt nước không còn cắt ngang đốm bọt thành cạnh thẳng
      mv.xyz += normalize(-mv.xyz) * aSize * 0.9; gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vSeed; uniform vec3 uCol;
    float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float a=exp(-d*d*15.)*vA*(.8+.2*vSeed); if(a<.01) discard; gl_FragColor=vec4(uCol,a); }`}),_f=new So(vr,ql);_f.frustumCulled=!1;an.add(_f);const mn=new R,_l=new R,Mf=new R;function Ml(s,e,t,n,i,r,o,a,l){const c=io;io=(io+1)%cs,mn.set(s,e,t),tn.localToWorld(mn),_l.set(n,i,r).applyQuaternion(tn.quaternion).addScaledVector(Mf,l),wi.set([mn.x,mn.y,mn.z],c*3),ki.set([_l.x,_l.y,_l.z],c*3),Zr[c]=0,Xl[c]=o,xf[c]=a}for(const s of[-1.25,1.25])$e(jt(.16,.19,1,Ce.navy,14),-5.9,3.8,s),$e(jt(.17,.17,.08,Ce.black,14),-5.9,4.32,s);const nr=420,aa=new Float32Array(nr*3),fr=new Float32Array(nr*3),Ko=new Float32Array(nr),bu=new Float32Array(nr).fill(1),wu=new Float32Array(nr),yf=new Float32Array(nr);let mh=0;const xr=new Gt;xr.setAttribute("position",new Ft(aa,3).setUsage(Un));xr.setAttribute("aAlpha",new Ft(wu,1).setUsage(Un));xr.setAttribute("aSize",new Ft(yf,1).setUsage(Un));const Sf=new $t({uniforms:{uScale:{value:500},uCol:{value:new Ae(.5,.5,.5)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; varying float vR; uniform float uScale;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(2.,8.,-mv.z); gl_PointSize=min(aSize*uScale/-mv.z, 300.);
      vR=fract(sin(dot(position.xy,vec2(7.13,3.71)))*937.1); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vR; uniform vec3 uCol;
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float puff=.75+.25*sin(atan(q.y,q.x)*5.+vR*20.)*smoothstep(.1,.45,d);
      float a=smoothstep(.5,.1,d*puff)*vA; if(a<.004) discard; gl_FragColor=vec4(uCol*(.85+.3*(.5-q.y)),a); }`}),bf=new So(xr,Sf);bf.frustumCulled=!1;an.add(bf);function Ep(s,e,t,n){const i=mh;mh=(mh+1)%nr,mn.set(s,e,t),tn.localToWorld(mn),aa.set([mn.x,mn.y,mn.z],i*3),fr.set([(Math.random()-.5)*.4,1.2+Math.random()*1.2,(Math.random()-.5)*.4],i*3),Ko[i]=0,bu[i]=2.5+Math.random()*2.5+n*1.5,yf[i]=.5}function mS(s,e){let t=(5+e*26)*s;for(;t>0;)(t>=1||Math.random()<t)&&(Ep(-5.9,4.45,-1.25,e),Ep(-5.9,4.45,1.25,e)),t-=1;for(let n=0;n<nr;n++){if(Ko[n]>=bu[n]){wu[n]=0;continue}Ko[n]+=s;const i=n*3,r=Ko[n]/bu[n];fr[i+1]*=Math.exp(-s*.6),fr[i]+=.35*s,fr[i+2]+=.2*s,aa[i]+=fr[i]*s,aa[i+1]+=fr[i+1]*s,aa[i+2]+=fr[i+2]*s,wu[n]=Math.min(1,Ko[n]*5)*Math.pow(1-r,1.6)*(.16+.2*e),yf[n]=.6+r*(3.2+e*2.5)}xr.attributes.position.needsUpdate=xr.attributes.aAlpha.needsUpdate=xr.attributes.aSize.needsUpdate=!0}const gS=(()=>{const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,.35)",e.fillRect(0,62,128,4);const n=new xn(s);return n.colorSpace=qt,n})(),rm=s=>{const e=new ic(new wa({map:gS,color:s,blending:mi,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return e.scale.setScalar(2.4),e},yn=(s,e,t)=>{const n=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function yl(s,e,t){const n=Math.floor(s),i=Math.floor(e),r=Math.floor(t),o=s-n,a=e-i,l=t-r,c=o*o*(3-2*o),h=a*a*(3-2*a),f=l*l*(3-2*l),u=(p,x,v)=>p+(x-p)*v,d=(p,x,v)=>yn(n+p,i+x,r+v);return u(u(u(d(0,0,0),d(1,0,0),c),u(d(0,1,0),d(1,1,0),c),h),u(u(d(0,0,1),d(1,0,1),c),u(d(0,1,1),d(1,1,1),c),h),f)}const $i=(s,e,t)=>yl(s,e,t)*.5+yl(s*2.1,e*2.1,t*2.1)*.25+yl(s*4.3,e*4.3,t*4.3)*.125+yl(s*8.7,e*8.7,t*8.7)*.0625,Ap=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#cfc9bb",t.fillRect(0,0,512,512);for(let i=0;i<700;i++){const r=150+ht()*90|0;t.fillStyle=`rgba(${r},${r-4},${r-12},0.18)`,t.beginPath(),t.arc(ht()*512,ht()*512,3+ht()*22,0,7),t.fill()}for(let i=0;i<26;i++){const r=ht()*512;t.fillStyle=`rgba(70,64,54,${(.05+ht()*.08).toFixed(2)})`,t.fillRect(0,r,512,1+ht()*3)}for(let i=0;i<230;i++){const r=ht()*512,o=ht()*512*.9,a=40+ht()*380,l=1+ht()*(ht()<.15?14:5),c=ht()<.22,h=t.createLinearGradient(0,o,0,o+a);h.addColorStop(0,c?`rgba(150,96,52,${(.12+ht()*.18).toFixed(2)})`:`rgba(32,30,27,${(.12+ht()*.35).toFixed(2)})`),h.addColorStop(1,"rgba(32,30,27,0)"),t.fillStyle=h;for(let f=-1;f<=1;f++)t.fillRect(r+f*512,o,l,a);if(o+a>512)for(let f=-1;f<=1;f++)t.fillRect(r+f*512,o-512,l,a)}const n=new xn(e);return n.colorSpace=qt,n.wrapS=n.wrapT=kn,n.repeat.set(5,2),n.anisotropy=8,n})(),Ul=new He({vertexColors:!0,map:Ap,bumpMap:Ap,bumpScale:3,roughness:.93}),wf=new He({color:16777215,roughness:.95}),Tf=(()=>{const s=new sf(1,0),e=s.attributes.position;for(let n=0;n<e.count;n++){const i=.82+.3*yn(e.getX(n)*3.1,e.getY(n)*2.7,e.getZ(n)*1.9);e.setXYZ(n,e.getX(n)*i,e.getY(n)*i*.72,e.getZ(n)*i)}s.deleteAttribute("normal");const t=t2(s);return t.computeVertexNormals(),t})(),Jr=2.4,vS=s=>Math.atan2(Math.sin(s),Math.cos(s));function gh(s,e,t,n){const i=new En(1,1,1,t,n,!1),r=i.attributes.position;i.translate(0,.5,0);const o=[[yn(e,1.1,2.3)*6.28,.2+.16*yn(e,3.1,.7),.07+.06*yn(e,5.3,1.9)]];yn(e,7.7,4.1)<.65&&o.push([o[0][0]+2+2*yn(e,2.2,8.8),.12+.1*yn(e,6.6,3.3),.045+.04*yn(e,9.9,1.2)]);const a=[.27,.45,.62].map((A,w)=>A+.08*(yn(e,w,4.4)-.5)),l=new Float32Array(r.count),c=new Float32Array(r.count);for(let A=0;A<r.count;A++){const w=r.getX(A),T=r.getY(A),b=r.getZ(A),y=Math.atan2(b,w),P=Math.cos(y),I=Math.sin(y),z=$i(P*1.6+e,T*2.2,I*1.6)-.47,H=1-Math.abs(2*$i(P*9+e,T*1.1,I*9)-1),O=$i(P*6+e,T*10,I*6)-.47;let U,G=1;if(s===1)U=Math.pow(Math.max(0,1-Math.pow(T,2.4)),.42)*1.15;else{U=1-.07*T,s===2&&(G=.74+.26*Math.pow(Math.abs(Math.cos(y+e)),.7));const W=.8*G;U*=T>W?Math.sqrt(Math.max(0,1-Math.pow((T-W)/(1.02-W),2))):1}const k=$i(P*2.4+e*1.3,2.7,I*2.4);for(let W=0;W<3;W++)U*=1-.055*Yn(a[W]-.004,a[W]+.02,T)*Yn(.42,.58,k+.06*W);const ee=1-.24*Math.exp(-Math.pow((T-.035)/.03,2));let V=0;for(const[W,F,Q]of o){const oe=vS(y-W)/F;if(Math.abs(oe)>=1)continue;const X=Q*Math.sqrt(1-oe*oe);V=Math.max(V,(1-Yn(X-.014,X+.004,T))*(1-Yn(.72,1,Math.abs(oe))))}const J=Math.max(0,(1+z*.85+(H-.7)*.42+O*.14)*U*ee*(1-.55*V)),fe=s===3?T*T*.45:0;r.setXYZ(A,w*J+fe,(Math.min(T,G)-.02)*Jr*(1+.1*z),b*J),l[A]=V,c[A]=J}i.computeVertexNormals();const h=i.attributes.normal,f=new Float32Array(r.count);for(let A=0;A<r.count;A++){const w=r.getX(A),T=r.getY(A)/Jr,b=r.getZ(A);f[A]=xi.clamp((h.getY(A)-.22)*2.6+($i(w*3+e,T*6,b*3)-.46)*2.6+Yn(.78,.95,T)*.9,0,1)*Yn(.08,.15,T)*(1-l[A])}for(let A=0;A<r.count;A++){if(f[A]<.05)continue;const w=r.getX(A),T=r.getY(A),b=r.getZ(A),y=Math.hypot(w,b),P=Math.min(1,y*3)/Math.max(y,1e-4),I=f[A]*(.012+.04*$i(w*17+e,T*9,b*17)),z=w*P,H=b*P,O=Math.hypot(z,.75,H);r.setXYZ(A,w+z/O*I,T+.75/O*I*Jr*.5,b+H/O*I)}i.computeVertexNormals();const u=[],d=[],p=new Ae(15921128),x=new Ae(9275260),v=new Ae(3947059),m=new Ae(5200442),g=new Ae(1315343),M=new Ae(6261306),_=new Ae(3034914),L=new Ae(8032069);for(let A=0;A<r.count;A++){const w=r.getX(A),T=r.getY(A)/Jr,b=r.getZ(A),y=p.clone().lerp(x,$i(w*8,T*12+e,b*8)*.9);T<.075&&y.lerp(T<.03?m:v,1-T/.075),y.lerp(g,l[A]*.9);const P=M.clone().lerp(_,$i(w*5+e,T*7,b*5)).lerp(L,Math.max(0,$i(w*11,T*13,b*11+e)-.55)*1.5);y.lerp(P,f[A]),u.push(y.r,y.g,y.b),f[A]>.55&&T>.12&&yn(w*17.3+e,T*41.1,b*23.7)<.16&&d.push(A)}return i.setAttribute("color",new xt(u,3)),{geo:i,spots:d}}function xS(s,e){const t=gh(s,e,qn?64:112,qn?40:72),n=gh(s,e,qn?40:60,qn?24:36),i=gh(s,e,qn?24:32,qn?14:18),r=t.geo.attributes.position,o=t.geo.attributes.normal,a=t.spots,l=Math.min(a.length,qn?70:240),c=new yo(Tf,wf,Math.max(1,l)),h=new gt,f=new Li,u=new R(0,1,0),d=new R,p=new R,x=new Ae;for(let v=0;v<l;v++){const m=a[Math.floor(yn(v*1.7,e,3.3)*a.length)];d.set(o.getX(m),o.getY(m),o.getZ(m)),f.setFromUnitVectors(u,d.lerp(u,.55).normalize());const g=.03+Math.pow(yn(v,e*2.1,9.1),2)*.08;p.set(g*(1+yn(v,1,e)),g,g*(1+yn(v,2,e))),h.compose(new R(r.getX(m),r.getY(m)+g*.3,r.getZ(m)),f,p),c.setMatrixAt(v,h),c.setColorAt(v,x.setHex(4024874).lerp(new Ae(1915415),yn(v,e,5.5)).lerp(new Ae(7047738),yn(e,v,1.1)*.35).multiplyScalar(.9+yn(v,7,e)*.3))}return c.count=l,{hi:t.geo,mid:n.geo,lo:i.geo,trees:c}}const vh=[[0,1.3],[1,4.1],[2,7.7],[3,9.9],[0,13.2]].map(([s,e])=>xS(s,e));function _S(s,e,t){const n=vh[Math.floor(yn(s,2.2,7.1)*vh.length)],i=new bt,r=new RM,o=()=>{const c=new yo(Tf,wf,n.trees.count);return c.instanceMatrix=n.trees.instanceMatrix,c.instanceColor=n.trees.instanceColor,c.count=n.trees.count,c.computeBoundingSphere(),c},a=new bt;a.add(new me(n.hi,Ul),o());const l=new bt;return l.add(new me(n.mid,Ul),o()),r.addLevel(a,0),r.addLevel(l,380+4*e),r.addLevel(new me(n.lo,Ul),1300),i.add(r),i.scale.set(e,t/Jr,e),i.userData.model="nui-da-"+(vh.indexOf(n)%3+1),i}Ht=df(777);const mc=[],pi=[],Ki=4400;for(let s=0;s<22;s++){let e,t;do e=(Ht()*2-1)*Ki/2,t=(Ht()*2-1)*Ki/2;while(Math.hypot(e,t)<420||e>-150&&e<1500&&Math.abs(t)<260);const n=new bt,i=1+Math.floor(Ht()*4);for(let r=0;r<i;r++){const o=30+Ht()*60,a=_S(s*3.7+r*1.3,o,70+Ht()*160),l=(Ht()-.5)*200,c=(Ht()-.5)*150;a.position.set(l,-1,c),a.rotation.y=Ht()*6.28,n.add(a),pi.push({grp:n,ox:l,oz:c,R:o*1.25})}n.position.set(e,0,t),an.add(n),mc.push(n)}const Yl=(()=>{const{grp:s,cols:e}=nS({ROCK_MAT:Ul,TREE_GEO:Tf,TREE_MAT:wf,fbm3:$i,hash3:yn,smooth:Yn,isMobile:qn});s.position.set(600,0,-230);for(let t=pi.length-1;t>=0;t--){const n=pi[t];if(Math.hypot(n.grp.position.x+n.ox-600,n.grp.position.z+n.oz+230)<n.R+70){const i=n.grp.children.find(r=>r.position.x===n.ox&&r.position.z===n.oz);i&&(i.visible=!1),pi.splice(t,1)}}for(const t of e)pi.push({grp:s,...t});return an.add(s),mc.push(s),s})(),jl=[];function MS(s){const e=new bt,t=new cn({color:s?12986408:3046706,roughness:.45,roughnessMap:bs,clearcoat:.5}),n=jt(.6,.72,1.6,t,24);n.position.y=.3,e.add(ln(n));const i=jt(.62,.62,.14,Ce.white,24);i.position.y=.85,e.add(i);const r=s?jt(.38,.38,.6,t,20):new me(new wr(.45,.7,20),t);r.position.y=1.45,e.add(ln(r));const o=new An({color:s?16724016:3211104}),a=new me(new Sn(.1,10,8),o);return a.position.y=1.9,e.add(a),e.userData={lm:o,base:new Ae(s?16724016:3211104),ph:Ht()*6},e}for(let s=0;s<8;s++)for(const e of[!0,!1]){const t=MS(e);t.position.set(160+s*140,0,(e?-1:1)*(32+s%3*6)+Math.sin(s)*25),an.add(t),jl.push(t)}const gc=(()=>{const e=new Float32Array(4200);for(let i=0;i<1400;i++){const r=Ht()*2-1,o=Ht()*6.283,a=Math.abs(r)*.95+.05,l=Math.sqrt(1-a*a);e.set([Math.cos(o)*l*3800,a*3800,Math.sin(o)*l*3800],i*3)}const t=new Gt;t.setAttribute("position",new Ft(e,3));const n=new So(t,new Zu({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));return an.add(n),n})(),yS=3,la=7,Ee={started:!1,over:!1,t0:0,tEnd:0,score:0,caught:0,checked:0,act:!1,focus:null,storm:1,stormTo:1,bolt:!0,flash:0,flash2:0,nextBolt:6,siren:!1,mood:"tuan",perf:{acc:0,n:0,pr:_n.getPixelRatio()}},xh=yt("toasts"),_r=yt("act"),Rp=_r.querySelector("span"),Cp=yt("obj");function _i(s,e=""){const t=document.createElement("div");for(t.className="toast "+e,t.textContent=s,xh.appendChild(t);xh.children.length>2;)xh.firstChild.remove();setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),600)},Math.min(3800,1800+s.length*20))}function $l(s,e,t,n,i,r,o,a){const l=io;io=(io+1)%cs,wi[l*3]=s,wi[l*3+1]=e,wi[l*3+2]=t,ki[l*3]=n,ki[l*3+1]=i,ki[l*3+2]=r,Zr[l]=0,Xl[l]=o,xf[l]=a}const rn={cabin:new He({color:15328470,roughness:.75,roughnessMap:bs}),white:new He({color:15790314,roughness:.55,roughnessMap:bs}),win:new He({color:1775378,emissive:16760944,emissiveIntensity:1.4,roughness:.2}),glass:new cn({color:726560,roughness:.05,transmission:0,clearcoat:1,envMapIntensity:1.5}),tarp:[1920908,3099178,8018474].map(s=>new He({color:s,roughness:.92})),net:new He({color:3103290,roughness:1}),pole:new He({color:6112816,roughness:.8}),steel:new He({color:9081755,roughness:.45,metalness:.7}),dark:new He({color:1842979,roughness:.55,metalness:.2}),hatch:new He({color:3104074,roughness:.7,roughnessMap:bs}),box:[11879724,2781096,13213754].map(s=>new He({color:s,roughness:.6,roughnessMap:bs}))},SS={},bS=s=>SS[s]||=new An({color:new Ae(s).multiplyScalar(4)}),Ef=new Sn(1,8,6);function _h(s,e){const i=document.createElement("canvas");i.width=1024,i.height=256;const r=i.getContext("2d"),o=256*.62;if(s==="go"){const l=["#6e4526","#5e3a20","#7a4e2c","#53331c"];for(let c=0;c<256;c+=22)r.fillStyle=l[(c/22|0)%4],r.fillRect(0,c,1024,22),r.fillStyle="rgba(20,10,4,.55)",r.fillRect(0,c,1024,2);for(let c=0;c<900;c++){const h=ht()*256;r.strokeStyle=`rgba(${ht()<.5?"30,16,6":"150,100,60"},${(.08+ht()*.15).toFixed(2)})`,r.lineWidth=1+ht()*1.5,r.beginPath(),r.moveTo(ht()*1024,h),r.bezierCurveTo(ht()*1024,h+(ht()-.5)*6,ht()*1024,h+(ht()-.5)*6,ht()*1024,h),r.stroke()}for(let c=30;c<1024;c+=70+ht()*40)r.fillStyle="rgba(15,8,3,.35)",r.fillRect(c,0,2,256);r.fillStyle="#1f5f9a",r.fillRect(0,0,1024,16),r.fillStyle="#e8e2d0",r.fillRect(0,16,1024,5),r.fillStyle="rgba(25,30,20,.55)",r.fillRect(0,o+10,1024,256)}else if(s==="hang"){r.fillStyle="#20303f",r.fillRect(0,0,1024,256),r.fillStyle="#8a2a22",r.fillRect(0,o,1024,256),r.fillStyle="#e7e7e2",r.fillRect(0,o-5,1024,4),r.fillStyle="#d8d4c8",r.fillRect(0,0,1024,10);for(let l=0;l<1024;l+=64)r.fillStyle="rgba(0,0,0,.25)",r.fillRect(l,10,2,o-15);for(let l=0;l<90;l++){const c=ht()*1024,h=20+ht()*90,f=r.createLinearGradient(0,10,0,10+h);f.addColorStop(0,`rgba(150,80,40,${(.2+ht()*.3).toFixed(2)})`),f.addColorStop(1,"rgba(150,80,40,0)"),r.fillStyle=f,r.fillRect(c,10,1+ht()*3,h)}}else r.fillStyle="#3a4048",r.fillRect(0,0,1024,256),r.fillStyle="#121417",r.fillRect(0,o-10,1024,256),r.fillStyle="#d0661c",r.fillRect(0,26,1024,7),r.fillStyle="#c9ccd0",r.fillRect(0,0,1024,8);for(let l=0;l<500;l++)r.fillStyle=`rgba(${ht()<.5?"255,255,255":"0,0,0"},${(.015+ht()*.03).toFixed(3)})`,r.fillRect(ht()*1024,ht()*256,3+ht()*25,2+ht()*8);e&&(r.save(),r.font=`800 ${s==="toc"?30:34}px "Be Vietnam Pro", Arial, sans-serif`,r.textBaseline="middle",r.fillStyle=s==="go"?"#f3ecd8":"#f2f2f2",r.fillText(e,1024*.66,256*(s==="go"?.28:.3)),r.restore());const a=new xn(i);return a.colorSpace=qt,a.anisotropy=8,a}const wS=(()=>{const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.fillStyle="#9c7a4a",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let i=0;i<128;i+=8)e.fillStyle=(i+n)/8%2?"rgba(60,40,15,.35)":"rgba(255,230,180,.12)",e.fillRect(i,n,8,8);const t=new xn(s);return t.colorSpace=qt,t.wrapS=t.wrapT=kn,t.repeat.set(6,3),t})();function Fl(s,e,t,n=.75){const i=-s/2,r=s/2,o=28,a=x=>1.3+n*Math.pow(Math.max(0,(x-i)/s),2.2),l=x=>{const v=(x-(r-.38*s))/(.38*s);return v>0?-.75+1.9*Math.pow(v,1.7):-.75+.3*Math.max(0,1-(x-i)/2)},c=[];for(let x=0;x<=o;x++){const v=i+s*x/o;c.push(new ve(v,a(v)))}for(let x=o;x>=0;x--){const v=i+s*x/o;c.push(new ve(v,l(v)))}let h=new fo(new Ss(c),{depth:e,bevelEnabled:!1,steps:1});h.translate(0,0,-e/2);const f=h.attributes.position;for(let x=0;x<f.count;x++){const v=f.getX(x),m=f.getY(x),g=(v-(r-.42*s))/(.42*s),M=g>0?Math.sqrt(Math.max(.0025,1-g*g)):1,_=.86+.14*Yn(i,i+2.5,v),L=Math.min(1,Math.max(0,(m-l(v))/(a(v)-l(v))));f.setZ(x,f.getZ(x)*M*_*(.3+.7*Math.sqrt(L)))}h.deleteAttribute("normal"),h.deleteAttribute("uv"),h=W0(h,.7);const u=h.attributes.position,d=new Float32Array(u.count*2),p=1.3+n;for(let x=0;x<u.count;x++)d[x*2]=(u.getX(x)-i)/s,d[x*2+1]=(u.getY(x)+.75)/(p+.75);return h.setAttribute("uv",new Ft(d,2)),new me(h,t)}function TS(s,e,t){const n=new bt;n.rotation.order="YXZ";const i=(c,h,f,u)=>(c.position.set(h,f,u),n.add(c),c),r=(c,h,f,u,d)=>{const p=i(new me(Ef,bS(c)),f,u,d);return p.scale.setScalar(h),p.userData.lamp=!0,p},o=c=>new He({roughness:e==="toc"?.35:.8,metalness:e==="hang"?.25:0,...c}),a=(c,h,f,u)=>{for(let d=0;d<h;d++){const p=1.5+ht(),x=.7+ht()*.6;ln(i(vt(p,x,f,rn.tarp[Math.floor(ht()*3)]),c+d*2,u+x/2,(ht()-.5)*.3)).rotation.y=(ht()-.5)*.12}};let l;if(e==="toc"){l=11+ht()*1.5;const c=3.3,h=_h("toc",t),f=ln(Fl(l,c,o({map:h}),.45));f.scale.y=.62,n.add(f),i(vt(l*.9,.06,c*.8,rn.dark),0,.82,0);const u=-l*.08;ln(i(vt(1.3,.9,1.6,rn.white),u,1.25,0));const d=i(vt(.06,.6,1.7,rn.glass),u+.75,1.85,0);d.rotation.z=-.6,i(vt(1.8,.08,2,rn.dark),u-.3,2.5,0);for(const p of[-.9,.9])i(jt(.03,.03,.9,rn.steel,6),u-1.1,2.05,p);for(const p of s?[-.75,0,.75]:[-.5,.5])ln(i(vt(.55,.9,.42,rn.dark),-l/2-.1,1.05,p)),i(vt(.2,.9,.12,rn.dark),-l/2-.15,.3,p);s&&a(u+1.6,2,c*.6,.85),r(16722474,.08,u+.4,1.75,-.85),r(2817898,.08,u+.4,1.75,.85),r(16777215,.08,u-1.1,2.6,0)}else if(e==="hang"){l=15+ht()*2.5;const c=4.6;ln(i(Fl(l,c,o({map:_h("hang",t)}),.6),0,0,0)),i(vt(l*.92,.06,c*.86,rn.hatch),0,1.38,0);const h=-l/2+2;ln(i(vt(3,1.6,c*.8,rn.white),h,2.2,0)),ln(i(vt(2.3,1.1,c*.66,rn.white),h+.2,3.55,0)),i(vt(.05,.45,c*.6,rn.win),h+1.37,3.65,0);for(const p of[-1,1])i(vt(1.8,.4,.05,rn.win),h+.2,3.65,p*(c*.33+.03)),i(vt(2.2,.35,.05,rn.win),h,2.4,p*(c*.4+.03));i(vt(2.6,.1,c*.74,rn.dark),h+.2,4.15,0),ln(i(jt(.32,.38,1.4,rn.box[0],12),h-.9,4.6,0)),i(jt(.33,.33,.25,rn.dark,12),h-.9,5.25,0);const f=1.2;if(ln(i(vt(l*.42,.75,c*.7,rn.hatch),f,1.75,0)),s)a(f-2.5,3,c*.62,2.1);else for(let p=0;p<2;p++)ln(i(vt(2.6,1.1,1.3,rn.box[Math.floor(ht()*3)]),f-1.6+p*3,2.68,(ht()-.5)*1.2));const u=l/2-3.6;ln(i(jt(.12,.16,5.2,rn.box[2],10),u,3.9,0));const d=i(jt(.07,.09,5,rn.box[2],8),u-2.1,3.4,0);d.rotation.z=-1.2,r(16777215,.13,u,6.6,0),r(16722474,.1,h+1.2,4.25,-c*.37),r(2817898,.1,h+1.2,4.25,c*.37),r(16777215,.09,-l/2+.2,2,0)}else{l=13+ht()*3.5;const c=4+ht()*.8;ln(i(Fl(l,c,o({map:_h("go",t),bumpMap:null})),0,0,0)),i(vt(l*.9,.06,c*.82,rn.pole),0,1.35,0);const h=-l/2+2.3,f=c*.7;ln(i(vt(2.6,1.8,f,rn.cabin),h,2.2,0)),i(vt(3,.12,f+.35,rn.pole),h,3.15,0),i(vt(.05,.55,f*.8,rn.win),h+1.32,2.6,0);for(const x of[-1,1])i(vt(1.5,.45,.05,rn.win),h,2.6,x*(f/2+.03));const u=l*.36,d=new me(new En(c*.42,c*.42,u,20,1,!0,0,Math.PI),new He({map:wS,roughness:.95,side:vn}));d.rotation.z=Math.PI/2,d.scale.set(.7,1,.78),ln(i(d,h+1.3+u/2,1.55,0));const p=l*.14;if(ln(i(jt(.07,.1,6.5,rn.pole,8),p,4.4,0)),r(16777215,.14,p,7.7,0),r(16722474,.11,h+1,3.3,-f/2),r(2817898,.11,h+1,3.3,f/2),r(16777215,.09,-l/2+.2,1.9,0),s)a(l*.2,2,c*.55,1.35);else if(i(new me(new Sn(1,12,8),rn.net),l*.3,1.45,0).scale.set(1.4,.45,1),ht()<.8)for(const[v,m]of[[l/2-.6,2.4],[h-1.4,3.4]])for(let g=1;g<=5;g++){const M=g/6;r(16773320,.13,p+(v-p)*M,7.5+(m-7.5)*M-Math.sin(M*Math.PI)*.5,0)}}return n.userData.kind=e,{g:n,L:l}}const Pp=["18.000 bao thuốc lá ngoại không hoá đơn","25.000 lít dầu DO không rõ nguồn gốc","3,2 tấn nội tạng động vật đông lạnh không kiểm dịch","1.200 kg pháo nổ"],ES=[!1,!0,!1,!1,!0,!1,!0],Pi=[],Lp=["go","hang","go","toc","go","hang","toc"];for(let s=0;s<la;s++){const e=ES[s];let t=0,n=0,i=0,r;do{const f=s/la*Math.PI*2+Ht()*.6,u=380+Ht()*1100;t=Math.cos(f)*u,n=Math.sin(f)*u,r=pi.every(d=>Math.hypot(t-d.grp.position.x-d.ox,n-d.grp.position.z-d.oz)>d.R+70)}while(!r&&++i<60);const o=`QN-${9e4+Math.floor(Ht()*9999)}-TS`,a=e&&Ht()<.5,{g:l,L:c}=TS(e,Lp[s],a?"":o);an.add(l);const h=document.createElement("div");h.className="mk",yt("marks").appendChild(h),Pi.push({g:l,L:c,lau:e,el:h,pos:new R(t,0,n),head:Ht()*6.28,v:1,vmax:11.5+Ht()*1.5,d:1e9,state:"troi",res:"",prog:0,wander:Ht()*100,known:!1,warned:!1,lost:!1,sneaky:e&&s===la-1,name:a?"không số hiệu":o,kind:Lp[s],cargo:e?Pp.splice(Math.floor(Ht()*Pp.length),1)[0]:"",txt:""})}const Aa=new bt;Aa.position.set(.5,4.92,0);tn.add(Aa);Aa.add(vt(.28,.1,1,Ce.black));const Ra=new me(Ef,new An({color:2117887})),Ca=new me(Ef,new An({color:16719904}));Ra.scale.setScalar(.11);Ca.scale.setScalar(.11);Ra.position.set(0,.1,-.33);Ca.position.set(0,.1,.33);Aa.add(Ra,Ca);const Kl=new Ea(3170559,0,45,1.6);Kl.position.set(.5,5.6,0);tn.add(Kl);const Zl=rm(3828735),Jl=rm(16726570);Zl.position.copy(Ra.position);Jl.position.copy(Ca.position);Aa.add(Zl,Jl);const Tu=new $t({uniforms:{uC:{value:new Ae},uA:{value:0}},side:zn,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uC; uniform float uA; varying vec3 vD;
    void main(){ float a = uA * (1. - 0.55 * smoothstep(0.02, 0.6, vD.y)); gl_FragColor = vec4(uC, a); }`}),vc=new me(new Sn(3e3,32,16),Tu);vc.renderOrder=1;an.add(vc);const xc=qn?1800:3600,Gs=70,dr=new Float32Array(xc*3),om=new Float32Array(xc*6);for(let s=0;s<xc;s++)dr.set([(Ht()*2-1)*Gs,Ht()*55-15,(Ht()*2-1)*Gs],s*3);const Af=new Gt;Af.setAttribute("position",new Ft(om,3).setUsage(Un));const am=new rc({color:11123919,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),so=new Ku(Af,am);so.frustumCulled=!1;an.add(so);function AS(s){if(so.visible=Ee.storm>.03,am.opacity=.3*Ee.storm,!so.visible)return;so.position.copy(kt.position);const e=-6,t=3,n=24,i=r=>r>Gs?r-2*Gs:r<-Gs?r+2*Gs:r;for(let r=0;r<xc;r++){const o=r*3;let a=dr[o+1]-n*s,l=i(dr[o]+e*s),c=i(dr[o+2]+t*s);a<-15&&(a+=55,l=(Math.random()*2-1)*Gs,c=(Math.random()*2-1)*Gs),dr[o]=l,dr[o+1]=a,dr[o+2]=c,om.set([l,a,c,l+e*.05,a-1.2,c+t*.05],r*6)}Af.attributes.position.needsUpdate=!0}const ro=s=>440*Math.pow(2,(s-69)/12),RS={tuan:[[50,53,57,60],[48,52,55,62],[47,50,55,59],[45,50,53,57]],duoi:[[50,53,57,62],[46,50,53,58],[48,52,55,60],[45,49,52,57]],sang:[[50,54,57,62],[45,49,52,57],[47,50,54,59],[43,47,50,55]]},lm={tuan:72,duoi:120,sang:80};function CS(s){const e=s.createGain();e.gain.value=0,e.connect(s.destination);const t=s.createBuffer(2,s.sampleRate*2.6,s.sampleRate);for(let d=0;d<2;d++){const p=t.getChannelData(d);for(let x=0;x<p.length;x++)p[x]=(Math.random()*2-1)*Math.pow(1-x/p.length,3)}const n=s.createConvolver();n.buffer=t;const i=s.createGain();i.gain.value=.4,n.connect(i).connect(e);const r=s.createGain();r.connect(e),r.connect(n);const o=s.createGain();o.gain.value=0,o.connect(s.destination);const a=(d,p,x)=>{const v=s.createBufferSource();v.buffer=Ot.buf,v.loop=!0,v.playbackRate.value=.7+Math.random()*.6;const m=s.createBiquadFilter();m.type=d,m.frequency.value=p,m.Q.value=x;const g=s.createGain();return g.gain.value=0,v.connect(m).connect(g).connect(o),v.start(),g},l=a("highpass",1600,.4),c=a("bandpass",380,.8),h=s.createOscillator();h.type="square";const f=s.createBiquadFilter();f.type="lowpass",f.frequency.value=1800;const u=s.createGain();u.gain.value=0,h.connect(f).connect(u).connect(s.destination),h.start(),Ot.mus={out:e,bus:r,next:s.currentTime+.2,step:0},Ot.wx={wout:o,rainG:l,windG:c,so:h,sirG:u},setInterval(PS,60)}function PS(){const s=Ot&&Ot.mus;if(!s)return;const e=Ot.ctx;for(s.next<e.currentTime&&(s.next=e.currentTime+.05);s.next<e.currentTime+.25;)DS(s.step,s.next),s.next+=30/lm[Ee.mood],s.step++}function er(s,e,t,n){const i=Ot.ctx.createGain();return i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(e,s+t),i.gain.exponentialRampToValueAtTime(1e-4,s+n),i.connect(Ot.mus.bus),i}function oo(s,e,t,n,i,r=0){const o=Ot.ctx.createOscillator();return o.type=s,o.frequency.value=e,o.detune.value=r,o.connect(i),o.start(t),o.stop(t+n+.1),o}function LS(s,e,t,n){const i=Ot.ctx,r=i.createBiquadFilter();r.type="lowpass",r.frequency.value=n,r.connect(er(e,.026,.9,t+1.2));for(const o of[-7,7])oo("sawtooth",ro(s),e,t+1.2,r,o)}function Mh(s,e,t){const n=er(e,t,.005,1.1);oo("triangle",ro(s),e,1.1,n),oo("sine",ro(s)*2,e,.6,er(e,t*.35,.005,.6))}function Ip(s,e,t,n,i,r){const o=Ot.ctx,a=o.createBufferSource();a.buffer=Ot.buf;const l=o.createBiquadFilter();l.type=s,l.frequency.value=e,l.Q.value=t,a.connect(l).connect(er(n,i,.002,r)),a.start(n,Math.random()),a.stop(n+r+.05)}function IS(s){const e=Ot.ctx,t=e.createOscillator();t.frequency.setValueAtTime(120,s),t.frequency.exponentialRampToValueAtTime(42,s+.14),t.connect(er(s,.45,.003,.3)),t.start(s),t.stop(s+.35)}function DS(s,e){const t=Ee.mood,n=s%8,i=RS[t][Math.floor(s/8)%4],r=240/lm[t];n===0&&i.forEach(o=>LS(o,e,r,t==="duoi"?1100:t==="sang"?1600:750)),t==="duoi"?(oo("triangle",ro(i[0]-12),e,.2,er(e,.14,.005,.22)),(n===0||n===3||n===4)&&IS(e),(n===2||n===6)&&Ip("bandpass",1900,.8,e,.16,.16),Ip("highpass",7500,.5,e,n%2?.035:.06,.05),Mh(i[s*3%4]+12,e,.04)):t==="tuan"?(n===0&&oo("triangle",ro(i[0]-12),e,r,er(e,.1,.05,r)),n%2===0&&Math.random()<.7&&Mh(i[(s/2|0)%4]+(Math.random()<.3?24:12),e,.035)):(n===0&&oo("triangle",ro(i[0]-12),e,r,er(e,.09,.1,r)),Mh(i[n%4]+(n<4?12:24),e,.03))}function NS(s){if(!Ot||!Ot.wx)return;const e=Ot.ctx,t=e.currentTime+s;for(const[n,i,r,o]of[["lowpass",150,.9,4],["bandpass",900,s<1?.35:.08,.5]]){const a=e.createBufferSource();a.buffer=Ot.buf,a.playbackRate.value=.5;const l=e.createBiquadFilter();l.type=n,l.frequency.value=i;const c=e.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+.06),c.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(l).connect(c).connect(Ot.wx.wout),a.start(t),a.stop(t+o+.1)}}const US=s=>Math.atan2(Math.sin(s),Math.cos(s));function FS(s){let e=!1;for(const t of Pi){const n=t.pos.x-he.pos.x,i=t.pos.z-he.pos.z,r=Math.hypot(n,i);t.d=r,r<260&&(t.known=!0),t.state==="troi"&&t.lau&&!t.sneaky&&Ee.started&&!Ee.over&&r<(t.lost?260:170)&&(t.state="chay",t.warned=!1,_i(`Tàu ${t.name} phát hiện tàu Hải quan, tăng tốc bỏ chạy! Đuổi theo!`,"bad"));let o=t.head,a=1.2,l=.12;t.state==="troi"||t.state==="xong"&&t.res==="ok"?o=t.head+Math.sin(Pt*.07+t.wander)*.6:t.state==="chay"?(e=!0,l=.5,o=Math.atan2(-i,n)+Math.sin(Pt*.45+t.wander)*.55,a=r>700?6:t.vmax,r>1300&&(t.state="troi",t.lost=!0,_i(`Tàu ${t.name} đã chạy khỏi tầm bám. Tiếp tục tuần tra, gặp lại thì chặn.`,"info"))):a=0;let c=Math.cos(o),h=-Math.sin(o);for(const A of pi){const w=t.pos.x-A.grp.position.x-A.ox,T=t.pos.z-A.grp.position.z-A.oz,b=Math.hypot(w,T),y=A.R+90-b;y>0&&(c+=w/b*y/35,h+=T/b*y/35),b<A.R+8&&(t.pos.x+=w/b*(A.R+8-b),t.pos.z+=T/b*(A.R+8-b))}if(a>0){o=Math.atan2(-h,c);const A=US(o-t.head);t.head+=Math.max(-l*s,Math.min(l*s,A))}t.v+=(a-t.v)*(1-Math.exp(-s*(a>t.v?.6:t.state==="dung"?.9:.35)));const f=Math.cos(t.head),u=-Math.sin(t.head);if(t.pos.x+=f*t.v*s,t.pos.z+=u*t.v*s,r<13&&r>.01){const A=n/r,w=i/r,T=13-r;t.pos.x+=A*T*.6,t.pos.z+=w*T*.6,he.pos.x-=A*T*.4,he.pos.z-=w*T*.4,Math.abs(he.v)>2&&(Xt.shake=Math.min(1,Math.abs(he.v)/12)),he.v*=.9}const d=t.pos.x,p=t.pos.z,x=it.amp,v=t.L*.35,m=ri(d+f*v,p+u*v,Pt,x),g=ri(d-f*v,p-u*v,Pt,x),M=ri(d-u*2,p+f*2,Pt,x),_=ri(d+u*2,p-f*2,Pt,x);t.g.position.set(d,(m+g+M+_)/4-.15,p),t.g.rotation.set(-Math.atan2(M-_,4)*.7,t.head,Math.atan2(m-g,v*2)*.8+(t.v>6?.04:0));const L=Math.min(1,t.v/9);if(r<900&&L>.1){let A=70*L*s;for(;A>0;){if(A>=1||Math.random()<A){const w=Math.random()<.5?-1:1,T=d-f*t.L*.48,b=p-u*t.L*.48;$l(T+(Math.random()-.5)*2,t.g.position.y+.1,b+(Math.random()-.5)*2,-f*1.5,.4+Math.random()*1.2*L,-u*1.5,2.2+Math.random()*2,.5+Math.random()*.6);const y=d+f*t.L*.38,P=p+u*t.L*.38;L>.5&&$l(y-u*w*1.6,t.g.position.y+.2,P+f*w*1.6,-u*w*2.5*L,1+Math.random()*2*L,f*w*2.5*L,.7,.35)}A-=1}}}Ee.over||(Ee.mood=e?"duoi":"tuan")}function OS(s){s.state="dung",Ee.score+=50,_i(`Tàu ${s.name} đã dừng máy. Áp sát, giảm tốc để kiểm tra.`,"info")}function zS(s){Ee.checked++,s.state="xong",s.lau?(s.res="giu",Ee.caught++,Ee.score+=300,_i(`Kiểm tra tàu ${s.name}: phát hiện ${s.cargo}. Tạm giữ tàu, lập biên bản!`,"good")):(s.res="ok",Ee.score+=60,_i(`Tàu ${s.name}: giấy tờ đầy đủ, hải sản đúng khai báo. Cho tàu đi tiếp.`,"info"))}function BS(s){Ee.over=!0,Ee.tEnd=performance.now()/1e3,Ee.mood="sang",Ee.act=!1,Tn.w="quang",(Tn.t==="dem"||Tn.t==="hoanghon")&&(Tn.t="binhminh"),Ao(16),_i(s||"Đã bắt giữ đủ 3 tàu buôn lậu. Mây tan, trời quang dần trên vịnh…","good"),setTimeout(hm,8e3)}const cm=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;function hm(){const s=Ee.tEnd-Ee.t0,e=Math.max(0,Math.round(900-s)),t=Ee.score+e,n=s<420?3:s<720?2:1;yt("endBody").innerHTML=`<p class="stars">${"★".repeat(n)}${"☆".repeat(3-n)}</p>
    <div class="stats">
      <div class="stat"><i>Thời gian</i><b>${cm(s)}</b></div>
      <div class="stat"><i>Tàu đã kiểm tra</i><b>${Ee.checked}/${la}</b></div>
      <div class="stat"><i>Điểm nghiệp vụ</i><b>${Ee.score}</b></div>
      <div class="stat"><i>Thưởng thời gian</i><b>+${e}</b></div>
      ${ti.endStats()}
      <div class="stat total"><i>Tổng điểm</i><b>${t} điểm</b></div>
    </div>`,yt("end").hidden=!1}function kS(s){let e=null,t=1e9;for(const c of Pi)if(c.state!=="xong"&&c.d<450){const h=c.d-(c.state==="chay"?300:0);h<t&&(t=h,e=c)}Ee.focus=e;let n="Tìm tàu lạ trên radar",i=!1,r="";const o=Math.abs(he.v)*1.944;e&&(e.state==="chay"?(r="dung",i=e.d<75,n=i?"Giữ: ra lệnh dừng tàu":`Đuổi tới dưới 75 m (còn ${Math.round(e.d)} m)`):(r="kt",e.d>=40?n=`Áp sát dưới 40 m (còn ${Math.round(e.d)} m)`:o>7?n="Giảm tốc dưới 7 hải lý/giờ":(i=!0,n="Giữ: kiểm tra tàu"))),Ee.over&&(i=!1,n="Đã hoàn thành chuyến tuần tra");const a=Ee.act&&i;Ee.siren=a&&r==="dung";for(const c of Pi)(c!==e||!a)&&(c.prog=Math.max(0,c.prog-s*.25));a&&(e.prog+=s/(r==="dung"?3.5:2.6),r==="dung"&&!e.warned&&(e.warned=!0,_i(`Loa: “Hải quan Việt Nam! Yêu cầu tàu ${e.name} dừng máy để kiểm tra!”`,"info")),r==="kt"&&e.sneaky&&e.prog>.45?(e.sneaky=!1,e.state="chay",e.prog=0,e.warned=!1,_i(`Tàu ${e.name} bất ngờ nổ máy bỏ chạy! Đuổi theo!`,"bad")):e.prog>=1&&(e.prog=0,r==="dung"?OS(e):zS(e)));const l=!!e&&!Ee.over&&(r==="dung"?e.d<75:e.d<40);_r.classList.toggle("hide",!l&&!(e&&e.prog>0)),_r.classList.toggle("off",!i),_r.style.setProperty("--p",e?Math.min(1,e.prog).toFixed(3):0),Rp.textContent!==n&&(Rp.textContent=n)}const Rf={la:["Tàu lạ","#ffd54a"],troi:["chưa kiểm tra","#ffd54a"],chay:["đang bỏ chạy","#ff5252"],dung:["đã dừng máy","#ffa040"],giu:["đã tạm giữ","#4fc3f7"],ok:["hợp lệ","#3ddc84"]},Cf=s=>s.state==="xong"?s.res:s.state==="troi"&&!s.known?"la":s.state;function HS(){const s=innerWidth,e=innerHeight;kt.updateMatrixWorld();for(const t of Pi){const n=t.el,i=t===Ee.focus;if(t.d>1500||t.state==="xong"&&t.d>500){n.style.display="none";continue}mn.set(t.pos.x,t.g.position.y+9,t.pos.z).project(kt);let r=(mn.x*.5+.5)*s,o=(-mn.y*.5+.5)*e,a="";const l=mn.z>1;if(l||r<0||r>s||o<0||o>e){if(!i){n.style.display="none";continue}let p=r-s/2,x=o-e/2;l&&(p=-p,x=-x);const v=Math.min((s/2-70)/Math.max(Math.abs(p),.001),(e/2-100)/Math.max(Math.abs(x),.001));r=s/2+p*v,o=e/2+x*v,a=`<b style="display:inline-block;transform:rotate(${Math.atan2(x,p)}rad)">➜</b> `}const c=(n.offsetWidth||160)/2+6;r=Math.max(c,Math.min(s-c,r)),o=Math.max(40,o);const[h,f]=Rf[Cf(t)],u=t.known?`Tàu ${t.name}`:"",d=a+(u?`${u} · ${h}`:h)+` · ${Math.round(t.d)} m`;d!==t.txt&&(t.txt=d,n.innerHTML=d),n.style.display="",n.style.borderLeftColor=f,hf(n,t.d,i,f),n.style.transform=`translate(${r|0}px, ${o|0}px) translate(-50%, -100%)`+(i?" scale(1.12)":"")}}const Qr=yt("radar"),VS=Qr.getContext("2d");function GS(){const s=Math.min(devicePixelRatio,2),e=Qr.clientWidth,t=e/2;Qr.width!==e*s&&(Qr.width=Qr.height=e*s);const n=VS;n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,e,e),n.save(),n.beginPath(),n.arc(t,t,t-1,0,7),n.clip();const i=n.createRadialGradient(t,t,0,t,t,t);i.addColorStop(0,"rgba(6,40,40,.32)"),i.addColorStop(1,"rgba(2,14,20,.55)"),n.fillStyle=i,n.fill();const r=1e3,o=(t-4)/r,a=Math.cos(he.head),l=-Math.sin(he.head),c=-l,h=a,f=(p,x)=>{const v=p-he.pos.x,m=x-he.pos.z;return[t+(v*c+m*h)*o,t-(v*a+m*l)*o]};n.fillStyle="rgba(170,200,170,.5)";for(const p of pi){const[x,v]=f(p.grp.position.x+p.ox,p.grp.position.z+p.oz);n.beginPath(),n.arc(x,v,Math.max(1.5,p.R/1.25*o),0,7),n.fill()}n.strokeStyle="rgba(95,224,200,.22)",n.lineWidth=1;for(const p of[1/3,2/3])n.beginPath(),n.arc(t,t,(t-4)*p,0,7),n.stroke();n.beginPath(),n.moveTo(t,4),n.lineTo(t,e-4),n.moveTo(4,t),n.lineTo(e-4,t),n.strokeStyle="rgba(95,224,200,.1)",n.stroke(),n.strokeStyle="rgba(95,224,200,.45)";for(let p=0;p<36;p++){const x=p*Math.PI/18+he.head-Math.PI/2,v=t-2,m=t-(p%9===0?9:5);n.beginPath(),n.moveTo(t+Math.cos(x)*v,t+Math.sin(x)*v),n.lineTo(t+Math.cos(x)*m,t+Math.sin(x)*m),n.stroke()}{const p=he.head-Math.PI/2,x=t-15;n.fillStyle="rgba(255,213,74,.9)",n.font='800 9px "Be Vietnam Pro",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("B",t+Math.cos(p)*x,t+Math.sin(p)*x)}const u=Pt*2.4%(Math.PI*2),d=n.createConicGradient?n.createConicGradient(u-Math.PI/2-.9,t,t):null;d&&(d.addColorStop(0,"rgba(95,224,200,0)"),d.addColorStop(.143,"rgba(95,224,200,.32)"),d.addColorStop(.144,"rgba(95,224,200,0)"),n.fillStyle=d,n.fillRect(0,0,e,e));for(const p of Pi){let[x,v]=f(p.pos.x,p.pos.z);const m=Math.atan2(x-t,-(v-t)),g=((u-m)%6.283+6.283)%6.283;if(Math.hypot(x-t,v-t)>t-6){if(p!==Ee.focus)continue;const _=Math.atan2(v-t,x-t);x=t+Math.cos(_)*(t-6),v=t+Math.sin(_)*(t-6)}n.globalAlpha=.35+.65*Math.exp(-g*1.3),n.fillStyle=Rf[Cf(p)][1],n.shadowColor=n.fillStyle,n.shadowBlur=6,n.beginPath(),n.arc(x,v,p===Ee.focus?4:3,0,7),n.fill(),n.shadowBlur=0,p===Ee.focus&&(n.strokeStyle=n.fillStyle,n.globalAlpha=.8,n.beginPath(),n.arc(x,v,7+Math.sin(Pt*5)*1.5,0,7),n.stroke())}n.globalAlpha=1,ti.radar(n,f,t,o),n.globalAlpha=1,n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(t,t-6),n.lineTo(t-4,t+5),n.lineTo(t+4,t+5),n.fill(),n.strokeStyle="rgba(95,224,200,.5)",n.lineWidth=1.5,n.beginPath(),n.arc(t,t,t-1,0,7),n.stroke()}const ya=yt("map"),Zo=ya.querySelector("canvas"),WS=Zo.getContext("2d");function _c(){ya.hidden=!ya.hidden}function XS(){const s=Math.min(devicePixelRatio,2),e=innerWidth,t=innerHeight;(Zo.width!==e*s||Zo.height!==t*s)&&(Zo.width=e*s,Zo.height=t*s);const n=WS;n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,e,t);const i=Math.min(e,t)/2/2e3,r=e/2,o=t/2,a=(p,x)=>[r+(p-he.pos.x)*i,o+(x-he.pos.z)*i];n.strokeStyle="rgba(120,170,220,.12)",n.lineWidth=1;const l=Math.floor((he.pos.x-4e3)/500)*500,c=Math.floor((he.pos.z-4e3)/500)*500;for(let p=0;p<17;p++){const[x]=a(l+p*500,0),[,v]=a(0,c+p*500);n.beginPath(),n.moveTo(x,0),n.lineTo(x,t),n.stroke(),n.beginPath(),n.moveTo(0,v),n.lineTo(e,v),n.stroke()}n.fillStyle="#4f6b4a";for(const p of pi){const[x,v]=a(p.grp.position.x+p.ox,p.grp.position.z+p.oz);n.beginPath(),n.arc(x,v,p.R/1.25*i,0,7),n.fill()}for(const p of jl){const[x,v]=a(p.position.x,p.position.z);n.fillStyle=p.userData.base.r>.5?"#e53935":"#43a047",n.fillRect(x-1.5,v-1.5,3,3)}n.font="600 12px -apple-system,Segoe UI,Roboto,Arial",n.textAlign="center";for(const p of Pi){const[x,v]=a(p.pos.x,p.pos.z),[m,g]=Rf[Cf(p)];n.fillStyle=g,n.beginPath(),n.arc(x,v,5,0,7),n.fill(),n.fillText(p.known?`${p.name} · ${m}`:m,x,v-9)}ti.map(n,a);const[h,f]=a(he.pos.x,he.pos.z),u=Math.cos(he.head),d=-Math.sin(he.head);n.fillStyle="#fff",n.beginPath(),n.moveTo(h+u*11,f+d*11),n.lineTo(h-u*7-d*6,f-d*7+u*6),n.lineTo(h-u*7+d*6,f-d*7-u*6),n.fill(),n.fillStyle="rgba(255,255,255,.85)",n.font="700 14px -apple-system,Segoe UI,Roboto,Arial",n.fillText("B",e-30,90),n.fillText("▲",e-30,74),n.textAlign="left",n.font="12px -apple-system,Segoe UI,Roboto,Arial",n.fillStyle="rgba(255,255,255,.7)",n.fillText("Hải đồ vịnh · ô lưới 500 m · Tàu HQ 14-01-09 ở giữa",16,t-60)}function qS(s,e){FS(s),kS(s),Ee.storm+=(Ee.stormTo-Ee.storm)*(1-Math.exp(-s*.45)),Ee.nextBolt-=s,Ee.bolt&&Ee.storm>.3&&Ee.nextBolt<=0&&(Ee.nextBolt=5+Math.random()*11,Ee.flash=1,Ee.flash2=.1+Math.random()*.12,NS(.4+Math.random()*2.4)),Ee.flash2>0&&(Ee.flash2-=s,Ee.flash2<=0&&(Ee.flash=Math.max(Ee.flash,.85))),Ee.flash*=Math.exp(-s*7);const t=Ee.flash*Ee.storm;_n.toneMappingExposure=it.exp+t*1.3,pf.intensity=it.hemi+t*2.5,uc.uniforms.uLit.value.setHex(it.sunCol).multiplyScalar(it.cbr).addScalar(t*.9),gc.material.opacity=Math.max(0,it.night-.3)*1.3*(1-Ee.storm)*it.starF,AS(s),vc.position.copy(kt.position);const n=Pt*3.5%2<1;Ra.material.color.setRGB(.12,.3,1).multiplyScalar(Ee.siren&&n?8:.3),Ca.material.color.setRGB(1,.12,.1).multiplyScalar(Ee.siren&&!n?8:.3),Kl.color.setHex(n?3170559:16724e3),Kl.intensity=Ee.siren?40:0;const i=Math.pow(Math.max(0,Math.sin(Pt*22)),2),r=1.6+it.night*2.2;if(Zl.material.opacity=Ee.siren&&n?.5+.5*i:0,Jl.material.opacity=Ee.siren&&!n?.5+.5*i:0,Zl.scale.setScalar(r*(.8+.4*i)),Jl.scale.setScalar(r*(.8+.4*i)),Ot&&Ot.wx){const a=Ot.ctx.currentTime,l=Ot.wx,c=ns?1:0;Ot.mus.out.gain.setTargetAtTime(c*.6,a,.3),l.wout.gain.setTargetAtTime(c,a,.3),l.rainG.gain.setTargetAtTime(.13*Ee.storm,a,.5),l.windG.gain.setTargetAtTime(.09*Ee.storm*(.6+.4*Math.sin(Pt*.37)*Math.sin(Pt*.11)),a,.5),l.so.frequency.setTargetAtTime(Pt%1<.5?960:720,a,.01),l.sirG.gain.setTargetAtTime(Ee.siren&&ns?.06:0,a,.05)}if(HS(),GS(),ya.hidden||XS(),Ee.started){const a=(Ee.over?Ee.tEnd:e)-Ee.t0,l=`Bắt <b>${Ee.caught}/${yS}</b> · Kiểm ${Ee.checked}/${la} · ${cm(a)} · ${Ee.score} đ`+ti.obj();Cp.innerHTML!==l&&(Cp.innerHTML=l)}const o=Ee.perf;if(o.acc+=s,o.n++,o.acc>2.5){const a=o.acc/o.n*1e3;o.acc=0,o.n=0,a>24&&Ee.started&&(li.enabled?(li.enabled=!1,yt("bAO").classList.remove("on")):o.pr>.75&&(o.pr=Math.max(.75,o.pr-.2),_n.setPixelRatio(o.pr),Ps.setPixelRatio(o.pr)))}}addEventListener("keydown",s=>{(s.code==="Space"||s.code==="KeyE")&&(Ee.act=!0),s.code==="KeyB"&&_c(),s.code==="KeyM"&&yt("bSnd").click()});addEventListener("keyup",s=>{(s.code==="Space"||s.code==="KeyE")&&(Ee.act=!1)});_r.addEventListener("pointerdown",s=>{_r.setPointerCapture(s.pointerId),Ee.act=!0,Ls()});for(const s of["pointerup","pointercancel"])_r.addEventListener(s,()=>Ee.act=!1);ya.addEventListener("pointerdown",_c);yt("bMap").onclick=_c;Qr.addEventListener("click",_c);const Eu=yt("menu");yt("bMenu").onclick=()=>Eu.classList.toggle("open");addEventListener("pointerdown",s=>{Eu.contains(s.target)||Eu.classList.remove("open")});yt("bAgain").onclick=()=>location.reload();yt("bMore").onclick=()=>{yt("end").hidden=!0,ti.endless()};const Ps=new qy(_n,new ai(innerWidth,innerHeight,{type:gi,samples:4}));Ps.addPass(new Yy(an,kt));const li=new Zi(an,kt,innerWidth,innerHeight);li.updateGtaoMaterial({radius:.7,distanceExponent:1.5,thickness:1.2,scale:1.1,samples:16});li.blendIntensity=1;{const s=[hc,Zs,ts,gc,_f,bf,vf,so,vc],e=li.render.bind(li);li.render=(...t)=>{const n=s.concat(ti.aoHide()),i=n.map(r=>r.visible);n.forEach(r=>r.visible=!1),e(...t),n.forEach((r,o)=>r.visible=i[o])}}li.enabled=!qn;Ps.addPass(li);Ps.addPass(new cf({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); if (any(isnan(c)) || any(isinf(c))) c = vec4(0., 0., 0., 1.); gl_FragColor = vec4(min(c.rgb, vec3(40.)), 1.); }`}));const um=new vo(new ve(innerWidth,innerHeight),.35,.55,.9);Ps.addPass(um);Ps.addPass(new Ky);const Pf=new cf({uniforms:{tDiffuse:{value:null},uTime:{value:0},uAmt:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uAmt; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+uTime)*43758.5453); }
    void main(){ vec2 off=(vUv-.5)*.0028*uAmt; vec3 c=vec3(texture2D(tDiffuse,vUv+off).r, texture2D(tDiffuse,vUv).g, texture2D(tDiffuse,vUv-off).b);
      float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,1.+.1*uAmt);
      c=mix(c, c*c*(3.-2.*c), .18*uAmt);
      // tách tông kiểu phim: vùng tối ngả xanh ngọc, vùng sáng ngả vàng ấm (nhẹ, không làm lệch màu da/cờ)
      float L2=dot(c,vec3(.2126,.7152,.0722));
      c+=uAmt*(vec3(-.010,.006,.016)*(1.-smoothstep(0.,.45,L2)) + vec3(.02,.008,-.016)*smoothstep(.5,1.,L2));
      c=max(c,vec3(0.));
      float d=distance(vUv,vec2(.5)); c*=mix(1., mix(1.,.74,smoothstep(.35,.9,d)), uAmt);
      c+= (h(vUv*800.)-.5)*.022*uAmt;
      gl_FragColor=vec4(c,1.); }`});Ps.addPass(Pf);let Jo=!0;const As={binhminh:{gain:.45,elev:5,azim:95,turb:4,ray:2,mie:.005,sunCol:16757884,sunI:2.6,hemi:.4,fog:14205878,dens:3e-4,exp:.6,night:0,water:734274,bloom:.4,cover:.55,cbr:1.3,cshade:8220538,amp:.32},trua:{gain:.16,elev:58,azim:160,turb:2,ray:1.2,mie:.003,sunCol:16774372,sunI:3.4,hemi:.7,fog:11847375,dens:2e-4,exp:.6,night:0,water:673108,bloom:.22,cover:.5,cbr:2.2,cshade:8885930,amp:.42},chieu:{gain:.22,elev:14,azim:215,turb:2.5,ray:1.5,mie:.004,sunCol:16766632,sunI:3,hemi:.5,fog:12766678,dens:25e-5,exp:.6,night:0,water:670796,bloom:.32,cover:.52,cbr:1.8,cshade:9210520,amp:.45},hoanghon:{gain:.6,elev:1.5,azim:250,turb:8,ray:3,mie:.007,sunCol:16747084,sunI:2.2,hemi:.25,fog:12619900,dens:3e-4,exp:.7,night:.3,water:1190202,bloom:.5,cover:.54,cbr:1.1,cshade:6966876,amp:.38},bao:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.55,hemi:.16,fog:725275,dens:.0011,exp:.8,night:1,water:267807,bloom:.8,cover:.9,cbr:.12,cshade:856608,amp:.68},dem:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.4,hemi:.1,fog:461846,dens:8e-4,exp:.75,night:1,water:202016,bloom:.75,cover:.56,cbr:.05,cshade:658968,amp:.5}};for(const s in As)As[s]={veil:0,starF:1,...As[s]};As.bao.veil=.4;As.bao.starF=0;const YS=["binhminh","trua","chieu","hoanghon","dem"],it={...As.bao},Sl=new R,Qo=new R,Dp=(s,e,t)=>t.setFromSphericalCoords(1,xi.degToRad(90-s),xi.degToRad(e)),ea=(s,e,t)=>new Ae(s).lerp(new Ae(e),t).getHex();function Lf(){Dp(it.elev,it.azim,Sl),mr.sunPosition.value.copy(Sl),mr.skyGain.value=it.gain,mr.turbidity.value=it.turb,mr.rayleigh.value=it.ray,mr.mieCoefficient.value=it.mie,it.elev>1?Qo.copy(Sl):Dp(32,130,Qo),qi.color.setHex(it.sunCol),qi.intensity=it.sunI,pf.intensity=it.hemi,an.fog.color.setHex(it.fog),an.fog.density=it.dens,Tu.uniforms.uC.value.setHex(it.fog),Tu.uniforms.uA.value=it.veil,Ks.uniforms.uFogC.value.setHex(it.fog),Ks.uniforms.uFogD.value=it.dens*Math.min(1,it.veil*2),_n.toneMappingExposure=it.exp;const s=Ks.uniforms,e=Math.max(Qo.y,.05);s.uSunDir.value.copy(Qo),s.uSunCol.value.setHex(it.sunCol).multiplyScalar(it.sunI*(it.night>.9?.25:1)),s.uDeep.value.setHex(it.water).multiplyScalar(.25+it.sunI*e*.35+it.hemi*.5),s.uSSS.value.setHex(3116927).multiplyScalar(it.sunI*.12*(1-it.night)),s.uFoamCol.value.setRGB(1,1,1).multiplyScalar(.12+it.sunI*e*.35+it.hemi*.55),s.uAmp.value=it.amp,s.uCrest.value=.3*it.amp+.02;const t=uc.uniforms;t.uSun.value.copy(Sl),t.uCover.value=it.cover,t.uLit.value.setHex(it.sunCol).multiplyScalar(it.cbr),t.uShade.value.setHex(it.cshade).multiplyScalar(it.cbr*.6);const n=it.night;Ce.win.emissiveIntensity=n*1.6,Ce.glass.emissiveIntensity=n*.35;for(const o of nm)o.m.material.color.copy(o.base).multiplyScalar(.8+n*5);mf.intensity=gf.intensity=n*6,tr.intensity=n*120,s.uSpotI.value=n*3,gc.material.opacity=Math.max(0,n-.3)*1.3;const i=.25+.75*(1-n*.85);ql.uniforms.uCol.value.setRGB(i,i,i*1.05);const r=.1+it.sunI*e*.16+it.hemi*.35;Sf.uniforms.uCol.value.setHex(it.fog).lerp(new Ae(7040883),.6).multiplyScalar(Math.min(1.2,r*1.6)),um.strength=Jo?it.bloom:0}let Fn=null;function jS(s,e=2.2){Fn={from:{...it},to:typeof s=="string"?As[s]:s,t:0,lastEnv:0,dur:e},document.querySelectorAll("#tod button").forEach(t=>t.classList.toggle("on",t.dataset.p===s))}const If={giong:{ten:"Giông bão",veil:.55,starF:0,rain:1,bolt:!0,cover:.9,amp:.68,fog:3,fogCol:7305860,fogMix:.7,sun:.35,sky:.45,cbr:.5},mua:{ten:"Mưa",veil:.4,starF:0,rain:.5,bolt:!1,cover:.8,amp:.5,fog:2,fogCol:9082012,fogMix:.5,sun:.6,sky:.65,cbr:.7},suong:{ten:"Sương mù",veil:.93,starF:.05,rain:0,bolt:!1,cover:.9,amp:.3,fog:0,fogCol:12174024,fogMix:.8,sun:.7,sky:.8,cbr:.9},quang:{ten:"Quang đãng",veil:0,starF:1,rain:0,bolt:!1,cover:0,amp:0,fog:1,fogCol:0,fogMix:0,sun:1,sky:1,cbr:1}},fm={dem:"Đêm",binhminh:"Bình minh",trua:"Trưa",chieu:"Chiều",hoanghon:"Hoàng hôn"},Tn={w:"giong",t:"dem"};function $S(s,e){if(s==="dem"&&e==="giong")return{...As.bao};const t=As[s],n=If[e],i=1-t.night,r={...t};return r.cover=Math.max(t.cover,n.cover),n.amp&&(r.amp=n.amp),r.dens=e==="suong"?Math.max(t.dens*3,.0032):t.dens*n.fog,e==="suong"?r.fog=ea(t.fog,ea(2501942,n.fogCol,i),n.fogMix):n.fogMix&&(r.fog=ea(t.fog,n.fogCol,n.fogMix*i)),r.veil=n.veil,r.starF=n.starF,r.sunI=t.sunI*(1-(1-n.sun)*i),r.gain=t.gain*(1-(1-n.sky)*i),r.cbr=t.cbr*n.cbr,r.cshade=ea(t.cshade,3817544,(1-n.cbr)*i),r}function Ao(s=3){const e=If[Tn.w];jS($S(Tn.t,Tn.w),s),Ee.stormTo=e.rain,Ee.bolt=e.bolt,yt("sub").textContent=`Tàu HQ 14-01-09 · ${fm[Tn.t]} · ${e.ten}`,document.querySelectorAll("#wxW button").forEach(t=>t.classList.toggle("on",t.dataset.w===Tn.w)),document.querySelectorAll("#wxT button").forEach(t=>t.classList.toggle("on",t.dataset.t===Tn.t))}document.querySelectorAll("#wxW button").forEach(s=>s.onclick=()=>{Tn.w=s.dataset.w,Ao()});document.querySelectorAll("#wxT button").forEach(s=>s.onclick=()=>{Tn.t=s.dataset.t,Ao()});const Df=()=>{yt("wxPanel").hidden=!yt("wxPanel").hidden,yt("bWx").classList.toggle("on",!yt("wxPanel").hidden)};yt("bWx").onclick=Df;yt("wxClose").onclick=Df;let Ot=null,ns=!0;function Ls(){if(Ot){Ot.ctx.resume();return}const s=new(window.AudioContext||window.webkitAudioContext),e=s.createGain();e.gain.value=0,e.connect(s.destination);const t=s.createBiquadFilter();t.type="lowpass",t.frequency.value=300,t.Q.value=2;const n=s.createOscillator();n.type="sawtooth";const i=s.createOscillator();i.type="square";const r=s.createGain();r.gain.value=.55,n.connect(t),i.connect(t),t.connect(r).connect(e);const o=s.createBuffer(1,s.sampleRate*2,s.sampleRate),a=o.getChannelData(0);for(let f=0;f<a.length;f++)a[f]=Math.random()*2-1;const l=s.createBufferSource();l.buffer=o,l.loop=!0;const c=s.createBiquadFilter();c.type="bandpass",c.frequency.value=700,c.Q.value=.5;const h=s.createGain();h.gain.value=0,l.connect(c).connect(h).connect(e),n.start(),i.start(),l.start(),Ot={ctx:s,master:e,o1:n,o2:i,lp:t,ng:h,buf:o},CS(s)}function dm(){if(Nf.onHorn(),!Ot||!ns)return;const{ctx:s,master:e}=Ot,t=s.createGain(),n=s.currentTime;t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(.5,n+.08),t.gain.setValueAtTime(.5,n+1.1),t.gain.linearRampToValueAtTime(0,n+1.4);const i=s.createBiquadFilter();i.type="lowpass",i.frequency.value=900;for(const r of[138,174]){const o=s.createOscillator();o.type="sawtooth",o.frequency.value=r,o.connect(i),o.start(n),o.stop(n+1.5)}i.connect(t).connect(Ot.ctx.destination)}const he={pos:new R(0,0,0),head:0,v:8,throttle:.5,rudder:0,yawRate:0},Dn=new R(1,0,0),Bi={};let Au=0,Xs=!1;const KS=["Bám đuôi","Tự do","Nóc buồng lái"],Xt={mode:0,yaw:.45,pitch:.16,dist:innerWidth<innerHeight?44:30,lastDrag:-10,shake:0};function pm(){Xt.mode=(Xt.mode+1)%3,yt("bCam").textContent=KS[Xt.mode]}addEventListener("keydown",s=>{Bi[s.code]=!0,Ls(),s.code==="KeyC"&&pm(),s.code==="KeyH"&&dm();const e=/^Digit([1-5])$/.exec(s.code);e&&(Tn.t=YS[+e[1]-1],Ao()),s.code==="KeyT"&&Df(),(s.code.startsWith("Arrow")||s.code==="Space")&&s.preventDefault()});addEventListener("keyup",s=>{Bi[s.code]=!1});yt("bCam").onclick=pm;yt("bHorn").onclick=()=>{Ls(),dm()};yt("bSnd").onclick=()=>{ns=!ns,yt("bSnd").classList.toggle("on",ns),Ls()};yt("bAO").classList.toggle("on",li.enabled);yt("bAO").onclick=()=>{li.enabled=!li.enabled,yt("bAO").classList.toggle("on",li.enabled)};yt("bPost").onclick=()=>{Jo=!Jo,yt("bPost").classList.toggle("on",Jo),Pf.uniforms.uAmt.value=Jo?1:0,Lf()};const ot={tapOn:qn||new URLSearchParams(location.search).get("laicham")==="1",tapHead:null,tapping:null,follow:null,holdHead:null,avoid:0,warnT:-99,auto:!1};function mm(){ot.tapHead=null,ot.follow=null,ot.holdHead=null}let gm=null,vm=null;{const s=yt("steer"),e=s.querySelector("i");gm=e,vm=s;const t=.12,n=r=>{const o=s.getBoundingClientRect(),a=Math.max(-1,Math.min(1,(r.clientX-(o.left+o.width/2))/(o.width/2-25)));Au=Math.abs(a)<t?0:Math.sign(a)*(Math.abs(a)-t)/(1-t),e.style.left=50+a*45+"px"};s.addEventListener("pointerdown",r=>{s.setPointerCapture(r.pointerId),Xs=!0,s.classList.add("drag"),mm(),Ls(),n(r)}),s.addEventListener("pointermove",r=>{Xs&&n(r)});const i=()=>{Xs=!1,Au=0,s.classList.remove("drag"),e.style.left="50px"};s.addEventListener("pointerup",i),s.addEventListener("pointercancel",i)}const Sa=-.35,ca=5,Ru=115,xm=s=>ca+(1-(s-Sa)/(1-Sa))*(Ru-ca);{const s=yt("thr"),e=s.querySelector("i");let t=!1;s.querySelector("b").style.top=xm(0)+24+"px";const n=i=>{const r=s.getBoundingClientRect();let a=1-(Math.max(ca,Math.min(Ru,i.clientY-r.top-25))-ca)/(Ru-ca);a=Sa+a*(1-Sa),he.throttle=Math.abs(a)<.05?0:a};s.addEventListener("pointerdown",i=>{s.setPointerCapture(i.pointerId),t=!0,ot.follow=null,Ls(),n(i)}),s.addEventListener("pointermove",i=>{t&&n(i)}),s.addEventListener("pointerup",()=>t=!1),s.addEventListener("pointercancel",()=>t=!1);var ZS=e}const xo=new me(new rf(3,4.2,48),new An({color:16766282,transparent:!0,opacity:0,depthWrite:!1,blending:mi,side:vn,fog:!1}));xo.rotation.x=-Math.PI/2;xo.renderOrder=3;an.add(xo);let Ol=9,_m=1;const bl=new Hy,Np=new ve,JS=new Vs(new R(0,1,0),0),wl=new R;function Up(s){Np.set(s.clientX/innerWidth*2-1,-(s.clientY/innerHeight)*2+1),bl.setFromCamera(Np,kt);let e,t;bl.ray.intersectPlane(JS,wl)&&wl.distanceTo(kt.position)<3e3?(e=wl.x,t=wl.z):(e=he.pos.x+bl.ray.direction.x*500,t=he.pos.z+bl.ray.direction.z*500),!(Math.hypot(e-he.pos.x,t-he.pos.z)<6)&&(ot.tapHead=Math.atan2(-(t-he.pos.z),e-he.pos.x),ot.follow=null,ot.holdHead=null,xo.position.set(e,.35,t),Ol=0,_m=Math.min(8,Math.max(1,Math.hypot(e-kt.position.x,t-kt.position.z)/45)))}{const s=new Map;let e=0;const t=_n.domElement;t.addEventListener("pointerdown",i=>{t.setPointerCapture(i.pointerId),s.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ls(),ot.tapOn&&Ee.started&&s.size===1?(ot.tapping=i.pointerId,Up(i)):s.size>1&&(ot.tapping=null)}),t.addEventListener("pointermove",i=>{const r=s.get(i.pointerId);if(r&&(ot.tapping===i.pointerId&&s.size===1?Up(i):s.size===1&&!ot.tapOn&&(Xt.yaw-=(i.clientX-r.x)*.006,Xt.pitch=Math.max(.02,Math.min(1.2,Xt.pitch+(i.clientY-r.y)*.004)),Xt.lastDrag=performance.now()/1e3),r.x=i.clientX,r.y=i.clientY,s.size===2)){const[o,a]=[...s.values()],l=Math.hypot(o.x-a.x,o.y-a.y);e&&(Xt.dist=Math.max(12,Math.min(140,Xt.dist*e/l))),e=l}});const n=i=>{s.delete(i.pointerId),e=0,ot.tapping===i.pointerId&&(ot.tapping=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{Xt.dist=Math.max(12,Math.min(140,Xt.dist*(1+i.deltaY*.001)))},{passive:!0})}yt("go").onclick=()=>{Ls(),yt("wxSlot").appendChild(yt("wxBox")),Ee.started=!0,Ee.t0=performance.now()/1e3,ti.start(),setTimeout(()=>_i("Trung tâm chỉ huy: hải tặc Hắc Long vừa đánh chìm một tàu hàng, thùng hàng trôi khắp vịnh. Vớt thùng phía trước để trang bị, rồi kiểm tra 7 tàu lạ!","info"),700);const s=yt("start");s.style.transition="opacity .5s",s.style.opacity=0,setTimeout(()=>s.remove(),500)};Lf();J0();const ni=new URLSearchParams(location.search),QS=ni.get("nhin")==="haitac";If[ni.get("tt")]&&(Tn.w=ni.get("tt"));fm[ni.get("buoi")]&&(Tn.t=ni.get("buoi"));(ni.has("tt")||ni.has("buoi"))&&(Ao(.01),Ee.storm=Ee.stormTo);if(ni.has("gan")&&Pi[+ni.get("gan")]){const s=Pi[+ni.get("gan")];he.pos.set(s.pos.x-38,0,s.pos.z+22),he.head=Math.atan2(-(s.pos.z-he.pos.z),s.pos.x-he.pos.x),he.v=2,he.throttle=.1}ni.get("gachoi")==="1"&&(he.pos.set(395,0,-95),he.head=Math.atan2(-(Yl.position.z-he.pos.z),Yl.position.x-he.pos.x),he.v=0,he.throttle=0);const Mm=new V0,Oi={y:0,p:0,r:0},Go=[];let yh=0,Fp=0,Pt=0,Op=!0;const zp=new R,Wo=new R,eb=new Li().setFromEuler(new Ri(-.06,-Math.PI/2,0,"YXZ")),Sh=17;let Cu=60;const tb=yt("gauge"),Tl=(s,e)=>{const t=Math.cos(he.head),n=Math.sin(he.head);return ri(he.pos.x+s*t+e*n,he.pos.z-s*n+e*t,Pt,it.amp)},ti=J2({scene:an,camera:kt,renderer:_n,boat:tn,ship:he,fwd:Dn,shipVel:Mf,game:Ee,vessels:Pi,towers:pi,cam:Xt,keys:Bi,isMobile:qn,QS:ni,waveH:(s,e)=>ri(s,e,Pt,it.amp),emitW:$l,toast:_i,vesselHull:Fl,shadowy:ln,deckY:gn,sailors:fS,getAudio:()=>Ot,soundOn:()=>ns,win:BS,gaChoi:Yl}),Nf=eS({scene:an,boat:tn,ship:he,fwd:Dn,game:Ee,toast:_i,emitW:$l,waveH:(s,e)=>ri(s,e,Pt,it.amp),getAudio:()=>Ot,soundOn:()=>ns,buoi:()=>Tn.t,QS:ni,CD:ti,towers:pi,renderer:_n,camera:kt,gaChoi:Yl,isMobile:qn}),Uf=(s,e)=>{let t=(s-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function Pu(s){const e=he.v<-.3?-1:1;return Math.max(-1,Math.min(1,(Uf(s,he.head)*2.4-he.yawRate*1.6)*e))}const nb={xuong:"Xuồng hải tặc",vutrang:"Tàu vũ trang",me:"Tàu mẹ Hắc Long"};function Bp(){let s=null,e=600;for(const n of ti.foes)!n.dead&&n.d<e&&(e=n.d,s={kind:"foe",ref:n,name:nb[n.type]||"Hải tặc"});if(s)return s;const t=Ee.focus;e=500,t&&t.state!=="xong"&&(s={kind:"tau",ref:t,name:t.known?`Tàu ${t.name}`:"Tàu lạ"},e=Math.min(e,t.d));for(const n of ti.vp.crates){if(n.picked)continue;const i=Math.hypot(n.root.position.x-he.pos.x,n.root.position.z-he.pos.z);i<e&&(e=i,s={kind:"thung",ref:n,name:bi[n.id]&&bi[n.id].ten||"Thùng hàng"})}return s}function ib(){const s=ot.follow,e=s.ref;let t,n,i=0,r=!1;if(s.kind==="foe"){if(e.dead)return null;t=e.pos.x,n=e.pos.z,i=e.type==="me"?160:70}else if(s.kind==="tau"){if(e.state==="xong")return null;t=e.pos.x,n=e.pos.z,r=e.state==="chay",i=24}else{if(e.picked)return null;t=e.root.position.x,n=e.root.position.z}const o=t-he.pos.x,a=n-he.pos.z,l=Math.hypot(o,a);let c=Math.atan2(-a,o);return s.kind==="foe"&&l<i&&(c+=Math.PI/2*(Uf(c,he.head)>=0?-1:1)),he.throttle=r?1:s.kind==="thung"?Math.max(.45,Math.min(1,l/60)):Math.max(s.kind==="tau"?.05:.3,Math.min(1,(l-i)/90)),Pu(c)}function sb(s,e){const t=Math.max(0,he.v);let n=0;if(t>1.5){const r=30+t*4;for(const o of pi){const a=o.grp.position.x+o.ox-he.pos.x,l=o.grp.position.z+o.oz-he.pos.z,c=a*Dn.x+l*Dn.z;if(c<=0||c>r+o.R)continue;const h=a*Dn.z-l*Dn.x,f=o.R+9;Math.abs(h)>f||(n+=(h>=0?-1:1)*(1-Math.max(0,c-o.R)/r)*(1-Math.abs(h)/f)*2.2)}}ot.avoid+=(n-ot.avoid)*(1-Math.exp(-e*4));const i=Math.abs(ot.avoid)>.2;return vm.classList.toggle("warn",i),i&&Pt-ot.warnT>6&&Ee.started&&(ot.warnT=Pt,_i("Trợ lái: núi đá phía trước — tự bẻ lái tránh","bad"),Lu(880,.12),setTimeout(()=>Lu(880,.12),180)),Math.max(-1,Math.min(1,s+ot.avoid))}function Lu(s,e){if(!Ot||!ns)return;const t=Ot.ctx,n=t.createOscillator(),i=t.createGain(),r=t.currentTime;n.type="square",n.frequency.value=s,i.gain.setValueAtTime(.05,r),i.gain.exponentialRampToValueAtTime(.001,r+e),n.connect(i).connect(t.destination),n.start(r),n.stop(r+e+.02)}{const s=yt("bFollow"),e=yt("bTap");e.classList.toggle("on",ot.tapOn),e.onclick=()=>{ot.tapOn=!ot.tapOn,e.classList.toggle("on",ot.tapOn),_i(ot.tapOn?"Lái chạm: chạm lên mặt biển để quay mũi tàu về đó.":"Đã tắt lái chạm: vuốt để xoay góc nhìn.","info")},s.onclick=()=>{if(ot.follow){ot.follow=null,ot.holdHead=null;return}const i=Bp();i&&(ot.follow=i,ot.tapHead=null,ot.holdHead=null,Ls(),Lu(660,.08))};let t=0,n=null;var rb=i=>{if(t+=i,t<.25)return;t=0,n=Ee.started&&!Ee.over?Bp():null;const r=!!ot.follow,o=r||!!n;s.classList.toggle("hide",!o),s.classList.toggle("on",r);const a=r?`ĐANG BÁM<small>${ot.follow.name}</small>`:`TỰ BÁM<small>${n?n.name:""}</small>`;s.innerHTML!==a&&(s.innerHTML=a)}}function Ff(s){const e=s||Mm.getDelta(),t=Math.min(e,.05);Pt+=t,Cu+=(1/Math.max(e,.001)-Cu)*.05;const n=performance.now()/1e3;if(Fn){Fn.t=Math.min(1,Fn.t+t/Fn.dur);const w=Fn.t*Fn.t*(3-2*Fn.t);for(const T in Fn.to){const b=Fn.from[T],y=Fn.to[T];it[T]=["sunCol","fog","water","cshade"].includes(T)?ea(b,y,w):b+(y-b)*w}Lf(),Fn.lastEnv+=t,(Fn.lastEnv>.25||Fn.t>=1)&&(J0(),Fn.lastEnv=0),Fn.t>=1&&(Fn=null)}(Bi.KeyW||Bi.ArrowUp)&&(he.throttle=Math.min(1,he.throttle+t*.7)),(Bi.KeyS||Bi.ArrowDown)&&(he.throttle=Math.max(Sa,he.throttle-t*.7));const i=(Bi.KeyA||Bi.ArrowLeft?1:0)-(Bi.KeyD||Bi.ArrowRight?1:0);let r=0;if(ot.auto=!1,Xs||i)i&&mm(),r=Xs?-Au:i;else if(ot.tapHead!==null)r=Pu(ot.tapHead),ot.auto=!0,ot.tapping===null&&Math.abs(Uf(ot.tapHead,he.head))<.03&&(ot.holdHead=ot.tapHead,ot.tapHead=null);else if(ot.follow){const w=ib();w===null?(ot.follow=null,ot.holdHead=null):(r=w,ot.auto=!0)}else ot.holdHead===null&&Math.abs(he.yawRate)<.03&&(ot.holdHead=he.head),ot.holdHead!==null&&(r=Pu(ot.holdHead));r=sb(r,t),Math.abs(ot.avoid)>.06&&!Xs&&!i&&(ot.holdHead=null);const o=ti.me.lai;he.rudder+=(r-he.rudder)*(1-Math.exp(-t*9*o));const a=he.throttle>=0?he.throttle*2.4:he.throttle*2,l=Sh*ti.me.spd,c=2.4*he.v*Math.abs(he.v)/(l*l)+.06*he.v;he.v+=(a-c)*t;const h=Math.abs(he.v),f=Math.min(1,h/2.5)*(he.v<0?-1:1),u=.42-.16*Yn(6,14,h),d=!Xs&&!i&&!ot.auto;he.yawRate+=(he.rudder*u*f*o-he.yawRate)*(1-Math.exp(-t*(d?4.5:3))),he.head+=he.yawRate*t,Xs||(gm.style.left=50-Math.max(-1,Math.min(1,he.rudder))*40+"px"),rb(t),Ol+=t,xo.material.opacity=Math.max(0,.95-Ol*.45),xo.scale.setScalar(_m*(1+Ol*.35)),Dn.set(Math.cos(he.head),0,-Math.sin(he.head)),Mf.copy(Dn).multiplyScalar(he.v),he.pos.addScaledVector(Dn,he.v*t);for(const w of pi){const T=w.grp.position.x+w.ox,b=w.grp.position.z+w.oz;for(const y of[9,0,-10]){const P=he.pos.x+Dn.x*y,I=he.pos.z+Dn.z*y,z=P-T,H=I-b,O=Math.hypot(z,H),U=w.R+3-O;if(U>0){he.pos.x+=z/O*U,he.pos.z+=H/O*U,Math.abs(he.v)>1&&(Xt.shake=Math.min(1,Math.abs(he.v)/10)),he.v*=-.25,he.throttle*=.3;break}}}for(const w of jl)for(const T of[8,0,-9]){const b=he.pos.x+Dn.x*T,y=he.pos.z+Dn.z*T,P=w.position.x-b,I=w.position.z-y,z=Math.hypot(P,I);z<3.4&&z>.01&&(w.position.x+=P/z*(3.4-z),w.position.z+=I/z*(3.4-z),he.v*=.985)}{const w=Tl(8,0),T=Tl(-9,0),b=Tl(0,-2.6),y=Tl(0,2.6),P=1-Math.exp(-t*2.5);Oi.y+=((w+T+b+y)/4-Oi.y)*P,Oi.p+=(Math.atan2(w-T,17)-Oi.p)*P,Oi.r+=(-Math.atan2(y-b,5.2)-Oi.r)*P;const I=Math.max(0,he.v),z=.075*Yn(1.5,8,I)-.04*Yn(8,16,I),H=Math.max(-.16,Math.min(.16,he.yawRate*he.v*.03));tn.position.set(he.pos.x,Oi.y-.05-.12*Yn(2,9,I)+.1*Yn(9,16,I),he.pos.z),tn.rotation.set(Oi.r-H,he.head,Oi.p+z),tn.updateMatrixWorld()}const p=Math.max(0,-(Oi.p-Fp)/Math.max(t,.001))*25;Fp=Oi.p;const x=he.pos.x-Dn.x*11,v=he.pos.z-Dn.z*11;yh+=t,yh>.35&&(yh=0,Go.unshift([x,v]),Go.length>Nl-1&&Go.pop());{const w=Ks.uniforms.uTrail.value;let T=0,b=x,y=v;w[0].set(x,v,0,0),Go.forEach(([P,I],z)=>{T+=Math.hypot(P-b,I-y),b=P,y=I,w[z+1].set(P,I,T,0)}),Ks.uniforms.uTrailN.value=Go.length+1}Eo.rotation.y+=t*2.4;{const w=Ma.attributes.position,T=.5+Math.min(1,Math.abs(he.v)/12);for(let b=0;b<w.count;b++){const y=Tp[b*3],P=Tp[b*3+1],I=-y;w.setZ(b,Math.sin(I*4.2-Pt*9*T+P*1.5)*.12*I),w.setX(b,y+Math.sin(I*3-Pt*7)*.02*I)}w.needsUpdate=!0,Ma.computeVertexNormals()}const m=Math.min(1.6,Math.abs(he.v)/9),g=(w,T)=>{let b=w*t;for(;b>0;)(b>=1||Math.random()<b)&&T(),b-=1};for(const w of[1,-1])g(150*m*(1+p),()=>{const T=6.2+Math.random()*3.2,b=vi(T);Ml(T,.12,w*b*1.02,1+Math.random(),1.2+Math.random()*2.6*m,w*(1.5+Math.random()*3)*m,.6+Math.random()*.5,.3+Math.random()*.35,.35)}),g(70*m,()=>{const T=-9+Math.random()*14,b=vi(T);Ml(T,.05,w*b*1.05,-.5,.1+Math.random()*.3,w*(.4+Math.random()*1.2),1.6+Math.random()*1.4,.45+Math.random()*.5,.15)});if(m>.7)for(const w of[1,-1])g(90*(m-.6)*(1+p*2),()=>{const T=8.4+Math.random()*1.8,b=vi(T);Ml(T,.4,w*b*1.05,2+Math.random()*2,3+Math.random()*4*m,w*(3+Math.random()*4)*m,.7+Math.random()*.5,.18+Math.random()*.25,.6)});g(150*m,()=>{const w=(Math.random()*2-1)*2.6;Ml(oi-.2,.15,w,-1-Math.random()*2,.6+Math.random()*1.6*m,w*.5+(Math.random()-.5),3.5+Math.random()*3,.6+Math.random()*.8,0)});for(let w=0;w<cs;w++){if(Zr[w]>=Xl[w]){Su[w]=0;continue}Zr[w]+=t;const T=w*3,b=ri(wi[T],wi[T+2],Pt,it.amp)+.04;wi[T+1]>b?ki[T+1]-=9.8*t:(wi[T+1]=b,ki[T+1]=0,ki[T]*=.96,ki[T+2]*=.96),wi[T]+=ki[T]*t,wi[T+1]+=ki[T+1]*t,wi[T+2]+=ki[T+2]*t;const y=Zr[w]/Xl[w];Su[w]=Math.min(1,Zr[w]*8)*(1-y)*(1-y)*.75,sm[w]=xf[w]*(1+y*1.3)}vr.attributes.position.needsUpdate=vr.attributes.aAlpha.needsUpdate=vr.attributes.aSize.needsUpdate=!0,mS(t,Math.max(0,Math.abs(he.throttle)));for(const w of jl){const T=w.position.x,b=w.position.z;w.position.y=ri(T,b,Pt,it.amp)-.25,w.rotation.set((ri(T,b+1,Pt,it.amp)-ri(T,b-1,Pt,it.amp))*.35,0,-(ri(T+1,b,Pt,it.amp)-ri(T-1,b,Pt,it.amp))*.35);const y=w.userData,P=Math.sin(Pt*2.2+y.ph)>.75;y.lm.color.copy(y.base).multiplyScalar(P?1+it.night*6:.25)}for(const w of mc)w.position.x-he.pos.x>Ki/2?w.position.x-=Ki:w.position.x-he.pos.x<-Ki/2&&(w.position.x+=Ki),w.position.z-he.pos.z>Ki/2?w.position.z-=Ki:w.position.z-he.pos.z<-Ki/2&&(w.position.z+=Ki);if(Xt.mode===2)kt.position.set(.9,5.7,0),tn.localToWorld(kt.position),kt.quaternion.copy(tn.quaternion).multiply(eb);else{Xt.mode===1?Xt.yaw+=t*.12:n-Xt.lastDrag>2.5&&(Xt.yaw+=(.45-Xt.yaw)*(1-Math.exp(-t*.7)));const w=he.head+Math.PI+Xt.yaw;zp.copy(he.pos).addScaledVector(Dn,4).setY(3),Wo.set(Math.cos(w)*Math.cos(Xt.pitch),0,-Math.sin(w)*Math.cos(Xt.pitch)).multiplyScalar(Xt.dist).add(he.pos),Wo.y=Math.max(Xt.dist*Math.sin(Xt.pitch)+2.5,ri(Wo.x,Wo.z,Pt,it.amp)+1.2);const T=n-Xt.lastDrag<.15;if(kt.position.lerp(Wo,1-Math.exp(-t*(T?14:4))),kt.lookAt(zp),QS){const b=P=>P.d-(P.type==="me"?1e3:0);let y=null;for(const P of ti.foes)!P.dead&&P.d<400&&(!y||b(P)<b(y))&&(y=P);if(y){mn.set(y.pos.x-he.pos.x,0,y.pos.z-he.pos.z).normalize();const P=y.type==="me"?2.4:y.type==="vutrang"?1.5:1;kt.position.set(y.pos.x+(-mn.x*15+mn.z*9)*P,3.5*P,y.pos.z+(-mn.z*15-mn.x*9)*P),kt.lookAt(y.pos.x,1.6*P,y.pos.z)}}}hc.position.set(kt.position.x,0,kt.position.z);const M=Ks.uniforms;M.uTime.value=Pt,M.uBoat.value.set(he.pos.x,he.pos.z),M.uFwd.value.set(Dn.x,Dn.z),M.uSpeed.value=Math.abs(he.v),tr.getWorldPosition(M.uSpotPos.value),tr.target.getWorldPosition(mn),M.uSpotDir.value.copy(mn).sub(M.uSpotPos.value).normalize(),Zs.position.copy(kt.position),uc.uniforms.uTime.value=Pt,ts.position.copy(kt.position),gc.position.copy(kt.position),qi.position.copy(tn.position).addScaledVector(Qo,80),qi.target.position.copy(tn.position),yt("spd").textContent=Math.round(Math.abs(he.v)*1.944),tb.style.setProperty("--p",Math.min(1,Math.abs(he.v)/Sh).toFixed(3));const _=((90-xi.radToDeg(he.head))%360+360)%360;if(yt("hd").textContent=`Hướng ${String(Math.round(_)).padStart(3,"0")}° · Ga ${Math.round(he.throttle*100)}%`,ZS.style.top=xm(he.throttle)+"px",Ot){const w=Ot,T=w.ctx.currentTime,b=Math.abs(he.throttle),y=34+b*62+Math.abs(he.v)*1.6;w.o1.frequency.setTargetAtTime(y,T,.15),w.o2.frequency.setTargetAtTime(y*.502,T,.15),w.lp.frequency.setTargetAtTime(220+b*900,T,.2),w.ng.gain.setTargetAtTime(Math.min(1,Math.abs(he.v)/Sh)*.35,T,.3),w.master.gain.setTargetAtTime(ns?.16:0,T,.1)}qS(t,n),ti.update(t,n,Pt),Nf.update(t,Pt),k2(),ql.uniforms.uScale.value=_n.domElement.height/(2*Math.tan(xi.degToRad(kt.fov/2))),Sf.uniforms.uScale.value=ql.uniforms.uScale.value,Pf.uniforms.uTime.value=Pt%10,Xt.shake*=Math.exp(-t*3);const L=kt.quaternion.clone(),A=1+Xt.shake*12;Xt.mode!==2&&(kt.rotateX((Math.sin(Pt*1.7)*.0018+Math.sin(Pt*4.3)*7e-4)*A+(Math.random()-.5)*Xt.shake*.03),kt.rotateY((Math.sin(Pt*1.3+1)*.002+Math.sin(Pt*3.7)*6e-4)*A),kt.rotateZ(Math.sin(Pt*.9)*.003)),Ps.render(),kt.quaternion.copy(L),Op&&(Op=!1,yt("go").disabled=!1,yt("go").textContent="Bắt đầu lái",ni.get("vao")==="1"&&yt("go").onclick(),ni.get("ket")==="1"&&(Ee.tEnd=Ee.t0+386,Ee.score=650,Ee.checked=7,Ee.caught=3,hm())),s||requestAnimationFrame(()=>Ff())}const ym=[],kp={go:"thuyen-go",hang:"tau-hang",toc:"xuong-cao-toc"};function bh(s,{len:e,h:t,rotY:n=0,yMin:i=0}){const r=new bt;s.rotation.y=xi.degToRad(n),r.add(s);const o=new rs().setFromObject(r),a=o.getSize(new R),l=e?e/Math.max(a.x,.001):Math.min(2/Math.max(a.x,a.z,.001),t/Math.max(a.y,.001));s.scale.multiplyScalar(l),o.setFromObject(r);const c=o.getCenter(new R);return s.position.x-=c.x,s.position.z-=c.z,s.position.y+=i-o.min.y,r.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),r}(async()=>{let s;try{const t=await fetch("./models/manifest.json",{cache:"no-cache"});if(!t.ok)return;s=(await t.json()).models||{}}catch{return}const e=new n2;for(const[t,n]of Object.entries(s)){let i;try{i=await e.loadAsync("./models/"+n.file)}catch{console.warn("Không nạp được mô hình",t,"— giữ mô hình dựng bằng mã.");continue}const r=i.scene;if(t==="tau-hq")dS.forEach(o=>o.visible=!1),tn.add(bh(r,{len:Qi,rotY:n.rotY,yMin:n.yMin??-1.2}));else if(t.startsWith("nui-da-")){const o=bh(r,{h:Jr,rotY:n.rotY,yMin:-.05});for(const a of mc)for(const l of a.children)l.userData.model===t&&(l.children.forEach(c=>c.visible=!1),l.add(o.clone()))}else{const o=Object.keys(kp).find(a=>kp[a]===t);if(!o)continue;for(const a of Pi)a.kind===o&&(a.g.children.forEach(l=>{l.userData.lamp||(l.visible=!1)}),a.g.add(bh(r.clone(),{len:a.L,rotY:n.rotY,yMin:n.yMin??-.75})))}ym.push(t)}})();window.__g={game:Ee,vessels:Pi,ship:he,cam:Xt,choice:Tn,applyChoice:Ao};globalThis.__OHMYGAME_PLAYTEST__={snapshot:()=>({buoi:Tn.t,thoiTiet:Tn.w,started:!!Ee.started,over:!!Ee.over,caught:Ee.caught,checked:Ee.checked,score:Ee.score,speedKn:Math.round(Math.abs(he.v)*1.944),pos:[Math.round(he.pos.x),Math.round(he.pos.z)],models:ym.slice(),pixelRatio:_n.getPixelRatio(),ao:li.enabled,fps:Math.round(Cu),hc:ti.snap(),bn:Nf.snap(),lai:{tap:ot.tapOn,theo:ot.follow?ot.follow.name:"",giu:ot.holdHead!==null,ne:Math.round(ot.avoid*100)/100,banhLai:Math.round(he.rudder*100)/100}}),step:s=>{Ee.perf.acc=-1e9;for(let e=0;e<Math.round(s/33.3);e++)Ff(1/30);Mm.getDelta(),Ee.perf.acc=0,Ee.perf.n=0}};Ff();addEventListener("resize",()=>{kt.aspect=innerWidth/innerHeight,kt.fov=K0(),kt.updateProjectionMatrix(),_n.setSize(innerWidth,innerHeight),Ps.setSize(innerWidth,innerHeight)});
